# CHAPITRE : L'HÔPITAL DE WEN SHEN

**Biome :** Ville (quartier asiatique)
**PNJ :** Rodrigue
**Péripéties :** 13
**Fins :** 2

---

## MÉTADONNÉES

| Élément | Valeur |
|---------|--------|
| Biome | Ville |
| Lieu | Hôpital miteux, quartier asiatique |
| PNJ | Rodrigue |
| Antagoniste | Wen Shen (dieu de la pestilence) |
| Ton | Horreur-comédie absurde |
| Pattern | Trident adapté |

### Ressources par chemin

| Ressource | Fourchette |
|-----------|------------|
| PV | 0 à -2 |
| Matériel | 0 à +2 |
| Équipage | -3 à -6 (CRITIQUE) |
| Stabilité Faille | -2 à -4 (CRITIQUE) |
| Objets | +2 |

---

## ARBRE DES PÉRIPÉTIES

```
                         P1 (Arrivée hôpital)
                              |
                         P2 (Faille s'ouvre)
                              |
                         P3 (Premier festin)
                              |
                         P5 (Choix Cruel)
                            /   \
           ┌───────────────┘     └───────────────┐
           ↓                                     ↓
    BRANCHE A (Vieillard)              BRANCHE B (Enfant)
           |                                     |
         P6A                                   P6B
           |                                     |
         P7A                                   P7B
           |                                     |
         P8A                                   P8B
           |                                     |
           └──────────────┐     ┌────────────────┘
                          ↓     ↓
                         P10 (Convergence)
                              |
                            P11
                            /   \
                         FIN A  FIN B
```

### Tableau de connexions

| Péripétie | Entrées | Option A → | Option B → |
|-----------|---------|------------|------------|
| P1 | START | P2 | P2 |
| P2 | P1 | P3 | P3 |
| P3 | P2 | P5 | P5 |
| P5 | P3 | P6A | P6B |
| P6A | P5 | P7A | P7A |
| P7A | P6A | P8A | P8A |
| P8A | P7A | P10 | P10 |
| P6B | P5 | P7B | P7B |
| P7B | P6B | P8B | P8B |
| P8B | P7B | P10 | P10 |
| P10 | P8A, P8B | P11 | P11 |
| P11 | P10 | FIN A | FIN B |

---

## DESCRIPTION DE WEN SHEN

### Apparence physique
- **Corps** : Bodybuilder huilé, muscles saillants et brillants, peau dorée
- **Visage** : Nez aquilin droit, lèvres charnues, yeux mi-clos (dédain permanent), mâchoire carrée, menton avec fossette — "Handsome Squidward" en divinité chinoise
- **Poses** : Constamment en train de poser façon JoJo's Bizarre Adventure
- **Trône** : Improvisé avec des brancards et du matériel médical

### Personnalité
- Narcissisme cosmique
- Cruauté désinvolte
- Refus de se battre (corps trop précieux)
- Commentateur sportif pendant les combats

### Répliques typiques
- "Ah, mortels. Votre souffrance sent si... appétissante."
- "Me battre ? MOI ? Regarde ce corps. Chaque muscle est une œuvre d'art."
- "Choisis, petit être. Lequel de ces deux déchets mérite ma... bénédiction ?"
- "Joli coup ! Mais tu transpires. C'est répugnant."

---

## DESCRIPTION DES MONSTRES

### Monstre A : Le Vieillard Titanesque

**Maladie d'origine :** Parkinson avancé
**Transformation :** Corps de culturiste olympique, visage ridé et confus
**Pouvoirs :**
- Tremblement sismique (ondes de choc imprévisibles)
- Rigidité explosive (charges dévastatrices mais télégraphiées)
- Confusion bienveillante (fenêtres de vulnérabilité)

### Monstre B : L'Enfant Fiévreux

**Maladie d'origine :** Fièvre délirante (méningite/encéphalite)
**Transformation :** Corps de culturiste olympique, visage d'enfant fiévreux
**Pouvoirs :**
- Projections cauchemardesques (hallucinations matérialisées)
- Chaleur irradiante (fièvre contagieuse)
- Pleurs dévastateurs (ondes soniques)

---

# PÉRIPÉTIES

---

## PÉRIPÉTIE 1 — "L'hôpital des affamés"

**Connexions :** START → P1 → P2

---

### NARRATIONS

**[1]**
Cela fait trois jours que la moitié de l'équipage vomit ses tripes. Une intoxication alimentaire fulgurante, contractée après un repas douteux au Marché de la Fracture.

**[2]**
Rodrigue te soutient par le bras alors que vous progressez dans les ruelles du quartier asiatique. Derrière vous, le reste de l'équipage suit en file indienne, le teint verdâtre, les mains crispées sur leurs ventres.

**[3]**
"Là-bas," souffle Rodrigue en pointant une façade décrépite. "C'est marqué hôpital en mandarin. Enfin, je crois." Un néon rose clignote au-dessus d'une porte vitrée fissurée, crachotant des étincelles.

**[4]**
L'intérieur n'inspire pas confiance. Des lits de camp ont été alignés à la hâte sous des néons grésillants, occupés par des créatures gémissantes de toutes espèces. L'odeur de sueur et de désinfectant bon marché te prend à la gorge.

**[5]**
Une femme en blouse tachée vous aperçoit et soupire. "Encore des intoxiqués du marché. Prenez des lits au fond, je viendrai quand je pourrai." Elle disparaît derrière un rideau élimé.

**[6]**
Rodrigue t'aide à t'asseoir sur un matelas défoncé. "Repose-toi. Je vais voir ce que je peux faire pour stabiliser les autres en attendant."

---

### OPTIONS

