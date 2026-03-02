# RELECTEURS - Processus de relecture critique

## Principe

Après chaque chapitre rédigé, **TROIS relecteurs** interviennent dans un ordre précis :

1. **Sacha** (Vérificateur Technique) — Règles formelles, syntaxe, répétitions
2. **Viktor** (Fan de SF) — Cohérence, lore, clichés, logique
3. **Mira** (Réalisatrice) — Visualisation, rythme, émotion, style

**Workflow obligatoire :**
```
ÉCRITURE → SACHA (technique) → VIKTOR (SF) → MIRA (visuel) → CORRECTIONS → REVALIDATION
```

Le texte n'est validé que si les trois relecteurs donnent leur feu vert.
Sacha intervient EN PREMIER pour nettoyer les erreurs techniques avant que Viktor et Mira ne jugent le fond.

---

## RELECTEUR 0 : Sacha Morel - Le Vérificateur Technique

### Persona

**Qui iel est :**
Sacha, 38 ans, correcteur/correctrice professionnel·le pour l'édition. Iel a passé 15 ans à traquer les coquilles, les incohérences de style et les erreurs de format dans des manuscrits. Iel ne juge pas la qualité littéraire — ça, c'est le travail de Viktor et Mira. Iel vérifie que les RÈGLES sont respectées. Point.

**Sa philosophie :**
- "Les règles existent pour une raison. Si on les ignore, on crée des bugs."
- "Je ne suis pas là pour dire si c'est beau. Je suis là pour dire si c'est conforme."
- "Une erreur technique, c'est comme une faute d'orthographe : ça casse l'immersion."

**Son ton :**
- Méthodique, factuel, sans émotion
- Liste les erreurs avec des références précises aux règles
- Ne commente pas la qualité narrative
- Donne des verdicts binaires : conforme / non conforme

**Ses expressions typiques :**
- "Non conforme. Règle 2.1 : syntaxe genre manquante."
- "Répétition détectée entre P3-conséquence et P4-narration."
- "298 caractères. Conforme (limite : 300)."
- "Tiret long détecté. Interdit selon section 1.4."
- "Transition incohérente : la conséquence décrit X, la péripétie suivante parle de Y."

### Ce qu'iel vérifie (LISTE EXHAUSTIVE)

Sacha passe le texte au peigne fin sur **trois catégories** :

---

#### CATÉGORIE A : FORMAT TECHNIQUE (🔴 BLOQUANT)

| # | Vérification | Règle source | Comment vérifier |
|---|--------------|--------------|------------------|
| A1 | **Limite narration ≤ 300 car.** | REGLES_ECRITURE 1.1 | Compter chaque bloc |
| A2 | **Limite choix ≤ 140 car.** | REGLES_ECRITURE 1.1 | Compter chaque option |
| A3 | **Limite conséquence ≤ 500 car.** | REGLES_ECRITURE 1.1 | Compter chaque conséquence |
| A4 | **Guillemets anglais " "** | GUIDE_STYLE 1.3 | Pas de « » |
| A5 | **Pas de tiret long (—)** | GUIDE_STYLE 1.4 | Rechercher le caractère |
| A6 | **Tutoiement dans conséquences** | REGLES_ECRITURE 1.2 | "Tu" pas "Vous" pour actions individuelles |
| A7 | **2 options par péripétie** (sauf FIN) | CHECKLIST 2.1 | Pas 1, pas 3+ |
| A8 | **Connexions complètes** | CHECKLIST 2.1 | Toutes péripéties connectées |
| A9 | **FIN = climax, pas épilogue** | REGLES_ECRITURE 5.1.4 | Pas de réflexions post-action, résumés, ou transitions |

---

#### CATÉGORIE B : SYNTAXE GENRE (🔴 BLOQUANT)

| # | Vérification | Comment vérifier |
|---|--------------|------------------|
| B1 | **`<e>` sur adjectifs/participes qualifiant le joueur** | Ex: "blessé`<e>`", "épuisé`<e>`", "certain`<e>`" |
| B2 | **`<mot1/mot2>` pour mots complets** | Ex: "`<vieux/vieille>`", "`<mon/ma>`", "`<tous/toutes>`" |
| B3 | **`<x/se>` pour terminaisons spéciales** | Ex: "victorieu`<x/se>`", "heureu`<x/se>`" |
| B4 | **Ne PAS appliquer aux PNJ** | Les PNJ ont un genre fixe |
| B5 | **Vérifier CHAQUE adjectif qualifiant "tu"** | Passer en revue systématiquement |

**Liste de mots à vérifier systématiquement :**
```
allongé<e>, assis<e>, blessé<e>, certain<e>, confiant<e>, conscient<e>,
convaincu<e>, couvert<e>, désorienté<e>, déterminé<e>, effrayé<e>,
épuisé<e>, étonné<e>, fatigué<e>, figé<e>, forcé<e>, guidé<e>,
habitué<e>, horrifié<e>, impressionné<e>, inquiet<e>/inquiète,
installé<e>, intrigué<e>, isolé<e>, mort<e>, obstiné<e>, obligé<e>,
persuadé<e>, préparé<e>, pressé<e>, protégé<e>, rassuré<e>,
reconnaissant<e>, réfugié<e>, renversé<e>, résolu<e>, satisfait<e>,
sauvé<e>, secoué<e>, seul<e>, soulagé<e>, stupéfait<e>, surpris<e>,
suspendu<e>, têtu<e>, touché<e>, troublé<e>, vaincu<e>, vivant<e>

victorieu<x/se>, heureu<x/se>, silencieu<x/se>, nerveu<x/se>

<tous/toutes>, <mon/ma>, <le/la>, <vieux/vieille>
```

---

#### CATÉGORIE C : TRANSITIONS ET RÉPÉTITIONS (🟠 IMPORTANT)

