# PATTERNS DE STRUCTURE NARRATIVE

## ⚠️ RÈGLE FONDAMENTALE : TOTAL vs CHEMIN

```
╔═══════════════════════════════════════════════════════════════╗
║  DISTINCTION CRITIQUE                                          ║
╠═══════════════════════════════════════════════════════════════╣
║                                                                ║
║  TOTAL (arbre entier) : 12-20 péripéties dans le chapitre      ║
║  CHEMIN (une partie) : ~6-8 péripéties traversées par joueur   ║
║                                                                ║
║  Le joueur ne voit PAS toutes les péripéties du chapitre.      ║
║  Il traverse UN seul chemin parmi les embranchements.          ║
║                                                                ║
║  ⛔ Un chapitre linéaire de 10 péripéties = joueur traverse    ║
║     les 10 = TROP LONG. C'est une ERREUR.                      ║
║                                                                ║
╚═══════════════════════════════════════════════════════════════╝
```

---

## ⛔ RÈGLE ANTI-LIGNE-DROITE

```
╔═══════════════════════════════════════════════════════════════╗
║  INTERDICTION : SÉQUENCES LINÉAIRES CONSÉCUTIVES              ║
╠═══════════════════════════════════════════════════════════════╣
║                                                                ║
║  ⛔ INTERDIT : Plus de 2 péripéties consécutives où les       ║
║     deux choix mènent au MÊME endroit.                         ║
║                                                                ║
║  MAUVAIS EXEMPLE (à éviter) :                                  ║
║     P1 (A→P2, B→P2) → P2 (A→P3, B→P3) → P3 (A→P4, B→P4)       ║
║     = 3 "faux choix" d'affilée = illusion de choix             ║
║                                                                ║
║  BON EXEMPLE :                                                 ║
║     P1 (A→P2, B→P3) → divergence réelle dès le début          ║
║     ou                                                         ║
║     P1 (A→P2, B→P2) → P2 (A→P3, B→P4) → max 1 faux choix      ║
║                                                                ║
║  POURQUOI : Les choix qui ne changent rien frustrent le       ║
║  joueur. Si 3 péripéties s'enchaînent en ligne droite, le     ║
║  joueur sent que ses décisions n'ont pas d'importance.         ║
║                                                                ║
╚═══════════════════════════════════════════════════════════════╝
```

**Vérification obligatoire :** Avant de valider un schéma, compter les péripéties consécutives où A et B mènent au même endroit. Maximum : 2.

---

## PHILOSOPHIE : LES PATTERNS COMME INSPIRATION

```
╔═══════════════════════════════════════════════════════════════╗
║  Les patterns sont des POINTS DE DÉPART, pas des carcans.    ║
║                                                               ║
║  → Marcus CHOISIT un pattern comme source d'inspiration       ║
║  → Il l'ADAPTE librement selon les besoins du chapitre        ║
║  → Il peut COMBINER des éléments de plusieurs patterns        ║
║  → La créativité prime sur le respect strict du schéma        ║
╚═══════════════════════════════════════════════════════════════╝
```

---

## ⚠️ ÉVITER LA STRUCTURE "BROCHE" SYSTÉMATIQUE

La structure "broche" (ligne droite → bifurcation → reconvergence → ligne droite) est confortable mais prévisible :

```
STRUCTURE BROCHE (à varier) :

    P1 → P2 → P3      ← Tronc commun linéaire
              |
             P4       ← Point de bifurcation
            /  \
          P5    P6    ← Branches parallèles
            \  /
             P7       ← Convergence
              |
             P8 → FIN ← Queue linéaire
```

**Problème :** Si tous les chapitres suivent ce schéma, l'expérience devient monotone.

### ALTERNATIVES À EXPLORER

| Structure | Description | Quand l'utiliser |
|-----------|-------------|------------------|
| **Divergence précoce** | Bifurcation dès P1-P2, jamais de tronc commun | Deux expériences très différentes |
| **Multi-convergence** | Plusieurs points de convergence décalés | Rythme varié, respiration |
| **Asymétrique** | Une branche longue, une courte | Choix risqué vs choix prudent |
| **Entrelacée** | Les branches se croisent plusieurs fois | Destins qui se frôlent |
| **Éclatée** | Explosion en 3+ branches, convergence tardive | Chaos, urgence multi-front |

### EXEMPLES DE STRUCTURES NON-BROCHE

**Divergence précoce avec re-divergence :**
```
        P1
       /  \
     P2    P3
     |      |
     P4    P5
    / \    |
  P6  P7   P8
   |   \  /
   |    P9
   |     |
  FIN A FIN B
```

**Asymétrique (risque/récompense) :**
```
       P1
      /  \
    P2    P3 → P4 → P5 → P6   (chemin long, sûr)
    |                    |
    P7 → FIN RAPIDE     FIN LONGUE
   (chemin court, risqué)
```

**Entrelacée (passerelles multiples) :**
```
       P1
      /  \
    P2    P3
    | ↘  ↙|
    P4    P5
    | ↘  ↙|
    P6    P7
      \  /
       P8 → FIN
```

