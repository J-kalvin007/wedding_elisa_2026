# 03 — Architecture Technique & Modèle de Données

> **Projet** : Plateforme événementielle du mariage religieux d'Élisabeth & Habib  
> **Framework** : Next.js 16.4.6 (Turbopack, App Router, React 19.3.0)  
> **Base de données** : PostgreSQL managé (Neon en production, PGlite en local)  
> **ORM** : Drizzle ORM v0.45.4 (`postgres-js`)  

---

## 1. Principes Fondamentaux de l'Architecture

Le projet met en œuvre une **séparation stricte à trois niveaux** :
1. **Interface Utilisateur (`app/`, `components/`)** : Composants React 19, Server Components par défaut, Client Components limités aux îlots d'interactivité (`"use client"`).
2. **Couche Métier & DAL (`lib/server/*`)** : Modules protégés par `import "server-only"`. Aucune logique d'accès à la base de données n'est exécutée directement depuis un composant d'interface.
3. **Schéma & Persistance (`db/`)** : Définition Drizzle ORM rigoureusement typée avec contraintes d'intégrité référentielle et d'unicité au niveau du moteur SQL.

```
                    ┌────────────────────────┐
                    │      NAVIGATEUR        │
                    │   (Desktop / Mobile)   │
                    └───────────┬────────────┘
                                │ HTTPS / Cookies HttpOnly
                                ▼
         ┌──────────────────────────────────────────────────┐
         │              NEXT.JS 16 APP ROUTER               │
         │  Turbopack · Cache Components · PPR Streaming    │
         ├────────────────────────┬─────────────────────────┤
         │  Routes Publiques      │  Espace Administrateur  │
         │  app/(site)/*          │  app/admin/*            │
         │  - Accueil (Opening)   │  - Auth (Argon2id)      │
         │  - Invitation & RSVP   │  - Dashboard KPI        │
         │  - Programme & Lieu    │  - Gestion des Invités  │
         │  - Plan de table       │  - Export CSV           │
         └───────────┬────────────┴────────────┬────────────┘
                     │ Server Actions / DAL    │ RequireAdmin()
                     ▼                         ▼
         ┌──────────────────────────────────────────────────┐
         │           COUCHE MÉTIER (server-only)            │
         │  - guests.ts (demandes, confirmations atomiques) │
         │  - seating.ts (réservations anti-doublon)        │
         │  - email/outbox.ts (file d'envoi & 3 retries)    │
         │  - rate-limit.ts (fenêtre fixe PostgreSQL)       │
         │  - crypto.ts (SHA-256, HMAC-SHA256, jetons)      │
         └────────────────────────┬─────────────────────────┘
                                  │ postgres-js pooler
                                  ▼
         ┌──────────────────────────────────────────────────┐
         │             POSTGRESQL (Neon / PGlite)           │
         │  15 tables · 6 enums · Contraintes CHECK & INDEX │
         └──────────────────────────────────────────────────┘
```

---

## 2. Next.js 16 : Cache Components & Partial Prerendering (PPR)