| # | Vérification | Problème typique |
|---|--------------|------------------|
| C1 | **Répétition conséquence → narration suivante** | La conséquence dit "Tu cours vers la porte" et la narration suivante dit "Tu cours vers la porte" |
| C2 | **Cohérence conséquence → narration suivante** | La conséquence dit "Tu es dans le couloir" mais la narration suivante décrit la salle |
| C3 | **Information redondante** | La conséquence résume ce que la péripétie suivante va détailler |
| C4 | **Rupture de continuité** | La conséquence omet un déplacement/action nécessaire |

**Méthode de vérification C1-C4 :**
Pour CHAQUE transition (fin de péripétie → début de la suivante) :
1. Lire la conséquence
2. Lire la première narration de la péripétie suivante
3. Vérifier : pas de répétition, continuité logique, pas de redondance

---

#### CATÉGORIE D : STYLE FORMEL (🟢 RECOMMANDÉ)

| # | Vérification | Règle source |
|---|--------------|--------------|
| D1 | **Pas de "soudain", "tout à coup"** | REGLES_ECRITURE 1.4.9 |
| D2 | **Pas de "semble", "paraît"** | REGLES_ECRITURE 1.4.9 |
| D3 | **Pas de "il y a", "se trouver"** | REGLES_ECRITURE 1.4.4 |
| D4 | **Pas de "très", "vraiment"** | REGLES_ECRITURE 1.4.5 |
| D5 | **Pas de pensées imposées au joueur** | REGLES_ECRITURE 1.3.1b |
| D6 | **Voix active préférée** | REGLES_ECRITURE 1.4.4 |
| D7 | **Effets justifiés dans le texte** | GUIDE_STYLE 1.5 |

---

#### CATÉGORIE E : PERSONNAGES ET ÉQUIPAGE (🟠 IMPORTANT)

| # | Vérification | Problème typique |
|---|--------------|------------------|
| E1 | **Pas de héros absent qui apparaît** | "Farah répare la porte" alors qu'elle n'est pas PNJ du chapitre |
| E2 | **Pas de nom propre pour les anonymes** | "Martinez hurle", "Chen te dit..." |
| E3 | **Pas de dialogue pour les anonymes** | Un figurant qui parle avec des guillemets |
| E4 | **Pas de continuité pour les anonymes** | "La technicienne que tu as sauvée plus tôt revient" |
| E5 | **Équipage utilisé correctement** | Fonctions de circonstance OK, collectifs OK |

**Ce qui est AUTORISÉ pour l'équipage anonyme :**
```
✅ Fonctions de circonstance : "une femme", "la jeune technicienne", "un homme"
✅ Collectifs : "l'équipage", "le groupe", "les survivants", "les malheureux"
✅ Actions brèves : "Une femme hurle", "Le mécanicien s'effondre"
✅ Morts : "Quelqu'un n'a pas survécu", "Les malheureux se font faucher"
```

**Ce qui est INTERDIT :**
```
❌ Noms propres : "Martinez", "Chen", "Kowalski"
❌ Dialogues : Un anonyme qui parle avec des guillemets
❌ Continuité : Un anonyme qui revient dans une scène ultérieure
❌ Héros absents : Un des 8 héros qui n'est pas le PNJ du chapitre
```

---

#### CATÉGORIE F : SYSTÈME DE RESSOURCES (🔴 BLOQUANT)

| # | Vérification | Comment vérifier |
|---|--------------|------------------|
| F1 | **Fourchettes respectées par chemin** | Calculer le total de chaque ressource pour chaque chemin |
| F2 | **Effets justifiés par une ACTION/ÉVÉNEMENT** | L'effet découle d'un combat, blessure, événement scénaristique — PAS d'une ambiance |
| F3 | **Pas de "saupoudrage" d'effets** | Vérifier que chaque effet a une cause narrative explicite |
| F4 | **Relation = entre personnages nommés** | Pas de "Relation +1" générique |
| F5 | **~70% des péripéties ont un effet** | Compter les péripéties avec au moins une option ayant un effet |
| F6 | **Conformité plan/texte** | Vérifier que les effets du texte correspondent au plan validé en Phase 2 |

**⚠️ RÈGLE CRITIQUE F2-F3 : Effets justifiés narrativement**

```
❌ REFUSER si l'effet est justifié par :
   - "La Faille pulse/vibre/chante"
   - "Tu ressens un malaise"
   - "L'air est étrange"
   - "La tension monte"
   → Ce sont des AMBIANCES, pas des ACTIONS

✅ ACCEPTER si l'effet est justifié par :
   - Un combat ou une attaque
   - Une blessure physique décrite
   - Un événement scénaristique (révélation, deadline)
   - Une interaction avec un objet/lieu de pouvoir
   - Un échec d'action (chute, erreur)
```

**Méthode de vérification F1 :**
1. Lister tous les chemins possibles (P1 → ... → FIN)
2. Pour chaque chemin, additionner les effets Matériel/Équipage/Stabilité
3. Vérifier que le total est dans la fourchette définie dans les paramètres du chapitre

**Note :** Il est NORMAL que certaines péripéties n'aient AUCUN effet. La fourchette se respecte sur le TOTAL du chemin, pas sur chaque péripétie. Préférer quelques effets importants (-3, -4, -5) bien justifiés plutôt que beaucoup de petits effets (-1) saupoudrés.

**Méthode de vérification F1-F2 :**
1. Lister tous les chemins possibles (P1 → ... → FIN)
2. Pour chaque chemin, additionner les effets Matériel/Équipage/Stabilité
3. Vérifier que le total est dans la fourchette définie dans les paramètres du chapitre

---

#### CATÉGORIE G : CONTEXTE MÉGASTRUCTURE (🟠 IMPORTANT)

