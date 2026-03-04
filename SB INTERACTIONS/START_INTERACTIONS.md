# WORKFLOW - Création des Interactions Personnages

---

## Vue d'ensemble — Pipeline unifié par paire

```
        NOUVELLE PAIRE SÉLECTIONNÉE
                   ↓
┌─────────────────────────────────────────┐
│  PHASE -1 : ENRICHISSEMENT (si besoin)  │
│  → Vérifier si les 2 persos ont leur   │
│    fiche ENRICHI_*.md                   │
│  → Si NON : lancer WORKFLOW_ENRICHI.md  │
│  → Si OUI : passer à Phase 0           │
│  → Créer les FICHE_VERITE_*.md vides   │
└─────────────────────────────────────────┘
                   ↓
    Pré-requis : ENRICHI + FICHE_VERITE existent
                   ↓
┌─────────────────────────────────────────┐
│  PHASE 0 : PRÉPARATION TRANS-PALIERS    │
│  → Le Narratif + Le Mécanique           │
│  → ⛔ Consulter Fiches Vérité           │
│  → ⛔ Consulter Matrice Inter-Paires    │
│  → Identifier les éléments narratifs    │
│  → Définir leur progression P0→P3       │
│  → Définir les arcs de tension          │
│  → Une seule fois par paire             │
└─────────────────────────────────────────┘
                   ↓
    Livrable : SUIVI_GLOBAL.md mis à jour
                   ↓
═══════════════════════════════════════════
   RÉPÉTER POUR CHAQUE NIVEAU (0, 1, 2, 3)
═══════════════════════════════════════════
                   ↓
┌─────────────────────────────────────────┐
│  PHASE 1 : CONCEPTUALISATION            │
│  → Le Narratif + Le Mécanique           │
│  → ⛔ Consulter Fiches Vérité           │
│  → Consulter SUIVI_[Paire].md           │
│  → Définir les 6 interactions           │
│  → Lister les révélations prévues       │
└─────────────────────────────────────────┘
                   ↓
    Livrable : BRIEF_[Paire]_N[niveau].md
    (auto-suffisant pour le Conteur)
                   ↓
          ⚡ VIDER LE CONTEXTE ⚡
                   ↓
┌─────────────────────────────────────────┐
│  PHASE 2 : ÉCRITURE                     │
│  → Le Conteur écrit les interactions    │
│  → Lit UNIQUEMENT le brief              │
│    (règles intégrées dans le brief)     │
└─────────────────────────────────────────┘
                   ↓
    Livrable : INTERACTIONS_[Paire]_N[niveau].md
                   ↓
┌─────────────────────────────────────────┐
│  PHASE 3 : VALIDATION                   │
│  → Checklists (cohérence, équilibre,    │
│    mécaniques)                           │
│  → Mettre à jour SUIVI_GLOBAL.md        │
│  → ⛔ Mettre à jour Fiches Vérité      │
│  → ⛔ Mettre à jour Matrice Inter-Paires│
└─────────────────────────────────────────┘
                   ↓
    Livrable : Fichier corrigé + validé
                   ↓
┌─────────────────────────────────────────┐
│  PHASE 3.5 : RÉTROSPECTIVE             │
│  → Qu'a-t-on appris en écrivant ?      │
│  → Quelles dynamiques amplifier ?      │
│  → Quels ajustements pour N+1 ?        │
│  → Notes qualitatives dans SUIVI       │
└─────────────────────────────────────────┘
                   ↓
    Livrable : Notes rétrospective dans SUIVI
                   ↓
═══════════════════════════════════════════
```

---

## ⛔ CONTRÔLE D'INTÉGRITÉ DES FICHIERS

> **RÈGLE ABSOLUE** : Le SUIVI ne fait pas foi. Seule l'**existence physique des fichiers** compte.
> Avant chaque transition de phase, vérifier que les livrables attendus **existent réellement** dans les dossiers.
> Un fichier marqué "validé" dans le SUIVI mais absent du disque = **anomalie bloquante**.

### Protocole de vérification

**À chaque entrée de phase**, le LLM DOIT vérifier l'existence des fichiers pré-requis (via `Glob` ou `ls`) **avant** de commencer le travail. Si un fichier manque → **STOP**, signaler à l'auteur.

| Entrée de phase | Fichiers à vérifier (existence physique) |
|-----------------|------------------------------------------|
| Phase 0 | `PERSONNAGES/ENRICHI_[A].md`, `GAMEPLAY_[A].md`, `ENRICHI_[B].md`, `GAMEPLAY_[B].md`, `FICHE_VERITE_[A].md`, `FICHE_VERITE_[B].md` |
| Phase 1 | `SUIVI/SUIVI_[Paire].md` + (si N1+) `INTERACTIONS/INTERACTIONS_[Paire]_N[x-1]_[PersoA].md` et `…_[PersoB].md` |
| Phase 2 | `BRIEFS/BRIEF_[Paire]_N[x]_[PersoActif].md` |
| Phase 3 | `INTERACTIONS/INTERACTIONS_[Paire]_N[x]_[PersoActif].md` |
| Phase 3.5 | `INTERACTIONS/INTERACTIONS_[Paire]_N[x]_[PersoActif].md` (marqué VALIDÉ) |
| Phase 1 N+1 | **TOUS** les livrables du niveau N : 2 briefs + 2 fichiers interactions + SUIVI à jour |

### Anomalies → Actions

| Situation | Action |
|-----------|--------|
| Fichier manquant alors que le SUIVI dit "validé" | ⛔ **STOP** — Signaler l'incohérence à l'auteur. Ne PAS avancer. |
| SUIVI dit "non fait" mais fichier existe | Vérifier le contenu, proposer la mise à jour du SUIVI. |
| Fichier existe mais vide ou corrompu | Traiter comme manquant. |

