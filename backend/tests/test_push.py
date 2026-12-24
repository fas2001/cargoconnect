import io
import json

import pytest

from apps.notifications import services
from apps.notifications.models import PushToken

from .conftest import auth


@pytest.fixture
def expo(settings, monkeypatch):
    """Faux serveur Expo : enregistre les messages reçus et renvoie les tickets choisis par le test."""
    settings.CARGOCONNECT = {**settings.CARGOCONNECT, "EXPO_PUSH_ENABLED": True}
    state = {"sent": [], "tickets": []}

    def fake_urlopen(request, timeout):
        state["sent"] += json.loads(request.data)
        return io.BytesIO(json.dumps({"data": state["tickets"]}).encode())

    monkeypatch.setattr(services.urllib.request, "urlopen", fake_urlopen)
    return state


def register(user, token):
    response = auth(user).post("/api/push-tokens/", {"token": token, "platform": "android"})
    assert response.status_code == 201


def test_push_reaches_registered_phone(client_user, expo, django_capture_on_commit_callbacks):
    register(client_user, "ExponentPushToken[a]")
    expo["tickets"] = [{"status": "ok", "id": "1"}]
    with django_capture_on_commit_callbacks(execute=True):
        services.notify(client_user, kind="offer_received", title="Titre", body="Texte", data={"cargo_id": "42"})
    (message,) = expo["sent"]
    assert message["to"] == "ExponentPushToken[a]"
    assert message["data"] == {"cargo_id": "42", "kind": "offer_received"}
    assert PushToken.objects.count() == 1


def test_uninstalled_app_token_is_removed(client_user, expo):
    register(client_user, "ExponentPushToken[old]")
    register(client_user, "ExponentPushToken[new]")
    order = list(PushToken.objects.filter(user=client_user).values_list("token", flat=True))
    gone = {"status": "error", "message": "x", "details": {"error": "DeviceNotRegistered"}}
    expo["tickets"] = [gone if token.endswith("[old]") else {"status": "ok"} for token in order]
    services._send_push(client_user.id, "Titre", "Texte", {})
    assert list(PushToken.objects.values_list("token", flat=True)) == ["ExponentPushToken[new]"]


def test_logged_out_phone_receives_nothing(client_user, expo):
    register(client_user, "ExponentPushToken[a]")
    response = auth(client_user).post("/api/push-tokens/unregister/", {"token": "ExponentPushToken[a]"})
    assert response.status_code == 204
    services._send_push(client_user.id, "Titre", "Texte", {})
    assert expo["sent"] == []
