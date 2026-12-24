"""Garde-fous de la production : chaque cas démarre Django dans un processus séparé, avec son propre environnement."""
import os
import subprocess
import sys
from pathlib import Path

import pytest

BACKEND = Path(__file__).resolve().parent.parent
VALID = {
    "DJANGO_DEBUG": "false",
    "DJANGO_SECRET_KEY": "k" * 64,
    "S3_BUCKET": "photos",
    "S3_PRIVATE_BUCKET": "justificatifs",
    "S3_ACCESS_KEY_ID": "test",
    "S3_SECRET_ACCESS_KEY": "test",
    "S3_REGION": "eu-west-3",
}


def run(code="", **env):
    # Une valeur vide passe avant un éventuel backend/.env du développeur, qui ne doit pas influencer le test.
    clean = {k: v for k, v in os.environ.items() if not k.startswith(("DJANGO_", "S3_"))} | dict.fromkeys(VALID, "")
    script = f"import django; django.setup()\n{code}"
    return subprocess.run(
        [sys.executable, "-c", script],
        cwd=BACKEND,
        env={**clean, "DJANGO_SETTINGS_MODULE": "config.settings", "PYTHONIOENCODING": "utf-8", **VALID, **env},
        capture_output=True,
        encoding="utf-8",
    )


@pytest.mark.parametrize("key", ["", "trop-courte", "dev-insecure-key-change-me-in-production-0123456789"])
def test_production_refuses_missing_or_public_secret_key(key):
    result = run(DJANGO_SECRET_KEY=key)
    assert result.returncode != 0
    assert "DJANGO_SECRET_KEY" in result.stderr


@pytest.mark.parametrize("env", [{"S3_BUCKET": "", "S3_PRIVATE_BUCKET": ""}, {"S3_PRIVATE_BUCKET": "photos"}])
def test_production_refuses_missing_or_shared_bucket(env):
    result = run(**env)
    assert result.returncode != 0
    assert "S3_PRIVATE_BUCKET" in result.stderr


def test_production_photos_are_signed_and_documents_have_no_url():
    result = run(
        "from django.core.files.storage import default_storage\n"
        "from apps.accounts.models import ClientDocument\n"
        "from apps.drivers.models import DriverDocument\n"
        "url = default_storage.url('cargos/a.jpg')\n"
        "assert 'photos' in url and 'X-Amz-Signature=' in url and 'X-Amz-Expires=3600' in url, url\n"
        "for model in (DriverDocument, ClientDocument):\n"
        "    storage = model._meta.get_field('file').storage\n"
        "    assert storage.bucket_name == 'justificatifs'\n"
        "    try: storage.url('cin.jpg')\n"
        "    except ValueError: continue\n"
        "    raise AssertionError('URL publique')\n"
    )
    assert result.returncode == 0, result.stderr
