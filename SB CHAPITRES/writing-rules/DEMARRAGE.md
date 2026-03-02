# DÉMARRAGE D'UN CHAPITRE SPACE BLIGHT

## Déclencheur

Quand l'utilisateur dit :
- "Démarre un nouveau chapitre Space Blight"
- "Nouveau chapitre"
- "On fait un chapitre"
- Ou toute formulation similaire

---

## Étape 1 : Consulter la continuité

Claude charge `chapters/CONTINUITE.md` pour vérifier :
- Les biomes déjà utilisés
- Les thèmes/concepts déjà explorés
- Le lore déjà révélé au joueur
- Éviter les redondances

---

## Étape 2 : Donner la feuille de paramètres

Claude donne la feuille de paramètres (voir `CHECKLIST_CHAPITRE.md` - Partie 1).

Claude ajoute : "Remplis ce que tu veux, laisse vide ce que tu veux que Marcus et la Writers' Room proposent."

---

## Étape 3 : Réception des paramètres

Quand l'utilisateur renvoie la feuille remplie, Claude :

### 3.1 Charge les fichiers de base

```
TOUJOURS CHARGER :
├── writing-rules/REGLES_ECRITURE_CONDENSEES.md
├── writing-rules/SHOW_RUNNER.md
├── writing-rules/WRITERS_ROOM.md
├── writing-rules/PATTERNS_STRUCTURE.md
├── LORE/LA_BIBLE.md (index central)
├── LORE/MEGASTRUCTURE/BIOME_[X].md (selon biome choisi)
└── LORE/PERSONNAGES/Psychatrie [PNJ].md (selon PNJ choisi)
```

### 3.2 Charge les fichiers lore à la demande

Selon les cases cochées dans "RESSOURCES LORE À CHARGER" :

| Case cochée | Fichiers à charger |
|-------------|-------------------|
| Religion/Temple | `LORE/RELIGION_POLITIQUE/*.md` |
| Corporations | `LORE/CORPORATIONS/[nom].md` |
| Factions | `LORE/FACTIONS/[nom].md` |
| Technologie | `LORE/TECHNOLOGIE/*.md` |
| Chronologie | `LORE/HISTOIRE/CHRONOLOGIE COMPLETE.md` |

### 3.3 Lance la conception

1. **Marcus** pitch le concept basé sur les paramètres
2. **Writers' Room** enrichit (Zara, Théo, Sam, Nadia)
3. **Marcus** intègre et produit le plan scénaristique
4. **Viktor + Mira** valident le plan
5. **Point de contrôle utilisateur**

---

## Étape 4 : Fin de Session 1

Quand le plan est validé :

1. Sauvegarder `chapters/PLAN_[Titre].md`
2. Mettre à jour `chapters/CONTINUITE.md` avec :
   - Biome utilisé
   - Thème/concept du chapitre
   - Lore révélé
3. Proposer de passer en Session 2 (nouvelle conversation)

---

## Rappel : Workflow complet

```
SESSION 1 : CONCEPTION
├── Paramètres → Marcus → Writers' Room → Plan
├── Viktor + Mira valident
└── Produit : PLAN_[Titre].md

SESSION 2 : RÉDACTION
├── Charge le plan + biome + PNJ
├── Rédige les péripéties
├── 2 passes de vérification
└── Produit : [Titre]_BRUT.md

SESSION 3 : RELECTURE (recommandée)
├── Viktor + Mira relisent le texte
├── Corrections
└── Produit : [Titre]_FINAL.md
```

---

## Documents de référence

| Document | Rôle |
|----------|------|
| `CHECKLIST_CHAPITRE.md` | Paramètres + Vérifications |
| `WORKFLOW_SESSIONS.md` | Détail des 3 sessions |
| `chapters/CONTINUITE.md` | Mémoire inter-chapitres |
| `LORE/LA_BIBLE.md` | Index central du lore |