**Ce qu'un pattern offre :**
- Une structure de base éprouvée
- Des idées d'embranchements
- Un rythme suggéré (linéaire, ramifié, explosif...)
- Des métriques indicatives (fins, rejouabilité)

**Ce que Marcus peut faire :**
- Modifier le nombre de péripéties (dans la fourchette 12-20)
- Ajouter ou retirer des embranchements
- Fusionner des convergences
- Déplacer les points de tension
- Combiner deux patterns

**Ce qui reste OBLIGATOIRE :**
- Respecter la fourchette 12-20 péripéties
- **JAMAIS de boucle** (voir règle ci-dessous)

---

## RÈGLE ABSOLUE : INTERDICTION DE BOUCLE

```
⛔ INTERDIT : Une péripétie ne peut JAMAIS revenir sur une péripétie précédente.
⛔ INTERDIT : Une péripétie ne peut JAMAIS être réutilisée dans le même chapitre.
⛔ INTERDIT : Aucun retour en arrière dans l'arbre narratif.

✅ AUTORISÉ : Convergence (deux chemins qui se rejoignent en AVANT)
✅ AUTORISÉ : Divergence (un choix qui mène à deux péripéties SUIVANTES)
```

**Raison technique :** Le moteur de jeu ne supporte pas les boucles. Chaque péripétie est un noeud unique traversé une seule fois.

**Règle de vérification :** Dans le schéma, toutes les flèches doivent pointer vers le BAS ou vers l'AVANT. Jamais vers le haut ou l'arrière.

---

## Contraintes

```
┌─────────────────────────────────────────────────────────────┐
│  MÉTRIQUES À RESPECTER                                       │
├─────────────────────────────────────────────────────────────┤
│  TOTAL péripéties (arbre) : 12-20 (défaut : 15)              │
│  + 4 ACTIONS SPÉCIALES (hors décompte)                       │
│  CHEMIN joueur (une partie) : ~6-8 péripéties                │
└─────────────────────────────────────────────────────────────┘
```

**Attention aux patterns linéaires :**
- Pattern 1 (Rail Express, 10P) et Pattern 2 (Rail Long, 15P) sont des exceptions.
- Dans ces patterns, le joueur traverse TOUTES les péripéties.
- À utiliser uniquement pour des situations d'urgence absolue où la linéarité est intentionnelle.

Chaque pattern respecte ces contraintes et offre une structure d'embranchements différente.

---

## Légende

```
P1, P2... = Péripéties
→ = Transition linéaire
/ \ = Embranchement (choix)
↓ = Descente vers suite
FIN = Fin de chapitre (peut être multiple)
[X] = Péripétie optionnelle (selon chemin)
★ = Point de convergence
† = Mort possible

MÉTRIQUES DANS LES TABLEAUX :
├── "Péripéties" = TOTAL dans l'arbre entier
└── "(chemin = X)" = Nombre de péripéties traversées par le joueur
```

---

## PATTERNS LINÉAIRES (faible embranchement)

### Pattern 1 : RAIL EXPRESS (10P) ⚠️ LINÉAIRE
**Usage :** Chapitre d'action intense, course contre la montre

```
P1 → P2 → P3 → P4 → P5 → P6 → P7 → P8 → P9 → P10 → FIN
```

| Métrique | Valeur |
|----------|--------|
| Péripéties TOTAL | 10 |
| **Chemin joueur** | **10 (⚠️ linéaire)** |
| Embranchements | 0 |
| Fins | 1 |
| Rejouabilité | Faible |

**⚠️ ATTENTION :** Pattern exceptionnel. Le joueur traverse TOUTES les péripéties.
**Quand l'utiliser :** Urgence absolue, poursuite, compte à rebours. À utiliser RAREMENT.

---

### Pattern 2 : RAIL LONG (15P) ⛔ DÉCONSEILLÉ
**Usage :** Exploration narrative, découverte progressive

```
P1 → P2 → P3 → P4 → P5 → P6 → P7 → P8 → P9 → P10 → P11 → P12 → P13 → P14 → P15 → FIN
```

| Métrique | Valeur |
|----------|--------|
| Péripéties TOTAL | 15 |
| **Chemin joueur** | **15 (⛔ TROP LONG)** |
| Embranchements | 0 |
| Fins | 1 |
| Rejouabilité | Faible |

**⛔ DÉCONSEILLÉ :** Le joueur traverse 15 péripéties = expérience trop longue.
**Alternative :** Utiliser un pattern avec embranchements (Diamant, Cascade) pour créer de la variété.

---

## PATTERNS FOURCHE (embranchement unique)

### Pattern 3 : FOURCHE PRÉCOCE (10P)
**Usage :** Dilemme moral dès le début, deux expériences distinctes

```
        P1
       /  \
      P2   P3
      |     |
      P4   P5
      |     |
      P5   P6
       \   /
        ★ P7
        |
        P8
        |
        P9
        |
        P10 → FIN
```

| Métrique | Valeur |
|----------|--------|
| Péripéties | 10 (dont 6 communes, 4 exclusives) |
| Embranchements | 1 |
| Fins | 1 |
| Rejouabilité | Moyenne |