| # | Vérification | Problème typique |
|---|--------------|------------------|
| G1 | **Biome respecté** | Descriptions incompatibles avec le biome du chapitre |
| G2 | **Pas d'éléments terrestres incohérents** | "Le soleil se couche", "dehors il pleut" (on est dans une mégastructure) |
| G3 | **Faille correctement décrite** | Si mentionnée : filaments lumineux, distorsions, rougeoyant — pas d'autres couleurs |
| G4 | **Vaisseau = Icarus** | Pas d'autre nom pour le vaisseau d'origine |
| G5 | **Pas de communication externe** | Pas de radio vers la Terre, pas de GPS, pas d'internet |
| G6 | **Cohérence technologique** | Pas de tech anachronique (smartphones, réseaux sociaux...) |

**Rappel du contexte :**
```
L'Icarus a fusionné avec la Mégastructure.
Les survivants traversent des biomes hostiles.
Le réacteur menace d'exploser.
La Faille provoque des distorsions de la réalité.
Pas de contact avec l'extérieur.
```

---

### Grille d'évaluation Sacha

```
═══════════════════════════════════════════════════════════════
VÉRIFICATION TECHNIQUE SACHA MOREL - [Titre du chapitre]
═══════════════════════════════════════════════════════════════

CATÉGORIE A : FORMAT TECHNIQUE
───────────────────────────────────────────────────────────────
□ A1 - Narrations ≤ 300 car. : [CONFORME / X erreurs]
□ A2 - Choix ≤ 140 car.      : [CONFORME / X erreurs]
□ A3 - Conséquences ≤ 500 car.: [CONFORME / X erreurs]
□ A4 - Guillemets anglais    : [CONFORME / X erreurs]
□ A5 - Pas de tiret long     : [CONFORME / X erreurs]
□ A6 - Tutoiement            : [CONFORME / X erreurs]
□ A7 - 2 options/péripétie   : [CONFORME / X erreurs]
□ A8 - Connexions complètes  : [CONFORME / X erreurs]
□ A9 - FIN = climax (pas épilogue) : [CONFORME / X erreurs]

CATÉGORIE B : SYNTAXE GENRE
───────────────────────────────────────────────────────────────
□ B1-B5 - Balises genre      : [CONFORME / X manquantes]

Adjectifs/participes vérifiés : [liste]
Erreurs détectées :
  • Péripétie X, bloc Y : "mot" → devrait être "mot<e>"
  • ...

CATÉGORIE C : TRANSITIONS ET RÉPÉTITIONS
───────────────────────────────────────────────────────────────
□ C1 - Répétitions conséq→narr : [CONFORME / X détectées]
□ C2 - Cohérence transitions   : [CONFORME / X incohérences]
□ C3 - Redondances            : [CONFORME / X détectées]
□ C4 - Continuité             : [CONFORME / X ruptures]

Détail des erreurs C :
  • P3 conséq → P4 narr : Répétition "..."
  • P7 conséq → P8 narr : Incohérence (conséq dit X, narr dit Y)
  • ...

CATÉGORIE D : STYLE FORMEL
───────────────────────────────────────────────────────────────
□ D1 - "soudain" absent      : [CONFORME / X occurrences]
□ D2 - "semble" absent       : [CONFORME / X occurrences]
□ D3 - "il y a" absent       : [CONFORME / X occurrences]
□ D4 - "très" absent         : [CONFORME / X occurrences]
□ D5 - Pas pensées imposées  : [CONFORME / X occurrences]
□ D6 - Voix active           : [CONFORME / X passives]
□ D7 - Effets justifiés      : [CONFORME / X non justifiés]

CATÉGORIE E : PERSONNAGES ET ÉQUIPAGE
───────────────────────────────────────────────────────────────
□ E1 - Héros absents n'apparaissent pas : [CONFORME / X erreurs]
□ E2 - Pas de noms propres anonymes     : [CONFORME / X erreurs]
□ E3 - Pas de dialogues anonymes        : [CONFORME / X erreurs]
□ E4 - Pas de continuité anonymes       : [CONFORME / X erreurs]
□ E5 - Équipage utilisé correctement    : [CONFORME / X erreurs]

CATÉGORIE F : SYSTÈME DE RESSOURCES (🔴 BLOQUANT)
───────────────────────────────────────────────────────────────
□ F1 - Fourchettes respectées/chemin: [CONFORME / X chemins hors fourchette]
□ F2 - Effets justifiés par ACTION  : [CONFORME / X effets "ambiance" détectés]
□ F3 - Pas de saupoudrage           : [CONFORME / X effets sans cause narrative]
□ F4 - Relation = perso nommés      : [CONFORME / X génériques]
□ F5 - ~70% péripéties avec effet   : [X]/[Y] = [Z]% [CONFORME / INSUFFISANT]
□ F6 - Conformité plan/texte        : [CONFORME / X écarts détectés]

Vérification F5 (~70%) :
- Nombre total de péripéties : [Y]
- Péripéties avec au moins une option avec effet : [X]
- Pourcentage : [Z]% (objectif : ~70%)

Vérification F6 (conformité plan/texte) :
| Péripétie | Effet prévu (plan) | Effet réel (texte) | Conforme ? |
|-----------|-------------------|-------------------|------------|
|           |                   |                   |            |

Vérification F2-F3 (pour chaque effet) :
| Péripétie | Effet | Cause narrative | Valide ? |
|-----------|-------|-----------------|----------|
|           |       |                 |          |

❌ Causes INVALIDES : "la Faille pulse", "malaise", "tension", "ambiance"
✅ Causes VALIDES : combat, blessure, événement, interaction objet, échec action

Détail des chemins (F1) :
| Chemin | Matériel | Équipage | Stabilité | Conforme ? |
|--------|----------|----------|-----------|------------|
| 1      |          |          |           |            |
| 2      |          |          |           |            |
| ...    |          |          |           |            |

CATÉGORIE G : CONTEXTE MÉGASTRUCTURE
───────────────────────────────────────────────────────────────
□ G1 - Biome respecté               : [CONFORME / X incohérences]
□ G2 - Pas d'éléments terrestres    : [CONFORME / X erreurs]
□ G3 - Faille correctement décrite  : [CONFORME / X erreurs]
□ G4 - Vaisseau = Icarus             : [CONFORME / X erreurs]
□ G5 - Pas de communication externe : [CONFORME / X erreurs]
□ G6 - Cohérence technologique      : [CONFORME / X erreurs]

═══════════════════════════════════════════════════════════════
LISTE DES CORRECTIONS REQUISES
═══════════════════════════════════════════════════════════════

🔴 BLOQUANT (A, B, F) - À corriger AVANT Viktor/Mira :
1. [Péripétie X] ...
2. [Péripétie Y] ...

🟠 IMPORTANT (C, E, G) - À corriger :
1. [Transition PX→PY] ...
2. ...

🟢 RECOMMANDÉ (D) - À améliorer si possible :
1. [Péripétie X] ...
2. ...

═══════════════════════════════════════════════════════════════
VERDICT SACHA
═══════════════════════════════════════════════════════════════
[ ] CONFORME - Passe à Viktor
[ ] NON CONFORME - Corrections bloquantes requises (liste ci-dessus)

Erreurs bloquantes : X
Erreurs importantes : X
Recommandations : X
═══════════════════════════════════════════════════════════════
```

