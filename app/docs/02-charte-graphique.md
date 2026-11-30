# 02 — Charte Graphique « La Mandorle »

> **Projet** : Mariage religieux d'Élisabeth Takoudjou & Habib Koko  
> **Date de l'événement** : Samedi 19 décembre 2026 · Lomé, Togo  
> **Direction artistique** : « La Mandorle » — Pureté, élégance sacrée et intemporelle  

---

## 1. Philosophie & Esprit de Marque

L'identité visuelle du mariage religieux d'Élisabeth & Habib a été pensée comme une célébration sacrée de l'union de deux âmes et de deux familles (**KOKO** et **TAKOUDJOU**).  
Elle rompt délibérément avec les artifices génériques (alliances en 3D dorée, colombes générées par IA, halos brillants ou fioritures surchargées) au profit d'un luxe discret, noble et solennel.

### Le concept de la Mandorle (*Vesica Piscis*)
La **mandorle** (du latin *mandorla*, amande) est une figure géométrique sacrée millénaire de l'art chrétien, formée par l'intersection rigoureuse de deux cercles égaux dont le centre de l'un repose sur la circonférence de l'autre.  
- **Sens spirituel** : deux vies distinctes qui s'unissent pour donner naissance à un espace sacré commun.  
- **Sens architectural** : évocation de l'arc brisé en ogive et des voûtes des cathédrales et églises chrétiennes, en résonance directe avec l'Église Rencontre Prophétique Internationale d'Avédji.  
- **Sens graphique** : la totalité des ornements botaniques, rosaces et arches du site dérive strictement de cette forme matricielle.

---

## 2. Le Logo & Le Monogramme

### 2.1. Anatomie du symbole
Le symbole officiel se compose de trois éléments imbriqués :
1. **Les deux cercles régulateurs** : rayon $R = 30$, centres en $x = 45$ et $x = 75$ (ViewBox `0 0 120 120`). Tracés avec un filet fin d'opacité 55 %.
2. **La mandorle centrale** : dessinée par deux arcs de cercle reliant les sommets $(60, 34.02)$ et $(60, 85.98)$. Elle est soulignée dans la teinte d'accentuation *Laiton* (`#80612C`) ou *Champagne* (`#D4BC8E`).
3. **Le monogramme E·H** : les initiales d'Élisabeth et Habib unies par une ligne directrice continue. Le bras médian horizontal du **E** s'étire et devient directement la traverse centrale du **H**.  
   *« Leurs deux lettres tiennent par le même trait. »*

```
     ╭─────╮   ╭─────╮
    │       ╲ ╱       │
    │        ╳        │  <--- Mandorle sacrée (Vesica Piscis)
    │       ╱ ╲       │
     ╰─────╯   ╰─────╯
       [  E ─── H  ]      <--- Monogramme au trait continu
```

### 2.2. Variantes officielles
- **Horizontale** : Symbole (2.6em) + Filet séparateur vertical (1px) + Logotype en capitales espacées (*ÉLISABETH & HABIB*) + Date en surtitre (*19 · 12 · 2026*). Idéale pour le header web et les pieds de page d'emails.
- **Verticale / Centrée** : Symbole (4.5em) surplombant les noms et la date. Utilisée sur l'affiche officielle, les couvertures et le footer du site.
- **Compacte** : Symbole seul sans les cercles extérieurs (`viewBox="38 30 44 60"`), optimisé pour les icônes mobiles, le favicon et les petites tailles $\le 24\text{ px}$.

---

## 3. Système Typographique

Conformément au cahier des charges initial, **une seule et unique famille typographique est autorisée** sur l'ensemble de l'écosystème : **Poppins** (Google Fonts / SIL Open Font License).

### 3.1. Rôles et graisses retenues
Les fichiers de police sont auto-hébergés localement au format WOFF2 ultra-optimisé (sous-ensemble latin, $\approx 40\text{ Ko}$ au total) :
- `Poppins-Light` (300) : Grands titres d'affichage (*Display*), prénoms des mariés, expressions poétiques.
- `Poppins-LightItalic` (300 Italic) : Esperluette amoureuse (&), bénédictions et citations bibliques.
- `Poppins-Regular` (400) : Corps de texte courant, descriptions pratiques et articles de presse/programme.
- `Poppins-Medium` (500) : Surtitres (*Overlines*) en capitales espacées, libellés de boutons et intitulés d'en-têtes.
- `Poppins-SemiBold` (600) : Noms de famille, mises en avant critiques et chiffres clés du tableau de bord.

