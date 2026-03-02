# WORKFLOW EN SESSIONS — Space Blight

**Principe : Un seul fichier par chapitre, du plan à la version finale.**

---

## RAPPEL CRITIQUE : Structure d'un chapitre

```
╔═══════════════════════════════════════════════════════════════╗
║  ⚠️  DISTINCTION FONDAMENTALE                                  ║
╠═══════════════════════════════════════════════════════════════╣
║                                                                ║
║  CHAPITRE (arbre complet) : 10-15 péripéties TOTAL             ║
║  CHEMIN JOUEUR (une partie) : ~5-6 péripéties traversées       ║
║                                                                ║
║  Le joueur ne voit PAS toutes les péripéties du chapitre.      ║
║  Il traverse UN seul chemin parmi les embranchements.          ║
║                                                                ║
╚═══════════════════════════════════════════════════════════════╝

Exemple concret :

         P1              Le chapitre contient 10 péripéties
        /  \             mais le joueur n'en traverse que 5-6
      P2    P3           selon ses choix.
        \  /
         P4              Chemin possible :
        /  \             P1 → P2 → P4 → P5 → P7 = 5 péripéties
      P5    P6
        \  /             Autre chemin :
         P7              P1 → P3 → P4 → P6 → P7 = 5 péripéties
        /  \
    FIN A  FIN B

⛔ ERREUR COURANTE : Créer 11 péripéties en ligne droite
   → Le joueur traverse les 11 = TROP LONG
   → Un chapitre linéaire de 11 péripéties viole la règle du chemin ~5-6
```

---

## PRINCIPE CLÉ : UN SEUL FICHIER

```
╔═══════════════════════════════════════════════════════════════╗
║  ⚠️  UN SEUL FICHIER PAR CHAPITRE                              ║
╠═══════════════════════════════════════════════════════════════╣
║                                                                ║
║  Le fichier chapters/chapitre_[titre].md contient TOUT :       ║
║  • Structure de l'arbre                                        ║
║  • Péripéties rédigées avec narrations complètes               ║
║  • Choix et conséquences                                       ║
║  • Métriques et validation                                     ║
║                                                                ║
║  PAS DE DOUBLON. PAS DE "PLAN" SÉPARÉ DU "BRUT".               ║
║  Le plan EST le chapitre. On écrit directement dedans.         ║
║                                                                ║
╚═══════════════════════════════════════════════════════════════╝
```

---

## Vue d'ensemble

> **Note :** Pour le workflow complet avec tous les personas (Marcus, Elias, Céleste, Léon, etc.), voir `SHOW_RUNNER.md` — section "Intégration au workflow global".

**Résumé rapide :**
- **Session 1** : Conception (Marcus + Elias + Céleste) → Writers' Room → Validation (Viktor + Mira) → Rédaction → Relecture → Point de contrôle utilisateur
- **Session 2** (optionnelle) : Relecture approfondie si corrections majeures demandées

---

## SESSION 1 : CONCEPTION + RÉDACTION

### Objectif
Produire le chapitre complet et validé dans un seul fichier.

### Documents à charger

```
CHARGER EN DÉBUT DE SESSION 1 :
├── chapters/CONTINUITE.md (mémoire inter-chapitres)
├── writing-rules/REGLES_ECRITURE.md
├── writing-rules/SYSTEME_RESSOURCES.md (fourchettes, effets, 70%)
├── writing-rules/SHOW_RUNNER.md
├── writing-rules/WRITERS_ROOM.md
├── writing-rules/PATTERNS_STRUCTURE.md
├── LORE/LA_BIBLE.md (index central)
├── LORE/MEGASTRUCTURE/BIOME_[X].md
├── LORE/PERSONNAGES/Psychatrie [PNJ].md
└── + fichiers lore à la demande (selon cases cochées)
```

### Déroulement