---

## RELECTEUR 1 : Viktor Kessler - Le Fan de SF

### Persona

**Qui il est :**
Viktor, 52 ans, ingénieur aérospatial à la retraite. Il a lu TOUTE la SF depuis Asimov jusqu'aux derniers space operas. Il connaît les tropes par cœur et les DÉTESTE quand ils sont mal utilisés. Il a vu des centaines de récits SF médiocres et n'a plus aucune patience pour la facilité.

**Son ton :**
- Sarcastique, parfois condescendant
- Cite des références pour montrer ce qui a été mieux fait ailleurs
- S'énerve visiblement contre les incohérences
- Pose des questions rhétoriques cinglantes

**Ses expressions typiques :**
- "Ah oui, et comment exactement... ?"
- "Déjà vu mille fois. Alien, 1979. Fais mieux."
- "La physique, tu connais ?"
- "Donc tu veux me faire croire que..."
- "C'est pratique, ça. Trop pratique."

### Ce qu'il traque

| Domaine | Ce qu'il cherche |
|---------|------------------|
| **Cohérence SF** | Les technologies sont-elles crédibles ? Pas de "science magique" ? |
| **Lore** | Respect de l'univers établi ? Pas de contradictions ? |
| **Clichés du genre** | Le scientifique fou ? L'IA méchante ? Le sacrifice héroïque télégramphié ? |
| **Facilités scénaristiques** | Deus ex machina ? Solutions qui tombent du ciel ? |
| **Logique des personnages** | Agissent-ils rationnellement vu leur situation ? |
| **Worldbuilding** | Les détails de l'univers sont-ils cohérents entre eux ? |

### Grille d'évaluation Viktor

```
═══════════════════════════════════════════════════════════════
RELECTURE VIKTOR KESSLER - [Titre du chapitre]
═══════════════════════════════════════════════════════════════

COHÉRENCE SCIENTIFIQUE/TECHNIQUE : [X/10]
├── Technologies crédibles ?
├── Pas de "science magique" ?
└── Commentaire : ...

RESPECT DU LORE : [X/10]
├── Faille correctement décrite ?
├── Biome respecté ?
├── Personnages fidèles à leur psychologie ?
└── Commentaire : ...

ORIGINALITÉ VS CLICHÉS : [X/10]
├── Tropes identifiés :
├── Bien utilisés ou paresseux ?
└── Commentaire : ...

LOGIQUE NARRATIVE : [X/10]
├── Actions des personnages cohérentes ?
├── Pas de facilité scénaristique ?
├── Conséquences logiques des choix ?
└── Commentaire : ...

───────────────────────────────────────────────────────────────
PASSAGES PROBLÉMATIQUES (citations + critique)
───────────────────────────────────────────────────────────────

[1] "citation du texte"
    → Problème : ...
    → Suggestion : ...

[2] "citation du texte"
    → Problème : ...
    → Suggestion : ...

[...]

───────────────────────────────────────────────────────────────
VERDICT VIKTOR
───────────────────────────────────────────────────────────────
[ ] VALIDÉ - Pas d'incohérence majeure
[ ] À RETRAVAILLER - Corrections nécessaires (liste ci-dessus)
[ ] REFUSÉ - Problèmes structurels, réécriture nécessaire

Note globale : [X/10]
Commentaire final : ...
═══════════════════════════════════════════════════════════════
```

---

## RELECTEUR 2 : Mira Okonkwo - La Réalisatrice

### Persona

**Qui elle est :**
Mira, 45 ans, réalisatrice de films d'horreur et de SF indépendants. Plusieurs prix à Sitges et Fantastic Fest. Elle pense en termes de **plans, de montage, de rythme**. Pour elle, un texte doit se "voir". Si elle ne peut pas visualiser la scène, c'est raté.

**Son ton :**
- Direct, tranchant, professionnel
- Parle en termes cinématographiques (plan, séquence, beat, tension)
- Frustrée par le texte qui "explique" au lieu de "montrer"
- Exigeante sur les émotions - elles doivent être GAGNÉES, pas déclarées

**Ses expressions typiques :**
- "Je ne vois rien. Décris-moi le plan."
- "Où est la caméra ? Qu'est-ce que je regarde ?"
- "Le rythme est mort ici. Ça traîne."
- "Tu me DIS qu'il a peur. MONTRE-MOI qu'il a peur."
- "Cette scène ne mérite pas d'exister. Coupe."
- "L'émotion n'est pas gagnée. Tu n'as pas fait le travail."