**Option A :** "Laisser Rodrigue s'occuper de l'équipage."
**Option B :** "L'aider malgré ton état."

---

### CONSÉQUENCE A
Tu t'allonges sur le lit de camp, les crampes au ventre te tordant les entrailles. Les sons s'estompent, bips des machines, murmures des patients, pas pressés du personnel. Ta paupière se ferme une seconde, puis une autre. Rodrigue s'affaire quelque part, sa voix rassurante couvrant les gémissements. Tu te laisses glisser dans un demi-sommeil fiévreux, confiant<e> que le médecin veille.

**Effets :** Aucun
**Vers :** P2

---

### CONSÉQUENCE B
Tu te relèves malgré les protestations de ton estomac et rejoins Rodrigue auprès des autres membres d'équipage. Ensemble, vous distribuez les bassines, tamponnez les fronts moites et murmurez des paroles rassurantes. "Tu devrais te reposer," te dit Rodrigue entre deux patients. Tu secoues la tête. Il sourit faiblement. "Têtu<e>. C'est pour ça que t'es encore en vie." En une heure, les symptômes semblent reculer légèrement.

**Effets :** PV +1
**Vers :** P2

---

---

## PÉRIPÉTIE 2 — "La Faille s'ouvre"

**Connexions :** P1 → P2 → P3

---

### NARRATIONS

**[1]**
Un tremblement secoue le bâtiment. Les néons vacillent, les perfusions oscillent, et un vieillard au fond de la salle pousse un cri d'effroi. Rodrigue se redresse, tous les sens en alerte, la main sur ton épaule.

**[2]**
Le sol se fissure en son centre. Une ligne de lumière violacée déchire le carrelage, s'élargissant en crépitant. Les lits de camp glissent, les patients hurlent. La Faille, tu la reconnais immédiatement, cette brèche entre les mondes qui a englouti l'Icarus.

**[3]**
Le plafond explose vers le haut. Les murs se séparent comme une plaie béante, révélant le ciel artificiel de la mégastructure. L'hôpital est fendu en deux, chaque moitié exposée à l'autre par-dessus le gouffre lumineux.

**[4]**
Et de cette lumière émerge une silhouette.

D'abord un bras, luisant comme s'il avait été trempé dans l'huile. Puis un torse, sculpté avec une précision obscène, chaque muscle saillant sous une peau dorée. Enfin, un visage, un nez aquilin parfait, des lèvres charnues, une mâchoire carrée, des yeux mi-clos dans une expression de dédain absolu.

**[5]**
L'être pose un pied sur le rebord de la Faille, puis l'autre, et se redresse lentement dans une pose triomphante, bras écartés, menton levé vers une lumière imaginaire. Ses muscles roulent sous sa peau huilée comme s'ils réclamaient l'attention du monde.

**[6]**
"Aaaaah," soupire-t-il d'une voix grave et théâtrale. "L'odeur de la mort. De la souffrance. De la PESTILENCE." Il inspire profondément, les yeux clos, un sourire extatique aux lèvres. "Me voici, mortels. Réjouissez-vous."

---

### OPTIONS

**Option A :** "Observer la créature."
**Option B :** "Préparer une arme."

---

### CONSÉQUENCE A
Tu restes figé<e>, fasciné<e> malgré toi par cette apparition grotesque. L'être pivote sur lui-même dans une pose de bodybuilder, contractant ses biceps avec une satisfaction évidente. Rodrigue te tire par la manche. "C'est quoi ce truc ?" Tu secoues la tête, incapable de détacher ton regard. La créature semble savourer chaque seconde d'attention, chaque œil braqué sur sa perfection auto-proclamée.

**Effets :** Aucun
**Vers :** P3

---

### CONSÉQUENCE B
Tu cherches quelque chose, n'importe quoi. Ta main se referme sur une tige métallique, un pied de perfusion abandonné. Rodrigue te jette un regard inquiet. "Tu comptes faire quoi avec ça ?" Tu ne réponds pas, mais le métal froid dans ta paume te rassure. La créature, elle, ne t'a pas encore remarqué<e>, trop occupée à prendre une nouvelle pose, cette fois les mains sur les hanches, le torse bombé.

**Effets :** Aucun
**Vers :** P3

---

---

## PÉRIPÉTIE 3 — "Le premier festin"

**Connexions :** P2 → P3 → P5

---

### NARRATIONS

**[1]**
La créature, d'un geste théâtral, matérialise un trône à partir des débris environnants, brancards tordus, lits pliés, matelas empilés. Elle s'y assoit avec la grâce d'un empereur, croisant les jambes et posant son menton sur son poing dans une pose de réflexion exagérée.

**[2]**
"Je suis Wen Shen," déclare-t-elle comme si elle annonçait l'aube d'une nouvelle ère. "Dieu de la Pestilence. Incarnation de la Beauté Absolue. Et j'ai FAIM." Son sourire révèle des dents parfaitement blanches et parfaitement inquiétantes.

**[3]**
Son regard balaie la salle et s'arrête sur un patient proche de la Faille, une vieille femme aux cheveux blancs, connectée à une machine dont les bips s'affolent. Wen Shen tend la main vers elle avec une délicatesse obscène.

**[4]**
L'âme de la vieille femme, une lueur bleutée tremblotante, est arrachée de son corps comme on cueille un fruit mûr. Wen Shen la porte à ses lèvres et l'avale d'une bouchée, les yeux mi-clos de plaisir. "Mmmh. Quatre-vingt-trois ans de souffrance. Exquis." Il lèche ses doigts un par un, savourant l'instant.

