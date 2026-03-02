# Système de Ressources - Space Blight

**Document de référence pour la gestion des ressources et effets dans les chapitres**
**Basé sur SFD V5 (19/01/2026)**

---

## Table des matières

1. [Ressources de jeu](#1-ressources-de-jeu)
2. [Effets disponibles](#2-effets-disponibles)
3. [Système de difficulté par chemin](#3-système-de-difficulté-par-chemin)
4. [Répartition des effets](#4-répartition-des-effets)
5. [Exemples de calcul](#5-exemples-de-calcul)

---

## 1. Ressources de jeu

### 1.1 Liste des ressources (SFD V5)

| Ressource | Type | Description | Défaite si... |
|-----------|------|-------------|---------------|
| **Matériel** | Entier positif | Quantité de matériel disponible | Tombe à 0 |
| **Équipage** | Entier positif | Membres d'équipage encore en vie | Tombe à 0 |
| **Stabilité de la Faille** | Entier positif | Stabilité de la Faille cosmique | Tombe à 0 |
| **PV** | Entier | Points de vie du personnage actif | Tombe à 0 (mort) |
| **Relation** | Entier | Intensité de la relation entre personnages | N/A |

### 1.2 Ressources supprimées (depuis V4)

Les ressources suivantes n'existent plus dans le SFD V5 :
- ~~Commandement~~ (supprimé en V5)
- ~~Médicaments~~ (supprimé en V4)
- ~~Progression du joueur~~ (supprimé en V5)
- ~~Progression du danger~~ (supprimé en V5)

### 1.3 Comportements spéciaux

| Événement | Effet sur la Stabilité de la Faille |
|-----------|-------------------------------------|
| Changement de personnage actif | Diminution |
| Mort d'un personnage (si relation) | Détérioration périodique selon palier |

**Détérioration par palier de relation à la mort :**

| Palier | Perte périodique |
|--------|------------------|
| Palier 0 (Faible) | + |
| Palier 1 (Neutre) | ++ |
| Palier 2 (Fort) | +++ |
| Palier 3 (Très fort) | ++++ |

---

## 2. Effets disponibles

### 2.1 Effets ponctuels (options de péripétie)

| Effet | Type | Description |
|-------|------|-------------|
| **Modificateur de PV** | Entier | +/- PV du personnage actif (max = PV max) |
| **Modificateur de Relation** | Entier | +/- intensité de la relation |
| **Modificateur de Matériel** | Entier | +/- ressource Matériel |
| **Modificateur d'Équipage** | Entier | +/- ressource Équipage |
| **Modificateur de Stabilité** | Entier | +/- ressource Stabilité de la Faille |
| **Acquisition d'objet** | Booléen | Objet tiré au hasard ajouté à l'inventaire |
| **Mort du personnage actif** | Booléen | Le personnage actif meurt (passif devient actif) |
| **Mort subite** | Booléen | Défaite instantanée (game over) |

### 2.2 Fréquence recommandée des effets

| Type d'effet | Fréquence |
|--------------|-----------|
| Stabilité, Équipage, Matériel | ~70% des péripéties |
| PV, Relation, Acquisition d'objet | ~25% des péripéties |
| Mort personnage actif, Mort subite | Rare (moments clés) |

---

## 3. Système de difficulté par chemin

### 3.1 Principe fondamental

La difficulté est définie **par ressource** et **par chemin**.

Un **chemin** = une suite de péripéties du début à la fin du chapitre (~5 péripéties).

Quand tu définis la difficulté d'une ressource, tu définis la **fourchette de perte/gain totale** que le joueur subira s'il emprunte N'IMPORTE QUEL chemin.

### 3.2 Niveaux de difficulté

| Niveau | Fourchette | Description |
|--------|------------|-------------|
| **Serein** | +2 à 0 | Chapitre favorable, possibilité de légers gains |
| **Neutre** | +2 à 0 | Équilibré, ni gain ni perte significative |
| **Tendu** | -3 à -5 | Chapitre difficile mais gérable |
| **Critique** | -6 à -9 | Chapitre dangereux, pertes significatives |
| **Fiasco** | -9 à -12 | Chapitre catastrophique, pertes majeures |

### 3.3 Application concrète

**Exemple :** Tu définis que le Matériel est en "Critique" pour ce chapitre.

Cela signifie que :
- Si le joueur emprunte le chemin A → perte entre -6 et -9 de Matériel
- Si le joueur emprunte le chemin B → perte entre -6 et -9 de Matériel
- Si le joueur emprunte le chemin C → perte entre -6 et -9 de Matériel
- etc.

**TOUS les chemins** doivent respecter cette fourchette.

### 3.4 Combinaisons de difficulté

Tu peux combiner deux niveaux pour une ressource :

| Combinaison | Fourchette résultante |
|-------------|----------------------|
| Serein/Neutre | +2 à 0 |
| Tendu/Critique | -3 à -9 |
| Critique/Fiasco | -6 à -12 |

---

## 4. Répartition des effets

### 4.1 Calcul du nombre de chemins

Avant de répartir les effets, identifie tous les chemins possibles du chapitre.

**Exemple de structure :**
```
         P1
        /  \
      P2    P3
     /  \  /  \
   P4   P5    P6
     \   |   /
       P7
      /  \
    P8    P9
    |     |
  FIN A  FIN B
```

**Chemins possibles :**
- Chemin 1 : P1 → P2 → P4 → P7 → P8 → FIN A
- Chemin 2 : P1 → P2 → P5 → P7 → P8 → FIN A
- Chemin 3 : P1 → P3 → P5 → P7 → P8 → FIN A
- Chemin 4 : P1 → P3 → P6 → P7 → P9 → FIN B
- etc.

### 4.2 Répartition sur les options

Pour chaque péripétie, les deux options peuvent avoir des effets différents.

**Règle d'équilibre :**
- Les deux options ne doivent pas être équivalentes
- Une option peut être "meilleure" pour une ressource mais "pire" pour une autre
- Le joueur doit faire des choix significatifs

### 4.3 RÈGLE FONDAMENTALE : Effets justifiés narrativement (🔴 ABSOLU)

```
╔═══════════════════════════════════════════════════════════════╗
║  UN EFFET DOIT DÉCOULER D'UNE ACTION OU D'UN ÉVÉNEMENT       ║
║  PAS D'UNE AMBIANCE OU D'UNE SENSATION                       ║
╠═══════════════════════════════════════════════════════════════╣
║                                                                ║
║  ❌ INTERDIT : "Saupoudrer" des effets pour atteindre         ║
║     la fourchette sans justification narrative                 ║
║                                                                ║
║  ❌ MAUVAIS EXEMPLE :                                          ║
║     "Tu traverses le couloir. La Faille pulse dans tes os."   ║
║     Effets : Stabilité -1                                      ║
║     → POURQUOI ? Rien ne s'est passé ! C'est de l'ambiance.   ║
║                                                                ║
║  ✅ BON EXEMPLE :                                              ║
║     "Le Façonneur lève la main. Une vague de distorsion te    ║
║     frappe — ta vision se brouille, ta tête explose de        ║
║     douleur."                                                  ║
║     Effets : Stabilité -3                                      ║
║     → Il y a une ACTION (attaque du Façonneur) qui CAUSE      ║
║       l'effet.                                                 ║
║                                                                ║
║  ✅ AUTRE BON EXEMPLE :                                        ║
║     "Une migraine fulgurante te saisit — Jenny aussi. Le      ║
║     vieux Grignot vous regarde : la transformation devient    ║
║     plus difficile à inverser avec le temps."                 ║
║     Effets : Stabilité -4                                      ║
║     → Il y a un ÉVÉNEMENT (deadline de transformation) qui    ║
║       est narré et expliqué.                                   ║
║                                                                ║
╚═══════════════════════════════════════════════════════════════╝
```

**Conséquences pratiques :**

| Ce qui PEUT justifier un effet | Ce qui NE PEUT PAS justifier un effet |
|-------------------------------|---------------------------------------|
| Combat / Attaque | "L'air vibre de la Faille" |
| Blessure physique décrite | "Tu te sens mal" |
| Événement scénaristique (deadline, révélation) | "La tension monte" |
| Interaction avec un objet/lieu de pouvoir | "L'endroit est étrange" |
| Choix moral avec conséquence | "Tu ressens un malaise" |
| Échec d'une action (chute, erreur) | Ambiance générale |

**Comment atteindre la fourchette sans saupoudrer :**

1. **Moins d'effets, plus impactants** — Un -5 bien justifié vaut mieux que cinq -1 artificiels
2. **Concentrer les pertes sur les moments clés** — Réveil, confrontation, rituel
3. **Certaines péripéties n'ont PAS d'effet** — C'est normal et souhaitable
4. **La fourchette se respecte sur le TOTAL du chemin**, pas sur chaque péripétie

### 4.4 Points de convergence

Aux points de convergence, plusieurs chemins se rejoignent. Les effets avant ce point doivent être calibrés pour que tous les chemins entrants respectent la fourchette.

---

## 5. Exemples de calcul

### 5.1 Exemple simple

**Paramètres du chapitre :**
- Matériel : Tendu (-3 à -5)
- Équipage : Serein (+2 à 0)
- Stabilité : Critique (-6 à -9)

**Structure : 10 péripéties, 4 chemins**

**Répartition pour le Chemin 1 (P1 → P2 → P4 → P7 → P8) :**

| Péripétie | Option choisie | Matériel | Équipage | Stabilité |
|-----------|----------------|----------|----------|-----------|
| P1 | Option A | -1 | 0 | -2 |
| P2 | Option B | 0 | +1 | -1 |
| P4 | Option A | -1 | 0 | -2 |
| P7 | Option A | -1 | 0 | -2 |
| P8 | Option B | -1 | +1 | -1 |
| **TOTAL** | | **-4** | **+2** | **-8** |

✅ Matériel : -4 (dans la fourchette -3 à -5)
✅ Équipage : +2 (dans la fourchette +2 à 0)
✅ Stabilité : -8 (dans la fourchette -6 à -9)

### 5.2 Vérification de tous les chemins

Après avoir réparti les effets, vérifie que **chaque chemin** respecte les fourchettes :

| Chemin | Matériel | Équipage | Stabilité | Valide ? |
|--------|----------|----------|-----------|----------|
| 1 | -4 | +2 | -8 | ✅ |
| 2 | -3 | +1 | -7 | ✅ |
| 3 | -5 | 0 | -6 | ✅ |
| 4 | -4 | +1 | -9 | ✅ |

---

## 6. Tableau récapitulatif pour briefing

Utilise ce tableau pour définir la difficulté de chaque chapitre :

```
CHAPITRE : [Nom]
Biome : [X]

DIFFICULTÉ PAR RESSOURCE :
┌────────────────────┬─────────────┬──────────────┐
│ Ressource          │ Niveau      │ Fourchette   │
├────────────────────┼─────────────┼──────────────┤
│ Matériel           │             │              │
│ Équipage           │             │              │
│ Stabilité Faille   │             │              │
│ PV (optionnel)     │             │              │
│ Relation (optionnel)│            │              │
└────────────────────┴─────────────┴──────────────┘

Nombre de chemins : [X]
Nombre de péripéties : [X]
```

---

*Document généré par BMad Master - Space Blight Resource System v1.0 (SFD V5)*