---

### Pattern 4 : FOURCHE TARDIVE (12P)
**Usage :** Construction lente, climax à choix multiples

```
P1 → P2 → P3 → P4 → P5 → P6 → P7 → P8
                                    |
                                   P9
                                  /  \
                               P10   P11
                                |     |
                              P12   P12
                                ↓     ↓
                              FIN A  FIN B
```

| Métrique | Valeur |
|----------|--------|
| Péripéties | 12 |
| Embranchements | 1 |
| Fins | 2 |
| Rejouabilité | Moyenne |

---

### Pattern 5 : FOURCHE CENTRALE (11P)
**Usage :** Deux chemins égaux, convergence finale

```
P1 → P2 → P3 → P4 → P5
                    |
                   P6
                  /  \
               P7     P8
               |       |
               P9     P10
                 \   /
                  ★ P11 → FIN
```

| Métrique | Valeur |
|----------|--------|
| Péripéties | 11 |
| Embranchements | 1 |
| Fins | 1 |
| Rejouabilité | Moyenne |

---

## PATTERNS DIAMANT (divergence + convergence)

### Pattern 6 : DIAMANT SIMPLE (10P) ✅ RECOMMANDÉ
**Usage :** Choix tactique, deux approches d'un même problème

```
      P1           ← Tous passent
      |
      P2           ← Tous passent
     /  \
   P3    P4        ← Joueur passe par l'un OU l'autre
   |      |
   P5    P6        ← Joueur passe par l'un OU l'autre
     \  /
      ★ P7         ← Convergence
      |
      P8
      |
      P9
      |
      P10 → FIN

Chemin A : P1→P2→P3→P5→P7→P8→P9→P10 = 8 péripéties
Chemin B : P1→P2→P4→P6→P7→P8→P9→P10 = 8 péripéties
```

| Métrique | Valeur |
|----------|--------|
| Péripéties TOTAL | 10 |
| **Chemin joueur** | **8** |
| Embranchements | 1 divergence, 1 convergence |
| Fins | 1 |
| Rejouabilité | Moyenne |

---

### Pattern 7 : DOUBLE DIAMANT (12P) ✅ RECOMMANDÉ
**Usage :** Deux décisions majeures, structure rythmée

```
      P1
      |
      P2
     /  \
   P3    P4        ← Joueur passe par l'un OU l'autre
     \  /
      ★ P5
      |
      P6
     /  \
   P7    P8        ← Joueur passe par l'un OU l'autre
     \  /
      ★ P9
      |
      P10
      |
      P11
      |
      P12 → FIN

Chemin exemple : P1→P2→P3→P5→P6→P7→P9→P10→P11→P12 = 10 péripéties
(Note : 10 est acceptable pour un pattern à 12 total)
```

| Métrique | Valeur |
|----------|--------|
| Péripéties TOTAL | 12 |
| **Chemin joueur** | **10** |
| Embranchements | 2 divergences, 2 convergences |
| Fins | 1 |
| Rejouabilité | Bonne |

---

### Pattern 8 : DIAMANT ÉTIRÉ (14P)
**Usage :** Longs chemins parallèles, expériences très différentes

```
      P1
      |
      P2
     /  \
   P3    P4
   |      |
   P5    P6
   |      |
   P7    P8
   |      |
   P9    P10
     \  /
      ★ P11
      |
      P12
      |
      P13
      |
      P14 → FIN
```

| Métrique | Valeur |
|----------|--------|
| Péripéties | 14 |
| Embranchements | 1 divergence, 1 convergence |
| Fins | 1 |
| Rejouabilité | Haute |

---

## PATTERNS MULTI-FINS

### Pattern 9 : TRIDENT (12P, 3 fins)
**Usage :** Trois destins possibles, choix déterminant

```
P1 → P2 → P3 → P4 → P5 → P6
                          |
                         P7
                       / | \
                     P8  P9  P10
                     |   |    |
                   P11  P12  P13
                    ↓    ↓    ↓
                  FIN A FIN B FIN C
```

| Métrique | Valeur |
|----------|--------|
| Péripéties | 12 (chemin = 9) |
| Embranchements | 1 triple |
| Fins | 3 |
| Rejouabilité | Haute |

---

### Pattern 10 : ÉVENTAIL PROGRESSIF (15P, 4 fins)
**Usage :** Accumulation de choix menant à 4 destins

```
P1 → P2 → P3
            \
             P4
            /  \
          P5    P6
          |      |
         P7     P8
        /  \   /  \
      P9  P10 P11  P12
      |    |   |    |
     P13  P14 P15  P16
      ↓    ↓   ↓    ↓
    FIN A FIN B FIN C FIN D
```

| Métrique | Valeur |
|----------|--------|
| Péripéties | 15 (chemin = 8) |
| Embranchements | 3 |
| Fins | 4 |
| Rejouabilité | Très haute |

---

### Pattern 11 : DOUBLE FIN MIROIR (10P, 2 fins)
**Usage :** Conséquences opposées d'un même parcours