---

## Volume de production

| Élément | Quantité |
|---------|----------|
| Paires totales | 8 |
| Niveaux par paire | 4 (0, 1, 2, 3) |
| Interactions par niveau par personnage actif | 6 |
| Personnages actifs par paire | 2 |
| **Interactions par niveau** | **12** |
| **Interactions par paire** | **48** |
| **TOTAL PROJET** | **384 interactions** |

### ⚠️ RÈGLE : 1 Brief = 6 Interactions = 1 Personnage Actif

Chaque brief couvre **UN personnage actif** pour **UN niveau**.

Pour une paire complète à un niveau donné, il faut donc **2 briefs** :
- `BRIEF_MARIE_VIRGIL_N0_MARIE.md` (Marie active, 6 interactions)
- `BRIEF_MARIE_VIRGIL_N0_VIRGIL.md` (Virgil actif, 6 interactions)

Cette séparation garantit que chaque personnage actif a sa propre progression narrative cohérente.

---

## Les 8 paires

| Paire | Type | Perso A | Perso B |
|-------|------|---------|---------|
| 1 | Amour | Chuck | Eunji |
| 2 | Amour | Chandra | Rodrigue |
| 3 | Amitié | Farah | Jenny |
| 4 | Amitié | Marie | Virgil |
| 5 | Rivalité | Eunji | Marie |
| 6 | Rivalité | Chandra | Jenny |
| 7 | Rivalité | Chuck | Farah |
| 8 | Haine | Rodrigue | Virgil |

---

## Les 2 personas de conceptualisation

> **2 angles distincts sont plus efficaces que 5 rôles dilués.**
> En pratique, c'est le même LLM — ces personas structurent l'ANALYSE, pas l'écriture.

| Persona | Angle | Ce qu'il couvre |
|---------|-------|-----------------|
| **Le Narratif** | Scènes, émotions, écriture, style | Lieux, arcs, fils rouges, émotions, variété, identification, cohérence lore |
| **Le Mécanique** | Ressources, quotas, équilibre, dilemmes | Dilemmes, effets, tensions, péripéties, rejouabilité, équilibre |

Un troisième rôle, **Le Conteur**, intervient uniquement en Phase 2 (écriture). Il ne charge que le brief.

---

## ⚠️ RÈGLES FONDAMENTALES : LA FAILLE

**La Faille projette UNIQUEMENT dans le passé ou le futur. JAMAIS dans le présent.**

- **PASSÉ** : Tout passé, pas seulement celui des personnages.
  - *Personnel* : Souvenirs, traumas, jeunesse, lieux liés à l'histoire du personnage
  - *Historique / Aventure* : N'importe quelle époque réelle (Tchernobyl, cavalerie napoléonienne, navire en perdition, expédition en montagne enneigée, tranchées, temple antique, etc.)
- **FUTUR** : Aventures variées dans la mégastructure alien et au-delà.
  - Faune hostile (vers des sables géant, créatures alien), troc avec des voyageurs aqualins, ruines technologiques, tempêtes d'énergie, territoires inconnus, etc.

Le présent n'existe pas dans la Faille. Cette règle est ABSOLUE et non-négociable.

### Composition d'un palier (6 interactions)

| Type | Quantité | Rôle narratif |
|------|----------|---------------|
| **Icarus** | 1 | Fil conducteur. Progression N0→N3 : intérieur → extérieur |
| **Personnelle** | 2 | Révélations liées aux personnages (passé perso, traits, relations) |
| **Palpitante** | 3 | Aventures variées (passé historique ou futur mégastructure) |

### Ratio époques

**50% Passé / 50% Futur** → 3 interactions PASSÉ + 3 interactions FUTUR par palier.

