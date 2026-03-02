# Guide de Style - Space Blight

**Exemples concrets extraits des chapitres existants**
**Basé sur l'analyse des chapitres 18, 19 et 23**

---

## Table des matières

1. [Règles fondamentales](#1-règles-fondamentales)
2. [Syntaxe du genre](#2-syntaxe-du-genre)
3. [Structure des narrations](#3-structure-des-narrations)
4. [Formulation des choix](#4-formulation-des-choix)
5. [Rédaction des conséquences](#5-rédaction-des-conséquences)
6. [Dialogues](#6-dialogues)
7. [Tons par biome](#7-tons-par-biome)
8. [Exemples complets](#8-exemples-complets)
9. [Actions Spéciales](#9-actions-spéciales)

---

## 1. Règles fondamentales

### 1.1 Tutoiement obligatoire

Le joueur est **toujours** tutoyé dans les narrations et conséquences.

| Correct | Incorrect |
|---------|-----------|
| Tu avances prudemment | Vous avancez prudemment |
| Tu es certain**<e>** d'avoir pris la bonne décision | Vous êtes certain d'avoir pris la bonne décision |

### 1.2 Limites de caractères

| Élément | Limite | Idéal |
|---------|--------|-------|
| Narration (1 bloc) | **300 car.** | 150-280 car. |
| Choix | **140 car.** | 20-40 car. (3-6 mots) |
| Conséquence | **500 car.** | 300-480 car. |

### 1.3 Guillemets

Utiliser **uniquement** les guillemets anglais pour les dialogues :

```
✅ "Hé ! Qui es-tu ?"
❌ « Hé ! Qui es-tu ? »
```

### 1.4 Tirets longs interdits

**Ne jamais utiliser** le tiret long (—). Remplacer par des virgules, des deux-points, ou reformuler la phrase.

| Incorrect | Correct |
|-----------|---------|
| Il résiste une seconde — son regard sur les patients — puis cède. | Il résiste une seconde, son regard sur les patients, puis cède. |
| Les sons s'estompent — bips, murmures, pas. | Les sons s'estompent : bips, murmures, pas. |
| La Faille hurle — non, pas un hurlement. | La Faille hurle. Non, pas un hurlement. |

**Alternatives selon le contexte :**
- **Virgule** : pour les incises courtes, les ajouts d'information
- **Deux-points** : pour les énumérations, les explications
- **Point** : pour séparer deux idées distinctes

### 1.5 Justification des effets

**Chaque effet (PV, Matériel, Équipage, etc.) DOIT être justifié dans le texte narratif de la conséquence.**

Le lecteur doit comprendre POURQUOI il gagne ou perd une ressource en lisant le texte.

| Effet | Justification requise | Exemple de texte justificatif |
|-------|----------------------|------------------------------|
| PV +1 | Soin, repos, récupération | "En une heure, les symptômes reculent." |
| PV -1 | Blessure, fatigue, douleur | "Les griffes frôlent ton dos." |
| Matériel -1 | Consommation, perte, destruction | "Tu lances un morceau de tuyau à l'autre bout du couloir." |
| Matériel +1 | Trouvaille, récupération | "Tu prends le pistolet et quelques grenades." |
| Équipage +1 | Sauvetage, stabilisation | "Rodrigue a eu le temps de stabiliser les blessés." |
| Équipage -1 | Mort, blessure grave | "La femme aux cheveux blancs n'a pas survécu." |

**Règle stricte :** Si un effet n'est pas explicitement justifié dans la conséquence, il doit être supprimé ou le texte doit être modifié pour l'expliquer.

---

## 2. Syntaxe du genre

### 2.1 Formes disponibles

| Syntaxe | Exemple | Rendu masculin | Rendu féminin |
|---------|---------|----------------|---------------|
| `<e>` | certain`<e>` | certain | certaine |
| `<mot1/mot2>` | `<ma/mon>` ami | mon ami | ma amie |
| `<x/se>` | victorieu`<x/se>` | victorieux | victorieuse |
| `<tous/toutes>` | `<tous/toutes>` les deux | tous les deux | toutes les deux |

### 2.2 Exemples tirés des chapitres

**Chapitre "Guerrière sur le pont" :**
> "Tu as juste le temps d'observer ton adversaire une dernière fois : corps penché, lame plaquée contre son ventre comme un dard d'acier blanc. Sa garde est parfaitement centrée, ni trop à droite ni trop à gauche. Dans quelques secondes, l'un`<e>` de vous deux sera mort`<e>`."

**Chapitre "Dans les yeux de Séléné" :**
> "Tu émerges de ton sommeil en même temps que le reste de l'équipage, allongé`<e>` sur ta couchette, la bouche et les yeux collants. [...] Désorienté`<e>`, mais vivant`<e>`, tu découvres dans ta main un paquet."

**Chapitre "Affaires de gros flingues" :**
> "Aaaaaaah, je vois bien que tu es dans l'embarras, `<ma/mon>` ami`<e>`."
> "Tu n'es pas certain`<e>` d'en sortir victorieu`<x/se>`."

### 2.3 Règles d'application

- Appliquer **systématiquement** aux adjectifs qualifiant le joueur
- Appliquer aux participes passés décrivant le joueur
- Ne **jamais** appliquer aux PNJ (leur genre est fixe)

---

## 3. Structure des narrations

### 3.1 Nombre de blocs

Une péripétie contient généralement **3 à 7 blocs** de narration.

| Type de péripétie | Blocs recommandés |
|-------------------|-------------------|
| Introduction (P1) | 5-7 blocs |
| Péripétie standard | 3-5 blocs |
| Fin de chapitre | 4-6 blocs |

### 3.2 Progression narrative

1. **Bloc d'ouverture** : Situation, contexte sensoriel
2. **Blocs de développement** : Action, dialogue, tension
3. **Bloc de fermeture** : Mène au choix

### 3.3 Exemple - Péripétie d'ouverture (#316)

```
BLOC 1 (contexte sensoriel) :
"L'air salé te caresse le visage tandis que la destination de l'équipage
se dresse devant vous : une tour de pierre et de métal sans porte, qui
perce les nuages, accessible par un unique pont aux arches majestueuses.
En contrebas, une cascade vertigineuse se perd dans un gouffre sans fond."

BLOC 2 (apparition antagoniste) :
"Alors que tu avances prudemment, une silhouette colossale en émerge et
vient lentement à la rencontre de l'équipage. Une femme de deux mètres,
d'une grâce martiale, flanquée d'une semi-armure en acier poli. Ses
cuisses et ses bras nus sont parcourus d'innombrables cicatrices."

BLOC 3 (description détaillée) :
"Un masque blanc, évoquant le visage ciselé d'une déesse antique, vous
contemple avec une sérénité troublante. Des cheveux blonds et bouclés
cascadent de ce visage de porcelaine."

BLOC 4 (dialogue joueur) :
"Tu lui fais signe. "Hé ! Qui es-tu ? Est-ce que tu vas nous laisser
passer ? Tu nous comprends ?""

BLOC 5 (réaction antagoniste) :
"La géante s'avance de trois pas souples et mesurés rabotant le sol de
ses semelles. Puis d'un geste lent, elle extirpe de son fourreau une
grande et fine lame d'un blanc nacré. Une rapière vibre d'une énergie
inconnue, crépitant et produisant des claquements secs dans l'air."

BLOC 6 (tension finale → choix) :
"La guerrière élève son arme dans un salut silencieux, portant la garde
à hauteur de son visage, à la manière d'une escrimeuse, tandis que sa
main libre se replie contre ses reins. Immobile, elle observe, une chose
est certaine, elle ne te laissera pas passer sans combattre."
```

---

## 4. Formulation des choix

### 4.1 Longueur idéale

| Longueur | Exemple | Qualité |
|----------|---------|---------|
| 3-4 mots | "La pousser hors du pont." | Excellent |
| 5-6 mots | "Tenter une fausse charge." | Très bien |
| 7-10 mots | "Rejoindre immédiatement la salle d'immersion." | Acceptable |
| 10+ mots | Trop long | À reformuler |

### 4.2 Types de formulation

**Action directe (infinitif) :**
- "Filer sur la passerelle."
- "La provoquer en duel."
- "Tenter de parlementer."
- "Piéger et tuer Fēng."

**Dialogue comme choix :**
- "\"Je vais te CREVER !\""
- "\"Tuer la baleine était nécessaire\""
- "Okay, allons plonger."

**Action descriptive :**
- "Presser le symbole de la trinité."
- "Lui livrer vos journaux de bord."

### 4.3 Équilibre des options

Les deux options doivent être **viables et intéressantes**.

| Mauvais équilibre | Bon équilibre |
|-------------------|---------------|
| "Fuir" vs "Se battre courageusement" | "Fuir par les toits" vs "Affronter l'ennemi" |
| "Accepter" vs "Refuser stupidement" | "Accepter le marché" vs "Négocier de meilleures conditions" |

---

## 5. Rédaction des conséquences

### 5.1 Structure type

1. **Action immédiate** du joueur (1-2 phrases)
2. **Réaction** de l'environnement/PNJ (2-3 phrases)
3. **Transition** vers la suite (1 phrase)

### 5.2 Exemple - Conséquence complète

**Choix :** "La pousser hors du pont."

**Conséquence (466 car.) :**
> "Tu recules pour prendre de l'élan et te précipites dans une course enragée, fendant la foule qui s'agglutine autour d'elle. Puis d'un bond, tu sautes pieds joints en avant, afin de percuter son plastron de tes bottes. Tu l'emboutis si violemment qu'elle est éjectée en arrière sans pouvoir réagir, sombrant dans les eaux qui se déchaînent en contrebas du pont. Après avoir rendu un dernier hommage à vos morts, vous parvenez devant la tour, ouverte aux quatre vents."

### 5.3 Conséquences avec issue négative

**Choix :** "Tenter un changement de ligne."

**Conséquence (422 car.) :**
> "Tu charges en menaçant son flanc droit, mais elle ne bouge pas, impassible. Au lieu de ça, elle attend patiemment. Au dernier moment, tu bascules vers la gauche, mais la rapière de la guerrière, centrée sur son axe de rotation, n'a plus qu'à basculer dans un sens pour te contrer. L'acier blanc perce ta chair tandis que ton épée ne trouve que le vide. Vous roulez `<tous/toutes>` les deux au sol, mais tu ne te relèves pas."

---

## 6. Dialogues

### 6.1 Dans les narrations

Les dialogues sont **autorisés** dans les blocs de narration.

**Dialogue du joueur :**
> "Tu lui fais signe. "Hé ! Qui es-tu ? Est-ce que tu vas nous laisser passer ? Tu nous comprends ?""

**Dialogue d'un PNJ :**
> "Une voix irritée tonne soudainement derrière toi, celle du médecin qui t'observe, les yeux froncés. "Tu étais où hier ? J'ai essayé de te joindre toute la journée.""

### 6.2 Dialogues expressifs

Les dialogues peuvent être **stylisés** pour exprimer l'émotion :

| Émotion | Exemple |
|---------|---------|
| Cri de désespoir | "Oh nooOooOOOOooon !" |
| Emphase menaçante | "C'est L'IN-FOR-MA-TION." |
| Murmure | "Chut, ne t'en veux pas." |

### 6.3 Dans les conséquences

Les dialogues directs sont **déconseillés** dans les conséquences.
Préférer le discours indirect ou rapporté.

| Déconseillé | Préféré |
|-------------|---------|
| Il dit "Partez maintenant !" | Il vous somme de partir immédiatement. |
| "Merci" dit-elle | Elle te remercie d'un hochement de tête. |

---

## 7. Tons par biome

### 7.1 Immergé

**Atmosphère :** Mystère, mélancolie, beauté aquatique
**Sensations :** Eau, pression, bioluminescence, silence

**Exemple (#308) :**
> "Vous vous immergez dans l'eau noire, longeant la baleine bioluminescente au rythme de vos brasses. Pour une fois, Séléné semble fébrile, comme si quelque chose la tourmentait. D'un geste soudain, elle se retourne et saisit ton visage à pleines mains..."

### 7.2 Ville

**Atmosphère :** Tension, danger urbain, criminalité
**Sensations :** Béton, néons, échos, menace

**Exemple (#375) :**
> "Son bras droit s'enroule autour de tes épaules avec une familiarité calculée, comme le ferait un vieil ami. Sauf que ses doigts se crispent légèrement, un rappel discret de sa position de force. Il est si proche que son souffle chaud balaie tes narines par intermittence."

### 7.3 Autres biomes (référence rapide)

| Biome | Mots-clés sensoriels | Dangers typiques |
|-------|---------------------|------------------|
| **Jungle** | Moiteur, cris, verdure étouffante | Prédateurs, pièges, poison |
| **Nid** | Organique, pulsations, mucus | Parasites, infection |
| **Néant** | Silence, vide, froid, vertige | Dépressurisation, dérive |
| **Rouille** | Métal rongé, grincements | Effondrements, coupures |
| **Toundra** | Glace, blizzard, engourdissement | Hypothermie, crevasses |
| **Usine** | Blanc, stérile, bourdonnement | IA, robots, pièges |

---

## 8. Exemples complets

### 8.1 Péripétie d'action (combat)

**Chapitre :** Guerrière sur le pont
**Péripétie #328 :** "Pointe en avant"

**NARRATION :**
```
[1] "Tes jambes te propulsent dans une course folle, sachant que tu
n'auras le droit qu'à une seule frappe. Ce sont vos techniques à l'arme
blanche qui vont se mesurer l'une à l'autre, sans possibilité d'erreur.
Ta stratégie devra l'emporter en une fraction de seconde."

[2] "Une fausse charge peut-être ? Tu simules un assaut brutal, forçant
ton ennemi à tout miser sur sa riposte. Puis tu ralentis au dernier
instant avant de frapper."

[3] "Tu peux aussi tenter un changement de ligne. Tu menaces un côté,
l'obligeant à défendre. Puis juste avant l'impact, tu bascules ton épée
du côté opposé."

[4] "La distance se réduit et vos corps se rapprochent pour l'impact
final. Dans quelques dixièmes de seconde, quelques centimètres, vos
visages tendus l'un vers l'autre se croiserons."

[5] "Tu as juste le temps d'observer ton adversaire une dernière fois :
corps penché, lame plaquée contre son ventre comme un dard d'acier blanc.
Sa garde est parfaitement centrée, ni trop à droite ni trop à gauche.
Dans quelques secondes, l'un<e> de vous deux sera mort<e>."
```

**OPTIONS :**
- Option 1 : "Tenter une fausse charge."
- Option 2 : "Tenter un changement de ligne."

---

### 8.2 Péripétie émotionnelle (relation)

**Chapitre :** Dans les yeux de Séléné
**Péripétie #308 :** "Chandra la tromperie"

**NARRATION (extrait) :**
```
[1] "Tu ouvres les yeux dans la pénombre de ton quartier. Contre toi,
Séléné dort, recouverte d'un simple drap blanc, le visage enfoui sur ta
poitrine. La panique te saisit instantanément. Putain, qu'est-ce qu'il
s'est passé ? Est-ce que vous avez... toutes les deux ?"

[2] "Séléné murmure, le souffle tiède sur ta peau, "Tu respires trop
fort." Elle relève la tête, d'un air malicieux. "On s'est endormies
après la plongée." Du doigt, elle dessine un cercle sur ton sternum.
"Et si tu te poses la question, la réponse est oui, on l'a fait.""

[3] ""Merde," chuchotes-tu en te redressant lentement. "Écoute, Séléné,
je... ce n'est pas..." Mais elle pose un doigt sur tes lèvres, comme si
elle avait compris."
```

---

### 8.3 Péripétie de négociation (tension)

**Chapitre :** Affaires de gros flingues
**Péripétie #375 :** "Feng se laisse séduire"

**NARRATION (extrait) :**
```
[1] "Fēng inspecte les objets étalés devant lui, les effleurant du bout
des doigts. Il soulève un module énergétique, le promène entre ses
paumes comme un jongleur. Puis, dans un mouvement théâtral, pivote
brusquement à tes côtés, bras écartés."

[2] "Son bras droit s'enroule autour de tes épaules avec une familiarité
calculée, comme le ferait un vieil ami. Sauf que ses doigts se crispent
légèrement, un rappel discret de sa position de force."

[3] "Aaaaaaah, je vois bien que tu es dans l'embarras, <ma/mon> ami<e>."
Sa voix prend un ton faussement compatissant. "C'est pourquoi je vais
te faire une petite faveur, je te dois bien ça, non ?""
```

---

## 9. Actions Spéciales

### 9.1 Définition

Une **Action Spéciale** est une 3ème option qui apparaît uniquement si un personnage spécifique est le personnage actif. Elle permet de donner de la profondeur au personnage et de créer des moments narratifs uniques.

### 9.2 Structure

```
OPTION SPÉCIALE (Péripétie #X)
- Personnage requis : [Nom]
- Action : "Texte du choix" (≤140 car.)
- Conséquence : "Texte de la conséquence" (≤500 car.)
- Effets : [Modificateurs de ressources]
- Mène vers : Péripétie Y
```

### 9.3 Exemple observé

**Chapitre :** Guerrière sur le pont
**Péripétie #328**

```
OPTION SPÉCIALE
- Personnage requis : [Personnage combat]
- Action : "Je vais te CREVER !"
- (Cette action reflète un personnage combatif qui perd son sang-froid)
```

### 9.4 Règles de rédaction

| Règle | Description |
|-------|-------------|
| **Cohérence personnage** | L'action doit refléter l'expertise ou la personnalité du personnage |
| **Alternative intéressante** | Pas juste "meilleure" que les options standard |
| **Rareté** | Maximum 1-2 par chapitre pour conserver l'impact |
| **Ton distinctif** | Le choix peut avoir un ton plus personnel/émotionnel |

### 9.5 Domaines d'expertise par personnage

| Personnage | Spécialité | Types d'actions spéciales |
|------------|------------|---------------------------|
| **Virgil** | Sécurité, combat | Actions d'assaut, intimidation, tactiques |
| **Eunji** | Technologie | Piratage, analyse de systèmes, réparations |
| **Chandra** | Médecine | Soins, diagnostics, connaissances biologiques |
| **Chuck** | Pilotage, mécanique | Manœuvres véhicules, réparations improvisées |
| **Jenny** | Diplomatie | Négociation, manipulation, charme |
| **Rodrigue** | Science | Analyse de phénomènes, expériences |
| **Farah** | Survie | Navigation, pistage, adaptation hostile |
| **Marie** | Commandement | Coordination équipe, décisions stratégiques |

---

## Checklist rapide avant soumission

- [ ] Tutoiement systématique
- [ ] Guillemets anglais `"..."`
- [ ] Syntaxe genre appliquée (`<e>`, `<mot1/mot2>`)
- [ ] **Aucun tiret long (—)** utilisé dans le texte
- [ ] Narrations ≤ 300 car.
- [ ] Choix ≤ 140 car.
- [ ] Conséquences ≤ 500 car.
- [ ] Ton cohérent avec le biome
- [ ] Options équilibrées
- [ ] Actions spéciales cohérentes avec leur personnage
- [ ] **Chaque effet est justifié** dans le texte de la conséquence

---

*Document généré par BMad Master - Space Blight Style Guide v1.0*