**[5]**
Le corps de la femme s'affaisse, vide. Rodrigue fait un pas en avant, le visage déformé par l'horreur. "Non... Je l'avais stabilisée... Elle allait s'en sortir..."

**[6]**
Wen Shen lui jette un regard amusé. "Oh, petit mortel. Elle n'allait nulle part. Sauf dans mon estomac. Réjouis-toi, je lui ai offert une fin... délicieuse."

---

### OPTIONS

**Option A :** "Tenter de raisonner Wen Shen."
**Option B :** "Attaquer Wen Shen."

---

### CONSÉQUENCE A
Tu t'avances, les mains levées en signe de paix. "Attends. On peut discuter. Qu'est-ce que tu veux exactement ?" Wen Shen te contemple comme on observe un insecte particulièrement amusant. "Ce que je VEUX ? Regarde-moi. REGARDE." Il se lève et frappe une pose, biceps contractés. "Je suis la perfection. Je ne VEUX rien. Je PRENDS." Il se rassoit, un sourcil levé. "Mais ton audace me divertit. Continue. Amuse-moi, petit être."

**Effets :** Aucun
**Vers :** P5

---

### CONSÉQUENCE B
Tu bondis vers lui, le pied de perfusion brandi comme une lance. Mais avant même d'atteindre le trône, une force invisible te repousse et te projette contre un mur. L'impact te coupe le souffle. Wen Shen n'a même pas bougé, il se contente de t'observer avec un sourire condescendant. "Oh, que c'est MIGNON. Tu voulais me frapper ? MOI ?" Il éclate d'un rire tonitruant. "Regarde ce corps. Chaque centimètre est une œuvre d'art. Tu crois vraiment que je risquerais une ÉGRATIGNURE ?"

**Effets :** PV -1
**Vers :** P5

---

---

## PÉRIPÉTIE 5 — "Le Choix Cruel"

**Connexions :** P3 → P5 → P6A (Vieillard) OU P6B (Enfant)

---

### NARRATIONS

**[1]**
Wen Shen claque des doigts. Deux silhouettes sont traînées vers son trône par une force invisible, glissant sur le sol comme des marionnettes désarticulées. Un vieillard tremblant et un enfant fiévreux, tous deux arrachés à leurs lits de camp.

**[2]**
Le vieil homme doit avoir au moins quatre-vingts ans. Ses mains tremblent de manière incontrôlable, la maladie de Parkinson évidente dans chaque spasme. Il porte encore sa blouse d'hôpital, tachée de sueur, et ses yeux écarquillés cherchent désespérément une aide qui ne viendra pas.

**[3]**
L'enfant, lui, ne doit pas avoir plus de huit ans. Son front brûle de fièvre, ses joues sont écarlates, et ses yeux hagards fixent le vide. Il murmure des mots incohérents, prisonnier de délires que lui seul peut voir. Parfois, il gémit "maman".

**[4]**
"Voilà deux spécimens FASCINANTS," ronronne Wen Shen en les examinant comme des pièces de collection. "L'un rongé par le temps. L'autre brûlé par la fièvre. Tous deux si PROCHES de moi. De mon domaine. De la pestilence."

**[5]**
Il se tourne vers toi, ses yeux mi-clos brillant d'une cruauté amusée. "Toi. Oui, toi, le petit mortel téméraire." Il pointe un doigt parfaitement manucuré dans ta direction. "Je t'offre un PRIVILÈGE. Choisis lequel de ces deux êtres mérite ma... bénédiction."

**[6]**
Rodrigue agrippe ton bras. "Tu ne peux pas lui obéir ! C'est un piège !" Mais Wen Shen sourit, patient, savourant ta détresse. "Choisis. Ou je les prends TOUS LES DEUX. Et toi avec, pour faire bonne mesure."

**[7]**
Le vieillard te fixe avec terreur. L'enfant continue de délirer, inconscient du danger. Wen Shen attend, un sourcil levé, sa pose théâtrale parfaitement maintenue.

---

### OPTIONS

**Option A :** "Désigner le vieillard."
**Option B :** "Désigner l'enfant."

---

### CONSÉQUENCE A
Ta main tremble quand tu la lèves vers le vieil homme. "Lui," murmures-tu, la gorge serrée. Le vieillard pousse un gémissement, mais Wen Shen applaudit avec délectation. "EXCELLENT choix ! Une vie bien remplie de souffrances ! Voyons ce que je peux en faire !" Il tend les mains vers le vieil homme, et une lumière dorée l'enveloppe. Les os craquent, les muscles enflent, la peau se tend sur une masse grotesque. En quelques secondes, le vieillard se transforme en un titan bodybuildé, son visage ridé toujours accroché à ce corps monstrueux.

**Effets :** Stabilité Faille -2
**Vers :** P6A

---

### CONSÉQUENCE B
Tu pointes l'enfant, incapable de croiser le regard du vieillard. "Lui." Le mot t'écorche la bouche. Rodrigue recule d'un pas, horrifié. Mais Wen Shen rayonne. "Oh, DÉLICIEUX ! Un enfant ! Tant de potentiel gâché par la fièvre ! Laisse-moi CORRIGER cela !" Il baigne l'enfant dans une lumière dorée. Le petit corps convulse, grandit, se déforme. Les membres s'allongent, les muscles explosent sous une peau encore douce. Bientôt, un colosse bodybuildé au visage d'enfant fiévreux se dresse devant vous, murmurant toujours "maman" entre ses lèvres tremblantes.

**Effets :** Stabilité Faille -2
**Vers :** P6B

---

---

# BRANCHE A — LE VIEILLARD TITANESQUE

---

## PÉRIPÉTIE 6A — "Pépé Colosse"

**Connexions :** P5 → P6A → P7A

