# 06 — Sécurité Applicative, Cryptographie & Confidentialité

> **Périmètre** : Audit de conformité aux exigences de sécurité du cahier des charges.  
> **Niveau de criticité** : Élevé — Protection de la vie privée des mariés, des familles et des invités.

---

## 1. Principes Directeurs

Le site événementiel a été conçu selon le principe de **défense en profondeur** (*Defense in Depth*) et de **privilège minimal** :
- Aucune donnée personnelle (nom, email, présence) n'est jamais exposée publiquement.
- Aucune adresse IP n'est conservée en clair dans la base de données.
- Aucun mot de passe ni secret n'apparaît dans le code source ou le dépôt Git.
- Toute communication administrative et transactionnelle est vérifiée côté serveur via des gardes stricts (*Data Access Layer*).

---

## 2. Cryptographie & Gestion des Identifiants

### 2.1. Hachage des Mots de Passe Administrateur : Argon2id
Conformément aux recommandations de l'ANSSI et de l'OWASP Password Storage Cheat Sheet, les mots de passe des administrateurs sont traités exclusivement via l'algorithme vainqueur de la Password Hashing Competition : **Argon2id** (implémentation native C via `@node-rs/argon2`).

- **Type** : Argon2id (hybride anti-canal auxiliaire et anti-GPU/ASIC).
- **Paramètres calibrés** :
  - Coût mémoire : $65\,536\text{ KiB}$ (64 Mo).
  - Itérations temporelles : $t = 3$.
  - Parallélisme : $p = 4$ threads.
- **Résistance au timing attack** : La fonction `verifyPassword` exécute systématiquement un calcul de hash factice à coût constant même si l'adresse email n'existe pas en base, empêchant toute énumération de comptes basée sur la latence réseau.

### 2.2. Stockage des Jetons : Hachage SHA-256 Unidirectionnel
Les jetons de session d'administration ainsi que les jetons d'accès personnels des invités reçus par email (`/r/[token]`) sont des chaînes cryptographiquement aléatoires de **256 bits d'entropie** générées via `node:crypto.randomBytes(32)`.

- Le serveur ne persiste **que l'empreinte SHA-256 du jeton**.
- Conséquence : même en cas de compromission totale de la base de données, les attaquants ne peuvent en aucun cas reconstruire les liens d'accès ou usurper les sessions des invités.

### 2.3. Jetons de Téléchargement Signés (Stateless Tokens)
Les liens de téléchargement de l'invitation PDF (`/api/invitation/pdf?token=...`) utilisent un format auto-porteur signé :
$$\text{Payload} = \text{base64url}(\text{guestId} \mid \text{timestamp\_expiration})$$
$$\text{Signature} = \text{HMAC-SHA256}(\text{Payload}, \text{APP\_SECRET})$$
La validation utilise `crypto.timingSafeEqual` pour empêcher toute attaque par analyse temporelle. La durée de validité est fixée à 24 heures.

---

## 3. Sécurisation des Cookies & Sessions

Les cookies de session respectent les standards les plus stricts du web moderne :

| Cookie | Cible | Préfixe Prod | Attributs | Durée de vie |
|---|---|---|---|---|
| `wedding-admin` | Administrateurs | `__Host-wedding-admin` | `HttpOnly`, `Secure`, `SameSite=Strict`, `Path=/` | 8 h inactivité / 7 j max |
| `wedding-guest` | Invités identifiés | `__Host-wedding-guest` | `HttpOnly`, `Secure`, `SameSite=Lax`, `Path=/` | 200 jours |

> **Le préfixe `__Host-`** garantit que le cookie ne peut être ni écrasé par un sous-domaine non maîtrisé, ni transmis sur une connexion non chiffrée HTTP, et qu'il est obligatoirement lié à la racine `/`.

---

## 4. Protection Contre les Abus & Bots

Le formulaire public d'invitation intègre 4 couches de défense synergiques :

1. **Champ piège (Honeypot)** : Un champ invisible pour les utilisateurs réels (`website`) mais attrayant pour les robots de remplissage automatique. Toute soumission avec ce champ complété est rejetée silencieusement sans envoyer d'email.
2. **Délai minimal de saisie (Timing Threshold)** : Un être humain met au minimum quelques secondes pour lire et taper ses coordonnées. Toute soumission survenue en moins de 1,5 seconde est ignorée.
3. **Limiteur de fréquence atomique dans PostgreSQL (`rateLimit`)** :
   - Par IP : 12 demandes par heure maximum.
   - Par adresse email : 4 demandes par 24 heures maximum.
   - Par tentative de connexion admin : 20 par 15 min par IP, 10 par 15 min par compte.
   - *Anonymisation* : La clé de limitation est hachée par HMAC (`scope:keyedHash(ip)`), aucune IP n'étant stockée en clair.
4. **Verrouillage automatique de compte admin** : Après 5 échecs consécutifs, le compte est verrouillé pour 15 minutes, et une entrée d'audit `auth.locked` est inscrite.

---

## 5. En-têtes de Sécurité HTTP (Headers)

Configurés dans [`next.config.ts`](file:///c:/Travaux_informatiques\Next.js\wedding_elisa_2026\next.config.ts) et appliqués à l'ensemble des requêtes :

- **Content-Security-Policy (CSP)** :
  `default-src 'self'; img-src 'self' data: blob:; font-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'`
- **X-Frame-Options** : `DENY` (protection totale contre le Clickjacking).
- **X-Content-Type-Options** : `nosniff` (interdit l'interprétation MIME malveillante).
- **Referrer-Policy** : `strict-origin-when-cross-origin`.
- **Permissions-Policy** : `camera=(), microphone=(), geolocation=(), payment=(), usb=()`.
- **Strict-Transport-Security (HSTS)** : `max-age=63072000; includeSubDomains; preload` (en production).
- **Protection de l'administration** : En-tête `X-Robots-Tag: noindex, nofollow` et `Cache-Control: no-store` sur toute route `/admin/*`.
