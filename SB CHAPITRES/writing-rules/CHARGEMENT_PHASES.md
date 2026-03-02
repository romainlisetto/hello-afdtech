# CHARGEMENT PAR PHASES — Discipline de la fenêtre de contexte

> **OBJECTIF** : Maximiser l'espace disponible pour la rédaction en ne chargeant que les fichiers nécessaires à chaque phase.

---

## PRINCIPE FONDAMENTAL

```
╔═══════════════════════════════════════════════════════════════╗
║  NE CHARGER QUE CE QUI EST NÉCESSAIRE À LA PHASE EN COURS     ║
╠═══════════════════════════════════════════════════════════════╣
║                                                                ║
║  Phase 0-1 : Conception → Fichiers de conception               ║
║  Phase 2   : Validation → Fichiers déjà chargés + grilles     ║
║  Phase 3   : Rédaction  → Règles d'écriture + plan validé     ║
║  Phase 4   : Relecture  → Grilles relecteurs + chapitre       ║
║  Phase 5   : Livraison  → CONTINUITE.md uniquement            ║
║                                                                ║
║  ⛔ INTERDIT : Tout charger dès le début                      ║
║  ✅ CORRECT : Demander les fichiers au fur et à mesure        ║
║                                                                ║
╚═══════════════════════════════════════════════════════════════╝
```

---

## PHASE 0 : PRÉPARATION

**Objectif** : Cadrer le chapitre (biome, PNJ, difficulté)

**Fichiers à charger :**
```
├── chapters/CONTINUITE.md          (mémoire inter-chapitres)
├── writing-rules/CHECKLIST_CHAPITRE.md  (paramètres à remplir)
└── writing-rules/SYSTEME_RESSOURCES.md  (fourchettes de difficulté)
```

**Fichiers lore (selon le chapitre) :**
```
├── LORE/MEGASTRUCTURE/BIOME_[X].md      (biome choisi)
└── LORE/PERSONNAGES/Psychatrie [PNJ].md (PNJ du chapitre)
```

**NE PAS CHARGER :** Show Runner, Writers' Room, Relecteurs, Règles d'écriture

---

## PHASE 1A : CONCEPTION (Marcus + Elias + Céleste)

**Objectif** : Créer le plan scénaristique avec effets justifiés

**Fichiers à charger (en plus de Phase 0) :**
```
├── writing-rules/SHOW_RUNNER.md     (personas Marcus + Elias, template plan)
├── writing-rules/PATTERNS_STRUCTURE.md  (patterns narratifs)
└── LORE/LA_BIBLE.md                 (index central du lore)
```

**NE PAS CHARGER :** Writers' Room (Phase 1B), Relecteurs (Phase 4), Règles d'écriture (Phase 3)

---

## PHASE 1B : WRITERS' ROOM (Enrichissement)

**Objectif** : Enrichir le plan avec les 4 spécialistes

**Fichiers à charger (en plus de Phase 1A) :**
```
└── writing-rules/WRITERS_ROOM.md    (personas Zara, Théo, Sam, Nadia)
```

**Peut décharger :** PATTERNS_STRUCTURE.md (déjà utilisé)

---

## PHASE 2 : VALIDATION DU PLAN (Viktor + Mira)

**Objectif** : Valider le plan avant rédaction

**Fichiers à charger :**
```
└── writing-rules/RELECTEURS.md      (grilles Viktor + Mira sur le plan)
    → UNIQUEMENT les sections Viktor et Mira
```

**Peut décharger :** WRITERS_ROOM.md, LA_BIBLE.md

---

## PHASE 3 : RÉDACTION

**Objectif** : Écrire les péripéties selon le plan validé

**Fichiers à charger :**
```
├── writing-rules/REGLES_ECRITURE.md     (style, narrations, choix)
├── writing-rules/WORKFLOW_SESSIONS.md   (template fichier chapitre)
└── [Plan validé en mémoire]
```

**Peut décharger :** SHOW_RUNNER.md (plan déjà fait), PATTERNS_STRUCTURE.md

**CRITIQUE :** Cette phase nécessite beaucoup d'espace pour la rédaction.
Minimiser les fichiers chargés.

---

## PHASE 4 : RELECTURE

**Objectif** : Valider le chapitre rédigé

**Fichiers à charger :**
```
├── writing-rules/RELECTEURS.md      (grilles Sacha, Viktor, Mira, Léon, Céleste)
├── chapters/chapitre_[titre].md     (texte à relire)
└── chapters/CONTINUITE.md           (pour vérification Céleste)
```

**Peut décharger :** REGLES_ECRITURE.md (rédaction terminée)

---

## PHASE 5 : LIVRAISON

**Objectif** : Sauvegarder et mettre à jour la continuité

**Fichiers à charger :**
```
└── chapters/CONTINUITE.md           (à mettre à jour)
```

**Peut décharger :** Tout le reste

---

## COMMANDES DE CHARGEMENT

Pour demander le chargement d'une phase :

| Commande | Action |
|----------|--------|
| `"Phase 0 : Préparer chapitre [Titre]"` | Charger CONTINUITE + CHECKLIST + biome + PNJ |
| `"Phase 1A : Conception"` | Charger SHOW_RUNNER + PATTERNS |
| `"Phase 1B : Writers' Room"` | Charger WRITERS_ROOM |
| `"Phase 2 : Validation"` | Charger RELECTEURS (Viktor + Mira) |
| `"Phase 3 : Rédaction"` | Charger REGLES_ECRITURE + WORKFLOW_SESSIONS |
| `"Phase 4 : Relecture"` | Charger RELECTEURS complet |
| `"Phase 5 : Livraison"` | Charger CONTINUITE |

---

## ESTIMATION DES TAILLES

| Fichier | Lignes approx. | Quand charger |
|---------|----------------|---------------|
| CONTINUITE.md | ~150 | Phase 0, 4, 5 |
| SHOW_RUNNER.md | ~980 | Phase 1A |
| WRITERS_ROOM.md | ~700 | Phase 1B |
| RELECTEURS.md | ~990 | Phase 2, 4 |
| REGLES_ECRITURE.md | ~400 | Phase 3 |
| WORKFLOW_SESSIONS.md | ~400 | Phase 3 |
| PATTERNS_STRUCTURE.md | ~500 | Phase 1A |
| SYSTEME_RESSOURCES.md | ~400 | Phase 0 |
| Biome (variable) | ~200-400 | Phase 0 |
| Psychatrie PNJ | ~200-300 | Phase 0 |

**Total potentiel si tout chargé :** ~5000+ lignes
**Par phase :** ~1000-1500 lignes max

---

## RAPPEL : DISCIPLINE

```
╔═══════════════════════════════════════════════════════════════╗
║  AVANT DE DEMANDER UN FICHIER, SE POSER LA QUESTION :         ║
║                                                                ║
║  "En ai-je VRAIMENT besoin pour la phase en cours ?"          ║
║                                                                ║
║  Si la réponse est "peut-être" → NE PAS CHARGER               ║
║  Si la réponse est "oui, absolument" → CHARGER                ║
║                                                                ║
╚═══════════════════════════════════════════════════════════════╝
```

---

*Dernière mise à jour : 28 Janvier 2026*
