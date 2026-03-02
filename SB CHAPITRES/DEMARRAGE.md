# DÉMARRAGE RAPIDE — Space Blight

**Ce fichier est le point d'entrée pour toute nouvelle session d'écriture.**

---

## COMMANDE DE DÉMARRAGE

Pour lancer une session, dis simplement :

```
"Nouveau chapitre Space Blight"
```

ou

```
"Session 1 : Conception"
```

---

## CE QUE CLAUDE DOIT FAIRE

Quand tu vois cette commande, exécute immédiatement :

### ÉTAPE 1 : Charger les documents de base
```
CHARGER :
├── writing-rules/REGLES_ECRITURE.md
├── writing-rules/SHOW_RUNNER.md
├── writing-rules/WRITERS_ROOM.md
├── writing-rules/PATTERNS_STRUCTURE.md
├── writing-rules/CHECKLIST_CHAPITRE.md
├── LORE/LA_BIBLE.md (index central)
└── chapters/CONTINUITE.md (mémoire inter-chapitres)
```

### ÉTAPE 2 : Donner la feuille de paramètres COMPLÈTE

Afficher la feuille de paramètres issue de `CHECKLIST_CHAPITRE.md` (Partie 1) :

```
═══════════════════════════════════════════════════════════════
PARAMÈTRES CHAPITRE : _______________
═══════════════════════════════════════════════════════════════

BIOME :
LIEU :
PÉRIPÉTIES : [10-15, défaut: 12]
PNJ :

FIL ROUGE :
├── Contexte : (POURQUOI le joueur et le PNJ sont là)
├── Menace : (CE QUI les pousse à avancer)
└── Résolution : (Comment ça peut finir)

AMBIANCE :
├── Atmosphère : (Horreur / Survie / Exploration / Mystère / Action)
├── Danger : (Bas / Moyen / Élevé / Critique)
└── Rythme : (Lent / Modéré / Soutenu)

ARC DU PNJ :
├── État initial : (Comment est le PNJ au début)
├── Trigger/Carburant : (À exploiter selon sa fiche psy)
└── Évolution : (Comment il peut changer)

STRUCTURE :
├── Pattern inspirant : [#X - Nom] (voir PATTERNS_STRUCTURE.md)
├── Type d'arbre : (Linéaire / Ramifié / Convergent)
├── Fins possibles : (1 à 4)
└── Morts possibles : (0 / 1-2 / 3+)

ACTIONS SPÉCIALES (2-4 minimum) :
├── Action 1 :
├── Action 2 :
├── Action 3 :
└── Action 4 :

DIFFICULTÉ PAR RESSOURCE (OBLIGATOIRE) :
┌────────────────────┬─────────────┬──────────────┐
│ Ressource          │ Niveau      │ Fourchette   │
├────────────────────┼─────────────┼──────────────┤
│ Matériel           │ [_________] │ [____ à ___] │
│ Équipage           │ [_________] │ [____ à ___] │
│ Stabilité Faille   │ [_________] │ [____ à ___] │
└────────────────────┴─────────────┴──────────────┘

Niveaux : Serein (+2 à 0) | Neutre (+2 à 0) | Tendu (-3 à -5)
          Critique (-6 à -9) | Fiasco (-9 à -12)

EFFETS PONCTUELS PRÉVUS :
[ ] PV  [ ] Acquisition objet  [ ] Mort du personnage actif (ignorant les PV)

RESSOURCES LORE À CHARGER :
[ ] Religion/Temple     [ ] Technologie
[ ] Corporations        [ ] Chronologie/Histoire
[ ] Factions            [ ] Autre : ___

OPTIONNEL :
├── Callback lore :
├── Créatures :
├── Objet clé :
└── Thème :

═══════════════════════════════════════════════════════════════
```

**Ajouter :** "Remplis ce que tu veux, laisse vide ce que tu veux que Marcus et la Writers' Room proposent."

### ÉTAPE 3 : Réception des paramètres

Une fois les paramètres reçus :

1. **Charger** le biome correspondant (`LORE/MEGASTRUCTURE/BIOME_[X].md`)
2. **Charger** la fiche du PNJ (`LORE/PERSONNAGES/Psychatrie [PNJ].md`)
3. **Charger** les ressources lore cochées
4. **Lancer** la Phase 1A : Trio Marcus + Elias + Céleste (plan intégré)
5. **Lancer** la Phase 1B : Writers' Room (enrichissement)
6. **Soumettre** le plan à Viktor et Mira pour validation
7. **Point de contrôle utilisateur** avant Session 2

---

## RAPPEL CRITIQUE

```
⚠️ STRUCTURE D'UN CHAPITRE :
├── TOTAL dans l'arbre : 10-15 péripéties
├── CHEMIN du joueur : ~5-6 péripéties par partie
└── ⛔ JAMAIS de chapitre linéaire de 10+ péripéties
```

Le joueur ne traverse PAS toutes les péripéties. Il suit UN chemin parmi les embranchements.

```
⚠️ MORT DU PERSONNAGE ACTIF :
├── Le PNJ ne peut PAS mourir
├── Seul le personnage actif (joueur) peut mourir
├── Mort = conséquence d'un mauvais choix (ignorer les PV)
└── Exemple : toucher un engin qui explose
```

---

## AUTRES COMMANDES

| Commande | Action |
|----------|--------|
| `"Session 2 : Rédaction de [Titre]"` | Charger le plan et rédiger le chapitre |
| `"Session 3 : Relecture de [Titre]"` | Relecture critique Viktor + Mira |

---

## WORKFLOW COMPLET

```
SESSION 1 : CONCEPTION
├── Paramètres utilisateur
├── Phase 1A : Marcus + Elias + Céleste (plan intégré)
├── Phase 1B : Writers' Room (enrichissement)
├── Viktor + Mira valident le PLAN
└── → Produit : chapters/PLAN_[Titre].md

SESSION 2 : RÉDACTION
├── Charger le plan validé
├── Rédaction des péripéties (format chapitre complet)
├── 2 passes de vérification
└── → Produit : chapters/chapitre_[titre].md

SESSION 3 : RELECTURE (recommandée)
├── Viktor + Mira relisent le TEXTE
├── Corrections appliquées
└── → Produit : chapters/chapitre_[titre]_FINAL.md
```

---

## DOCUMENTS DE RÉFÉRENCE

| Document | Rôle |
|----------|------|
| `writing-rules/CHECKLIST_CHAPITRE.md` | Paramètres + Vérifications |
| `writing-rules/WORKFLOW_SESSIONS.md` | Détail des 3 sessions |
| `chapters/CONTINUITE.md` | Mémoire inter-chapitres |
| `chapters/PLAN_TEMPLATE.md` | Template du plan scénaristique |
| `LORE/LA_BIBLE.md` | Index central du lore |

---

**Ce fichier doit être lu EN PREMIER dans toute nouvelle conversation Space Blight.**
