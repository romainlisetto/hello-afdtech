# WORKFLOW — Enrichissement des Personnages

---

## Objectif

Donner de la **profondeur**, de la **chair** et de la **matière** aux 8 personnages existants, en partant des fiches psychiatriques comme fondation.

**Principe directeur** : On construit des **humains**, pas des archétypes. Chaque personnage doit exister au-delà de son trauma, au-delà de ses dilemmes, au-delà de son rôle dans l'intrigue.

---

## Les 2 Personas

| Persona | Focus | Ce qu'il apporte |
|---------|-------|------------------|
| **Le Narratif** | Portrait humain + Émotion | Contradictions, zones floues, humanité cachée, attachement, empathie, fascination, petits riens |
| **Le Mécanique** | Gameplay | Déclencheurs, dilemmes, variations, ressources narratives, répliques |

---

## Livrables

Chaque personnage produit **deux documents** :

| Document | Contenu | Template |
|----------|---------|----------|
| **Portrait** | Qui il est — sa vie, ses relations, ses contradictions, ses zones floues | `PERSONNAGES/TEMPLATE_ENRICHI.md` |
| **Fiche Gameplay** | Outils pour le Conteur — tables, triggers, répliques, progressions | `PERSONNAGES/TEMPLATE_FICHE_GAMEPLAY.md` |

Le Conteur lit le **portrait** pour comprendre qui il écrit. Il lit la **fiche gameplay** pour savoir quels outils il a à disposition.

---

## Vue d'ensemble du workflow

```
PERSONNAGE SÉLECTIONNÉ
         ↓
┌─────────────────────────────────────────┐
│  ÉTAPE 1 : Lecture de la fiche source   │
│  → Les 2 personas lisent ensemble       │
└─────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────┐
│  ÉTAPE 2 : Réactions à chaud            │
│  → Chaque persona note ses réactions    │
└─────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────┐
│  ÉTAPE 2.5 : Récupération de matière    │
│  → Relecture fiche Psychatrie           │
│  → Identifier ce qui a été perdu/oublié │
└─────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────┐
│  ÉTAPE 3 : Questions d'approfondissement│
│  → Chaque persona pose ses questions    │
└─────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────┐
│  ÉTAPE 4 : Propositions d'enrichissement│
│  → Chaque persona propose des ajouts    │
└─────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────┐
│  ÉTAPE 5 : Consolidation + Anti-caric.  │
│  → Synthèse, test anti-caricature,     │
│    validation avec l'auteur             │
└─────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────┐
│  ÉTAPE 6 : Création des deux documents  │
│  → Portrait + Fiche Gameplay            │
└─────────────────────────────────────────┘
```

---

## ÉTAPE 1 : Lecture de la fiche source

**Participants** : Le Narratif + Le Mécanique

**Action** : Lire la fiche psychiatrique existante du personnage

**Fichier source** : `D:\SB LORE\PERSONNAGES\Psychatrie [Personnage].md`

---

## ÉTAPE 2 : Réactions à chaud

Chaque persona note ses premières impressions.

### Le Narratif note :
- Ce qui le touche — et ce qui le laisse froid
- Les contradictions intéressantes
- Les **zones floues** qu'il veut garder floues (ne PAS tout documenter)
- Les connexions avec d'autres personnages/lore
- Ce qu'il aimerait savoir de plus
- Les **petits riens** — routines, goûts, manies — qui rendent le personnage vivant
- Ce qui crée de l'identification (« je reconnais quelque chose de moi »)

### Le Mécanique note :
- Les déclencheurs exploitables
- Les dilemmes potentiels
- Les ressources narratives (objets, lieux, PNJ)
- Les variations de comportement possibles
- Les **comportements réalistes qui ne servent aucun dilemme** (mais qui existent)

---

## ÉTAPE 2.5 : Récupération de matière

> ⚠️ Étape critique. Les premières fiches enrichies ont perdu de la matière vivante (rapport à la foi, relations avec TOUS les personnages, routines, anecdotes). Cette étape empêche que ça se reproduise.

**Action** : Relecture systématique de la fiche Psychatrie source.

**Checklist de récupération :**