La répartition entre les types (Icarus, Personnelle, Palpitante) est libre. Par exemple : l'interaction Icarus peut être Passé ou Futur selon le palier.
- **Icarus Passé** : Flashback du crash ou d'un moment à bord avant l'impact (revivre l'événement avec sa conscience actuelle)
- **Icarus Futur** : L'épave dans le futur — plus dégradée, envahie par la mégastructure, la faune, la végétation alien

### Progression Icarus (fil conducteur N0→N3)

| Palier | Zone Icarus | Ambiance |
|--------|-------------|----------|
| N0 | Intérieur (entrailles, zones techniques, cargo) | Confinement, urgence post-crash |
| N1 | Zones intermédiaires (hangars, accès, seuils) | Transition, exploration |
| N2 | Périphérie (coques, passerelles, frontière int/ext) | Ouverture progressive |
| N3 | Extérieur (autour de l'épave, monde ouvert) | Libération, horizon |

**Règle** : 1 seule interaction Icarus par palier. Pas de doublon.

### Alternance narrative

Alterner entre aventures palpitantes (action, découverte, survie) et aventures personnelles (révélation, introspection, lien). Le rythme doit respirer : pas 3 palpitantes d'affilée, pas 2 personnelles consécutives.

### Transport des corps — Règle d'or

**Les personnages ont le corps de l'époque visitée** (plus jeune dans le passé, plus vieux dans le futur), mais gardent leur **conscience et mémoire actuelles**.

- Leur corps s'adapte à l'époque (âge, apparence physique de cette période)
- Leur esprit reste celui du présent (souvenirs, connaissances, émotions actuelles)
- Ils ne prennent JAMAIS la place d'un "eux" de cette époque
- Ils peuvent se voir eux-mêmes (à un autre âge) comme des personnes distinctes

### Stabilité de la Faille — Phénomène scientifique

**La Stabilité est un état PHYSIQUE, pas émotionnel.** Si la Stabilité varie, il doit y avoir un événement PHYSIQUE lié à la Faille dans la narration (portail qui s'ouvre/ferme, Faille qui s'étend, anomalie visible).

### Le Crash de l'Icarus

Événement traumatique partagé par tout l'équipage → voir `BIBLE/BIBLE_ICARUS_CRASH.md` pour les détails.

---

## ⚠️ DÉFINITIONS DES RESSOURCES (STRICTES)

> **Source de vérité unique** : `TEMPLATE_INTERACTION.md` §Définitions des ressources.
> Les 5 ressources : **Matériel** (objets physiques), **Équipage** (membres VIVANTS), **Stabilité** (état PHYSIQUE de la Faille), **Relation** (lien entre les 2 personnages), **PV** (points de vie du perso actif).
> Consulter `TEMPLATE_INTERACTION.md` pour les définitions complètes.

---

## ⚠️ RÈGLE DES DILEMMES : DEUX ACTIONS OBLIGATOIRES

**Un dilemme = deux ACTIONS différentes. Jamais "agir vs ne pas agir".**

| ❌ INTERDIT | ✅ OBLIGATOIRE |
|-------------|----------------|
| Parler vs Se taire | Question directe vs Aborder autrement |
| Aider vs Ne pas aider | Aider ainsi vs Aider autrement |
| Agir vs Attendre | Agir maintenant vs Préparer d'abord |

**Quota** : Maximum 1 silence sur 6 interactions. Détails dans `TEMPLATE_INTERACTION.md`.

---

## PHASE -1 : ENRICHISSEMENT (si nécessaire)

> **Pré-requis obligatoire** : Les deux personnages de la paire doivent avoir leur portrait + fiche gameplay ET leur Fiche Vérité avant de commencer.

**Responsable** : L'Auteur

**Vérification** :
- [ ] `PERSONNAGES/ENRICHI_[PersoA].md` existe ? (portrait)
- [ ] `PERSONNAGES/GAMEPLAY_[PersoA].md` existe ? (fiche gameplay)
- [ ] `PERSONNAGES/ENRICHI_[PersoB].md` existe ? (portrait)
- [ ] `PERSONNAGES/GAMEPLAY_[PersoB].md` existe ? (fiche gameplay)
- [ ] `PERSONNAGES/FICHE_VERITE_[PersoA].md` existe ?
- [ ] `PERSONNAGES/FICHE_VERITE_[PersoB].md` existe ?

**Si un portrait ou une fiche gameplay manque** → Lancer le workflow `WORKFLOW_ENRICHISSEMENT.md` pour ce personnage.

**Si une Fiche Vérité manque** → Créer à partir de `PERSONNAGES/TEMPLATE_FICHE_VERITE.md` (vide, à remplir au fur et à mesure).

**Avantage** : On n'a PAS besoin d'enrichir les 8 personnages avant de commencer. On enrichit les 2 personnages d'une paire, puis on produit leurs interactions immédiatement.

---

## PHASE 0 : PRÉPARATION TRANS-PALIERS

> ⚠️ **OBLIGATOIRE** avant de commencer la Phase 1 d'une nouvelle paire.

**Objectif** : Définir les éléments narratifs qui évolueront à travers les 4 paliers de relation.

**Participants** : Le Narratif + Le Mécanique

**Fichiers à lire** :
1. `SUIVI/SUIVI_[Paire].md` - Consulter les éléments déjà utilisés (créer si nouvelle paire)
2. Fiches enrichies des deux personnages de la paire
3. ⛔ `PERSONNAGES/FICHE_VERITE_[PersoA].md` - Ce qui est déjà révélé dans d'autres paires
4. ⛔ `PERSONNAGES/FICHE_VERITE_[PersoB].md` - Ce qui est déjà révélé dans d'autres paires
5. ⛔ `SUIVI_GLOBAL.md` section "Matrice de Cohérence Inter-Paires"

### Étape 0.1 : Identification des éléments

Les 2 personas identifient ensemble les éléments exploitables :
- Traumas (`TRAU_`)
- Secrets (`SECR_`)
- Croyances (`CROY_`)
- Passé (`PASS_`)
- Relations (`RELA_`)
- Aspirations (`ASPI_`)
- Peurs (`PEUR_`)
- Plaisirs (`PLAI_`)
- Déplaisirs (`DEPL_`)
- Traits (`TRAI_`)
- Lore (`LORE_`)

**Question clé** : "Qu'est-ce qu'il peut être intéressant de faire avec cette paire de personnages ?"

### Étape 0.2 : Définition de la progression

Pour chaque élément retenu, définir son traitement par palier :

| Palier | Traitement |
|--------|------------|
| 0 | Absent |
| 1 | Effleuré (vague allusion, le joueur devine) |
| 2 | Abordé (discussion directe) |
| 3 | Révélé (confrontation totale) |

### Étape 0.3 : Matrice de traitement

Définir comment chaque personnage aborde l'élément quand il est actif :

| Élément | [Perso A] actif | [Perso B] actif |
|---------|-----------------|-----------------|
| `TRAU_X` | Évoque brièvement | Questionne avec tact |

**Règle d'or** : Jamais de redondance. Les deux perspectives doivent être complémentaires.

### Étape 0.4 : Arcs de tension (Le Mécanique)

Le Mécanique définit les **arcs de tension trans-paliers** :

- Quelles tensions émergent à chaque palier ?
- Quels types de péripéties pour cette paire ?
- Quelle escalade dramatique de P0 à P3 ?

### Livrable

Créer/remplir `SUIVI/SUIVI_[Paire].md` :
- Section "Éléments trans-paliers définis"
- "Matrice de traitement"
- "Arcs de tension" (nouveau)

---

## PHASE 1 : CONCEPTUALISATION

> ⚠️ **VIDER LE CONTEXTE** — Commencer une **nouvelle session** (nouveau chat). Ne pas réutiliser la session de Phase 0 ou d'une Phase 1 précédente.

**Objectif** : Définir les 6 interactions d'un niveau avant d'écrire

**Participants** : Le Narratif + Le Mécanique

### ⛔ Contrôle d'intégrité — Entrée Phase 1

> **BLOQUANT** : Vérifier l'existence physique des fichiers AVANT de commencer.

- [ ] `SUIVI/SUIVI_[Paire].md` existe ?
- [ ] (Si N1+) `INTERACTIONS/INTERACTIONS_[Paire]_N[x-1]_[PersoA].md` existe ?
- [ ] (Si N1+) `INTERACTIONS/INTERACTIONS_[Paire]_N[x-1]_[PersoB].md` existe ?
- [ ] (Si N1+) `BRIEFS/BRIEF_[Paire]_N[x-1]_[PersoA].md` existe ?
- [ ] (Si N1+) `BRIEFS/BRIEF_[Paire]_N[x-1]_[PersoB].md` existe ?

**Si un fichier du niveau précédent manque → STOP. Signaler l'anomalie.**

**Fichiers à lire EN PREMIER** :
1. `TEMPLATE_INTERACTION.md` - ⚠️ **OBLIGATOIRE** - Structure à respecter pour chaque interaction
2. `SUIVI/SUIVI_[Paire].md` - Les éléments trans-paliers définis pour cette paire
3. `STYLE_ECRITURE.md` - Le style à respecter pour toute l'écriture
4. `PERSONAS/CONCEPTUALISATION_NARRATIF.md` - Scènes, Faille, émotions (Le Narratif)
5. `PERSONAS/CONCEPTUALISATION_ARCHITECTE.md` - Mécaniques, tensions, péripéties (Le Mécanique)
6. `NIVEAUX_RELATION.md` - Contraintes du niveau (ton, effets, intensité)
7. `BANQUE_LIEUX.md` - Inspiration lieux par personnage + atmosphères transversales
8. `BANQUE_PERIPETIES.md` - Réserve de péripéties et variations
9. `BIBLE/BIBLE_ICARUS_CRASH.md` - Détails du crash (si interactions en flashback crash)
10. Fiches enrichies des personnages concernés

### Étape 1.1 : Le Narratif

Le Narratif propose la structure narrative et émotionnelle :

- **Lieux de Faille** pour chaque interaction (liés à l'histoire du personnage actif)
- **Fils rouges** et leur intensité sur le niveau
- **Arcs narratifs** : progression des 6 interactions
- **Scènes clés** : moments forts à placer
- **Connexions** avec le lore et autres personnages
- **Émotion cible** pour chaque interaction
- **Variété émotionnelle** sur l'ensemble du niveau
- **Identification** : ce qui parle au joueur
- **Moments de grâce** : où placer les pics émotionnels

**Format de proposition :**
```
| # | Lieu de Faille | Fil rouge | Arc/Progression | Émotion cible | Pic émotionnel ? |
|---|----------------|-----------|-----------------|---------------|------------------|
| 1 | [lieu] | [thème - intensité] | [position dans l'arc] | [émotion] | Oui/Non |
```

### Étape 1.2 : Le Mécanique

Le Mécanique définit les dilemmes, les tensions et les péripéties :

**Volet Mécanique :**
- **Dilemme** pour chaque interaction (résumé des 2 choix)
- **⚠️ DEUX ACTIONS OBLIGATOIRES** : pas de "agir vs ne pas agir" (voir règle silences)
- **Effets ressources** prévus (Stabilité, Matériel, Équipage, Relation, PV)
- **Variété gameplay** : types de choix différents
- **Déclencheurs** exploités (boutons rouges/verts des personnages)

**Volet Dramatique :**
- **Élément perturbateur** pour chaque interaction (ce qui change la donne)
- **Archétype de péripétie** (Découverte / Dilemme / Échec / Phrase / Témoin / Interruption / Retournement)
- **3 tensions** : situationnelle, relationnelle, interne
- **Coût de chaque choix** (ce qu'on perd, ce qu'on risque)
- **Moment "oh non"** : le point où le joueur réalise que ça va être compliqué

**Format de contribution :**
```
| # | Dilemme | Effets A / Effets B | Élément perturbateur | Archétype | Tensions | Moment "oh non" |
|---|---------|---------------------|---------------------|-----------|----------|-----------------|
| 1 | [A vs B] | [effets] | [ce qui change] | [type] | S/R/I | [le moment] |
```

### Étape 1.3 : Consolidation

Synthèse des 2 contributions en tableau unifié.

**Livrable** : `BRIEFS/BRIEF_[Paire]_N[niveau].md`

**Validation auteur** avant passage à la Phase 2.

---

## PHASE 2 : ÉCRITURE

> ⚠️ **VIDER LE CONTEXTE** — Commencer une **nouvelle session** (nouveau chat). Le Conteur démarre sans historique. Le brief doit être autonome et complet.

**Objectif** : Écrire les 6 interactions à partir du brief validé

**Participant** : Le Conteur

### ⛔ Contrôle d'intégrité — Entrée Phase 2

> **BLOQUANT** : Vérifier l'existence physique du brief AVANT de commencer l'écriture.

- [ ] `BRIEFS/BRIEF_[Paire]_N[x]_[PersoActif].md` existe **physiquement** ?
- [ ] Le fichier n'est pas vide (contient le tableau des 6 interactions) ?

**Si le brief n'existe pas → STOP. La Phase 1 n'a pas produit son livrable.**

### ⛔ Checklist d'entrée Phase 2 (AVANT de passer le brief au Conteur)

> Le brief doit être **auto-suffisant**. Vérifier que rien ne manque.

- [ ] Résumé du personnage actif rempli (identité, voix, boutons)
- [ ] Résumé du personnage passif rempli (identité, rôle, répliques)
- [ ] Tableau des 6 interactions complet (titre, lieu, époque, émotion, dilemme, effets)
- [ ] Détail par interaction rempli pour les 6 (pitch, effets, tensions)
- [ ] Récapitulatif ressources calculé (totaux, multi-ressources)
- [ ] Fermeture vérifiée (taux conforme au niveau)
- [ ] Composition du palier vérifiée (1 Icarus + 2 Personnelles + 3 Palpitantes)
- [ ] Ratio époques vérifié (50% Passé / 50% Futur → 3P + 3F)
- [ ] Icarus : 1 seule apparition, zone conforme au palier
- [ ] Conditionnels hérités renseignés (si N1+)
- [ ] Consignes spécifiques au niveau rédigées
- [ ] Validation Narratif + Mécanique + Auteur cochée

**Si UN critère manque → le brief ne passe PAS en Phase 2.**

### Contexte minimal requis

> ⚠️ **Le brief est AUTO-SUFFISANT.** Il contient toutes les règles d'écriture, les définitions de ressources, les contraintes de style et les informations personnages nécessaires.

Le Conteur charge **uniquement** :
1. **`BRIEFS/BRIEF_[Paire]_N[niveau]_[PersoActif].md`** - Le brief à suivre (contient TOUTES les règles)
2. **`GABARIT_INTERACTION.md`** - Structure exacte du fichier à produire (gabarit de sortie uniquement)

Le Conteur n'a PAS besoin de charger STYLE_ECRITURE.md, NIVEAUX_RELATION.md ou les fiches enrichies — tout est condensé dans le brief.

### Processus

Pour chaque interaction du brief :
1. Lire la ligne du tableau (lieu, émotion, dilemme, effets)
2. Écrire les 4-6 narrations (max 300 car.)
3. Formuler les 2 choix
4. Écrire les 2 conséquences (max 500 car.)
5. Renseigner les effets ressources

### Livrable

Fichier unique : `INTERACTIONS/INTERACTIONS_[Paire]_N[niveau].md`

Contient les 6 interactions formatées selon le template.

---

## PHASE 3 : VALIDATION

**Objectif** : Vérifier la qualité avant livraison finale

**Participants** : Le Narratif + Le Mécanique (via checklists)

### ⛔ Contrôle d'intégrité — Entrée Phase 3

> **BLOQUANT** : Vérifier l'existence physique du fichier d'interactions AVANT de valider.

- [ ] `INTERACTIONS/INTERACTIONS_[Paire]_N[x]_[PersoActif].md` existe **physiquement** ?
- [ ] Le fichier contient bien 6 interactions complètes (pas un fichier vide/partiel) ?
- [ ] Le brief source existe toujours : `BRIEFS/BRIEF_[Paire]_N[x]_[PersoActif].md` ?

**Si le fichier d'interactions n'existe pas → STOP. La Phase 2 n'a pas produit son livrable.**

> **Checklist maître** : Les checklists ci-dessous sont la **source de vérité unique** pour la validation Phase 3.
> Elles intègrent les critères bloquants de `TEMPLATE_INTERACTION.md` et `STYLE_ECRITURE.md`.
> Ces deux fichiers restent disponibles comme **référence détaillée** (exemples, justifications, palette de gestes) mais ne contiennent pas de critères supplémentaires à vérifier.

### Checklist Narrative

- [ ] Personnage actif "in character" (voix, vocabulaire, tics)
- [ ] Personnage passif "in character" (cohérence avec fiches enrichies)
- [ ] Époque = PASSÉ ou FUTUR (jamais PRÉSENT)
- [ ] Sujets interdits du niveau NON mentionnés
- [ ] Références aux tiers respectent les règles (2-3 max par niveau)
- [ ] Limites de caractères respectées (Narrations ≤300, Conséquences ≤500, Choix ≤60)
- [ ] Cohérence lore (pas de contradiction avec la Bible)
- [ ] Variété émotionnelle (pas 2 interactions au même ton consécutives)
- [ ] Sensorialité (≥3 sens par interaction)
- [ ] Dialogues vivants (le passif parle, l'actif est dans la scène)
- [ ] Pas de méta-narration
- [ ] **⛔ Pas de tirets incisifs** ("—") dans narrations ni conséquences
- [ ] **⛔ Émotions du passif = corps uniquement** (pas "il ressent", "quelque chose en lui" — seuls ses gestes sont visibles)
- [ ] **⛔ Dialogues en blocs séparés** (répliques entre guillemets dans un bloc à part, pas mélangées au flux narratif)
- [ ] **Transport des corps** respecté (corps de l'époque visitée, mémoire/conscience actuelles)
- [ ] **Rupture de registre** : si présente, vérifier rare (1x max) + justifiée (contexte émotionnel extrême) + signalée par le corps
- [ ] **Conséquences complètes** : action + réaction du passif + impact visible + image de fin

### Checklist Mécanique

- [ ] **Quotas ressources respectés** (selon tableau du niveau)
- [ ] **Amplitudes respectées** (distribution 2 Neutre + 2 Faible + 2 Fort, plages conformes au niveau : N0=±2, N1=±3, N2=±4, N3=±5)
- [ ] **Échelles propres** : Relation et PV dans leurs limites par niveau
- [ ] Multi-ressources (≥50% des choix affectent 2+ ressources)
- [ ] Choix équilibrés (pas de "bon" choix évident, non-manichéens)
- [ ] **⚠️ Deux ACTIONS par dilemme** (pas de silence/inaction comme choix)
- [ ] **⚠️ Maximum 1 silence sur 6** (quota strict ~17%)
- [ ] Dilemmes authentiques (test "Pourquoi choisir B ?" pour chaque)
- [ ] Enjeu clair pour le joueur, envie de voir l'autre branche
- [ ] Si Équipage varie : danger MORTEL visible dans la narration
- [ ] Si Stabilité varie : événement PHYSIQUE lié à la Faille (portail s'ouvre/ferme)
- [ ] Effets ressources LOGIQUES avec l'action décrite
- [ ] Variation de relation justifiée
- [ ] **Symétrie** : si un choix affecte N ressources, l'autre affecte ≥N−1

### Checklist Globale (sur les 6 interactions)

- [ ] **Composition du palier** : 1 Icarus + 2 Personnelles + 3 Palpitantes
- [ ] **Ratio époques respecté** : 50% Passé / 50% Futur (3P + 3F, jamais de présent)
- [ ] **Icarus** : 1 seule apparition, zone conforme au palier (N0=intérieur, N1=intermédiaire, N2=périphérie, N3=extérieur)
- [ ] **Taux de fermeture respecté** : N0=80%, N1=60%, N2=40%, N3=20%
- [ ] **Alternance narrative** : pas 3 palpitantes d'affilée, pas 2 personnelles consécutives
- [ ] Archétypes variés (≥3 différents sur 6 interactions, max 2 identiques)
- [ ] **Tracking péripéties** : Le Mécanique coche les archétypes/variations utilisés dans `BANQUE_PERIPETIES.md`
- [ ] Variété des lieux et des époques
- [ ] Totaux ressources équilibrés (gains ≈ pertes)
- [ ] Brief respecté (lieux, émotions, dilemmes, tensions)

### ⚠️ Qualité d'écriture (corriger — sépare une interaction plate d'une interaction vivante)

- [ ] **Textures/accidents** : ≥1 par interaction, ≥3 sur le niveau (détail intrus, comparaison décalée, micro-moment)
- [ ] **Tempo varié** : les narrations alternent dense et aéré (pas 4 blocs de même densité)
- [ ] **Test de présence** : ≥3 narrations sur 6 utilisent un langage corporel 2e personne ("te gifle", "tu sens", "tes mains") plutôt qu'une description de scène 3e personne ("la pièce est", "l'alarme retentit")
- [ ] **Variété sensorielle** : ≥4 sens différents utilisés sur les 6 interactions (pas vue+ouïe+toucher × 6)

### 💡 Recommandé (améliore la qualité — corriger si facile)

- [ ] **Respiration** : au moins 1 narration sur 4-6 ralentit le rythme (silence, regard, geste lent)
- [ ] **Accroche** : la dernière phrase de chaque narration appelle la suivante (tension, question, mouvement)
- [ ] **Longueur cible narrations** : 200-280 car. en moyenne (min 150, max 300)

### Corrections

Si problèmes détectés :
1. Lister les corrections nécessaires
2. Le Conteur corrige
3. Nouvelle validation

### ⛔ Mises à jour post-validation (BLOQUANT)

**Responsable** : L'Auteur

> **OBLIGATOIRE avant de passer au niveau suivant.**
> Si ces mises à jour ne sont pas faites, le niveau suivant est INTERDIT.

**Étape 1 : Fiches Vérité** (pour chaque personnage de la paire)

1. Ouvrir `PERSONNAGES/FICHE_VERITE_[Perso].md`
2. Ajouter dans "RÉVÉLATIONS CHRONOLOGIQUES" chaque élément révélé :
   - Quelle interaction ? (numéro + titre)
   - Que révèle-t-elle ? (trait, secret, trauma, passé)
   - Le personnage était actif ou passif ?
   - La révélation est-elle conditionnelle (dépend du choix A ou B) ?
3. Mettre à jour "CE QUI RESTE CACHÉ" — barrer ce qui a été révélé
4. Vérifier "INCOHÉRENCES À SURVEILLER" — ajouter tout conflit potentiel avec d'autres paires
5. Mettre la date de dernière mise à jour

**Étape 2 : Suivi par paire**

1. Ouvrir `SUIVI/SUIVI_[Paire].md`
2. Remplir le "Registre des interactions créées" pour ce palier :
   - Titres des 6 interactions
   - Éléments utilisés (avec leur code : `TRAU_`, `PASS_`, etc.)
   - Cocher la validation
3. Mettre à jour l'"Index global des éléments" si nouveaux éléments

**Validation** : Les deux Fiches Vérité ✅ + le Suivi par paire ✅ doivent être à jour avant toute Phase 1 du niveau suivant.

### Livrable final Phase 3

- Fichier validé : `INTERACTIONS/INTERACTIONS_[Paire]_N[niveau].md` (marqué VALIDÉ)
- `SUIVI_GLOBAL.md` mis à jour
- Fiches Vérité à jour

---

## PHASE 3.5 : RÉTROSPECTIVE

**Responsable** : Le Narratif + Le Mécanique (ensemble)

> **Après chaque niveau validé, AVANT de commencer le niveau suivant.**
> Objectif : Capitaliser sur les découvertes de l'écriture pour améliorer le niveau suivant.

### ⛔ Contrôle d'intégrité — Entrée Phase 3.5

> **BLOQUANT** : Vérifier que les fichiers validés existent encore.

- [ ] `INTERACTIONS/INTERACTIONS_[Paire]_N[x]_[PersoA].md` existe et marqué VALIDÉ ?
- [ ] `INTERACTIONS/INTERACTIONS_[Paire]_N[x]_[PersoB].md` existe et marqué VALIDÉ ?
- [ ] `BRIEFS/BRIEF_[Paire]_N[x]_[PersoA].md` existe ?
- [ ] `BRIEFS/BRIEF_[Paire]_N[x]_[PersoB].md` existe ?

**Si un fichier validé a disparu → STOP. Signaler l'anomalie avant de faire la rétrospective.**

### Questions obligatoires

Répondre dans `SUIVI/SUIVI_[Paire].md`, section "Rétrospectives" :

**1. Surprises d'écriture**
- Quelles répliques/dynamiques ont été meilleures que prévu ?
- Quels moments ont été plus difficiles à écrire que prévu ?
- Y a-t-il des interactions qui "sonnent faux" malgré la validation mécanique ?

**2. Découvertes sur les personnages**
- A-t-on découvert un trait non documenté pendant l'écriture ?
- Un bouton rouge/vert inattendu est-il apparu ?
- La voix du personnage a-t-elle évolué par rapport à la fiche enrichie ?

**3. Ajustements pour N+1**
- Quelles dynamiques méritent d'être amplifiées au niveau suivant ?
- Quelles dynamiques sont épuisées et doivent être renouvelées ?
- Le plan trans-paliers doit-il être ajusté ?
- Faut-il mettre à jour la fiche enrichie d'un personnage ?

**4. Moments clés (Phase 0)**
- Quels moments clés suggérés en Phase 0 ont été utilisés dans ce niveau ?
- Lesquels ont été reportés aux niveaux suivants ?
- Lesquels ont été abandonnés (et pourquoi) ?

**5. Cohérence**
- Y a-t-il des contradictions entre les branches A et B qui posent problème ?
- Les choix conditionnels créent-ils des situations impossibles au niveau suivant ?

### ⛔ Registre des conditionnels (BLOQUANT pour N+1)

> **OBLIGATOIRE** : Avant de passer au niveau suivant, lister TOUS les embranchements conditionnels du niveau terminé.

Pour chaque choix qui crée un état différent :

| Interaction | Choix | Ce que la branche A implique | Ce que la branche B implique | Impact sur N+1 |
|-------------|-------|------------------------------|------------------------------|----------------|
| #X - Titre | A/B | [état si A choisi] | [état si B choisi] | [Comment gérer au niveau suivant] |

**Stratégies de gestion en N+1** :
- **Mention neutre** : Écrire le N+1 de façon à ce que les deux branches restent valides (formulation vague)
- **Double traitement** : Deux variantes d'une narration selon le choix passé (si techniquement possible)
- **Ignoré** : L'information n'a pas d'impact sur N+1 (justifier pourquoi)

**Règle** : Si un élément est conditionnel (révélé uniquement en branche A), le N+1 ne peut PAS supposer que cet élément est connu. Il doit soit utiliser la mention neutre, soit prévoir les deux cas.

### Format des notes

```markdown
### Rétrospective N[X] — [Date]

**Surprises** : [texte libre, 3-5 points]
**Découvertes** : [texte libre, 2-3 points]
**Moments clés Phase 0** : [utilisés / reportés / abandonnés]
**Ajustements N+1** : [liste d'actions concrètes]
**Cohérence** : [OK / problèmes listés]
**Conditionnels hérités** : [tableau ci-dessus, rempli OBLIGATOIREMENT]
```

### Livrable

Notes ajoutées dans `SUIVI/SUIVI_[Paire].md` section "Rétrospectives".

> **→ Revenir à Phase 1 pour le niveau N+1.** La Phase 0 n'est PAS répétée (elle se fait une seule fois par paire).

---

## Structure des dossiers

```
SB INTERACTIONS/
├── START_INTERACTIONS.md         ← Ce fichier (workflow principal)
├── NIVEAUX_RELATION.md           ← Référence niveaux
├── TEMPLATE_INTERACTION.md       ← Règles mécaniques (Phase 1 + Phase 3)
├── GABARIT_INTERACTION.md        ← Gabarit de sortie (Phase 2 — Conteur)
├── TEMPLATE_BRIEF.md             ← Template brief
├── STYLE_ECRITURE.md             ← Guide de style
├── BANQUE_PERIPETIES.md          ← Réserve de péripéties variées
├── BANQUE_LIEUX.md               ← Lieux par personnage + par atmosphère
├── SUIVI_GLOBAL.md               ← Conventions, matrice inter-paires, index global
│
├── BIBLE/
│   └── BIBLE_ICARUS_CRASH.md     ← Chronologie et détails du crash
│
├── PERSONAS/
│   ├── CONCEPTUALISATION_NARRATIF.md    ← Scènes, Faille, émotions (Le Narratif)
│   ├── CONCEPTUALISATION_ARCHITECTE.md  ← Mécaniques, tensions, péripéties (Le Mécanique)
│   ├── ENRICHISSEMENT_NARRATIF.md       ← Enrichissement personnage (narration + empathie)
│   └── ENRICHISSEMENT_MECANIQUE.md      ← Enrichissement personnage (gameplay + dilemmes)
│
├── PERSONNAGES/
│   ├── ENRICHI_Virgil.md          ← Portrait humain (qui il est)
│   ├── GAMEPLAY_Virgil.md         ← Fiche gameplay (outils Conteur)
│   ├── ENRICHI_Marie.md           ← Portrait humain
│   ├── GAMEPLAY_Marie.md          ← Fiche gameplay
│   ├── FICHE_VERITE_Virgil.md     ← Ce qui est révélé/caché par paire
│   ├── FICHE_VERITE_Marie.md
│   └── ... (autres personnages)
│
├── SUIVI/
│   ├── SUIVI_INDEX.md            ← Vue d'ensemble de toutes les paires
│   ├── SUIVI_MARIE_VIRGIL.md     ← Éléments trans-paliers de cette paire
│   ├── SUIVI_CHUCK_EUNJI.md
│   └── ... (un fichier par paire)
│
├── BRIEFS/
│   ├── BRIEF_MARIE_VIRGIL_N0_MARIE.md   ← Marie active, niveau 0
│   ├── BRIEF_MARIE_VIRGIL_N0_VIRGIL.md  ← Virgil actif, niveau 0
│   └── ... (un par personnage actif par niveau)
│
└── INTERACTIONS/
    ├── INTERACTIONS_MARIE_VIRGIL_N0_MARIE.md
    ├── INTERACTIONS_MARIE_VIRGIL_N0_VIRGIL.md
    └── ... (un par personnage actif par niveau)
```

---

## Checklist de progression par paire

### Pré-requis (Phase -1)
- [ ] Personnage A enrichi (`ENRICHI_[A].md` + `GAMEPLAY_[A].md`)
- [ ] Personnage B enrichi (`ENRICHI_[B].md` + `GAMEPLAY_[B].md`)
- [ ] Fiche Vérité A créée (`FICHE_VERITE_[A].md`)
- [ ] Fiche Vérité B créée (`FICHE_VERITE_[B].md`)
- [ ] 🔍 **CHECK FICHIERS** : les 6 fichiers ci-dessus existent physiquement dans `PERSONNAGES/`

### Phase 0 — Trans-paliers (une seule fois par paire)
- [ ] 🔍 **CHECK FICHIERS Phase -1** : `ENRICHI_[A]`, `GAMEPLAY_[A]`, `ENRICHI_[B]`, `GAMEPLAY_[B]`, `FICHE_VERITE_[A]`, `FICHE_VERITE_[B]` existent ?
- [ ] ⛔ Fiches Vérité consultées
- [ ] ⛔ Matrice de Cohérence Inter-Paires consultée
- [ ] Éléments narratifs identifiés et progression P0→P3 définie
- [ ] SUIVI_GLOBAL.md mis à jour
- [ ] 🔍 **CHECK LIVRABLE** : `SUIVI/SUIVI_[Paire].md` existe et contient les sections trans-paliers ?

### Par niveau (répéter pour N0, N1, N2, N3)

**Phase 1 - Conceptualisation (×2 : un brief par personnage actif)**
- [ ] 🔍 **CHECK FICHIERS** : `SUIVI/SUIVI_[Paire].md` existe ?
- [ ] 🔍 **(Si N1+) CHECK N-1** : `INTERACTIONS_[Paire]_N[x-1]_[PersoA].md` et `…_[PersoB].md` existent ?
- [ ] ⛔ Fiches Vérité consultées
- [ ] Le Narratif : lieux, arcs, émotions, fils rouges, variété (6 interactions)
- [ ] Le Mécanique : dilemmes, effets, tensions, péripéties, quotas (6 interactions)
- [ ] Révélations prévues listées dans le brief
- [ ] Consolidation + **validation auteur**
- [ ] Brief créé : `BRIEF_[Paire]_N[x]_[PersoActif].md`
- [ ] 🔍 **CHECK LIVRABLE** : le fichier brief existe physiquement dans `BRIEFS/` ?

**Phase 2 - Écriture**
- [ ] 🔍 **CHECK FICHIERS** : `BRIEFS/BRIEF_[Paire]_N[x]_[PersoActif].md` existe et non vide ?
- [ ] Conteur écrit les 6 interactions (Perso A actif) — **uniquement le brief**
- [ ] Conteur écrit les 6 interactions (Perso B actif) — **uniquement le brief**
- [ ] Fichiers créés : `INTERACTIONS_[Paire]_N[x]_[PersoActif].md`
- [ ] 🔍 **CHECK LIVRABLE** : le fichier interactions existe physiquement dans `INTERACTIONS/` ?

**Phase 3 - Validation**
- [ ] 🔍 **CHECK FICHIERS** : `INTERACTIONS_[Paire]_N[x]_[PersoActif].md` existe et contient 6 interactions ?
- [ ] 🔍 **CHECK FICHIERS** : le brief source existe encore dans `BRIEFS/` ?
- [ ] Checklist narrative (cohérence, lore, style, émotions)
- [ ] Checklist mécanique (équilibre, rejouabilité, ressources, taux fermeture)
- [ ] Corrections appliquées
- [ ] ⛔ Fiche Vérité [Perso A] mise à jour (BLOQUANT)
- [ ] ⛔ Fiche Vérité [Perso B] mise à jour (BLOQUANT)
- [ ] ⛔ Matrice de Cohérence Inter-Paires mise à jour
- [ ] Fichier marqué VALIDÉ
- [ ] 🔍 **CHECK LIVRABLE** : fichier VALIDÉ existe physiquement dans `INTERACTIONS/` ?

**Phase 3.5 - Rétrospective**
- [ ] 🔍 **CHECK FICHIERS** : les 2 fichiers interactions VALIDÉS existent (`…_[PersoA].md` + `…_[PersoB].md`) ?
- [ ] 🔍 **CHECK FICHIERS** : les 2 briefs existent (`…_[PersoA].md` + `…_[PersoB].md`) ?
- [ ] Surprises d'écriture documentées
- [ ] Découvertes sur les personnages notées
- [ ] Ajustements pour N+1 listés
- [ ] Cohérence vérifiée
- [ ] Notes ajoutées dans SUIVI_[Paire].md

---

## Notes importantes

### Gestion du contexte

> ⚠️ **VIDER LE CONTEXTE** entre Phase 1 et Phase 2. La Phase 2 démarre avec une **nouvelle session sans historique**. Le brief doit être **autonome et complet**.

### Ordre de traitement suggéré

1. **Marie ↔ Virgil** (Amitié) — personnages enrichis
2. **Rodrigue ↔ Virgil** (Haine) — après enrichissement Rodrigue
3. Suivre l'ordre d'enrichissement des personnages
