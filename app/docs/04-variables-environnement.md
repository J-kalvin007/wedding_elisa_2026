# 04 — Guide des Variables d'Environnement

> **Document de référence** : Configuration des environnements local, préproduction et production Vercel.  
> **Règle absolue** : Ne jamais commiter de fichier `.env` ou `.env.local` contenant de véritables identifiants de production.

---

## 1. Vue d'Ensemble & Fichiers

| Fichier | Destination | Rôle |
|---|---|---|
| `.env.example` | Dépôt Git (versionné) | Modèle documenté sans aucun secret réel. |
| `.env.local` | Machine locale (ignoré par Git) | Surcharges locales de développement. |
| Vercel Project Settings | Production / Preview | Injection sécurisée des variables d'environnement au déploiement. |

La validation des variables serveur est assurée de manière stricte par Zod dans [`lib/server/env.ts`](file:///c:/Travaux_informatiques/Next.js/wedding_elisa_2026/lib/server/env.ts) de façon paresseuse (*lazy*), afin de permettre aux commandes de compilation (`next build`) de s'exécuter sans exiger de connexion SMTP immédiate.

---

## 2. Inventaire Exhaustif des Variables

### 2.1. Base de Données
```bash
DATABASE_URL="postgresql://[user]:[password]@[endpoint].neon.tech/[dbname]?sslmode=require"
```
- **Description** : Chaîne de connexion PostgreSQL complète.
- **En production (Vercel)** : Fournie nativement par l'intégration Neon ou copiée depuis la console Neon (utiliser l'URL du *pooled connection string* terminée par `-pooler`).
- **En développement local** :
  - Soit votre base Neon de développement.
  - Soit la base PGlite locale (`postgresql://postgres:postgres@127.0.0.1:5433/postgres`).

---

### 2.2. Secret de Sécurité Applicatif
```bash
APP_SECRET="une-cle-secrete-aleatoire-d-au-moins-32-caracteres-cryptographiquement-sure"
```
- **Description** : Clé symétrique utilisée pour :
  1. La signature cryptographique des jetons de téléchargement de l'invitation PDF (`verifySignedToken`).
  2. La dérivation HMAC-SHA256 des adresses IP et emails pour les clés de limitation de débit (`keyedHash`).
- **Génération recommandée** :
  ```bash
  node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
  ```
- **Contrainte** : Doit impérativement comporter au minimum 32 caractères. En environnement de développement hors-ligne, une valeur par défaut de repli est tolérée, mais elle est strictement bloquée en production.

---

### 2.3. URL Publique du Site
```bash
NEXT_PUBLIC_SITE_URL="https://elisabeth-habib-2026.com"
```
- **Description** : URL canonique du site sans barre oblique finale (`/`).
- **Utilisations critiques** :
  - Construction des liens personnels de confirmation dans les emails (`/r/[token]`).
  - Résolution des métadonnées Open Graph (image de partage WhatsApp et réseaux sociaux).
  - Téléchargement du PDF officiel.
- **En local** : `http://localhost:3000`.

---

### 2.4. Serveur SMTP Transactionnel
En l'absence de `SMTP_HOST` en local, le moteur bascule automatiquement en mode simulation : chaque email est écrit sous forme de fichier `.eml` dans le dossier local `.data/outbox/`.  
En production, les variables suivantes sont obligatoires pour la délivrabilité des invitations :

```bash
# Hôte du serveur SMTP (ex: smtp-relay.brevo.com ou smtp.resend.com)
SMTP_HOST="smtp-relay.brevo.com"

# Port SMTP standard (587 avec STARTTLS, ou 465 en TLS implicite)
SMTP_PORT=587

# Utilisation directe de TLS (true pour port 465, false pour port 587 avec STARTTLS)
SMTP_SECURE=false

# Identifiant de compte SMTP (ex: adresse email du compte Brevo)
SMTP_USER="7f8b9c001@smtp-brevo.com"

# Mot de passe ou clé API SMTP transactionnelle
SMTP_PASSWORD="xkeysib-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"

# Nom et adresse d'expédition affichés aux invités
MAIL_FROM="Élisabeth & Habib <invitation@votre-domaine.com>"

# Adresse de réponse facultative (où les invités peuvent écrire)
MAIL_REPLY_TO="contact@votre-domaine.com"

# Email de notification pour recevoir une alerte à chaque réponse d'invité
ADMIN_NOTIFY_EMAIL="calvin.takoudjou@exemple.com"
```

---

### 2.5. Compte Administrateur Initial
```bash
ADMIN_EMAIL="calvin.takoudjou@exemple.com"
```
- **Description** : Adresse email attribuée au propriétaire lors de la commande interactive de création du premier compte :
  ```bash
  npm run admin:create
  ```
- Le mot de passe n'est **jamais stocké dans un fichier d'environnement** : il est saisi de manière masquée dans le terminal et immédiatement converti en empreinte Argon2id.

---

## 3. Configuration Recommandée sur Vercel

Dans l'interface Vercel (**Project Settings → Environment Variables**) :

1. Définir l'environnement pour `Production` et `Preview`.
2. Ajouter :
   - `DATABASE_URL` (Neon connection string avec pooler)
   - `APP_SECRET` (clé 48 octets générée)
   - `NEXT_PUBLIC_SITE_URL` (votre nom de domaine configuré)
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`
   - `MAIL_FROM`, `ADMIN_NOTIFY_EMAIL`
3. Lancer un redéploiement complet (*Redeploy without cache*) pour activer la configuration.