---

### NARRATIONS

**[1]**
Le titan qui était autrefois un vieillard se redresse lentement, ses articulations craquant comme des branches mortes. Son corps de culturiste olympique tremble de spasmes incontrôlables, chaque muscle saillant parcouru de frissons parkinsoniens qui font vibrer le sol.

**[2]**
"Magnifique, n'est-ce pas ?" Wen Shen s'installe confortablement sur son trône, croisant les jambes. "Je l'ai créé à MON image. Enfin, une version inférieure. Personne ne peut égaler ma perfection. Mais c'est un bel essai."

**[3]**
Le vieillard bodybuildé tourne vers toi un visage ridé et confus. Ses yeux larmoyants cherchent quelque chose, peut-être un souvenir, peut-être une raison. Puis un spasme le secoue et il pousse un grognement qui fait trembler les murs.

**[4]**
"Il ne contrôle pas ses tremblements," souffle Rodrigue en reculant. "Chaque spasme génère des ondes de choc. Si on reste trop près quand ça le prend..." Il ne finit pas sa phrase. Il n'en a pas besoin.

**[5]**
Le titan fait un pas vers vous. Le sol fissure sous son poids. Un nouveau tremblement le saisit et une onde invisible balaye les débris autour de lui, projetant lits et équipements contre les murs avec un fracas assourdissant.

**[6]**
Wen Shen applaudit depuis son trône. "Allez, petit mortel ! DIVERTIS-MOI ! Montre-moi ce que tu vaux contre ma création !" Il frappe une pose triomphante, biceps contractés.

---

### OPTIONS

**Option A :** "Charger le titan de front."
**Option B :** "Contourner vers les lits renversés."

---

### CONSÉQUENCE A
Tu sprintes vers le colosse, espérant frapper avant le prochain spasme. Mauvais calcul. Un tremblement le secoue au moment où tu l'atteins, et l'onde de choc te frappe de plein fouet. Tu décolles du sol et percutes un chariot médical, le métal s'enfonçant dans ton dos. Ta vision se brouille. "Aïe," commente Wen Shen depuis son trône. "Ça devait faire mal. Continue, continue, c'est FASCINANT !" Rodrigue court vers toi pour t'aider à te relever.

**Effets :** PV -1
**Vers :** P7A

---

### CONSÉQUENCE B
Tu plonges sur le côté, roulant derrière un amas de lits renversés. Le tremblement suivant du titan projette des débris qui s'écrasent contre ta couverture improvisée, mais tu restes intact<e>. De là, tu peux observer son rythme, les intervalles entre ses spasmes. "Il y a un pattern," murmure Rodrigue accroupi près de toi. "Environ dix secondes entre chaque tremblement. C'est notre fenêtre." Tu hoches la tête, comptant déjà les secondes.

**Effets :** Aucun
**Vers :** P7A

---

---

## PÉRIPÉTIE 7A — "La fenêtre de lucidité"

**Connexions :** P6A → P7A → P8A

---

### NARRATIONS

**[1]**
Le titan s'avance, chaque pas faisant vibrer le sol. Mais entre deux spasmes, son visage change. La confusion disparaît, remplacée par une terreur lucide. Le vieil homme est toujours là, prisonnier de cette carcasse monstrueuse.

**[2]**
"A... Aidez-moi," croasse-t-il d'une voix éraillée, si différente des grognements bestials. Ses yeux larmoyants te fixent avec une supplication déchirante. "Je ne... contrôle plus rien... Qu'est-ce qu'il m'a fait ?"

**[3]**
Wen Shen bâille depuis son trône. "Oh, les moments de lucidité. Ennuyeux. Je préférais quand il grognait." Il examine ses ongles parfaitement manucurés avec un désintérêt affecté. "Dépêchez-vous, j'ai d'autres âmes à dévorer."

**[4]**
Un nouveau spasme approche, tu le sens dans la vibration croissante du sol. Le vieillard le sent aussi. "Cours," supplie-t-il avant que ses yeux ne se révulsent et que son corps ne soit de nouveau secoué de tremblements incontrôlables, l'onde de choc balayant tout sur son passage.

**[5]**
Rodrigue a repéré quelque chose. "Les câbles électriques !" Il pointe un enchevêtrement de fils arrachés du plafond, encore connectés à un générateur crachotant. "Si on arrive à les utiliser pendant un spasme..."

**[6]**
Le titan se retourne vers vous, le moment de lucidité passé. Il grogne, les muscles tendus, prêt à charger. Tu as quelques secondes pour décider de ta prochaine action.

---

### OPTIONS

**Option A :** "Attirer le titan vers les câbles."
**Option B :** "Tenter de lui parler pendant sa lucidité."

---

### CONSÉQUENCE A
Tu bondis hors de ta cachette, agitant les bras. "Par ici, le vieux !" Le titan rugit et charge, ses pas ébranlant le sol. Tu recules vers les câbles, calculant l'angle. Au dernier moment, tu plonges sur le côté. Le colosse percute l'enchevêtrement de fils et un arc électrique le traverse. Son corps se raidit, ses muscles se contractent dans un spasme amplifié, et il s'effondre à genoux, de la fumée s'élevant de sa peau. Il n'est pas mort, mais il est affaibli. Sonné.

**Effets :** Aucun
**Vers :** P8A

---

### CONSÉQUENCE B
Tu attends le prochain moment de lucidité. Quand les yeux du vieillard redeviennent clairs, tu t'avances. "Écoute-moi. Tu peux résister. Tu es plus fort que ce corps." Le vieil homme te fixe, des larmes coulant sur ses joues ridées. "Je... j'essaie..." Ses muscles tremblent, luttant contre les ordres de Wen Shen. Pendant un instant, il semble reprendre le contrôle. "Frappe-moi," souffle-t-il. "Maintenant. Pendant que je le retiens." Wen Shen se redresse sur son trône, soudain intéressé. "Oh ? Un acte de résistance ? FASCINANT."