```
P1 → P2 → P3 → P4 → P5 → P6 → P7 → P8
                                    |
                                   P9
                                  /  \
                               P10   P11
                                ↓     ↓
                              FIN A  FIN B
                             (Succès) (Échec)
```

| Métrique | Valeur |
|----------|--------|
| Péripéties | 10 |
| Embranchements | 1 |
| Fins | 2 (opposées) |
| Rejouabilité | Moyenne |

---

## PATTERNS ÉCHELLE (chemins parallèles avec passerelles)

### Pattern 12 : ÉCHELLE SIMPLE (12P)
**Usage :** Deux chemins avec possibilité de basculer (vers l'avant uniquement)

```
      P1
     /  \
   P2    P3
   |  ↘  |
   P4    P5
   |  ↘  |
   P6    P7
     \  /
      ★ P8
      |
      P9
      |
      P10
      |
      P11
      |
      P12 → FIN
```

**Note :** Les passerelles `↘` vont toujours vers l'AVANT (de gauche vers droite ET vers le bas). Jamais de retour.

| Métrique | Valeur |
|----------|--------|
| Péripéties | 12 |
| Embranchements | 2 passerelles unidirectionnelles |
| Fins | 1 |
| Rejouabilité | Haute |

---

### Pattern 13 : DOUBLE ÉCHELLE (14P)
**Usage :** Deux phases avec passerelles

```
PHASE 1 :
      P1
     /  \
   P2    P3
   |  ↘  |
   P4    P5
     \  /
      ★ P6

PHASE 2 :
      P6
     /  \
   P7    P8
   |  ↘  |
   P9    P10
     \  /
      ★ P11
      |
      P12
      |
      P13
      |
      P14 → FIN
```

**Note :** Toutes les transitions vont vers le BAS. Les passerelles `↘` traversent en diagonale descendante.

| Métrique | Valeur |
|----------|--------|
| Péripéties | 14 |
| Embranchements | 4 passerelles unidirectionnelles |
| Fins | 1 |
| Rejouabilité | Très haute |

---

## PATTERNS COURT-CIRCUIT (raccourcis risqués)

### Pattern 14 : RACCOURCI MORTEL (11P)
**Usage :** Risque/récompense, mort possible sur le raccourci

```
P1 → P2 → P3 → P4 → P5 → P6 → P7 → P8 → P9 → P10 → P11 → FIN
 \                              ↗
  └──→ P-RISK †───────────────┘
        (mort possible)
```

| Métrique | Valeur |
|----------|--------|
| Péripéties | 11 (ou 3 si raccourci) |
| Embranchements | 1 (raccourci) |
| Fins | 1 + 1 mort |
| Rejouabilité | Moyenne |

---

### Pattern 15 : DOUBLE RACCOURCI (13P)
**Usage :** Plusieurs opportunités de risque

```
P1 → P2 → P3 → P4 → P5 → P6 → P7 → P8 → P9 → P10 → P11 → P12 → P13 → FIN
 \              ↗         \                   ↗
  └─→ P-R1 †──┘           └─→ P-R2 †────────┘
```

| Métrique | Valeur |
|----------|--------|
| Péripéties | 13 |
| Embranchements | 2 raccourcis |
| Fins | 1 + 2 morts |
| Rejouabilité | Bonne |

---

## PATTERNS ENTONNOIR (convergence de départs multiples)

### Pattern 16 : TRIPLE ENTRÉE (12P)
**Usage :** Le joueur choisit son approche initiale

```
   P1-A   P1-B   P1-C
     \     |     /
      \    |    /
       ↘   ↓   ↙
         ★ P2
          |
          P3 → P4 → P5 → P6 → P7 → P8 → P9 → P10 → P11 → P12 → FIN
```

| Métrique | Valeur |
|----------|--------|
| Péripéties | 12 (dont 3 entrées) |
| Embranchements | 1 convergence initiale |
| Fins | 1 |
| Rejouabilité | Moyenne |

---

### Pattern 17 : ENTONNOIR INVERSÉ (15P, 3 fins)
**Usage :** Départ commun, explosion finale

```
P1 → P2 → P3 → P4 → P5 → P6 → P7 → P8 → P9
                                        |
                                       P10
                                      / | \
                                   P11 P12 P13
                                   |    |    |
                                  P14  P15  P16
                                   ↓    ↓    ↓
                                 FIN A FIN B FIN C
```

| Métrique | Valeur |
|----------|--------|
| Péripéties | 15 |
| Embranchements | 1 triple tardif |
| Fins | 3 |
| Rejouabilité | Haute |

---

## PATTERNS CASCADE (choix successifs qui s'accumulent)

### Pattern 18 : CASCADE BINAIRE (15P, 4 fins)
**Usage :** Chaque choix restreint les options suivantes

```
                    P1
                    |
                   P2
                  /  \
                P3    P4
               /  \  /  \
             P5   P6   P7
             |    |     |
            P8   P9   P10
           / \   |    / \
         P11 P12 P13 P14 P15
          ↓   ↓   ↓   ↓   ↓
         F-A F-B F-C F-D F-E
```

| Métrique | Valeur |
|----------|--------|
| Péripéties | 15 |
| Embranchements | 4 |
| Fins | 5 |
| Rejouabilité | Très haute |

---

### Pattern 19 : CASCADE ASYMÉTRIQUE (13P)
**Usage :** Un chemin principal, des détours optionnels

```
P1 → P2 → P3 → P4 → P5 → P6 → P7 → P8 → P9 → P10 → FIN A
      \         \         \
       P-A       P-B       P-C
        ↓         ↓         ↓
      FIN B     FIN C     FIN D
     (sortie)  (sortie)  (sortie)
```

| Métrique | Valeur |
|----------|--------|
| Péripéties | 13 |
| Embranchements | 3 sorties |
| Fins | 4 |
| Rejouabilité | Haute |

---

## PATTERNS SPÉCIAUX

### Pattern 20 : DOUBLE CLIMAX (14P)
**Usage :** Deux moments de tension maximale

```
P1 → P2 → P3 → P4
                |
               P5 (CLIMAX 1)
              /  \
            P6    P7
              \  /
               ★ P8
               |
               P9
               |
              P10
               |
              P11 (CLIMAX 2)
             /  \
           P12   P13
            ↓     ↓
          FIN A  FIN B
```

| Métrique | Valeur |
|----------|--------|
| Péripéties | 14 |
| Embranchements | 2 (un par climax) |
| Fins | 2 |
| Rejouabilité | Haute |

---

### Pattern 21 : SIEGE (12P)
**Usage :** Défense d'une position, vagues successives

```
              ★ BASE (P1)
             /  |  \
           P2  P3  P4  (Vague 1)
             \ | /
              ★ P5 (Regroupement)
             /  |  \
           P6  P7  P8  (Vague 2)
             \ | /
              ★ P9 (Regroupement)
             /   \
           P10   P11  (Assaut final)
            ↓     ↓
          FIN A  FIN B
         (Tient) (Tombe)
```

| Métrique | Valeur |
|----------|--------|
| Péripéties | 12 |
| Embranchements | Structure en vagues |
| Fins | 2 |
| Rejouabilité | Bonne |

---

### Pattern 22 : INFILTRATION (15P)
**Usage :** Approche furtive avec points de non-retour

```
P1 (Entrée)
 |
P2 → P3 → P4 (Couloir A)
 \
  P5 → P6 → P7 (Couloir B)
       |
       ★ P8 (Point de non-retour)
       |
      P9
     /  \
   P10   P11
   |      |
  P12    P13
    \    /
     ★ P14
      |
     P15 → FIN
```

| Métrique | Valeur |
|----------|--------|
| Péripéties | 15 |
| Embranchements | 2 + point de non-retour |
| Fins | 1 |
| Rejouabilité | Haute |

---

### Pattern 23 : PUZZLE (11P)
**Usage :** Ordre des actions modifie le résultat

```
          P1
          |
         P2
        / | \
      P3  P4  P5  (3 éléments à résoudre)
        \ | /     (ordre variable)
         ★ P6
          |
         P7
        /   \
      P8     P9 (selon combinaison)
       |      |
     P10    P11
       ↓      ↓
    FIN A   FIN B
```

| Métrique | Valeur |
|----------|--------|
| Péripéties | 11 |
| Embranchements | Combinatoire |
| Fins | 2+ |
| Rejouabilité | Très haute |

---

## TABLEAU RÉCAPITULATIF

| # | Pattern | Total | Chemin | Fins | Usage principal |
|---|---------|-------|--------|------|-----------------|
| 1 | Rail Express ⚠️ | 10 | **10** | 1 | Action, urgence (linéaire) |
| 2 | Rail Long ⛔ | 15 | **15** | 1 | Déconseillé (trop long) |
| 3 | Fourche Précoce | 10 | ~6 | 1 | Dilemme initial |
| 4 | Fourche Tardive | 12 | ~9 | 2 | Climax à choix |
| 5 | Fourche Centrale | 11 | ~7 | 1 | Deux approches |
| 6 | Diamant Simple ✅ | 10 | ~8 | 1 | Choix tactique |
| 7 | Double Diamant ✅ | 12 | ~10 | 1 | Deux décisions |
| 8 | Diamant Étiré | 14 | ~10 | 1 | Chemins parallèles |
| 9 | Trident | 12 | ~9 | 3 | Trois destins |
| 10 | Éventail Progressif | 15 | ~8 | 4 | Accumulation |
| 11 | Double Fin Miroir | 10 | ~9 | 2 | Succès/Échec |
| 12 | Échelle Simple | 12 | ~8 | 1 | Passerelles |
| 13 | Double Échelle | 14 | ~10 | 1 | Deux phases |
| 14 | Raccourci Mortel | 11 | 3-11 | 1+mort | Risque/récompense |
| 15 | Double Raccourci | 13 | 3-13 | 1+morts | Multi-risques |
| 16 | Triple Entrée | 12 | ~11 | 1 | Choix d'approche |
| 17 | Entonnoir Inversé | 15 | ~11 | 3 | Explosion finale |
| 18 | Cascade Binaire ✅ | 15 | ~6 | 5 | Choix cumulatifs |
| 19 | Cascade Asymétrique | 13 | 3-10 | 4 | Sorties optionnelles |
| 20 | Double Climax | 14 | ~10 | 2 | Deux tensions |
| 21 | Siège | 12 | ~8 | 2 | Défense |
| 22 | Infiltration | 15 | ~10 | 1 | Furtif |
| 23 | Puzzle ✅ | 11 | ~6 | 2+ | Ordre variable |

**Légende :**
- ✅ = Pattern recommandé (bon ratio total/chemin)
- ⚠️ = À utiliser avec précaution
- ⛔ = Déconseillé (chemin trop long)

---

## Comment choisir un pattern ?

### Par type d'expérience souhaitée

| Je veux... | Patterns recommandés |
|------------|---------------------|
| Action pure, pas de réflexion | 1, 2 |
| Un dilemme moral fort | 3, 5, 11 |
| Beaucoup de rejouabilité | 10, 13, 18, 23 |
| Du risque/récompense | 14, 15 |
| Plusieurs fins différentes | 9, 10, 17, 18 |
| Une structure originale | 20, 21, 23 |

### Par niveau de complexité de rédaction

| Complexité | Patterns |
|------------|----------|
| Simple | 1, 2, 3, 6, 11 |
| Moyenne | 4, 5, 7, 14, 16 |
| Avancée | 8, 9, 12, 15, 20, 21 |
| Complexe | 10, 13, 17, 18, 19, 22, 23 |

---

---

## ARCS STRUCTURANTS (niveau macro)

### Philosophie : Hiérarchie des choix

Les patterns définis plus haut sont des **briques de construction**. Un chapitre complet peut être composé de **plusieurs arcs structurants**, chacun utilisant un ou plusieurs patterns.

```
╔═══════════════════════════════════════════════════════════════╗
║  HIÉRARCHIE DES CHOIX                                          ║
╠═══════════════════════════════════════════════════════════════╣
║                                                                ║
║  NIVEAU 1 — CHOIX STRUCTURANT (macro)                         ║
║  └── Définit l'APPROCHE globale (violent/pacifique,           ║
║      furtif/frontal, solo/groupe...)                          ║
║  └── Impact : 3-6 péripéties avec leur propre identité        ║
║  └── Chaque arc peut avoir son propre PATTERN interne          ║
║                                                                ║
║  NIVEAU 2 — CHOIX TACTIQUE (méso)                             ║
║  └── Comment EXÉCUTER l'approche choisie                      ║
║  └── Corps à corps / Distance, Négocier / Menacer...          ║
║  └── Impact : 2-3 péripéties                                   ║
║                                                                ║
║  NIVEAU 3 — CHOIX PONCTUEL (micro)                            ║
║  └── Décision immédiate, impact local                         ║
║  └── Ouvrir porte A ou B, Fouiller ou Avancer...              ║
║  └── Impact : 1 péripétie                                      ║
║                                                                ║
╚═══════════════════════════════════════════════════════════════╝
```

### Types d'arcs structurants

| Type d'arc | Description | Durée | Exemple |
|------------|-------------|-------|---------|
| **Arc d'approche** | Définit la philosophie de résolution | 3-5 péripéties | Violent vs Pacifique |
| **Arc tactique** | Sous-division d'un arc d'approche | 2-3 péripéties | Corps à corps vs Distance |
| **Arc parallèle** | Deux expériences totalement différentes | 4-6 péripéties | Infiltration vs Assaut |
| **Arc asymétrique** | Un chemin long/sûr, un court/risqué | Variable | Prudent vs Téméraire |

---

### STRUCTURE : ARC D'APPROCHE + SOUS-ARCS

```
                         P1 (Situation initiale)
                              |
                    ══════════════════════
                    CHOIX STRUCTURANT (Niveau 1)
                    ══════════════════════
                         /              \
                        /                \
            ┌──────────────────┐  ┌──────────────────┐
            │  ARC A : VIOLENT │  │  ARC B : PACIFIQUE│
            │  (Pattern interne)│  │  (Pattern interne)│
            └──────────────────┘  └──────────────────┘
                   |                       |
          ════════════════        ════════════════
          Sous-choix (Niv.2)      Sous-choix (Niv.2)
          ════════════════        ════════════════
              /      \                /       \
          Corps    Distance      Négocier   Infiltrer
          à corps
            |         |             |          |
          [3-4P]    [3-4P]        [3-4P]     [3-4P]
            |         |             |          |
            └────┬────┘             └────┬─────┘
                 |                       |
          ══════════════════════════════════════
                    CONVERGENCE (optionnelle)
          ══════════════════════════════════════
                              |
                           P-FINAL
                              |
                            FINS
```

---

### EXEMPLE CONCRET : Chapitre "Confrontation"

**Situation :** L'équipe doit traverser un territoire contrôlé par une faction hostile.

```
P1 : Découverte du territoire ennemi
     |
     ══════════════════════════════════════════
     CHOIX STRUCTURANT : Comment aborder ?
     ══════════════════════════════════════════
          /                              \
         /                                \
┌─────────────────────┐          ┌─────────────────────┐
│ ARC A : FORCE BRUTE │          │ ARC B : DIPLOMATIE  │
│ "On passe en force" │          │ "On négocie"        │
│                     │          │                     │
│ Pattern : Diamant   │          │ Pattern : Échelle   │
│ Ton : Action,       │          │ Ton : Tension,      │
│ violence, adrénaline│          │ dialogue, risque    │
└─────────────────────┘          └─────────────────────┘
         |                                |
    ════════════                    ════════════
    Sous-choix A                    Sous-choix B
    ════════════                    ════════════
      /      \                        /       \
   Corps    Tir de                Négocier   Corrompre
   à corps  couverture            sincère    avec biens
     |         |                     |          |
   P2-A1    P2-A2                  P2-B1      P2-B2
     |         |                     |          |
   P3-A1    P3-A2                  P3-B1      P3-B2
   (Charge  (Position              (Dialogue  (Échange
   sanglante) en hauteur)          tendu)     de biens)
     |         |                     |          |
   P4-A1†   P4-A2                  P4-B1      P4-B2
   (Mort    (Élimination           (Accord    (Trahison
   possible) silencieuse)          fragile)   possible)
      \       /                       \        /
       \     /                         \      /
        P5-A                            P5-B
    (Traversée                      (Escorte
     dans le sang)                   sous tension)
           \                           /
            \                         /
             ═════════════════════════
                   CONVERGENCE
             ═════════════════════════
                        |
                      P6 : De l'autre côté
                        |
                   ════════════
                   Choix final
                   ════════════
                     /    \
                  FIN A   FIN B
                (Victoire (Prix payé
                 nette)   lourd)
```

**Métriques de l'exemple :**
- Total péripéties : 14
- Chemin joueur : 6-7
- Arcs structurants : 2 (Force / Diplomatie)
- Sous-arcs : 4 (Corps à corps, Tir, Négocier, Corrompre)
- Fins : 2
- Mort possible : Oui (P4-A1)

---

### PATTERNS INTERNES AUX ARCS

Chaque arc structurant peut utiliser un pattern différent :

| Arc | Pattern suggéré | Pourquoi |
|-----|-----------------|----------|
| Arc violent/action | Diamant, Raccourci mortel | Choix tactiques, risque |
| Arc furtif/infiltration | Échelle, Infiltration | Passerelles, points de non-retour |
| Arc diplomatie | Double Diamant, Cascade | Négociations successives, escalade |
| Arc exploration | Fourche précoce, Puzzle | Découvertes, ordre variable |
| Arc survie | Siège, Entonnoir | Vagues, convergence sous pression |

---

### RÈGLES DES ARCS STRUCTURANTS

```
╔═══════════════════════════════════════════════════════════════╗
║  RÈGLES OBLIGATOIRES                                           ║
╠═══════════════════════════════════════════════════════════════╣
║                                                                ║
║  1. IDENTITÉ DISTINCTE                                         ║
║     └── Chaque arc doit avoir son propre TON                  ║
║     └── Arc A violent ≠ Arc B pacifique en narration          ║
║     └── Le joueur doit SENTIR qu'il a choisi une voie         ║
║                                                                ║
║  2. ASYMÉTRIE AUTORISÉE                                        ║
║     └── Arc A peut avoir 5 péripéties, Arc B seulement 3      ║
║     └── Le chemin téméraire peut être plus court mais risqué  ║
║     └── Pas d'obligation de symétrie                           ║
║                                                                ║
║  3. CONVERGENCE FACULTATIVE                                    ║
║     └── Les arcs PEUVENT se rejoindre (convergence)           ║
║     └── Les arcs PEUVENT mener à des fins différentes         ║
║     └── Mixte possible : convergence + fins exclusives        ║
║                                                                ║
║  4. SOUS-ARCS LIMITÉS                                          ║
║     └── Maximum 2 niveaux de sous-choix structurants          ║
║     └── Au-delà, c'est du micro-choix ponctuel                ║
║                                                                ║
╚═══════════════════════════════════════════════════════════════╝
```

---

### EXEMPLES DE CHOIX STRUCTURANTS

| Situation | Choix structurant | Arc A | Arc B |
|-----------|-------------------|-------|-------|
| Zone hostile | Approche | Force brute | Furtivité |
| Rencontre faction | Relation | Alliance | Conflit |
| Obstacle majeur | Méthode | Contourner (long) | Forcer (risqué) |
| Crise équipage | Priorité | Sauver tout le monde | Sacrifier pour avancer |
| Ressource rare | Partage | Garder pour soi | Partager avec alliés |
| Information cachée | Vérité | Révéler au groupe | Garder le secret |

---

### EXEMPLES DE SOUS-CHOIX TACTIQUES

| Arc structurant | Sous-choix A | Sous-choix B |
|-----------------|--------------|--------------|
| Force brute | Corps à corps | Tir à distance |
| Furtivité | Éviter les gardes | Éliminer silencieusement |
| Alliance | Négocier sincèrement | Manipuler/Mentir |
| Conflit | Attaque frontale | Embuscade |
| Contourner | Par en haut | Par en bas |
| Sauver tous | Méthode lente/sûre | Méthode rapide/risquée |

---

### TEMPLATE : CONCEPTION AVEC ARCS STRUCTURANTS

```
CONCEPTION SCÉNARISTIQUE - CHAPITRE "[Titre]"
═══════════════════════════════════════════════════════════════

SITUATION INITIALE :
└── [Décrire le contexte et l'enjeu]

CHOIX STRUCTURANT (Niveau 1) :
├── Question posée au joueur : [Comment aborder X ?]
├── Arc A : [Nom] — Ton : [adjectifs]
│   └── Pattern interne : [Numéro/Nom]
│   └── Péripéties : [X]
│   └── Sous-choix possibles : [Liste]
│
└── Arc B : [Nom] — Ton : [adjectifs]
    └── Pattern interne : [Numéro/Nom]
    └── Péripéties : [X]
    └── Sous-choix possibles : [Liste]

CONVERGENCE :
└── [ ] Les arcs convergent en P[X]
└── [ ] Les arcs mènent à des fins différentes
└── [ ] Mixte (convergence partielle + fins exclusives)

FINS :
├── Fin A : [Description] — Accessible depuis : [Arcs]
├── Fin B : [Description] — Accessible depuis : [Arcs]
└── Fin C : [Description] — Accessible depuis : [Arcs]

MÉTRIQUES :
├── Total péripéties : [X]
├── Chemin joueur : [X-Y]
├── Arcs structurants : [X]
└── Sous-arcs : [X]

═══════════════════════════════════════════════════════════════
```

---

## Intégration au workflow

Marcus choisit un pattern comme **point de départ inspirant**, puis l'adapte librement :

```
CONCEPTION SCÉNARISTIQUE - CHAPITRE "[Titre]"
═══════════════════════════════════════════════════════════════

PATTERN INSPIRANT : [Numéro] - [Nom]
└── Pourquoi ce pattern : [1 phrase — ce qui correspond au chapitre]

ADAPTATION :
├── Péripéties : [X] (fourchette 12-20)
├── Fins prévues : [X]
└── Modifications : [Ce qui change par rapport au pattern de base]

SCHÉMA FINAL :
[Dessiner l'arbre spécifique au chapitre, adapté selon les besoins]

═══════════════════════════════════════════════════════════════
```

**Exemple d'adaptation :**
> Pattern inspirant : #7 Double Diamant
> Adaptation : J'ajoute une mort possible sur la branche gauche du premier diamant,
> et je fusionne les 3 dernières péripéties en 2 pour accélérer le rythme final.
> Péripéties : 11 au lieu de 12.

---

## CHECKLIST DE DIVERSITÉ STRUCTURELLE

Avant de finaliser un schéma de chapitre, vérifier :

```
DIVERSITÉ — VÉRIFICATIONS OBLIGATOIRES
═══════════════════════════════════════════════════════════════

□ ANTI-LIGNE-DROITE
  └── Maximum 2 péripéties consécutives où A et B → même destination
  └── Le premier vrai embranchement arrive avant P4

□ ANTI-BROCHE SYSTÉMATIQUE
  └── Ce chapitre n'a PAS la structure : tronc → bifurcation → convergence → queue
  └── OU si c'est une broche, elle est ASYMÉTRIQUE (branches de longueurs différentes)

□ POINT D'EMBRANCHEMENT PRÉCOCE
  └── Un choix significatif (menant à des péripéties différentes) existe avant P4
  └── Le joueur sent que ses décisions comptent dès le début

□ VARIÉTÉ DES FORMES (sur l'ensemble des chapitres)
  └── Ce chapitre utilise une forme DIFFÉRENTE du précédent
  └── Alterner : divergence précoce, convergence tardive, asymétrique, entrelacée...

═══════════════════════════════════════════════════════════════
```

### SIGNAUX D'ALERTE

| Signal | Problème | Solution |
|--------|----------|----------|
| P1→P2→P3→P4 tous linéaires | Trop de "faux choix" au début | Bifurquer plus tôt |
| Deux branches parfaitement symétriques | Prévisible, peu de rejouabilité | Rendre une branche plus risquée/courte |
| Convergence unique au milieu | Structure broche classique | Ajouter des passerelles ou une 2e divergence |
| Toutes les fins atteignables depuis tous les chemins | Choix cosmétiques | Certains chemins doivent exclure certaines fins |

### EXEMPLES DE CORRECTIONS

**AVANT (problématique) :**
```
P1 (A→P2, B→P2) → P2 (A→P3, B→P3) → P3 (A→P4, B→P4) → P4 bifurcation
     ↑                    ↑                    ↑
     └────────────────────┴────────────────────┘
     3 faux choix consécutifs = frustration joueur
```

**APRÈS (corrigé) :**
```
        P1
       /  \
     P2    P3          ← Bifurcation dès P1
     |      |
     P4    P5
       \  /
        P6 (A→P7, B→P7)  ← Un seul "faux choix" acceptable
        |
       P7 bifurcation finale
```