- [ ] **Rapport à la foi** — Position du personnage vis-à-vis du Temple. Si absent de la fiche enrichie, c'est une perte.
- [ ] **Relations avec les 7 autres** — Pas juste les 2 paires. Les relations neutres, les amitiés simples, les indifférences.
- [ ] **Routines quotidiennes** — Ce qu'il fait le matin, le soir, entre les crises.
- [ ] **Anecdotes spécifiques** — Les petites histoires, les souvenirs concrets.
- [ ] **Traits de caractère indépendants du trauma** — Ce qui existerait même sans la blessure centrale.
- [ ] **Rapport au corps** — Comment il bouge, mange, dort, s'entraîne.
- [ ] **Goûts, plaisirs, manies** — Ce qu'il aime, ce qui l'agace, ce qu'il mange.
- [ ] **Opinions, croyances, convictions** — Au-delà du trauma.

Pour chaque élément trouvé dans la source mais absent de l'enrichissement : **le noter pour inclusion**.

---

## ÉTAPE 3 : Questions d'approfondissement

Chaque persona pose des questions pour creuser le personnage.

### Questions du Narratif

**Humanité cachée**
- Qu'est-ce qui le fait sourire ?
- Quels sont ses plaisirs secrets ?
- Qui regrette-t-il de son passé ?

**Contradictions**
- Qu'est-ce qu'il se reproche ?
- Qu'est-ce qu'il envie chez les autres ?
- Quelle est sa plus grande hypocrisie ?

**Secrets**
- Qu'est-ce qu'il n'a jamais dit à personne ?
- Quel souvenir le hante ?
- Que fait-il quand il est seul ?

**Scènes**
- Quelle serait sa scène de gloire ? D'effondrement ?
- Si je devais raconter UNE scène pour expliquer qui il est, laquelle ?

**Attachement & Empathie**
- Pourquoi aurais-je envie de le connaître ?
- Qu'est-ce qui le rend touchant malgré ses défauts ?
- Qu'est-ce qui me ferait pleurer ou me mettrait en colère pour lui ?

**Fascination & Mémorabilité**
- Qu'est-ce qui m'intrigue ? Quelle est sa part d'ombre ?
- Après avoir fermé le jeu, qu'est-ce que je retiendrais de lui ?

**⚠️ Questions anti-optimisation (NOUVELLES)**
- *Qu'est-ce qui est ennuyeux chez lui ?* — Un trait qui ne sert pas l'intrigue.
- *Sur quoi est-il irrationnel ?* — Une opinion absurde, une phobie idiote, un goût de merde.
- *Qu'est-ce qui le fait rire ?* — Pas son humour pour les autres. Ce qui LE fait rire.
- *Que fait-il le mardi soir quand il ne se passe rien ?*
- *Sur quoi changerait-il d'avis en 5 minutes si on lui montrait une preuve ?*
- *Quelle est la zone floue qu'on ne documentera PAS ?* — Accepter l'inconnu.

---

### Questions du Mécanique

**Déclencheurs**
- Quels sont ses boutons rouges ?
- Quels sujets créent de la tension ?
- Quels sujets créent du rapprochement ?

**Dilemmes**
- Quels choix impossibles peut-on lui imposer ?
- Qu'est-ce qu'il sacrifierait ?
- Qu'est-ce qu'il ne sacrifierait jamais ?

**Variations**
- Comment réagit-il au soutien vs à la confrontation ?
- Qu'est-ce qui le fait s'ouvrir vs se fermer ?
- Quelles **tendances** de comportement apparaissent selon les choix ?

**Ressources**
- Quels objets sont des ancres narratives ?
- Quels lieux de son passé peuvent devenir des décors ?
- Quels PNJ de son passé peuvent être mentionnés ?

**⚠️ Questions anti-optimisation (NOUVELLES)**
- *Quel comportement ne sert AUCUN dilemme mais rend le personnage réaliste ?*
- *Quelle relation n'a AUCUN potentiel dramatique mais existe quand même ?*
- *Quelle réplique dirait-il dans un café, pas dans un film ?*

---

## ÉTAPE 4 : Propositions d'enrichissement

Chaque persona propose des ajouts concrets.

### Format Le Narratif
```
[CATÉGORIE] Titre

💡 Idée : [description]
🎬 Scène potentielle : [manifestation en jeu]
❤️ Émotion visée : [ce que ça crée]
🔗 Connexion : [lien avec autre personnage/lore]
```