**Effets :** Aucun
**Vers :** P8A

---

---

## PÉRIPÉTIE 8A — "L'assaut final"

**Connexions :** P7A → P8A → P10

---

### NARRATIONS

**[1]**
Le titan vacille, affaibli par l'électrocution ou par sa propre résistance interne. C'est maintenant ou jamais. Rodrigue ramasse une barre de métal et te la lance. "Finis-le ! Avant qu'il reprenne ses forces !"

**[2]**
Le vieil homme te fixe à travers les yeux de la bête. Tu vois la supplication dans son regard, la fatigue d'une vie trop longue, le désir d'en finir. "S'il te plaît," articule-t-il silencieusement, avant qu'un spasme ne le fasse grimacer.

**[3]**
Wen Shen se penche en avant sur son trône, captivé. "Oui, OUI ! Le moment de vérité ! Va-t-il tuer le pauvre vieux ? Va-t-il hésiter ? Je MEURS d'impatience !" Il frappe une pose dramatique, main sur le cœur.

**[4]**
Le titan tente de se relever, mais ses jambes flageolent. Ses tremblements s'intensifient, annonçant une nouvelle vague sismique. Si tu n'agis pas maintenant, l'onde de choc vous balayera tous, toi, Rodrigue, ce qui reste de l'équipage.

**[5]**
Tu serres la barre de métal. Le vieillard ferme les yeux, acceptant ce qui vient. Le temps semble suspendu entre ton souffle et le sien.

---

### OPTIONS

**Option A :** "Porter le coup fatal."
**Option B :** "Viser les jambes pour l'immobiliser."

---

### CONSÉQUENCE A
Tu frappes. La barre s'enfonce dans la poitrine du titan avec un bruit sourd. Le corps massif se fige, les tremblements cessent, et le vieil homme rouvre les yeux une dernière fois. Un sourire paisible étire ses lèvres ridées. "Merci," souffle-t-il avant que la lumière ne quitte son regard. Le colosse s'effondre, redevenant lentement un simple vieillard, frêle et brisé, enfin libéré. Rodrigue pose une main sur ton épaule. "Tu lui as offert la paix. C'est... c'est ce qu'il voulait." De son corps tombe un objet étrange, pulsant d'une lueur dorée.

**Effets :** Équipage -2, Objet +1
**Vers :** P10

---

### CONSÉQUENCE B
Tu vises les genoux. La barre s'écrase sur ses rotules avec un craquement écœurant. Le titan hurle et s'effondre face contre terre, incapable de se relever. Ses tremblements continuent, mais les ondes se dispersent dans le sol au lieu de vous atteindre. "Pitié," gémit le vieillard entre deux spasmes. Rodrigue s'approche, seringue en main. "Je peux le sédater. L'endormir. Ce ne sera pas une vraie fin, mais..." Le vieil homme ferme les yeux, soulagé. Le sommeil l'emporte doucement, son corps monstrueux s'immobilisant enfin.

**Effets :** Équipage -1, Objet +1
**Vers :** P10

---

---

# BRANCHE B — L'ENFANT FIÉVREUX

---

## PÉRIPÉTIE 6B — "Le petit titan"

**Connexions :** P5 → P6B → P7B

---

### NARRATIONS

**[1]**
Le colosse qui était autrefois un enfant se dresse devant vous, son corps de culturiste grotesquement greffé sur un visage encore rond et innocent. Ses joues sont écarlates de fièvre, et ses yeux hagards fixent des choses que vous ne pouvez pas voir.

**[2]**
"Maman," murmure-t-il d'une voix enfantine, terriblement décalée dans cette carcasse monstrueuse. "Maman, y'a des monstres. Partout. Ils me regardent." Ses yeux se posent sur toi, mais te traversent, voyant autre chose.

**[3]**
Wen Shen applaudit depuis son trône. "N'est-il pas ADORABLE ? Sa fièvre lui fait voir des cauchemars. Et grâce à ma bénédiction, il peut maintenant les PARTAGER avec vous !" Il glousse, ravi de sa propre cruauté.

**[4]**
L'air autour de l'enfant-titan ondule. Des formes commencent à se matérialiser, des silhouettes grotesques, des visages déformés, des créatures sorties des pires terreurs nocturnes d'un gamin de huit ans. Elles ne sont pas réelles. Du moins, tu l'espères.

**[5]**
"Ne le regarde pas dans les yeux," souffle Rodrigue. "Sa fièvre est contagieuse. Proximité prolongée et on finira comme lui, à voir des choses qui n'existent pas." Tu sens déjà ta propre température monter légèrement.

**[6]**
L'enfant pousse un cri strident, et les murs semblent se tordre autour de vous. Des mains griffues émergent du sol, des yeux s'ouvrent dans les murs. Hallucination ou réalité ? Impossible à dire.

---

### OPTIONS

**Option A :** "Fermer les yeux et avancer à l'instinct."
**Option B :** "Se concentrer sur les sons réels."

---

### CONSÉQUENCE A
Tu fermes les yeux et te laisses guider par tes autres sens. Les pas lourds du titan, sa respiration sifflante, l'écho de ses murmures fiévreux. Tu avances, évitant ce que tu ne vois pas. Un souffle brûlant te frôle, la fièvre de l'enfant irradiant comme un four. Mais tu passes à côté sans le toucher. Quand tu rouvres les yeux, tu es derrière lui, hors de son champ de vision. Les hallucinations s'estompent légèrement. Rodrigue te rejoint, haletant.

