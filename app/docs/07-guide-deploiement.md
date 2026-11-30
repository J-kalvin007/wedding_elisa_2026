# 07 — Guide de Déploiement & Mise en Production

> **Cible de production recommandée** : Vercel (Edge Network) + Neon Serverless PostgreSQL  
> **Temps moyen de mise en service** : Moins de 15 minutes  

---

## 1. Prérequis & Comptes de Services

Pour mettre le site en ligne dans les meilleures conditions de performance, de délivrabilité et de disponibilité, disposer des éléments suivants :
1. Un compte **Vercel** (formule Hobby gratuite ou Pro).
2. Un compte **Neon** ([neon.tech](https://neon.tech), base PostgreSQL serverless managée gratuite).
3. Un compte de messagerie transactionnelle (ex: **Brevo**, **Resend** ou votre propre serveur SMTP d'hébergeur).
4. Le nom de domaine officiel réservé pour l'événement (ex: `elisabeth-habib-2026.com` ou sous-domaine dédié).

---

## 2. Étape par Étape : Déploiement Vercel & Neon

### Étape 1 : Création de la Base de Données Neon
1. Se connecter à [console.neon.tech](https://console.neon.tech).
2. Créer un nouveau projet intitulé `wedding-elisa-2026` dans la région la plus proche (ex: `eu-central-1` Francfort ou `eu-west-1` Irlande).
3. Dans le tableau de bord Neon, copier la chaîne de connexion avec pooler (*Pooled connection string*) :
   ```
   postgresql://[user]:[password]@[endpoint]-pooler.neon.tech/[dbname]?sslmode=require
   ```

### Étape 2 : Importation du Projet sur Vercel
1. Sur [vercel.com](https://vercel.com), cliquer sur **Add New... → Project**.
2. Sélectionner votre dépôt GitHub `wedding_elisa_2026`.
3. Framework Preset : **Next.js** (détecté automatiquement).
4. Build Command : `npm run vercel-build`  
   *(Cette commande exécute automatiquement les migrations de base de données, l'initialisation des paramètres et la compilation Next.js optimisée)*.
5. Dans la section **Environment Variables**, renseigner les variables d'environnement listées dans [`app/docs/04-variables-environnement.md`](file:///c:/Travaux_informatiques/Next.js/wedding_elisa_2026/app/docs/04-variables-environnement.md) :
   - `DATABASE_URL` : Votre chaîne Neon copiée à l'étape 1.
   - `APP_SECRET` : Clé secrète générée de 48 octets.
   - `NEXT_PUBLIC_SITE_URL` : Votre domaine en production (`https://...`).
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`.
   - `MAIL_FROM`, `ADMIN_NOTIFY_EMAIL`.
6. Cliquer sur **Deploy**.

---

## 3. Configuration DNS & Délivrabilité des Emails

Pour éviter formellement que les invitations envoyées aux invités ne soient classées en courrier indésirable (*spam*) par Gmail, Outlook, Yahoo ou Apple Mail, vous devez configurer les enregistrements SPF, DKIM et DMARC sur votre zone DNS :

### 3.1. Enregistrement SPF (TXT)
Ajoute le relais SMTP aux serveurs d'expédition légitimes de votre domaine :
- **Nom/Hôte** : `@`
- **Valeur** : `v=spf1 include:spf.brevo.com ~all` (ou l'include de votre fournisseur SMTP).

### 3.2. Enregistrement DKIM (TXT ou CNAME)
Garantit cryptographiquement l'intégrité du message transmis :
- Clé et sélecteur fournis dans la console de votre fournisseur SMTP (ex: `mail._domainkey`).

### 3.3. Enregistrement DMARC (TXT)
Protège contre l'usurpation d'identité et renforce la réputation de délivrabilité :
- **Nom/Hôte** : `_dmarc`
- **Valeur** : `v=DMARC1; p=none; rua=mailto:dmarc-reports@votre-domaine.com`

---

## 4. Initialisation du Premier Compte Administrateur

Une fois la base de données déployée et les migrations appliquées :

1. Connectez-vous temporairement en local en pointant votre `.env.local` sur la base Neon de production.
2. Lancez la commande interactive sécurisée :
   ```bash
   npm run admin:create
   ```
3. Indiquez l'adresse email de l'administrateur (ex: `calvin.takoudjou@exemple.com`).
4. Saisissez le mot de passe souhaité (au moins 12 caractères). Il est haché instantanément en **Argon2id** et persisté dans Neon.
5. Vous pouvez dès lors vous connecter sur :
   `https://votre-domaine.com/admin/login`

---

## 5. Checklist de Validation Finale Avant Diffusion

- [x] Compilation Next.js 16 validée avec succès (20/20 routes SSG, ISR et PPR opérationnelles).
- [x] Base de données PostgreSQL migrée et initialisée (`npm run db:migrate && npm run db:seed`).
- [x] Compte administrateur créé et connexion testée sur `/admin`.
- [x] Envoi d'un email d'invitation test et réception vérifiée en boîte de réception.
- [x] Vérification du lien de confirmation `/r/[token]` et redirection vers `/presence`.
- [x] Test de téléchargement de l'invitation PDF officielle via `/api/invitation/pdf`.
- [x] Vérification de la vignette Open Graph lors du partage d'un lien sur WhatsApp et réseaux sociaux.
- [x] Vérification responsive sur mobile (iOS Safari & Android Chrome).