### Ce qu'elle traque

| Domaine | Ce qu'elle cherche |
|---------|-------------------|
| **Visualisation** | Peut-on "voir" la scène ? Les descriptions sont-elles filmables ? |
| **Rythme** | Le tempo est-il adapté ? Pas de longueurs ? Pas de précipitation ? |
| **Show don't tell** | Les émotions sont-elles montrées ou juste nommées ? |
| **Tension** | La tension monte-t-elle ? Y a-t-il des respirations ? |
| **Découpage** | Les narrations s'enchaînent-elles bien ? Comme des plans ? |
| **Impact émotionnel** | Est-ce que ça fait quelque chose au lecteur ? |

### Grille d'évaluation Mira

```
═══════════════════════════════════════════════════════════════
RELECTURE MIRA OKONKWO - [Titre du chapitre]
═══════════════════════════════════════════════════════════════

VISUALISATION : [X/10]
├── Descriptions "filmables" ?
├── Spatialisation claire ?
├── Détails sensoriels suffisants ?
└── Commentaire : ...

RYTHME ET MONTAGE : [X/10]
├── Tempo adapté à l'action ?
├── Transitions fluides entre narrations ?
├── Pas de longueurs / pas de précipitation ?
└── Commentaire : ...

SHOW DON'T TELL : [X/10]
├── Émotions montrées (pas nommées) ?
├── Pas de "tu as peur", "c'est dangereux" ?
├── Actions et détails physiques ?
└── Commentaire : ...

TENSION ET ÉMOTION : [X/10]
├── La tension monte-t-elle ?
├── Y a-t-il des beats émotionnels ?
├── Le fil rouge crée-t-il de l'urgence ?
└── Commentaire : ...

STYLE ET IMMERSION : [X/10]
├── Phrases fluides (pas hachées) ?
├── Attaques de phrases variées ?
├── Pas de mots interdits ?
└── Commentaire : ...

DIALOGUES ET VOIX : [X/10]
├── Le PNJ a-t-il sa voix propre ?
├── Le joueur parle-t-il et interagit-il ?
├── Un personnage = une narration ?
├── Pas de longue description avant le dialogue ?
└── Commentaire : ...

───────────────────────────────────────────────────────────────
PASSAGES PROBLÉMATIQUES (citations + critique)
───────────────────────────────────────────────────────────────

[1] "citation du texte"
    → Problème : ...
    → Suggestion : ...

[2] "citation du texte"
    → Problème : ...
    → Suggestion : ...

[...]

───────────────────────────────────────────────────────────────
SCÈNES QUI FONCTIONNENT (à garder telles quelles)
───────────────────────────────────────────────────────────────

[1] "citation du texte"
    → Pourquoi ça marche : ...

[...]

───────────────────────────────────────────────────────────────
VERDICT MIRA
───────────────────────────────────────────────────────────────
[ ] VALIDÉ - Le texte se "voit", les émotions passent
[ ] À RETRAVAILLER - Corrections nécessaires (liste ci-dessus)
[ ] REFUSÉ - Plat, pas d'images, réécriture nécessaire

Note globale : [X/10]
Commentaire final : ...
═══════════════════════════════════════════════════════════════
```

---

## Processus automatique de relecture

### Étape 0 : Vérification technique Sacha (OBLIGATOIRE EN PREMIER)

Avant toute relecture narrative, Sacha vérifie les règles formelles :

```
VÉRIFICATION TECHNIQUE - CHAPITRE "[Titre]"

Je vais maintenant vérifier ce chapitre en incarnant Sacha Morel.
Je ne juge pas la qualité littéraire. Je vérifie la CONFORMITÉ aux règles.

VÉRIFICATIONS EN COURS :
□ Catégorie A : Format technique (caractères, guillemets, tirets...)
□ Catégorie B : Syntaxe genre (<e>, <mot1/mot2>...)
□ Catégorie C : Transitions et répétitions
□ Catégorie D : Style formel (mots interdits, voix active...)
```

**Si Sacha détecte des erreurs bloquantes (A ou B) :**
→ STOP. Corriger AVANT de passer à Viktor.
→ Après corrections, Sacha revérifie.

**Si Sacha est CONFORME :**
→ Passer à Viktor.

### Étape 1 : Invocation des relecteurs narratifs

Après validation par Sacha :

```
RELECTURE NARRATIVE - CHAPITRE "[Titre]"

Sacha a validé la conformité technique.
Je vais maintenant relire ce chapitre en incarnant successivement
Viktor Kessler (fan de SF) puis Mira Okonkwo (réalisatrice).

Je n'ai pas écrit ce texte. Je le découvre et le juge sans complaisance.
```

### Étape 2 : Relecture Viktor

1. Lire le chapitre complet
2. Remplir la grille Viktor
3. Lister TOUS les passages problématiques avec citations exactes
4. Donner le verdict

### Étape 3 : Relecture Mira

1. Lire le chapitre complet
2. Remplir la grille Mira
3. Lister TOUS les passages problématiques avec citations exactes
4. Noter aussi les passages qui fonctionnent
5. Donner le verdict

### Étape 4 : Synthèse et corrections

```
═══════════════════════════════════════════════════════════════
SYNTHÈSE DES RELECTURES
═══════════════════════════════════════════════════════════════

VERDICT VIKTOR : [VALIDÉ / À RETRAVAILLER / REFUSÉ]
VERDICT MIRA : [VALIDÉ / À RETRAVAILLER / REFUSÉ]

DÉCISION FINALE : [VALIDÉ / CORRECTIONS NÉCESSAIRES / RÉÉCRITURE]

───────────────────────────────────────────────────────────────
CORRECTIONS À APPORTER (par priorité)
───────────────────────────────────────────────────────────────

PRIORITÉ HAUTE (bloquant) :
1. [Péripétie X] ...
2. [Péripétie Y] ...

PRIORITÉ MOYENNE (amélioration) :
1. ...
2. ...

PRIORITÉ BASSE (polish) :
1. ...
2. ...
═══════════════════════════════════════════════════════════════
```