### 3.2. Échelle typographique
| Niveau | Balise / Classe | Graisse | Taille (Mobile → Desktop) | Interlettrage | Rôle |
|---|---|---|---|---|---|
| **Display** | `.display .h-section` | 300 | `clamp(2rem, 1.4rem + 2.6vw, 3.4rem)` | `-0.015em` | Titres majeurs et prénoms |
| **Surtitre** | `.overline` | 500 | `0.72rem` (11.5 px) | `0.28em` (espacé) | Majuscules laiton au-dessus des titres |
| **Chapô** | `.lead` | 300/400 | `clamp(1.02rem, 0.96rem + 0.3vw, 1.15rem)` | Normal | Paragraphes d'introduction |
| **Corps** | `.prose-body` | 400 | `1rem` (16 px) | Normal | Lisibilité optimale sur mobile |
| **Mentions** | `.field-hint` | 400 | `0.80rem` (12.8 px) | Normal | Notes d'orientation et aides |

---

## 4. Palette Chromatique

La palette s'inspire du ciel nocturne de Lomé, de la solennité liturgique et de la tendresse du couple.

| Jeton CSS | Nom officiel | Hexadécimal | RVB | Rôle & Recommandations |
|---|---|---|---|---|
| `--color-nuit` | **Nuit de Lomé** | `#121B33` | 18, 27, 51 | Couleur sombre dominante : bandeaux nobles, typographie principale sur fond ivoire, contraste absolu. |
| `--color-ceremonie` | **Bleu cérémonie** | `#24355F` | 36, 53, 95 | Couleur secondaire noble : états actifs des boutons, liens d'action, rameaux botaniques. |
| `--color-ivoire` | **Ivoire** | `#F6F1E7` | 246, 241, 231 | Fond d'écran dominant de toutes les pages. Repose la vue et confère une atmosphère de papier précieux. |
| `--color-porcelaine` | **Porcelaine** | `#FCFAF5` | 252, 250, 245 | Surfaces interactives : cartes, formulaires, carte d'invitation et modales. |
| `--color-champagne` | **Champagne** | `#D4BC8E` | 212, 188, 142 | Accentuation décorative : filets fins (1px), rosaces, bordures d'arches. *Jamais pour du texte sur fond clair.* |
| `--color-laiton` | **Laiton** | `#80612C` | 128, 97, 44 | Accentuation typographique : surtitres en capitales, libellés contrastés sur fond clair (ratio WCAG AA $\ge 4.5:1$). |
| `--color-rose` | **Rose poudré** | `#E8CBC2` | 232, 203, 194 | Teinte d'émotion et de tendresse, écho direct à la tenue d'Élisabeth. Sélection de texte et touches feutrées. |
| `--color-pierre` | **Pierre** | `#5E5A54` | 94, 90, 84 | Textes d'accompagnement, mentions légales, dates grises et légendes. |
| `--color-ligne` | **Ligne** | `#E3D9C6` | 227, 217, 198 | Bordures structurelles et séparateurs de tableaux. |

---

## 5. Ornements & Règles de Composition

1. **Rameau végétal (`Sprig`)** :  
   Tige souple en courbe de Bézier cubique ponctuée de feuilles-mandorles alternées et d'une fleur terminale à cinq pétales en mandorle.  
   *Règle d'or* : toujours positionné en lisière de section ou d'affiche, rogné par le bord de fuite, jamais en superposition sous un paragraphe de texte pour préserver une lisibilité absolue.
2. **Rosace décorative (`Rosette`)** :  
   Étoile à cinq mandorles avec cœur perlé, utilisée comme séparateur discret sous les titres de section.
3. **Découpes en arche (`ArchClip`)** :  
   Les photographies principales sont serties dans une arche ogivale pure inspirée de l'architecture d'Avédji, bordée d'un filet champagne non redimensionné (*vector-effect: non-scaling-stroke*).
4. **Interdictions formelles** :
   - Aucun dégradé métallisé or ou argent.
   - Aucun effet de flou néon (*glow*), halo ou ombre portée exagérée.
   - Aucun effet de verre dépoli (*glassmorphism*) surchargé.
   - Aucune animation permanente en boucle (tout mouvement doit être sobre et s'éteindre gracieusement).