1. **Claude** consulte `chapters/CONTINUITE.md` pour éviter les redondances
2. **Utilisateur** fournit les paramètres du chapitre (feuille CHECKLIST_CHAPITRE.md)
3. **Marcus + Elias** travaillent en duo ⭐ NOUVEAU :
   - Marcus pitch le concept + structure narrative
   - Elias planifie les effets AVEC justifications narratives
   - Chaque effet doit découler d'une ACTION ou d'un ÉVÉNEMENT
   - Pas de "saupoudrage" (préférer moins d'effets, plus impactants)
4. **Writers' Room** enrichit (Zara, Théo, Sam, Nadia) — sur le plan intégré
5. **Claude** rédige directement le chapitre complet :
   - Structure de l'arbre
   - Péripéties avec narrations FLUIDES et DENSES
   - Choix et conséquences avec EFFETS justifiés narrativement
   - Vérification des fourchettes par chemin
   - Métriques
6. **Sacha** vérifie la conformité technique (incluant les EFFETS et leurs justifications)
7. **Viktor + Mira** valident le chapitre
8. **🛑 POINT DE CONTRÔLE** : L'utilisateur revoit le chapitre
9. **Claude** met à jour `chapters/CONTINUITE.md`

### Format du fichier chapitre

```markdown
# CHAPITRE : [Titre]

**Biome :** [X]
**PNJ :** [Nom]
**Péripéties :** [X] (chemin joueur : [X])
**Fins :** [X]

**Difficulté ressources :**
| Ressource | Niveau | Fourchette |
|-----------|--------|------------|
| Matériel  | [X]    | [X à X]    |
| Équipage  | [X]    | [X à X]    |
| Stabilité | [X]    | [X à X]    |

---

## STRUCTURE DE L'ARBRE

[Schéma ASCII de l'arbre narratif]

---

## PÉRIPÉTIE 1 : [Titre]
**[Tension : X/10 — Description]**

---

**NARRATION 1**
[Texte fluide, 2-3 phrases, ~200-280 caractères]

**NARRATION 2**
[Suite, même densité]

[... ~4-6 narrations par péripétie]

---

**OPTION 1 :**
**Choix :** "[Action concrète]"
**Conséquence :** [Résultat vécu, tutoiement, ~300-450 caractères]
**Effets :** [SFD V5]
**→ Mène à : P[X]**

**OPTION 2 :**
[Même format]

---

[Péripéties suivantes...]

---

## MÉTRIQUES DU CHAPITRE

[Tableau récapitulatif]

---

## VÉRIFICATION DES EFFETS PAR CHEMIN

| Chemin | Matériel | Équipage | Stabilité | Conforme ? |
|--------|----------|----------|-----------|------------|
| 1      |          |          |           |            |
| 2      |          |          |           |            |
| ...    |          |          |           |            |

---

## VALIDATION

- **Sacha Morel :** [CONFORME / NON CONFORME]
- **Viktor Kessler :** [VALIDÉ / À RETRAVAILLER]
- **Mira Okonkwo :** [VALIDÉ / À RETRAVAILLER]
```

### Style des narrations (CRITIQUE)

```
╔═══════════════════════════════════════════════════════════════╗
║  NARRATIONS FLUIDES ET DENSES                                  ║
╠═══════════════════════════════════════════════════════════════╣
║                                                                ║
║  ❌ INTERDIT : Phrases ultra-courtes, style haché              ║
║     "L'air est froid. Trop froid. Les systèmes clignotent."    ║
║                                                                ║
║  ✅ CORRECT : Phrases fluides, denses, immersives              ║
║     "Le sas s'ouvre sur un couloir qui n'a plus rien           ║
║      d'humain. Les parois métalliques ont disparu sous         ║
║      une croûte organique, boursouflée et luisante, qui        ║
║      pulse faiblement comme si le vaisseau respirait."         ║
║                                                                ║
║  → Chaque narration = 2-3 phrases FLUIDES                      ║
║  → Densité sensorielle (2+ sens)                               ║
║  → Phrases longues pour exploration, courtes pour action       ║
║                                                                ║
╚═══════════════════════════════════════════════════════════════╝
```

### Effets sur les ressources (CRITIQUE)

```
╔═══════════════════════════════════════════════════════════════╗
║  ⚠️  ~70% DES PÉRIPÉTIES DOIVENT AVOIR UN EFFET               ║
╠═══════════════════════════════════════════════════════════════╣
║                                                                ║
║  Ressources principales : Matériel, Équipage, Stabilité       ║
║  → Doivent apparaître dans ~70% des options                   ║
║  → CHAQUE CHEMIN doit respecter la fourchette définie         ║
║                                                                ║
║  ❌ INTERDIT : Série de péripéties sans effet                 ║
║     P1 → Effets : Aucun                                        ║
║     P2 → Effets : Aucun                                        ║
║     P3 → Effets : Aucun   ← Le joueur ne subit rien !         ║
║                                                                ║
║  ✅ CORRECT : Effets répartis sur le chapitre                 ║
║     P1 O1 → Effets : Aucun (mise en place)                    ║
║     P1 O2 → Effets : Équipage -1                              ║
║     P2 O1 → Effets : Matériel -1                              ║
║     P2 O2 → Effets : Stabilité -2                             ║
║                                                                ║
║  → Vérifier TOUS les chemins possibles                        ║
║  → Total par chemin DOIT être dans la fourchette              ║
║                                                                ║
╚═══════════════════════════════════════════════════════════════╝
```

### Les FINS sont des PÉRIPÉTIES

```
╔═══════════════════════════════════════════════════════════════╗
║  ⚠️  PAS D'ÉPILOGUE ARTIFICIEL                                 ║
╠═══════════════════════════════════════════════════════════════╣
║                                                                ║
║  Une FIN = une péripétie normale avec :                        ║
║  • Des narrations                                              ║
║  • Des choix                                                   ║
║  • Des conséquences qui TERMINENT sur une action               ║
║                                                                ║
║  ❌ INTERDIT : Épilogue narratif sans choix                    ║
║     "La navette s'arrime. Vous êtes en sécurité..."            ║
║     [FIN DU CHAPITRE]                                          ║
║                                                                ║
║  ✅ CORRECT : Péripétie finale avec action                     ║
║     Choix : "Rester avec Virgil"                               ║
║     Conséquence : "Tu t'assois à côté de lui..."               ║
║     → FIN A — VICTOIRE                                         ║
║                                                                ║
╚═══════════════════════════════════════════════════════════════╝
```

### Point de contrôle utilisateur

```
═══════════════════════════════════════════════════════════════
🛑 SESSION 1 TERMINÉE — VALIDATION UTILISATEUR
═══════════════════════════════════════════════════════════════

Le chapitre est rédigé. Voici un résumé :

CHAPITRE : [Titre]
BIOME : [X]
PNJ : [Nom]
PÉRIPÉTIES : [X] (chemin joueur : [X])
FINS : [X]

VALIDATION VIKTOR : [VALIDÉ / À RETRAVAILLER]
VALIDATION MIRA : [VALIDÉ / À RETRAVAILLER]

DOCUMENT PRODUIT : chapters/chapitre_[titre].md

───────────────────────────────────────────────────────────────
QUESTIONS POUR L'UTILISATEUR :

1. Le chapitre te convient-il ?
2. Y a-t-il des éléments à modifier ?
3. Faut-il une SESSION 2 (relecture approfondie) ?

───────────────────────────────────────────────────────────────
```

---

## SESSION 2 : RELECTURE (optionnelle)

### Quand lancer cette session ?

| Session 2 RECOMMANDÉE | Session 2 OPTIONNELLE |
|-----------------------|-----------------------|
| 5 premiers chapitres du projet | Après rodage du workflow |
| Chapitre clé dans l'arc | Chapitre standard bien maîtrisé |
| Nouveau biome jamais écrit | Biome déjà écrit 2+ fois |
| Nouveau PNJ jamais écrit | PNJ déjà rodé |
| Doute après Session 1 | Session 1 très satisfaisante |

### Documents à charger

```
CHARGER EN DÉBUT DE SESSION 2 :
├── writing-rules/REGLES_ECRITURE.md
├── writing-rules/RELECTEURS.md
├── chapters/chapitre_[titre].md  ← TEXTE À RELIRE
└── LORE/PERSONNAGES/Psychatrie [PNJ].md
```

### Déroulement

1. **Viktor** relit et note les problèmes de cohérence
2. **Mira** relit et note les problèmes de style/émotion
3. **Claude** applique les corrections
4. **🛑 VALIDATION FINALE**

---

## Récapitulatif des fichiers

| Session | Produit |
|---------|---------|
| **Session 1** | `chapters/chapitre_[titre].md` (complet) |
| **Session 2** | Corrections dans le même fichier |

**UN SEUL FICHIER. PAS DE DOUBLONS.**

---

## Commandes de démarrage rapide

### Démarrer Session 1
```
"Nouveau chapitre Space Blight"
→ Claude donne la feuille de paramètres
→ Utilisateur remplit
→ Conception + Rédaction dans le même flux
→ Produit : chapters/chapitre_[titre].md
```

### Démarrer Session 2 (si nécessaire)
```
"Session 2 : Relecture du chapitre [Titre]"
→ Claude charge le fichier + grilles relecteurs
→ Viktor et Mira relisent
→ Corrections appliquées dans le même fichier
```

---

## Notes importantes

1. **Un seul fichier par chapitre** — Le plan et la rédaction sont fusionnés. Pas de `PLAN_` puis `_BRUT` puis `_FINAL`. Un seul fichier : `chapitre_[titre].md`.

2. **Narrations fluides** — Référence : `chapitre_la_nichee.md`. Pas de phrases hachées. Densité sensorielle. Immersion.

3. **Les fins sont des péripéties** — Avec choix et conséquences qui terminent sur une action, pas sur un épilogue narratif.

4. **L'utilisateur valide à chaque étape** — Rien ne passe automatiquement sans son accord.

5. **CONTINUITE.md** — Toujours consulter avant, toujours mettre à jour après.