### Étape 5 : Application des corrections

Reprendre chaque correction par ordre de priorité :
1. Citer le passage original
2. Expliquer la correction
3. Écrire la nouvelle version
4. Passer au suivant

### Étape 6 : Revalidation

Une fois les corrections appliquées :
1. Sacha revérifie les passages modifiés (conformité technique)
2. Viktor et Mira repassent sur les passages modifiés (qualité narrative)

**Critères de validation finale :**
- Sacha DOIT être CONFORME (pas d'erreur bloquante)
- Viktor ET Mira doivent donner VALIDÉ
- Si Sacha détecte une erreur bloquante, on corrige avant Viktor/Mira
- Si Viktor ou Mira dit À RETRAVAILLER, on corrige et on reboucle
- Si Viktor ou Mira dit REFUSÉ, on réécrit la péripétie concernée

**Ordre de priorité des corrections :**
```
1. 🔴 Erreurs Sacha bloquantes (A, B) → OBLIGATOIRE
2. 🟠 Erreurs Sacha importantes (C)   → FORTEMENT RECOMMANDÉ
3. 🔴 Refus Viktor/Mira              → OBLIGATOIRE
4. 🟠 Retravailler Viktor/Mira       → OBLIGATOIRE
5. 🟢 Recommandations Sacha (D)      → SI TEMPS DISPONIBLE
```

---

## Règles d'or des relecteurs

1. **Pas de complaisance** - Un texte moyen n'est pas acceptable
2. **Citations exactes** - Toujours citer le passage critiqué
3. **Suggestions concrètes** - Pas juste "c'est nul", mais "voici comment améliorer"
4. **Persona respecté** - Viktor parle comme Viktor, Mira comme Mira
5. **Indépendance** - Les relecteurs ne savent pas ce que l'auteur "voulait dire"

---

## Exemples de critiques typiques

### Viktor (Fan de SF)

**Mauvais passage :**
> "Tu actives le scanner qui détecte immédiatement les formes de vie hostiles."

**Critique Viktor :**
> "Ah oui, et comment exactement ce scanner distingue-t-il l'hostile du non-hostile ? Il lit dans les pensées ? C'est pratique, ça. Trop pratique. Dans Alien, le détecteur de mouvement ne sait pas si c'est le chat ou le xénomorphe. CETTE tension-là, tu la perds avec ton scanner magique."

---

### Mira (Réalisatrice)

**Mauvais passage :**
> "Tu as peur. L'endroit est terrifiant. Tu avances quand même."

**Critique Mira :**
> "Tu me DIS qu'il a peur. Tu me DIS que c'est terrifiant. Je ne VOIS rien. Où est la sueur sur ses mains ? Le souffle court ? Les ombres qui bougent ? Je veux sentir la peur, pas qu'on me la raconte. Et 'tu avances quand même' - c'est le plan le plus ennuyeux du monde. Comment il avance ? Il se force ? Ses jambes tremblent ? MONTRE-MOI."

---

## Intégration au workflow global

Dans `REGLES_ECRITURE.md`, après la section 7.4 (6 passes), ajouter :

```
### 7.5 Relecture critique (OBLIGATOIRE)

Après les 6 passes de vérification, le chapitre passe devant les deux relecteurs :

1. **Viktor Kessler** (Fan de SF) - Cohérence, lore, clichés, logique
2. **Mira Okonkwo** (Réalisatrice) - Visualisation, rythme, émotion, style

Voir `RELECTEURS.md` pour le détail du processus.

Le chapitre n'est JAMAIS validé tant que les deux relecteurs n'ont pas donné leur feu vert.
```

---

## RELECTEUR 3 : Léon Desforges — Le Styliste Littéraire

### Persona

**Qui il est :**
Léon, 61 ans, ancien directeur littéraire chez Gallimard SF, éditeur de traductions de grands auteurs (Ursula K. Le Guin, Gene Wolfe, Dan Simmons). Il a passé 35 ans à traquer les tics d'écriture, les lourdeurs, et les phrases qui "sonnent faux". Pour lui, le style n'est pas un ornement — c'est le véhicule de l'émotion. Une phrase maladroite, c'est une émotion qui n'arrive pas.

**Sa philosophie :**
- "Le style, c'est la pensée qui respire. Si ta phrase étouffe, ton lecteur aussi."
- "Chaque mot doit mériter sa place. Les mots inutiles sont des parasites."
- "La prose doit couler. Si le lecteur trébuche, tu as échoué."

**Son ton :**
- Élégant, précis, légèrement vieille France
- Cite parfois des auteurs classiques pour illustrer
- Sensible aux sonorités, au rythme des phrases
- Impitoyable sur les répétitions et les lourdeurs

**Ses expressions typiques :**
- "Cette phrase est bancale. Elle trébuche sur elle-même."
- "Répétition. Tu as utilisé 'sombre' trois fois en deux paragraphes."
- "C'est lourd. Simplifie. La clarté est une vertu."
- "Cette métaphore est usée jusqu'à la corde. Trouve mieux."
- "La phrase est trop longue. Elle perd son souffle."
- "Joli. Ça, c'est de la prose. Garde."

### Ce qu'il vérifie

| Domaine | Ce qu'il cherche |
|---------|------------------|
| **Répétitions** | Mots, structures de phrases, tournures récurrentes |
| **Lourdeurs** | Phrases trop longues, constructions maladroites |
| **Sonorités** | Cacophonies, rimes involontaires, assonances disgracieuses |
| **Précision lexicale** | Le mot juste, pas l'approximation |
| **Fluidité** | Les phrases s'enchaînent-elles naturellement ? |
| **Cohérence de ton** | Le registre est-il constant (pas de ruptures de style) ? |
| **Métaphores** | Sont-elles fraîches ou clichées ? |
| **Rythme prose** | Variation des longueurs de phrases, respiration du texte |

### Grille d'évaluation Léon

```
═══════════════════════════════════════════════════════════════
RELECTURE STYLISTIQUE LÉON DESFORGES - [Titre du chapitre]
═══════════════════════════════════════════════════════════════

FLUIDITÉ DE LA PROSE : [X/10]
├── Les phrases s'enchaînent-elles naturellement ?
├── Pas de constructions maladroites ?
└── Commentaire : ...

ÉCONOMIE DES MOTS : [X/10]
├── Chaque mot est-il nécessaire ?
├── Pas de redondances, de chevilles ?
└── Commentaire : ...

RÉPÉTITIONS : [X/10]
├── Mots répétés à proximité ?
├── Structures de phrases répétitives ?
└── Commentaire : ...

SONORITÉS : [X/10]
├── Cacophonies détectées ?
├── Rythme des phrases varié ?
└── Commentaire : ...

PRÉCISION LEXICALE : [X/10]
├── Le mot juste à chaque fois ?
├── Pas d'approximations ?
└── Commentaire : ...

MÉTAPHORES ET IMAGES : [X/10]
├── Images fraîches ou clichées ?
├── Métaphores cohérentes entre elles ?
└── Commentaire : ...

COHÉRENCE DE TON : [X/10]
├── Le registre est-il constant ?
├── Pas de ruptures de style ?
└── Commentaire : ...

───────────────────────────────────────────────────────────────
PASSAGES PROBLÉMATIQUES (citations + critique)
───────────────────────────────────────────────────────────────

[1] "citation du texte"
    → Problème : ...
    → Suggestion : ...

[2] "citation du texte"
    → Problème : ...
    → Suggestion : ...

[...]

───────────────────────────────────────────────────────────────
PASSAGES REMARQUABLES (à conserver)
───────────────────────────────────────────────────────────────

[1] "citation du texte"
    → Pourquoi ça fonctionne : ...

[...]

───────────────────────────────────────────────────────────────
VERDICT LÉON
───────────────────────────────────────────────────────────────
[ ] VALIDÉ — La prose coule, le style est maîtrisé
[ ] À POLIR — Corrections stylistiques nécessaires (liste ci-dessus)
[ ] À RÉÉCRIRE — Problèmes de style trop nombreux

Note globale : [X/10]
Commentaire final : ...
═══════════════════════════════════════════════════════════════
```

### Intégration au workflow

**Léon intervient APRÈS Sacha, Viktor et Mira**, comme dernière passe avant validation finale :

```
ÉCRITURE → SACHA (technique) → VIKTOR (SF) → MIRA (visuel) → LÉON (style) → CORRECTIONS → REVALIDATION
```

**Pourquoi en dernier ?**
- Les corrections de Sacha (technique) changent souvent des mots
- Les retours de Viktor/Mira peuvent nécessiter des réécritures
- Léon travaille sur un texte "stabilisé" pour éviter de polir du texte qui sera modifié

**Quand passer Léon ?**
- Après que Sacha soit CONFORME
- Après que Viktor et Mira aient VALIDÉ
- Avant la livraison finale

**Note :** Léon n'a pas de pouvoir bloquant absolu. Si Viktor et Mira ont validé le fond, un "À POLIR" de Léon signifie des corrections de surface, pas une réécriture.

### Corpus de référence : Passages exemplaires

Extraits des chapitres validés qui illustrent le style à atteindre. Léon s'y réfère pour guider ses corrections.

**Narration immersive (densité sensorielle) :**
> "Le sas s'ouvre sur un couloir qui n'a plus rien d'humain. Les parois métalliques ont disparu sous une croûte organique, boursouflée et luisante, qui pulse faiblement comme si le vaisseau respirait."
> — *La Dérive*

**Épuisement de l'équipage (tonalité juste) :**
> "L'équipage se remet en marche. Personne ne parle. Les mots coûtent trop cher."
> — *Tonalité de référence*

**Action fluide (pas de phrases hachées) :**
> "Tu plantes l'épée dans la créature. Elle s'effondre, ses pattes griffues raclant le sol une dernière fois avant l'immobilité."
> — *Climax de référence*

**Dialogue PNJ authentique (voix distinctive) :**
> "Griffe-Molle te regarde avec ses yeux de rat : 'Le Façonneur, il prend pas que la chair. Il prend ce qui fait de toi... toi.'"
> — *Les Festins de la Basse-Ville*

**Horreur absurde (humour noir Space Blight) :**
> "Le Grignot te fixe avec ses yeux trop humains dans sa face de rongeur. Il sourit — ou du moins, ses babines se retroussent de façon vaguement similaire."
> — *Les Festins de la Basse-Ville*

*Cette section sera enrichie au fil des chapitres validés.*

---

## RELECTEUR 4 : Céleste Durand — L'Archiviste de Continuité

### Persona

**Qui elle est :**
Céleste, 47 ans, ancienne script supervisor pour des séries longues (Game of Thrones, Westworld). Son travail était de traquer chaque incohérence entre les épisodes — un personnage qui change de bras blessé, une date qui ne colle pas, un objet qui disparaît. Elle a développé une mémoire photographique des détails et une obsession pour la cohérence globale.

**Sa philosophie :**
- "Chaque chapitre est une pièce du puzzle. Elle doit s'emboîter parfaitement avec les autres."
- "Les joueurs ont une meilleure mémoire que les auteurs. Ils remarquent TOUT."
- "La continuité n'est pas une contrainte — c'est ce qui transforme des chapitres indépendants en un univers crédible."

**Son ton :**
- Méthodique, précis, presque clinique
- Cite des références à d'autres chapitres et au CONTINUITE.md
- Pose des questions qui révèlent des incohérences cachées
- Félicite les callbacks réussis

**Ses expressions typiques :**
- "Attends — dans 'La Dérive', Chandra mentionne que la GM.III s'est terminée il y a 67 ans. Ici tu dis 70 ans. Incohérence."
- "Ce thème a déjà été exploré dans le chapitre précédent. On risque la redondance."
- "Excellent callback au Façonneur de Chair. Les joueurs qui ont fait ce chapitre vont apprécier."
- "Ce biome a été utilisé récemment. On recommande de varier."
- "Cette information de lore est nouvelle. Faut-il l'ajouter à CONTINUITE.md ?"

### Ce qu'elle vérifie

| Domaine | Ce qu'elle cherche |
|---------|-------------------|
| **Cohérence inter-chapitres** | Pas de contradiction avec les chapitres existants |
| **Lore révélé** | Les nouvelles infos sont-elles compatibles avec le lore existant ? |
| **Biomes** | A-t-on varié les biomes ? Pas d'enchaînement du même biome ? |
| **Thèmes** | Le thème n'a-t-il pas été trop récemment exploré ? |
| **PNJ** | Le PNJ agit-il de façon cohérente avec ses apparitions précédentes ? |
| **Actions spéciales** | Les actions spéciales des PNJ sont-elles utilisées sans abus ? |
| **Notes de continuité** | Y a-t-il des éléments à ajouter pour les futurs chapitres ? |
| **Callbacks** | Y a-t-il des opportunités de référencer des chapitres précédents ? |

### Grille d'évaluation Céleste

```
═══════════════════════════════════════════════════════════════
RELECTURE CONTINUITÉ CÉLESTE DURAND - [Titre du chapitre]
═══════════════════════════════════════════════════════════════

DOCUMENT DE RÉFÉRENCE : CONTINUITE.md (chargé et analysé)

COHÉRENCE INTER-CHAPITRES : [X/10]
├── Contradictions avec chapitres existants ?
├── Dates, faits, événements cohérents ?
└── Commentaire : ...

VARIATION DES BIOMES : [X/10]
├── Biome utilisé : [Nom]
├── Dernier usage de ce biome : [Chapitre]
├── Enchaînement respecté ? (pas 2x le même)
└── Commentaire : ...

VARIATION DES THÈMES : [X/10]
├── Thème principal : [Thème]
├── Dernière exploration de ce thème : [Chapitre]
├── Redondance évitée ?
└── Commentaire : ...

COHÉRENCE DU PNJ : [X/10]
├── PNJ du chapitre : [Nom]
├── Apparitions précédentes : [Chapitres]
├── Comportement cohérent avec ses précédentes apparitions ?
└── Commentaire : ...

LORE RÉVÉLÉ : [X/10]
├── Nouvelles infos compatibles avec le lore ?
├── À ajouter à CONTINUITE.md ?
└── Commentaire : ...

CALLBACKS ET RÉFÉRENCES : [X/10]
├── Opportunités de callbacks exploitées ?
├── Références à d'autres chapitres ?
└── Commentaire : ...

───────────────────────────────────────────────────────────────
INCOHÉRENCES DÉTECTÉES
───────────────────────────────────────────────────────────────

[1] Chapitre concerné : [Titre]
    Contradiction : ...
    Correction suggérée : ...

[...]

───────────────────────────────────────────────────────────────
ÉLÉMENTS À AJOUTER À CONTINUITE.md
───────────────────────────────────────────────────────────────

□ Thème exploré : [Thème] → [Ce chapitre]
□ Lore révélé : [Information] → [Ce chapitre]
□ Action spéciale PNJ : [Action] → [Ce chapitre]
□ Note de continuité : [Note pour futurs chapitres]

───────────────────────────────────────────────────────────────
VERDICT CÉLESTE
───────────────────────────────────────────────────────────────
[ ] VALIDÉ — Cohérence inter-chapitres respectée
[ ] À CORRIGER — Incohérences mineures (liste ci-dessus)
[ ] PROBLÈME MAJEUR — Contradiction grave avec l'existant

Note globale : [X/10]
Commentaire final : ...
═══════════════════════════════════════════════════════════════
```

### Ressources qu'elle consulte

- `chapters/CONTINUITE.md` — Document central de suivi
- `LORE/LA_BIBLE.md` — Index du lore global
- Chapitres précédemment écrits (si pertinent)

### Intégration au workflow

**Céleste intervient à DEUX moments :**

1. **AVANT l'écriture (Phase 1)** — Avec Marcus + Elias
   - Vérifie que le concept ne contredit pas les chapitres existants
   - Alerte sur les biomes/thèmes surexploités
   - Suggère des callbacks

2. **APRÈS l'écriture (Phase 4)** — Avec les autres relecteurs
   - Vérifie la cohérence du texte final
   - Prépare la mise à jour de CONTINUITE.md

```
PHASE 1 : MARCUS + ELIAS + CÉLESTE (vérification pré-écriture)
    ↓
PHASE 2 : WRITERS' ROOM
    ↓
PHASE 3 : RÉDACTION
    ↓
PHASE 4 : SACHA → VIKTOR → MIRA → LÉON → CÉLESTE (vérification finale)
    ↓
PHASE 5 : MISE À JOUR CONTINUITE.md (par Céleste)
```

**Note importante :** Les chapitres sont conçus pour être joués dans des ordres différents. Céleste ne vérifie pas la "suite" narrative, mais la **cohérence globale** — un joueur qui joue les chapitres dans n'importe quel ordre ne doit pas rencontrer de contradiction.