Le projet exploite les fonctionnalités de pointe de Next.js 16 configurées dans [`next.config.ts`](file:///c:/Travaux_informatiques/Next.js/wedding_elisa_2026/next.config.ts) :
- `cacheComponents: true` : Les fonctions de lecture publique (`getEventSettings`, `getProgram`, `getPhotos`) sont optimisées via la directive `'use cache'` combinée à `cacheTag(TAGS.*)` et `cacheLife("max")`.
- `partialPrefetching: true` (PPR) : Les coquilles statiques des pages sont immédiatement servies au navigateur, tandis que les données liées à la requête (cookies de session invité, statut d'administrateur, calculs en temps réel) sont diffusées en flux continu sous `<Suspense>`.
- **Invalidation granulaire** : Toute mise à jour de contenu par l'administrateur invalide immédiatement le cache associé via `updateTag(TAGS.settings)` sans reconstruire le site.

---

## 3. Modèle de Données & Schéma PostgreSQL

Le schéma Drizzle ([`db/schema.ts`](file:///c:/Travaux_informatiques/Next.js/wedding_elisa_2026/db/schema.ts)) compte 15 tables structurées autour de garanties mathématiques d'intégrité :

### 3.1. Invités & Confirmations
- `guests` : Entité invité unique par adresse email normalisée (minuscules, sans espaces). Stocke le nombre maximum d'accompagnants autorisés (`maxCompanions`, contrainte SQL `between 0 and 20`) et le compteur de demandes d'invitations.
- `access_tokens` : Jetons d'accès personnels de 256 bits générés lors de l'envoi d'invitation. **Seul le hash SHA-256 du jeton est conservé en base**. La fuite éventuelle d'un dump de base de données ne permet aucune compromission des liens personnels. Durée de validité de 200 jours.
- `rsvps` : Réponse de présence (`attending` ou `declined`), nombre d'accompagnants effectifs, message personnel et horodatage. Une contrainte SQL `CHECK` interdit tout accompagnant en cas de réponse négative.

### 3.2. Traçabilité des Emails & Téléchargements
- `email_messages` : Modèle Outbox transactionnel. Chaque message envoyé (invitation, confirmation, alerte admin) est enregistré avec son statut (`pending`, `sending`, `sent`, `failed`), son identifiant SMTP retourné par le serveur distant et le code d'erreur détaillé en cas d'échec.
- `downloads` : Comptabilisation des téléchargements effectifs du document PDF officiel.

### 3.3. Plan de Table Concurrentiel
- `venue_tables` : Définition des tables de la salle de réception (libellé, forme ronde ou rectangulaire, capacité maximale de 1 à 30 places, coordonnées spatiales $x, y$ et rotation).
- `seats` : Sièges physiques numérotés 1 à $N$ pour chaque table.
- `seat_assignments` : Affectation d'un siège à un invité ou à l'un de ses accompagnants (`slot`: 0 pour l'invité principal, $1..k$ pour ses proches).
  > **Garantie anti-doublon absolue** : Un siège ne peut être occupé que par une seule personne (`seat_id` en clé primaire) et un slot d'invité ne peut occuper qu'un seul siège (`UNIQUE(guest_id, slot)`). Ces deux contraintes rendent tout surbooking techniquement impossible, même sous de multiples requêtes concurrentes simultanées.

### 3.4. Sécurité & Administration
- `admins` : Comptes administrateurs autorisés. Mot de passe haché avec **Argon2id** (mémoire 64 Mo, 3 itérations). Compteur d'échecs et verrouillage temporaire automatique de 15 minutes après 5 tentatives infructueuses.
- `admin_sessions` : Sessions sécurisées stockées par hash SHA-256. Expiration glissante de 8 heures d'inactivité et absolue de 7 jours.
- `audit_log` : Journalisation d'audit inaltérable traçant toute action administrative (connexion, réexpédition, modification de table, export CSV).
- `rate_limits` : Limiteur de fréquence à fenêtre fixe persisté dans PostgreSQL, opérant de manière cohérente à travers tous les nœuds serverless. Les clés sont anonymisées par HMAC-SHA256 (`APP_SECRET`).

---

## 4. Système d'Email & Outbox Pattern

Pour respecter scrupuleusement la règle du cahier des charges :  
*« Ne prétends jamais qu'un email a été envoyé tant que le serveur n'a pas confirmé la réussite de l'opération »*, l'envoi repose sur une machine à états éprouvée :

1. L'enregistrement est initialisé en base avec le statut `sending`.
2. Le transport Nodemailer tente la distribution vers le relais SMTP configuré avec un délai d'attente réseau strict.
3. En cas d'erreur transitoire, jusqu'à 3 tentatives exponentielles sont exécutées (délais 0s, 800ms, 2500ms).
4. Si l'erreur est permanente (ex: `EAUTH`, boîte inexistante code 5xx), le statut passe immédiatement en `failed` avec le code SMTP consigné.
5. Si le serveur SMTP confirme la réception du paquet, l'identifiant unique `smtp_message_id` et l'horodatage précis sont enregistrés, et le statut passe à `sent`.
6. En environnement de développement sans SMTP configuré, les emails sont automatiquement écrits au format standard `.eml` dans le dossier local `.data/outbox/` pour inspection visuelle immédiate.