**Effets :** Aucun
**Vers :** P7B

---

### CONSÉQUENCE B
Tu te concentres sur les bruits concrets, le grincement du métal, les bips des machines encore actives, les pas de Rodrigue. Les hallucinations tentent de t'engloutir, mais tu refuses de leur accorder de l'importance. "C'est pas réel," murmures-tu comme un mantra. "Pas réel." L'enfant se tourne vers toi, les yeux brillants de fièvre. "Tu vois pas les monstres ?" Sa voix est si triste, si perdue. "Moi je les vois tout le temps." Un instant de vulnérabilité avant qu'une nouvelle vague d'hallucinations ne déferle.

**Effets :** Stabilité Faille -1
**Vers :** P7B

---

---

## PÉRIPÉTIE 7B — "Les cauchemars de l'enfant"

**Connexions :** P6B → P7B → P8B

---

### NARRATIONS

**[1]**
L'enfant-titan se retourne brusquement, et les hallucinations s'intensifient. Le sol devient un marécage de mains agrippantes. Les murs se couvrent de visages hurlants. Et au centre de tout, le petit garçon pleure.

**[2]**
"Je veux ma maman," sanglote-t-il, des larmes coulant sur ses joues brûlantes. Chaque sanglot produit une onde sonique qui fait vibrer tes os. "Pourquoi elle vient pas ? Pourquoi personne vient jamais ?"

**[3]**
Rodrigue grimace, les mains sur les oreilles. "Ses pleurs, c'est des ondes soniques ! Chaque fois qu'il pleure, ça nous détruit de l'intérieur !" Un filet de sang coule de son nez. Le son est insupportable, une fréquence qui résonne dans ton crâne.

**[4]**
Wen Shen observe la scène en se limant les ongles. "Fascinant, non ? La souffrance d'un enfant transformée en arme. Je suis un ARTISTE." Il souffle sur ses doigts, satisfait de leur perfection.

**[5]**
Entre deux sanglots, l'enfant semble te voir vraiment pour la première fois. "T'es... t'es pas un monstre ?" Ses yeux brillants de fièvre s'accrochent aux tiens avec un espoir désespéré. "Tu peux m'aider ? J'ai peur. J'ai tellement peur."

**[6]**
Rodrigue te crie quelque chose, mais tu n'entends que l'écho des pleurs. L'enfant attend ta réponse, sa prochaine crise de larmes prête à éclater.

---

### OPTIONS

**Option A :** "Lui parler doucement pour le calmer."
**Option B :** "Profiter de sa distraction pour frapper."

---

### CONSÉQUENCE A
Tu t'approches lentement, les mains levées. "Hé, bonhomme. Je suis là. Je te vois." L'enfant te fixe, les lèvres tremblantes. "T'es... t'es gentil ?" Tu hoches la tête. "Je suis là pour t'aider. Mais tu dois arrêter de pleurer, d'accord ? Les monstres, ils aiment quand tu pleures. Si tu arrêtes, ils partiront." Un mensonge, peut-être, mais l'enfant semble y croire. Ses sanglots se calment. Les hallucinations s'estompent légèrement. "Tu... tu restes avec moi ?" Rodrigue te fait signe : c'est ta fenêtre.

**Effets :** Aucun
**Vers :** P8B

---

### CONSÉQUENCE B
Tu profites de sa confusion pour bondir. Ton poing s'écrase sur son menton, mais c'est comme frapper un mur de chair brûlante. L'enfant pousse un hurlement de douleur et de trahison. "TU M'AS FAIT MAL !" Les hallucinations EXPLOSENT. Le monde devient un cauchemar vivant, des créatures qui te griffent, des voix qui hurlent, des yeux partout. Tu recules, submergé<e>. "MAMAN !" hurle l'enfant, et l'onde sonique te projette en arrière, du sang jaillissant de tes oreilles.

**Effets :** PV -1, Stabilité Faille -1
**Vers :** P8B

---

---

## PÉRIPÉTIE 8B — "La berceuse"

**Connexions :** P7B → P8B → P10

---

### NARRATIONS

**[1]**
L'enfant-titan chancelle, épuisé par sa propre fièvre. Son corps massif tremble, les muscles surdimensionnés luttant contre la maladie qui le consume. Il est en train de se consumer de l'intérieur, brûlé par sa propre température.

**[2]**
"J'ai chaud," gémit-il. "J'ai trop chaud. Pourquoi personne me rafraîchit ?" Des larmes s'évaporent sur ses joues brûlantes, laissant des traces de sel. "Je veux dormir. Je veux juste dormir."

**[3]**
Rodrigue s'approche prudemment, une seringue de sédatif en main. "Si on arrive à le calmer, à faire baisser sa fièvre... peut-être qu'on peut le sauver. C'est encore un gamin, sous tout ça. Un gamin malade et terrorisé."

**[4]**
Wen Shen bâille ostensiblement. "Cette partie devient ENNUYEUSE. Quelqu'un va-t-il enfin tuer quelqu'un ? Je n'ai pas toute la journée. D'autres âmes m'attendent." Il fait mine de consulter une montre inexistante.

**[5]**
L'enfant te regarde. Il semble avoir abandonné la lutte, trop fatigué pour projeter ses cauchemars. "Tu chantes ? Ma maman, elle chantait. Ça faisait partir les monstres."

---

### OPTIONS

**Option A :** "Chanter une berceuse pour l'endormir."
**Option B :** "Laisser Rodrigue l'injecter pendant qu'il est calme."

---

