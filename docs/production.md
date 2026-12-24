# Mise en production

## 1. Variables d'environnement du serveur

| Variable | Valeur |
|---|---|
| `DJANGO_DEBUG` | `false` (obligatoire aussi pour les commandes `manage.py`) |
| `DJANGO_SECRET_KEY` | clé aléatoire d'au moins 50 caractères, jamais celle du dépôt |
| `DJANGO_ALLOWED_HOSTS` | nom de domaine de l'API, ex. `api.exemple.ma` |
| `DJANGO_CSRF_TRUSTED_ORIGINS` | `https://api.exemple.ma` (connexion à l'administration web) |
| `DATABASE_URL` | base PostgreSQL. **Sans elle, le serveur utilise un fichier SQLite.** |
| `S3_BUCKET` | bucket des photos |
| `S3_PRIVATE_BUCKET` | bucket des justificatifs, différent du précédent |
| `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | clé limitée à ces deux buckets |
| `S3_REGION` | région du stockage |
| `S3_ENDPOINT_URL` | seulement pour un service compatible S3 autre qu'AWS |
| `OTP_BACKEND`, `WHATSAPP_*` | voir [whatsapp.md](whatsapp.md). **Sans `OTP_BACKEND`, les codes ne partent pas : ils s'écrivent dans les journaux du serveur.** |

Créer la clé secrète :

```bash
python -c "import secrets; print(secrets.token_urlsafe(64))"
```

La changer plus tard déconnecte tous les utilisateurs. Le serveur refuse de démarrer si la clé est absente,
trop courte ou publique, ou si les buckets manquent.

## 2. Stockage des fichiers

Les deux buckets doivent être **privés** (« Block all public access » chez AWS). Les photos sont lues par des
URLs signées, valables 1 heure (`S3_URL_EXPIRE_SECONDS`). Les justificatifs n'ont jamais d'URL : ils passent par
l'administration, qui journalise chaque ouverture.

Les fichiers déjà présents dans `backend/media/` et `backend/private_media/` ne sont pas copiés automatiquement.

## 3. Démarrer (Linux)

Depuis `backend/` :

```bash
pip install -r requirements.txt
python manage.py migrate
python manage.py collectstatic --noinput
gunicorn config.wsgi
```

`gunicorn.conf.py` est lu automatiquement : port `PORT` (8000 par défaut), un processus et 8 fils. Garder un seul
processus tant qu'aucun cache partagé (Redis) n'est configuré, car les limites de requêtes sont comptées en mémoire.

gunicorn doit être derrière un proxy HTTPS (Nginx, Caddy ou celui de l'hébergeur) qui fixe lui-même
`X-Forwarded-Proto` et n'accepte pas la valeur envoyée par le client.

Planifier `python manage.py periodic_tasks` toutes les 15 minutes.

## 4. Notifications push

Le serveur les envoie dès que `DJANGO_DEBUG=false`. Côté application, elles **ne fonctionnent pas dans Expo Go**
sur Android : il faut une version compilée.

1. Dans `mobile/`, `npx eas-cli@latest init` : crée le projet Expo et écrit `extra.eas.projectId` dans `app.json`.
   Sans cet identifiant, l'application n'enregistre aucun téléphone.
2. Android : créer un projet Firebase pour `ma.cargoconnect.app`, ajouter `google-services.json`
   (`android.googleServicesFile` dans `app.json`), puis donner la clé FCM V1 à Expo avec `npx eas-cli@latest credentials`.
3. iOS : compte Apple Developer ; EAS crée la clé APNs pendant la compilation.
4. Compiler avec `npx eas-cli@latest build` et tester sur un vrai téléphone.

## 5. Textes légaux

Les conditions d'utilisation et la politique de confidentialité sont dans
`mobile/src/features/legal/content.ts` (français et arabe). Avant le lancement : compléter `publisher`
(raison sociale, adresse, e-mail, numéro CNDP), puis faire valider les textes par un juriste.
Les stores demandent aussi une adresse web publique pour la politique de confidentialité.
