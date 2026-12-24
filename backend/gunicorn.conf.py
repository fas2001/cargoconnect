"""
Serveur de production (Linux) : `gunicorn config.wsgi` depuis le dossier backend/.
Ce fichier est lu automatiquement. gunicorn ne fonctionne pas sous Windows : en développement, utiliser `runserver`.
"""
import os

# gunicorn = production : le mode DEBUG est coupé même si DJANGO_DEBUG a été oublié,
# et settings.py refuse alors de démarrer sans vraie clé secrète ni stockage objet.
os.environ["DJANGO_DEBUG"] = "false"

bind = f"0.0.0.0:{os.environ.get('PORT', '8000')}"
# Un seul processus et plusieurs fils : les limites de requêtes sont comptées en mémoire, par processus.
# Pour en lancer plusieurs, configurer d'abord un cache partagé (Redis) dans CACHES.
workers = 1
threads = int(os.environ.get("GUNICORN_THREADS", "8"))
timeout = 60  # envoi de photos sur un réseau mobile lent
accesslog = "-"