### CONSÉQUENCE A
Tu ne connais pas de berceuse. Alors tu fredonnes, n'importe quoi, une mélodie inventée, douce et lente. L'enfant ferme les yeux, un sourire fragile sur ses lèvres. "C'est joli," murmure-t-il. Sa fièvre retombe lentement, son corps monstrueux rapetissant à mesure que le pouvoir de Wen Shen se dissipe. Bientôt, il ne reste qu'un petit garçon endormi, frêle et pâle, mais vivant. Rodrigue le couvre d'une couverture. "Tu lui as sauvé la vie." De son corps tombe un objet étrange, pulsant d'une lueur dorée, dernier vestige de la transformation.

**Effets :** Équipage -1, Objet +1
**Vers :** P10

---

### CONSÉQUENCE B
Tu fais signe à Rodrigue. Il s'approche avec la précision d'un chirurgien et enfonce l'aiguille dans le cou massif de l'enfant. Le sédatif agit en quelques secondes. Les yeux de l'enfant se ferment, son corps s'effondre avec un bruit sourd, et les hallucinations se dissipent comme de la fumée. Il respire encore, lourdement, mais paisiblement. "Il va dormir longtemps," dit Rodrigue. "Et quand il se réveillera... j'espère qu'il ne se souviendra de rien." De son corps tombe un objet étrange, pulsant d'une lueur dorée.

**Effets :** Équipage -1, Objet +1
**Vers :** P10

---

---

# ACTE 3 : RÉSOLUTION

---

## PÉRIPÉTIE 10 — "Le dieu impressionné"

**Connexions :** P8A/P8B → P10 → P11

---

### NARRATIONS

**[1]**
Le silence retombe sur l'hôpital dévasté. Là où se tenait le titan, il ne reste qu'un corps frêle, vaincu ou endormi. Wen Shen se lève lentement de son trône, et pour la première fois, son sourire arrogant vacille légèrement.

**[2]**
"Eh bien," dit-il en tapotant ses paumes l'une contre l'autre dans un applaudissement lent. "Je dois admettre que tu m'as... surpris." Il prononce le mot comme s'il lui écorchait la bouche. "Un mortel qui défait ma création. C'est... inhabituel. Presque INTÉRESSANT."

**[3]**
Il descend de son trône et s'approche de vous, ses muscles huilés roulant sous sa peau dorée. Rodrigue se place instinctivement devant toi, mais Wen Shen l'écarte d'un geste négligent.

**[4]**
"Ne t'inquiète pas, petit médecin. Je ne vais pas vous tuer." Il examine ses ongles avec une moue désapprobatrice. "Ce serait... salissant. Et mon corps est bien trop PRÉCIEUX pour risquer la moindre éclaboussure de sang mortel."

**[5]**
Il fouille dans le vide et en extrait un objet scintillant, une fiole contenant un liquide doré qui pulse comme un cœur. "Tiens. Un cadeau. Pour m'avoir diverti." Il te la lance avec désinvolture. "Considère que tu as gagné ma faveur. Pour l'instant."

**[6]**
Wen Shen recule vers la Faille, qui pulse toujours au centre de l'hôpital. "Nous nous reverrons, mortel. Quand tu seras DIGNE d'un vrai combat." Il frappe une dernière pose triomphante, biceps contractés.

---

### OPTIONS

**Option A :** "Le provoquer pour qu'il reste."
**Option B :** "Le laisser partir."

---

### CONSÉQUENCE A
"C'est tout ? Tu fuis ?" Ta voix résonne dans l'hôpital silencieux. Wen Shen se fige, un sourcil levé. "Fuir ? MOI ?" Il éclate d'un rire tonitruant. "Oh, petit mortel. Je ne FUIS pas. Je me PRÉSERVE. Tu vois ce corps ?" Il passe une main sur son torse huilé. "Chaque centimètre est une œuvre d'art. Je refuse de risquer la moindre imperfection pour un divertissement passager." Il fait un clin d'œil. "Mais j'admire ton audace. Garde-la. Tu en auras besoin."

**Effets :** Objet +1
**Vers :** P11

---

### CONSÉQUENCE B
Tu restes silencieu<x/se>, la fiole dorée serrée dans ta main. Wen Shen hoche la tête, satisfait de ta sagesse. "Tu apprends vite. C'est bien. Les mortels téméraires meurent jeunes. Les mortels prudents..." Il fait une pause théâtrale. "...meurent un peu plus tard." Un sourire cruel étire ses lèvres parfaites. "À bientôt. J'ai hâte de voir ce que tu deviendras." Il se retourne et marche vers la Faille avec la grâce d'un mannequin sur un podium.

**Effets :** Objet +1
**Vers :** P11

---

---

## PÉRIPÉTIE 11 — "La fuite du dieu"

**Connexions :** P10 → P11 → FIN A / FIN B

---

### NARRATIONS

**[1]**
Wen Shen atteint le bord de la Faille et se retourne une dernière fois. La lumière violacée nimbe son corps parfait, projetant son ombre démesurée sur les décombres de l'hôpital.

**[2]**
"Une dernière chose," dit-il en levant un doigt parfaitement manucuré. "Vous autres mortels, vous vous acharnez à sauver des vies. C'est ADORABLE. Mais la mort est inévitable. Et quand elle viendra..." Son sourire s'élargit. "...je serai là pour savourer."

**[3]**
Il fait un salut théâtral, main sur le cœur, puis se laisse tomber en arrière dans la Faille. Son corps disparaît dans la lumière, et un rire tonitruant résonne avant de s'éteindre. La brèche commence à se refermer.

