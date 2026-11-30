# 05 — Guide de Gestion des Contenus & Photos HD

> **Guide pratique à destination du propriétaire (Calvin) et des administrateurs.**  
> Ce document explique comment actualiser les informations de la cérémonie, ajouter des photographies haute définition et faire évoluer le programme sans altérer l'intégrité du code source.

---

## 1. Remplacement des Photographies par les Originaux HD

Les photographies actuellement intégrées dans le site ont été traitées à partir des premiers fichiers transmis ($\approx 1\,000\text{ px}$ de côté).  
Elles sont d'une netteté parfaite sur smartphone, WhatsApp et écrans Retina, mais pour une impression physique professionnelle au format A4 à 300 dpi ($\approx 2\,480 \times 3\,508\text{ px}$), il conviendra de remplacer les fichiers sources par les clichés haute définition du photographe officiel.

### 1.1. Tableau des correspondances
Le script d'optimisation [`scripts/images.ts`](file:///c:/Travaux_informatiques/Next.js/wedding_elisa_2026/scripts/images.ts) mappe automatiquement les fichiers sources vers les ressources publiques optimisées :

| Rôle dans le projet | Fichier source dans `assets/images/` | Fichier généré dans `public/photos/` | Utilisation |
|---|---|---|---|
| **Photo principale** | `image_mariage_05.jpeg` | `couple-soiree.jpg` | Affiche officielle, carte d'invitation, Hero et Open Graph. |
| **Animation d'ouverture** | `image_mariage_03.jpeg` | `couple-coeur.jpg` | Animation d'introduction au centre de l'écran et galerie. |
| **Version Noir & Blanc** | *(Générée automatiquement)* | `couple-coeur-nb.jpg` | Dédicace fraternelle (page Contact) et phase 1 de l'ouverture. |
| **Portrait tendresse** | `image_mariage_04.jpeg` | `couple-tendresse.jpg` | Galerie photos et formats secondaires. |

### 1.2. Procédure de mise à jour en une seule commande
1. Déposer les nouveaux originaux HD dans le dossier `assets/images/` en conservant les noms correspondants (ou en adaptant le tableau `PHOTO_SOURCES` dans `scripts/images.ts`).
2. Exécuter dans votre terminal :
   ```bash
   npm run images
   ```
3. Le script effectue automatiquement :
   - La suppression des métadonnées privées (balises EXIF, coordonnées GPS du photographe).
   - Le recadrage colorimétrique mozjpeg à 90 % de qualité sans perte perceptible.
   - La génération automatique de la variante noir & blanc à contraste renforcé.
   - La régénération des icônes PNG vectorielles pour les clients email.

---

## 2. Modification des Textes & Informations de l'Événement

Toutes les informations factuelles sont centralisées dans [`lib/content/defaults.ts`](file:///c:/Travaux_informatiques/Next.js/wedding_elisa_2026/lib/content/defaults.ts) et modifiables soit directement dans ce fichier, soit depuis l'espace d'administration.

### 2.1. Données modifiables
- **Prénoms et noms des mariés** : `brideFirstName`, `brideLastName`, `groomFirstName`, `groomLastName`.
- **Intitulé de la célébration** : `ceremonyTitle` (par défaut : *Mariage religieux*).
- **Date & Heure officielles** : `date` (format standard `YYYY-MM-DD`, ex: `2026-12-19`) et `time` (format `HH:MM`, ex: `10:00`).
- **Lieu & Orientation** :
  - `venueName` : *Église Rencontre Prophétique Internationale*.
  - `venueDirections` : *Dans le von de la station April, au carrefour Limousine d'Avédji*.
  - `venueCity` : *Lomé, Togo*.
  - `mapsUrl` : Lien Google Maps précis (si vide, le site génère automatiquement un lien de recherche géolocalisé).
- **Bénédiction & Messages** :
  - `welcomeMessage` : *Votre présence nous fera honneur et joie.*
  - `blessing` : *Soyez richement bénis.*
- **Dédicace fraternelle de Calvin** :
  - Modifiable dans l'objet `dedication` (titre, message, signature, rôle).

---

## 3. Gestion du Programme des Célébrations

Le programme officiel comprend par défaut les trois étapes du mariage :

1. **Mariage civil** :
   - Date : 15 décembre 2026 à 08 h 30
   - Lieu : Mairie d'Adidogomé — Golfe 7 (*Dans le von de l'agence Ecobank*)
2. **Mariage coutumier** :
   - Date : 17 décembre 2026 à partir de 10 h 00
   - Lieu : Maison familiale, Avédji Limousine (*En face de l'Église Rencontre Prophétique*)
3. **Mariage religieux** :
   - Date : 19 décembre 2026 à 10 h 00
   - Lieu : Église Rencontre Prophétique Internationale (*Avédji Limousine*)

Pour ajouter ou modifier des étapes, ajuster la constante `DEFAULT_PROGRAM` dans [`lib/content/defaults.ts`](file:///c:/Travaux_informatiques/Next.js/wedding_elisa_2026/lib/content/defaults.ts) ou insérer de nouvelles lignes dans la table `program_items`.

---

## 4. Re-génération du PDF Officiel de l'Affiche

Dès qu'une modification de texte ou de photo d'affiche est effectuée, vous pouvez regénérer l'affiche numérique haute résolution et le PDF d'impression vectoriel :

```bash
# 1. Démarrer le serveur de développement dans un terminal
npm run dev

# 2. Dans un second terminal, lancer la génération Playwright
npm run poster:render
```

Le script génère :
- `private/invitation.pdf` : Document vectoriel A5 avec fond perdu, polices Poppins incorporées, prêt pour distribution par email et téléchargement invité.
- `public/brand/affiche-1080x1350.png` : Rendu haute définition au format officiel 4:5 adapté pour les partages WhatsApp et les réseaux sociaux.