### Format Le Mécanique
```
[CATÉGORIE] Titre

🎮 Mécanique : [comment ça fonctionne]
🔀 Variations : [selon les choix du joueur]
⚙️ Implémentation : [où l'utiliser]
```

---

## ÉTAPE 5 : Consolidation + Test anti-caricature

**Action** : Synthétiser les propositions, tester, valider avec l'auteur.

### Processus
1. Regrouper les propositions par thème
2. Identifier les synergies entre personas
3. Écarter les contradictions ou redondances
4. **Appliquer le test anti-caricature** (voir ci-dessous)
5. Présenter à l'auteur pour validation/ajustement
6. Intégrer les retours

### 🛡️ GUIDE ANTI-CARICATURE

Avant de valider un enrichissement, appliquer ces 5 tests :

| Piège | Test | Si le test échoue |
|-------|------|--------------------|
| **Trauma central unique** | « Si je retire le trauma, il reste quoi ? » | Ajouter ≥3 traits/habitudes indépendants du trauma |
| **Cohérence trop parfaite** | « Est-ce que TOUT s'emboîte ? » | Ajouter ≥1 contradiction non résolue |
| **Versions/modes figés** | « Est-ce qu'il bascule ou est-ce qu'il est flou ? » | Remplacer les « versions » par des « tendances » avec zone grise |
| **Répliques trop écrites** | « Est-ce qu'il dirait ça dans un café ? » | Ajouter des répliques banales, incomplètes, maladroites |
| **Tout sert l'intrigue** | « Est-ce qu'il fait un truc inutile ? » | Ajouter ≥2 détails qui ne servent aucun dilemme |

### Critères minimaux

Avant validation, vérifier que le personnage a :

- [ ] ≥3 traits de personnalité indépendants du trauma central
- [ ] ≥1 contradiction non résolue (pas de réponse narrative propre)
- [ ] ≥1 zone floue volontaire (quelque chose qu'on ne sait PAS)
- [ ] Des relations documentées avec les 7 autres personnages (pas juste les 2 paires)
- [ ] Un rapport à la foi documenté
- [ ] ≥2 détails de vie quotidienne qui ne servent aucune intrigue
- [ ] Des répliques banales en plus des répliques « écrites »
- [ ] Des tendances comportementales (pas des modes/versions à bascule)

---

## ÉTAPE 6 : Création des deux documents

**Livrables** : Un portrait + une fiche gameplay

### Document 1 : Portrait
- **Template** : `PERSONNAGES/TEMPLATE_ENRICHI.md`
- **Emplacement** : `PERSONNAGES/ENRICHI_[Personnage].md`
- **Contenu** : Qui il est, routines, voix, humanité, passé, relations, foi, objets

### Document 2 : Fiche Gameplay
- **Template** : `PERSONNAGES/TEMPLATE_FICHE_GAMEPLAY.md`
- **Emplacement** : `PERSONNAGES/GAMEPLAY_[Personnage].md`
- **Contenu** : Voix condensée, déclencheurs, réactions, progressions N0-N3, répliques, connexions mécaniques, notes Conteur

---

## Checklist par personnage

- [ ] Étape 1 : Lecture fiche source
- [ ] Étape 2 : Réactions à chaud
- [ ] Étape 2.5 : Récupération de matière (fiche Psychatrie)
- [ ] Étape 3 : Questions d'approfondissement
- [ ] Étape 4 : Propositions d'enrichissement
- [ ] Étape 5 : Consolidation + test anti-caricature
- [ ] Étape 6a : Portrait créé
- [ ] Étape 6b : Fiche gameplay créée
- [ ] Relecture croisée : le portrait nourrit la gameplay, la gameplay respecte le portrait

---

## Ordre suggéré

1. **Virgil** (pivot de 2 relations fortes)
2. **Marie** (partenaire Amitié de Virgil)
3. **Rodrigue** (partenaire Haine de Virgil)
4. **Chandra** (partenaire Amour de Rodrigue)
5. **Eunji** (partenaire Rivalité de Marie)
6. **Chuck** (partenaire Amour d'Eunji)
7. **Farah** (partenaire Rivalité de Chuck)
8. **Jenny** (partenaire Amitié de Farah)

Cet ordre permet de construire les connexions au fur et à mesure.
