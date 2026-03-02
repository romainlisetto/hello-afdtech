# CHECKLIST CHAPITRE — Document Unique

> **USAGE** : Ce document est la référence unique pour créer un chapitre.
> - **PARTIE 1** : Paramètres à remplir AVANT la conception
> - **PARTIE 2** : Vérifications APRÈS la rédaction

---

## PARTIE 1 : PARAMÈTRES À FOURNIR

### 1.1 Feuille de paramètres

```
═══════════════════════════════════════════════════════════════
PARAMÈTRES CHAPITRE : _______________
═══════════════════════════════════════════════════════════════

BIOME :
LIEU :
PÉRIPÉTIES : [12-20, défaut: 15] (hors actions spéciales)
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

ACTIONS SPÉCIALES (4 obligatoires, hors décompte péripéties) :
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

EFFETS PONCTUELS PRÉVUS (minimums obligatoires) :
[ ] Mort personnage actif : ___ (minimum 1)
[ ] Mort subite (équipage complet) : ___ (minimum 1)
[ ] Acquisition objet : ___ (minimum 2)
[ ] PV (gain ou perte) : ___ (pas de minimum)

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

### 1.2 Rappels sur les paramètres

#### Biomes disponibles

| Biome | Fichier |
|-------|---------|
| Immergé | `LORE/MEGASTRUCTURE/BIOME_IMMERGE.md` |
| Jungle | `LORE/MEGASTRUCTURE/BIOME_JUNGLE.md` |
| Nid | `LORE/MEGASTRUCTURE/BIOME_NID.md` |
| Néant | `LORE/MEGASTRUCTURE/BIOME_NEANT.md` |
| Rouille | `LORE/MEGASTRUCTURE/BIOME_ROUILLE.md` |
| Toundra | `LORE/MEGASTRUCTURE/BIOME_TOUNDRA.md` |
| Usine | `LORE/MEGASTRUCTURE/BIOME_USINE.md` |
| Ville | `LORE/MEGASTRUCTURE/BIOME_VILLE.md` |

#### PNJ disponibles

| PNJ | Fichier | Spécialité |
|-----|---------|------------|
| Virgil | `LORE/PERSONNAGES/Psychatrie Virgil.md` | Sécurité, combat |
| Chandra | `LORE/PERSONNAGES/Psychatrie Chandra.md` | Science, analyse |
| Rodrigue | `LORE/PERSONNAGES/Psychatrie Rodrigue.md` | Médecine, soin |
| Farah | `LORE/PERSONNAGES/Psychatrie Farah.md` | Ingénierie, réparation |
| Chuck | `LORE/PERSONNAGES/Psychatrie Chuck.md` | Pilotage, mécanique |
| Eunji | `LORE/PERSONNAGES/Psychatrie Eunji.md` | Hacking, systèmes |
| Jenny | `LORE/PERSONNAGES/Psychatrie Jenny.md` | Botanique, diplomatie |
| Marie | `LORE/PERSONNAGES/Psychatrie Marie.md` | Linguistique, archives |

#### Exemples d'actions spéciales par PNJ

| PNJ | Exemple |
|-----|---------|
| Virgil | *[Virgil neutralise la menace]* → Élimine l'obstacle |
| Chandra | *[Chandra analyse l'anomalie]* → Révèle la nature du phénomène |
| Rodrigue | *[Rodrigue soigne ta blessure]* → Récupère des PV |
| Farah | *[Farah répare le générateur]* → Restaure un système |
| Chuck | *[Chuck force le passage]* → Ouvre un accès (bruyant) |
| Eunji | *[Eunji pirate le terminal]* → Désactive une sécurité |
| Jenny | *[Jenny analyse la plante]* → Révèle un passage/danger |
| Marie | *[Marie déchiffre les glyphes]* → Révèle l'histoire du lieu |

#### Difficulté par ressource (par CHEMIN)

| Niveau | Fourchette |
|--------|------------|
| Serein | +2 à 0 |
| Neutre | +2 à 0 |
| Tendu | -3 à -5 |
| Critique | -6 à -9 |
| Fiasco | -9 à -12 |

---

## PARTIE 2 : VÉRIFICATIONS APRÈS RÉDACTION

### 2.1 Structure arborescente

- [ ] Toutes les péripéties ont au moins une connexion entrante (sauf P1)
- [ ] Toutes les péripéties ont exactement 2 connexions sortantes (sauf FINs et Morts subites)
- [ ] Aucune péripétie orpheline
- [ ] Tous les chemins mènent à une FIN ou une Mort subite
- [ ] Nombre de péripéties par chemin cohérent (~6-8)

#### Diversité structurelle

- [ ] **Anti-ligne-droite** : Max 2 péripéties consécutives où A et B → même destination
- [ ] **Embranchement précoce** : Un vrai choix (destinations différentes) avant P4
- [ ] **Variété** : Forme différente du chapitre précédent

#### 🔴 Distinction des choix (CRITIQUE)

- [ ] **Aucun choix identique** : Chaque option a un texte de conséquence DIFFÉRENT
- [ ] **Effets distincts** : Si deux choix convergent (→ même P?), au moins un effet secondaire diffère
- [ ] **Pas de "(Option identique)"** : JAMAIS de mention "convergence" ou "identique" dans les options
- [ ] **Test de suppression** : Si on supprime un choix, le chapitre perd-il quelque chose ? Si non → réécrire

### 2.2 Format technique

- [ ] Narrations ≤ 300 caractères
- [ ] Choix ≤ 140 caractères
- [ ] Conséquences ≤ 500 caractères
- [ ] Tutoiement dans les conséquences ("Tu...")
- [ ] Guillemets anglais pour dialogues (" ")
- [ ] Syntaxe genre respectée (`<e>`, `<heureux/heureuse>`)
- [ ] Un seul locuteur par narration
- [ ] Pas de dialogue direct dans les conséquences

### 2.3 Cohérence narrative

- [ ] Chaque conséquence "prépare" logiquement la péripétie suivante
- [ ] Pas de répétition conséquence → narration suivante
- [ ] Les points de convergence sont justifiés narrativement
- [ ] Le ton reste cohérent tout au long du chapitre
- [ ] Le PNJ agit selon sa fiche psychologique

### 2.4 Cohérence des ressources (CRITIQUE)

**⚠️ VÉRIFICATION OBLIGATOIRE — ~70% des péripéties doivent avoir un effet Matériel/Équipage/Stabilité**

#### Étape 1 : Lister tous les chemins possibles
```
Chemin 1 : P1 → ... → FIN X
Chemin 2 : P1 → ... → FIN Y
[etc.]
```

#### Étape 2 : Calculer le total des effets par chemin
```
| Chemin | Matériel | Équipage | Stabilité | Conforme ? |
|--------|----------|----------|-----------|------------|
| 1      |          |          |           |            |
| 2      |          |          |           |            |
```

#### Étape 3 : Vérifier que CHAQUE chemin respecte les fourchettes définies
- [ ] Chaque CHEMIN respecte la fourchette de Matériel
- [ ] Chaque CHEMIN respecte la fourchette d'Équipage
- [ ] Chaque CHEMIN respecte la fourchette de Stabilité de la Faille
- [ ] ~70% des péripéties ont un effet sur Matériel, Équipage ou Stabilité

### 2.5 Actions spéciales

- [ ] **Exactement 4 actions spéciales** présentes
- [ ] Les actions spéciales ne sont PAS comptées dans le total des péripéties
- [ ] Chaque action est cohérente avec l'expertise du PNJ requis
- [ ] Les actions offrent une alternative intéressante (pas juste "meilleure")
- [ ] Les chemins passant par les actions spéciales respectent les fourchettes

### 2.6 Effets ponctuels obligatoires

- [ ] **≥ 1 Mort personnage actif** (le joueur meurt, ignorant les PV)
- [ ] **≥ 1 Mort subite** (équipage complet meurt = game over)
- [ ] **≥ 2 Acquisitions d'objet** (objets récupérables)
- [ ] Effets PV présents (gain ou perte, pas de minimum)

### 2.7 Tableau de validation

```
| Péripétie | Entrées | Option A → | Option B → | Option Spé → | Perso requis |
|-----------|---------|------------|------------|--------------|--------------|
| P1        | START   |            |            | -            | -            |
| P2        |         |            |            |              |              |
| ...       |         |            |            |              |              |
| FIN A     |         | -          | -          | -            | -            |
```

---

## PARTIE 3 : RAPPEL STRUCTURE CHAPITRE

```
╔═══════════════════════════════════════════════════════════════╗
║  DISTINCTION FONDAMENTALE                                      ║
╠═══════════════════════════════════════════════════════════════╣
║                                                                ║
║  CHAPITRE (arbre complet) : 12-20 péripéties TOTAL             ║
║  + 4 ACTIONS SPÉCIALES (hors décompte)                         ║
║  CHEMIN JOUEUR (une partie) : ~6-8 péripéties traversées       ║
║                                                                ║
║  Le joueur ne voit PAS toutes les péripéties du chapitre.      ║
║  Il traverse UN seul chemin parmi les embranchements.          ║
║                                                                ║
╚═══════════════════════════════════════════════════════════════╝

Exemple :

         P1              Le chapitre contient 15 péripéties + 4 actions spé
        /  \             mais le joueur n'en traverse que 6-8
      P2    P3           selon ses choix.
        \  /
         P4              Chemin possible :
        /  \             P1 → P2 → P4 → P5 → P7 → P8 = 6 péripéties
      P5    P6
        \  /
         P7
        /  \
       P8   MORT SUBITE  ← Un choix peut mener à une mort subite (game over)
      /  \
  FIN A  FIN B

⛔ ERREUR COURANTE : Créer 15 péripéties en ligne droite
   → Le joueur traverse les 15 = TROP LONG
```

---

*Dernière mise à jour : 30 Janvier 2026*