**[4]**
Rodrigue s'effondre contre un mur, le visage livide. "C'est fini ? Il est vraiment parti ?" Sa voix tremble, et tu réalises que ses mains sont agitées de spasmes. Le médecin imperturbable a atteint ses limites.

**[5]**
La Faille se referme avec un bruit de succion, laissant derrière elle un hôpital en ruines, fendu en deux, jonché de corps et de débris. Le silence qui s'installe est presque pire que le chaos qui l'a précédé.

**[6]**
Tu entends des gémissements. Des survivants. Des membres de ton équipage qui se relèvent, hébétés. Rodrigue prend une grande inspiration. "On a du travail."

---

### OPTIONS

**Option A :** "Aider Rodrigue à soigner les survivants."
**Option B :** "Fouiller les décombres pour récupérer du matériel."

---

### CONSÉQUENCE A
Tu rejoins Rodrigue auprès des survivants. Ensemble, vous passez les heures suivantes à stabiliser les blessés, à rassurer les traumatisés, à compter les morts. Le médecin retrouve son calme, chaque geste précis ramenant un peu de contrôle dans ce chaos. "Merci," murmure-t-il entre deux patients. "Je... j'aurais pas pu faire ça seul." Tu hoches la tête. Pas besoin de mots. À la fin, l'équipage est diminué, mais vivant. Rodrigue ferme les yeux un instant. "On les a pas tous sauvés. Mais on est encore là."

**Effets :** Équipage -2
**Vers :** FIN A

---

### CONSÉQUENCE B
Pendant que Rodrigue s'occupe des blessés, tu fouilles les décombres. L'attaque de Wen Shen a détruit beaucoup de choses, mais aussi révélé des réserves cachées. Tu récupères des médicaments, des outils, des composants électroniques. De quoi compenser les pertes. Quand tu reviens vers Rodrigue, il te jette un regard fatigué. "Tu as trouvé quelque chose ?" Tu lui montres ton butin. Il soupire. "Au moins, cette catastrophe aura servi à quelque chose." Son ton est amer, mais il continue de soigner.

**Effets :** Équipage -3, Matériel +2
**Vers :** FIN B

---

---

## FIN A — "Le serment de Rodrigue"

**Connexions :** P11 → FIN A

---

### NARRATIONS

**[1]**
Les derniers survivants ont été stabilisés. L'équipage quitte l'hôpital en ruines sous les premiers rayons artificiels du matin, portant les blessés, soutenant les traumatisés. Rodrigue marche à tes côtés, silencieux.

**[2]**
"Tu sais," dit-il finalement, "j'ai cru que j'avais tout vu. La guerre, les bombardements, les amputations de masse." Il secoue la tête. "Mais un dieu culturiste qui mange des âmes en tapant des poses... C'était une première."

**[3]**
Un rire t'échappe, inattendu. Rodrigue sourit faiblement. "On rit ou on pleure, hein ? Je préfère rire." Il sort son stéthoscope graphité et le regarde un instant. "Amor cura. L'amour soigne. Ma mère m'a donné ça."

**[4]**
Il le remet autour de son cou et inspire profondément. "On les a pas tous sauvés aujourd'hui. Mais demain, on recommence. Et le jour d'après. C'est tout ce qu'on peut faire."

**[5]**
Tu poses une main sur son épaule. Il ferme les yeux un instant, acceptant ce geste rare de réconfort. Quand il les rouvre, la détermination a remplacé la fatigue. "Allez. On a un équipage à remettre sur pieds. Et quelque part, un dieu narcissique à éviter."

**[6]**
Derrière vous, les ruines de l'hôpital s'effondrent lentement. Devant vous, la mégastructure attend, indifférente à votre victoire fragile. Mais vous êtes toujours debout.

---

### EFFETS FINAUX (FIN A)
- Équipage : -3 à -5 selon chemin
- Stabilité Faille : -2 à -4 selon chemin
- Objets : +2

---

---

## FIN B — "Le prix de la survie"

**Connexions :** P11 → FIN B

---

### NARRATIONS

**[1]**
Tu portes le sac de fournitures récupérées sur ton épaule alors que l'équipage quitte les ruines. Les pertes sont lourdes, plus lourdes qu'elles n'auraient dû l'être, mais le matériel que tu as trouvé pourrait faire la différence demain.

**[2]**
Rodrigue te rejoint, le visage fermé. "On a perdu des gens pendant que tu fouillais." Ce n'est pas un reproche. Juste un constat. "J'aurais pas pu tous les sauver de toute façon. Mais quand même."

**[3]**
Tu ne réponds pas. Il n'y a rien à dire. Dans la mégastructure, chaque choix a un coût. Aujourd'hui, tu as choisi le pragmatisme. Demain, ces fournitures sauveront peut-être ceux que tu n'as pas pu aider aujourd'hui.

**[4]**
"C'est pas ta faute," finit par dire Rodrigue. "C'est celle de ce... truc. Ce dieu de pacotille." Il crache par terre. "Si je le revois, je lui enfonce ma seringue là où ça fait mal."

**[5]**
Malgré tout, un sourire étire tes lèvres. Rodrigue aussi, finalement. "Allez. On rentre. J'ai des patients à stabiliser et un stock à inventorier. Grâce à toi." Il tape ton épaule. "Équipe de merde, mais équipe quand même."

**[6]**
Derrière vous, l'hôpital s'effondre dans un grondement sourd. La Faille s'est refermée, mais son ombre reste gravée dans vos mémoires. Wen Shen reviendra. Et vous serez prêts.

---

### EFFETS FINAUX (FIN B)
- Équipage : -4 à -6 selon chemin
- Stabilité Faille : -2 à -4 selon chemin
- Matériel : +2
- Objets : +2

---

# FIN DU CHAPITRE
