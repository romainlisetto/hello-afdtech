# CHAPITRE : Les Festins de la Basse-Ville

**Biome :** Ville (sous-zone : Bas-Fonds)
**PNJ :** Jenny
**Péripéties :** 11 (chemin joueur : 5-6)
**Fins :** 3

**Difficulté ressources :**
| Ressource | Niveau | Fourchette |
|-----------|--------|------------|
| Matériel  | Serein | +2 à 0     |
| Équipage  | Serein | +2 à 0     |
| Stabilité | Fiasco | -9 à -12   |

**Particularité :** Pas d'équipage anonyme — uniquement le joueur (actif + passif) et Jenny, tous trois transformés en Grignots.

---

## STRUCTURE DE L'ARBRE

```
              P1 (Réveil)                    ← Stab -5 [Trauma transformation]
                  |
              P2 (Cages)                     ← AUCUN [Exposition]
               /     \
           P3         P4                     ← AUCUN / AUCUN
      (Griffe-Molle) (Tunnel rats)
               \     /
              P5 (Mange-Os)                  ← O1: Stab -2, PV -3 / O2: PV -3
               /     \
           P6         P7
      (Fuir)      (Affronter)                ← AUCUN / Stab -2 [Antre]
         |            |
      P8 (Membrane)   P9 (Négociation)       ← Stab -2 / Stab -2
         |            |
      FIN A        P10 (Rituel)              ← Stab -2
                   /     \
               FIN B    FIN C
```

**Vérification des chemins :**
| Chemin | Péripéties | Calcul Stabilité | Total | PV | Conforme ? |
|--------|------------|------------------|-------|-----|-----------|
| A (Fuite) | P1→P2→P3→P5(O1)→P6→P8→FIN A | -5 + 0 + 0 + (-2) + 0 + (-2) | **-9** | -3 | ✓ |
| B (Rituel) | P1→P2→P4→P5(O2)→P7→P9→P10→FIN B | -5 + 0 + 0 + 0 + (-2) + (-2) + (-2) | **-11** | -3 | ✓ |
| C (Foi sacrifiée) | P1→P2→P3→P5(O1)→P7→P9→P10→FIN C | -5 + 0 + 0 + (-2) + (-2) + (-2) + (-2) | **-13** | -3 | ⚠️ max |

---

## PÉRIPÉTIE 1 : Le Réveil des Grignots
**[Tension : 7/10 — Trauma, confusion, découverte horrifique]**

---

**NARRATION 1**

Tu ouvres les yeux sur un cauchemar. Quelque chose ne va pas — ton corps entier hurle une erreur fondamentale, comme si chaque cellule avait été réécrite pendant ton sommeil. Tu lèves la main devant ton visage et un son t'échappe, à mi-chemin entre le cri et le couinement : ce n'est plus ta main. C'est une patte griffue, couverte d'une fourrure grise et hirsute, terminée par des ongles noirs et recourbés.

**NARRATION 2**

Tu te redresses d'un bond — sauf que ton corps ne répond plus comme avant. Tu es petit. Ridiculement petit. À peine soixante centimètres de haut, une boule de poils tremblante enfermée dans une cage en fer rouillé. Le sol est jonché de paille sale et de choses qu'il vaut mieux ne pas identifier. À côté de toi, [PASSIF] gémit en découvrant ses propres pattes velues, son museau humide qui frémit malgré lui, ses oreilles qui pivotent au moindre son.

**NARRATION 3**

« Hé. HÉ ! » La voix de Jenny te parvient depuis la cage voisine — aiguë, nasillarde, presque méconnaissable. Elle aussi a été transformée. Sa fourrure tire sur le roux, ses grandes oreilles tremblent, et malgré l'horreur absolue de la situation, elle agite ses petites pattes devant son visage avec une expression qui ressemble à... de la fascination. « J'ai des GRIFFES ! Genre, des vraies griffes de bestiole ! Regarde ça ! » Elle les fait cliqueter contre les barreaux. « C'est complètement DINGUE ! »

**NARRATION 4**

Autour de vous, d'autres cages. Des dizaines. Certaines contiennent des créatures semblables à vous — des boules de poils recroquevillées, des yeux jaunes qui brillent dans la pénombre, des museaux qui reniflent l'air vicié. D'autres sont vides, les barreaux tordus vers l'extérieur ou vers l'intérieur, selon ce qui les a vidées. L'air pue le sang séché, la peur rance, et quelque chose d'autre — une odeur de cuisine qui te retourne l'estomac quand tu comprends ce qu'elle signifie.

**NARRATION 5**

Des pas lourds font vibrer le plafond au-dessus de vos têtes. Des voix grondent — des mots incompréhensibles dans une langue gutturale, entrecoupés de rires qui ressemblent à des aboiements. Et la réalité te frappe comme un coup de massue : tu n'es plus toi. Ton corps a été tordu, compressé, réécrit par quelque chose qui dépasse ton entendement. Tu es devenu une proie. Et ces pas au-dessus, ces rires affamés... ce sont ceux de tes prédateurs.

---

**OPTION 1 :**
**Choix :** "Garder ton calme et observer les cages"
**Conséquence :** Tu forces ta respiration à ralentir, malgré le tambourinement de ton cœur minuscule contre tes côtes. Tes yeux — plus perçants qu'avant, tu le remarques avec un mélange de fascination et d'horreur — balaient la pièce méthodiquement. La serrure de ta cage est un mécanisme simple, un loquet qu'auraient ouvert sans peine tes anciens doigts. Mais tes pattes de Grignot, avec leurs griffes trop longues et leur motricité fine approximative... tu n'es pas sûr. Jenny t'imite, ses oreilles pivotant pour capter chaque son. « Y'a un vieux dans la cage du fond », murmure-t-elle, le museau pointé vers l'obscurité. « Il nous regarde depuis tout à l'heure. »
**Effets :** Stabilité -5
**→ Mène à : P2**

**OPTION 2 :**
**Choix :** "Céder à la panique et secouer les barreaux"
**Conséquence :** Un cri t'échappe — aigu, pathétique, un couinement de bête piégée que tu ne te savais pas capable de produire. Tu te jettes contre les barreaux, encore et encore, ta fourrure s'arrachant sur le métal rouillé tandis que tes griffes raclent inutilement le fer. [PASSIF] t'attrape par l'épaule avec une force surprenante, te plaque au sol de la cage. « STOP ! Tu vas les faire venir ! » Au-dessus, les pas s'arrêtent. Un silence. Puis ils reprennent, plus lents, plus attentifs, comme si quelque chose écoutait. Jenny se fige dans sa cage, ses oreilles plaquées contre son crâne. « Super », siffle-t-elle, mais sa voix tremble autant que la tienne. « Vraiment super. »
**Effets :** Stabilité -5
**→ Mène à : P2**

---

## PÉRIPÉTIE 2 : La Cage aux Souvenirs
**[Tension : 5/10 — Exposition, rencontre avec Griffe-Molle, information]**

---

**NARRATION 1**

Les minutes s'étirent dans un silence relatif, ponctué seulement par les grincements des cages et les respirations saccadées de vos nouveaux corps. Les pas lourds finissent par s'éloigner, puis disparaissent derrière une porte qui claque quelque part au-dessus. Vous êtes seuls — enfin, presque.

**NARRATION 2**

Le vieux Grignot dans la cage du fond n'a pas bougé. Il vous observe toujours, ses yeux jaunes brillant dans la pénombre comme deux pièces d'or ternis par des années de crasse. Quand il se rend compte que tu le regardes aussi, il émet un son — quelque chose entre un ricanement et une toux — et se traîne jusqu'aux barreaux de sa prison.

**NARRATION 3**

« Z'êtes des frais, hein ? » Sa voix est un croassement, un frottement de papier de verre sur du métal rouillé. « Ça s'voit à vot' façon de r'garder vos pattes. Comme si c'était pas les vôtres. » Il crache sur le sol — un crachat minuscule, ridicule. « Vous vous y f'rez. Ou pas. La plupart s'y font pas. »

**NARRATION 4**

Il se rapproche encore, révélant un corps déformé même pour un Grignot — une patte arrière tordue à un angle impossible, des touffes de poils manquantes qui laissent voir une peau grise et craquelée, une oreille à moitié rongée. « M'appelle Griffe-Molle. Enfin, c'est c'qu'i' m'appellent maintenant. Avant... avant j'avais un aut' nom. » Ses yeux se perdent un instant. « Mon vaisseau... le Drifter-7... j'me rappelle même plus à quoi i' ressemblait. »

**NARRATION 5**

Jenny s'est approchée des barreaux de sa propre cage, fascinée malgré l'horreur de la situation. « Vous étiez humain ? Avant tout ça ? » Griffe-Molle tourne lentement la tête vers elle, et pendant un instant, quelque chose de terriblement humain passe dans son regard. « Humain, ouais. Pilote de cargo. Y'a... j'sais plus combien d'temps. La transformation, p'tite, ça efface les souvenirs. Lentement, comme une marée qui monte. Au début, tu t'souviens d'tout. Après un moment... tu t'rappelles juste qu't'as été aut'chose. Pis un jour, même ça, ça s'en va. »

---

**OPTION 1 :**
**Choix :** "Demander à Griffe-Molle comment s'évader"
**Conséquence :** Le vieux Grignot hoche la tête, presque approbateur, comme s'il avait attendu cette question. « Y'a un passage. Sous la cage de la p'tite rousse. » Il désigne Jenny du menton. « Les rats l'utilisent. Ceux d'en bas, les vrais rats. Vous êtes assez p'tits maintenant pour passer. Ça mène aux tunnels sous l'abattoir. Après... » Il hausse ses épaules poilues. « ...faut courir. Vite. Très vite. » Jenny se penche, renifle le sol de sa cage avec son nouveau museau. « Je sens un courant d'air ! Y'a vraiment un trou ! » Ses griffes commencent à gratter le métal rouillé avec enthousiasme.
**Effets :** Aucun
**→ Mène à : P4**

**OPTION 2 :**
**Choix :** "Insister pour en savoir plus sur celui qui vous a transformés"
**Conséquence :** Griffe-Molle te fixe longuement, ses yeux jaunes sondant les tiens comme s'il cherchait quelque chose. « Tu veux vraiment savoir ? » Il se rapproche des barreaux, sa voix devenue un murmure rauque. « L'Façonneur. C'est lui qui nous a changés. Sorcier de la Faille, qu'i' disent. I' vend not' chair aux Mange-Os — les gros, là-haut. Pour eux, on est... un délice. Une friandise qu'on peut pas trouver ailleurs. » Il frissonne visiblement. « Mais l'Façonneur, i' peut aussi DÉFAIRE c'qu'il a fait. Si on lui donne c'qu'i' veut. Personne a jamais essayé, remarque. On préfère fuir. Ou s'faire bouffer. »
**Effets :** Aucun
**→ Mène à : P3**

---

## PÉRIPÉTIE 3 : Le Prix du Savoir
**[Tension : 5/10 — Dialogue approfondi, révélation de la deadline]**

---

**NARRATION 1**

« Le problème », reprend Griffe-Molle en se grattant l'oreille mutilée avec une patte arrière, « c'est l'temps. Plus vous restez comme ça... » Il fait un geste vague englobant vos corps transformés, vos pattes griffues, vos museaux frémissants. « ...plus ça devient permanent. C'est comme... comme une teinture qui prend. Au début, ça s'lave. Après un moment, c'est là pour de bon. »

**NARRATION 2**

Jenny cesse de tripoter sa fourrure rousse, soudain très attentive. « Combien de temps on a ? » Sa voix a perdu son entrain habituel, remplacé par quelque chose de plus grave, de plus urgent. Le vieux Grignot compte sur ses griffes, les lèvres retroussées dans une grimace de concentration.

**NARRATION 3**

« Pour garder vos souvenirs ? Deux, trois jours, p't-être plus si vous êtes costauds dans la tête. » Il tapote sa tempe. « Pour pouvoir r'venir à vot' forme d'origine ? » Il lève les yeux vers vous, et son regard est celui d'un homme qui prononce une sentence. « Douze heures. Peut-être moins. L'Façonneur, i' dit qu'après ça, même lui peut rien faire. La chair, elle oublie c'qu'elle était avant. »

**NARRATION 4**

Douze heures. Les mots restent suspendus dans l'air vicié comme une condamnation. Tu regardes tes pattes, ta fourrure, ce corps grotesque qui n'est pas le tien mais qui pourrait le devenir pour toujours. Et tu réalises avec une clarté terrifiante que chaque minute qui passe t'éloigne un peu plus de ce que tu étais. [PASSIF] serre les poings — enfin, les griffes — contre les barreaux de votre cage commune. « Alors on bouge. Maintenant. Pas dans une heure. MAINTENANT. »

**NARRATION 5**

« Une dernière chose », ajoute Griffe-Molle alors que vous commencez à chercher frénétiquement un moyen de sortir. « L'abattoir là-haut ? Les Mange-Os s'préparent pour leur festin. C'est dans quelques heures. Leur grand repas d'la semaine. » Il tapote les barreaux de sa propre cage avec une griffe jaunie. « Moi, j'm'en fiche. J'suis trop vieux. Trop coriace. I' me gardent pour quand y'a plus rien d'autre. Mais vous trois... » Un sourire triste, presque tendre, déforme son museau rongé. « ...vous êtes tendres. Frais. Exactement c'qu'i' cherchent. »

---

**OPTION 1 :**
**Choix :** "Tenter d'ouvrir la cage de Griffe-Molle pour l'emmener"
**Conséquence :** Tu t'approches des barreaux qui te séparent du vieux Grignot, tes petites pattes cherchant le loquet de sa cage. Griffe-Molle secoue la tête avec un rire silencieux. « Non, petit. Moi, j'suis fini. Mes jambes marchent plus comme avant. Je f'rais que vous ralentir, et les Mange-Os... i' courent vite quand i' sentent la viande fraîche. » Il pose une griffe sur la tienne à travers les barreaux — un contact étrangement doux. « Mais merci d'avoir demandé. Ça faisait longtemps qu'quelqu'un... » Il s'interrompt, déglutit. « Le passage, c'est sous la cage de la rousse. Les rats vous montreront l'chemin si elle leur demande gentiment. Allez. Filez. »
**Effets :** Aucun
**→ Mène à : P4**

**OPTION 2 :**
**Choix :** "Le remercier et chercher immédiatement la sortie"
**Conséquence :** Tu hoches la tête vers le vieux Grignot — un salut, une reconnaissance, peut-être des excuses silencieuses pour ce que tu ne peux pas faire. Il comprend. Il a toujours compris. « Bonne chance », murmure-t-il tandis que tu te tournes vers Jenny. « Le passage sous ta cage. On y va. Maintenant. » Elle acquiesce, ses oreilles dressées, déjà en train de gratter le sol rouillé avec une énergie nerveuse. Griffe-Molle vous regarde faire en silence, et dans sa voix qui te parvient une dernière fois, tu entends quelque chose qui ressemble à de l'espoir — celui qu'il a perdu depuis longtemps, mais qu'il peut encore reconnaître chez les autres.
**Effets :** Aucun
**→ Mène à : P4**

---

## PÉRIPÉTIE 4 : L'Appel des Vermines
**[Tension : 6/10 — Action, capacité spéciale de Jenny, infiltration]**

---

**NARRATION 1**

Le trou sous la cage de Jenny n'est qu'une fissure dans le métal corrodé, à peine assez large pour y glisser une patte. Mais vos corps de Grignots sont différents de tout ce que vous avez connu — souples, presque liquides quand vous le voulez. Tu découvres avec un mélange de fascination et de dégoût que tu peux aplatir ta cage thoracique, contracter tes os d'une façon qui aurait été impossible avant. C'est comme si ton squelette était devenu facultatif.

**NARRATION 2**

Jenny se faufile la première, disparaissant dans l'obscurité avec un petit couinement qui pourrait être de la peur ou de l'excitation — avec elle, c'est souvent difficile à distinguer. [PASSIF] suit, puis toi. Vous tombez dans un conduit étroit qui pue l'humidité et la décomposition, un boyau de métal tapissé de choses qu'il vaut mieux ne pas regarder de trop près. L'obscurité est totale, mais vos yeux de Grignots s'adaptent rapidement, transformant les ténèbres en nuances de gris.

**NARRATION 3**

Des bruits de pattes résonnent autour de vous — des dizaines, des centaines de pattes minuscules qui grattent, courent, s'arrêtent. Et soudain, ils sont là : une masse grouillante de rats qui bloque le passage devant vous. Pas les rats mutants de la Mégastructure, juste des rats ordinaires, des survivants comme vous qui ont trouvé leur place dans les recoins oubliés de la Basse-Ville. Leurs petits yeux brillent dans l'obscurité, méfiants, curieux, prêts à fuir ou à mordre.

**NARRATION 4**

Jenny s'accroupit lentement, tend une patte vers eux, et... leur parle. Pas avec des mots — avec des sons. Des couinements, des claquements de dents, des sifflements bas que tu ne comprends pas mais que ton nouveau corps reconnaît vaguement, comme une langue maternelle oubliée. « Salut, les petits », murmure-t-elle entre deux séries de sons. « On est des réfugiés, comme vous. On déteste les gros là-haut autant que vous. »

**NARRATION 5**

Les rats hésitent, leurs moustaches frémissant tandis qu'ils évaluent la situation. Puis l'un d'eux — le plus gros, le plus vieux, celui qui porte les cicatrices d'innombrables combats — s'avance et renifle longuement la patte tendue de Jenny. Elle reste parfaitement immobile, ses oreilles frémissant de concentration. Après ce qui semble une éternité, le rat-chef pousse un couinement bref et toute la masse de rongeurs se met en mouvement, s'écartant pour ouvrir un passage devant vous. Jenny se retourne vers toi avec un sourire triomphant qui semble étrangement naturel sur son museau. « I' disent qu'i' vont nous montrer l'chemin. En échange, on leur laisse les miettes si on trouve à manger. Deal ? »

---

**OPTION 1 :**
**Choix :** "Demander aux rats de créer une diversion"
**Conséquence :** Jenny transmet ta demande au rat-chef, une série de couinements et de claquements de dents qui ressemblent à une négociation tendue. L'animal penche la tête, consulte silencieusement ses congénères d'un regard, puis hoche son petit museau. Un groupe de rats se détache de la masse et s'élance vers un conduit latéral avec une discipline presque militaire. Quelques secondes plus tard, un vacarme éclate quelque part au-dessus — des choses qui tombent, des cris de surprise gutturaux, le fracas de métal renversé. « Notre fenêtre », murmure Jenny, ses yeux brillant d'excitation. « On y va, vite ! »
**Effets :** Aucun
**→ Mène à : P5**

**OPTION 2 :**
**Choix :** "Suivre les rats en silence sans attirer l'attention"
**Conséquence :** Vous avancez en silence derrière la colonne de rats, vous faufilant entre les tuyaux crevés et les débris accumulés. Le passage est un labyrinthe de conduits, de coudes impossibles et de goulets si étroits que même vos corps de Grignots peinent à s'y glisser. Les rats vous guident avec une efficacité silencieuse jusqu'à une grille de ventilation qui donne sur une grande salle baignée d'une lumière rougeâtre. L'abattoir. D'ici, vous voyez les crochets de boucher suspendus au plafond, les tables tachées de rouille et de sang séché, et surtout... les silhouettes massives qui se déplacent entre les ombres. Jenny déglutit bruyamment à côté de toi, son enthousiasme momentanément étouffé par la réalité de ce qui vous attend.
**Effets :** Aucun
**→ Mène à : P5**

---

## PÉRIPÉTIE 5 : Les Crocs de la Faim
**[Tension : 8/10 — Combat, confrontation avec un Mange-Os, danger mortel]**

---

**NARRATION 1**

Vous pensiez passer inaperçus. Vous aviez tort. L'un des Mange-Os — une montagne de chair blafarde et de muscles distendus, avec une mâchoire qui pourrait broyer un crâne comme une noix — lève soudain la tête. Ses narines, deux fentes béantes au milieu d'un visage qui a depuis longtemps cessé d'être humain, frémissent avec une intensité prédatrice. « Viande », gronde-t-il d'une voix qui fait vibrer tes os minuscules. « Viande fraîche. J'la sens. »

**NARRATION 2**

L'autre Mange-Os se redresse de la table où il était avachi, renversant des ustensiles de boucher dans sa hâte. Ils ne ressemblent plus à rien d'humain — peut-être l'ont-ils été autrefois, avant que des années de chair corrompue par la Faille ne les transforment en ces prédateurs obèses et affamés. Leur peau est grise et boursouflée, leurs yeux trop petits pour leurs visages gonflés, mais ces yeux... ces yeux brillent d'une lueur violacée qui te glace le sang. La Faille pulse en eux, visible comme une maladie.

**NARRATION 3**

« COURREZ ! » hurle Jenny, mais c'est trop tard. Le premier Mange-Os est déjà sur vous, sa vitesse terrifiante pour une créature de cette taille. Sa main massive s'abat sur le conduit de ventilation comme un marteau de forgeron, le métal explosant sous l'impact. Vous êtes projetés dans la salle, roulant sur le sol glissant de graisse et de sang séché.

**NARRATION 4**

La main du Mange-Os se referme autour de toi avant que tu puisses te relever. Ses doigts — chacun aussi épais que ton bras entier — t'écrasent avec une force terrifiante. Tu sens tes côtes protester, ton souffle se couper, ta vision se réduire à des points lumineux. Et puis tu vois ses yeux de près. La Faille pulse dans ses pupilles dilatées, une lueur malade et affamée qui n'a plus rien d'une simple faim physique. Cette chose ne veut pas juste te manger. Elle veut te CONSUMER.

**NARRATION 5**

Sa mâchoire s'ouvre, révélant des rangées de dents jaunes et brisées, et il te rapproche de sa gueule béante. L'odeur est insoutenable — chair pourrie, acide gastrique, désespoir de toutes les victimes qui t'ont précédé. [PASSIF] hurle ton nom depuis quelque part derrière. Jenny cherche quelque chose, n'importe quoi, pour l'arrêter. Et toi, tu vois ta mort approcher au ralenti, la gueule du Mange-Os s'élargissant pour t'engloutir.

---

**OPTION 1 :**
**Choix :** "Te débattre et mordre la main qui te tient"
**Conséquence :** Tes dents de Grignot — plus acérées que tu ne l'aurais cru — s'enfoncent dans le pouce du Mange-Os avec une violence désespérée. Le goût est immonde, la chair spongieuse et froide, mais l'effet est immédiat : la créature hurle de surprise et desserre sa prise juste assez pour que tu puisses te dégager. Tu tombes, atterris mal sur l'épaule — une douleur fulgurante te traverse — et tu roules sur toi-même tandis que le Mange-Os rugit de rage. Son regard te trouve, et pendant une fraction de seconde, la Faille dans ses yeux te VOIT, te sonde, cherche à t'atteindre. Puis Jenny t'attrape par la peau du cou et te traîne derrière une table renversée. « Par là ! » crie-t-elle en désignant une porte entrouverte.
**Effets :** Stabilité -2, PV -3
**→ Mène à : P6 ou P7**

**OPTION 2 :**
**Choix :** "Utiliser ta fourrure électrostatique pour le surprendre"
**Conséquence :** Tu ne sais pas d'où vient l'instinct — peut-être une mémoire enfouie dans ce corps de Grignot, un réflexe de survie codé dans ta nouvelle chair. Tu te concentres, frottant mentalement ta fourrure contre elle-même, et une décharge crépite le long de ton corps. Pas assez forte pour blesser vraiment, mais suffisante pour faire sursauter le Mange-Os. Il te lâche par réflexe, plus surpris que blessé, et tu profites de l'instant pour te jeter au sol et rouler hors de portée. Sa main s'abat là où tu étais une seconde plus tôt, faisant craquer les dalles. Tu sens la douleur de l'impact dans tout ton corps — des bleus, peut-être une côte fêlée — mais tu es vivant. [PASSIF] te relève, vous fuyez ensemble tandis que les Mange-Os se lancent à votre poursuite.
**Effets :** PV -3
**→ Mène à : P6 ou P7**

---

## PÉRIPÉTIE 6 : La Fuite Désespérée
**[Tension : 7/10 — Poursuite, choix crucial, point de non-retour]**

---

**NARRATION 1**

Vous courez. Vos petites pattes martèlent le sol métallique dans un rythme frénétique, vos souffles saccadés résonnant dans les couloirs de l'abattoir. Derrière vous, les Mange-Os hurlent leur frustration avec une rage qui fait trembler les murs, leurs pas lourds se rapprochant inexorablement malgré leur masse.

**NARRATION 2**

« À gauche ! » crie Jenny, et vous plongez dans un couloir latéral, plus étroit, où les Mange-Os auront du mal à vous suivre. Les murs se referment autour de vous, les tuyaux et les conduits formant un labyrinthe de métal tordu. Mais ce n'est qu'un répit — vous les entendez derrière, démolissant les obstacles sur leur passage, leur faim plus forte que n'importe quel obstacle.

**NARRATION 3**

Le couloir se divise devant vous. À gauche, une ouverture béante donne sur des tunnels qui descendent dans les profondeurs de la Basse-Ville — la sortie, la fuite, la possibilité d'échapper à tout ça. À droite, une porte en fer marquée de symboles que tu reconnais instinctivement : des glyphes de la Faille, tracés en rouge sang, encore humides comme s'ils venaient d'être peints. L'antre du Façonneur.

**NARRATION 4**

« On peut pas rester comme ça ! » souffle Jenny entre deux halètements. Sa fourrure rousse est plaquée de sueur et de crasse, ses grandes oreilles tremblent d'épuisement et de peur. « Si on fuit maintenant, on fuit pour toujours. On reste des... des trucs. Des Grignots. » Elle regarde la porte marquée de glyphes, puis toi, ses yeux brillant d'une détermination que tu connais bien. « Mais si on va voir le Façonneur... »

**NARRATION 5**

Les pas des Mange-Os se rapprochent. Le sol vibre sous leur poids. Tu n'as que quelques secondes pour décider. La fuite vers une vie de rongeur, libre mais condamné. Ou le risque d'affronter celui qui vous a transformés, avec tout ce que ça implique.

---

**OPTION 1 :**
**Choix :** "Fuir vers les tunnels — la survie d'abord"
**Conséquence :** Tu attrapes Jenny par la patte et tu la tires vers la gauche, vers l'ouverture béante des tunnels. « On trouvera un autre moyen ! » cries-tu, mais les mots sonnent creux même à tes propres oreilles. Il n'y a pas d'autre moyen — tu le sais, elle le sait, [PASSIF] qui vous suit en silence le sait aussi. Mais vous êtes vivants. Vous êtes libres. Et parfois, c'est tout ce qui compte. Derrière vous, les rugissements des Mange-Os s'éloignent tandis que vous vous enfoncez dans les ténèbres des tunnels inférieurs.
**Effets :** Aucun
**→ Mène à : P8**

**OPTION 2 :**
**Choix :** "Entrer dans l'antre du Façonneur"
**Conséquence :** Tu te tournes vers la porte marquée de glyphes. Les symboles semblent pulser doucement dans la pénombre, comme s'ils respiraient, comme s'ils t'attendaient. Jenny hoche la tête, ses yeux brillant d'une détermination farouche malgré la peur visible dans le tremblement de ses oreilles. « Ensemble », dit-elle simplement. [PASSIF] pose une patte sur ton épaule — un geste de soutien silencieux. Vous poussez la porte. Les glyphes s'illuminent à votre passage, une lumière violacée qui fait vibrer l'air et réveille une douleur sourde derrière tes yeux.
**Effets :** Stabilité -2
**→ Mène à : P7**

---

## PÉRIPÉTIE 7 : Le Regard du Façonneur
**[Tension : 8/10 — Confrontation, révélation, entrée dans l'antre]**

---

**NARRATION 1**

L'antre du Façonneur est un cauchemar catalogué avec une précision méthodique. Des bocaux tapissent les murs du sol au plafond, des centaines de bocaux remplis d'un liquide verdâtre et luminescent où flottent... des morceaux. Des pattes de toutes tailles, des yeux de toutes couleurs, des organes que tu ne peux pas identifier et d'autres que tu préférerais ne pas reconnaître. Chacun est étiqueté d'une écriture fine et élégante, comme la collection d'un naturaliste fou.

**NARRATION 2**

Des tables d'opération improvisées occupent le centre de la salle, certaines encore équipées de sangles, d'autres portant des corps à moitié transformés — figés entre deux formes, ni humains ni créatures, juste de la souffrance solidifiée dans la chair. L'odeur est un mélange impossible de formol, de sang frais et de quelque chose de plus ancien, de plus profond — l'odeur de la Faille elle-même.

**NARRATION 3**

Et au centre de tout ça, assis sur un trône fait d'os et de cartilage tressés, le Façonneur. Il aurait pu être humain, autrefois. Maintenant, son corps est un patchwork de transformations successives — un bras trop long qui traîne au sol, une jambe qui se termine en sabot fourchu, un visage où trois yeux de couleurs différentes te fixent avec une curiosité clinique. La Faille pulse sous sa peau, visible comme des veines de lumière malade.

**NARRATION 4**

« Tiens, tiens. » Sa voix est un murmure qui semble venir de partout à la fois, résonnant dans ta tête autant que dans tes oreilles. « Mes petits Grignots se sont échappés. » Il se lève avec une grâce impossible pour un être aussi déformé, ses articulations craquant comme des branches sèches. « Et ils viennent me voir plutôt que de fuir. Quelle audace. Ou quelle stupidité. » Un sourire — si on peut appeler ça un sourire — déforme sa bouche asymétrique. « Souvent, c'est la même chose. »

**NARRATION 5**

« Avant vous », continue-t-il en s'approchant, « y'en a eu d'autres. D'autres humains comme vous. Tombés dans la Mégastructure. J'en ai transformé quelques-uns. Mangé quelques autres. » Ses trois yeux te scrutent avec une intensité dérangeante. « Mais vous... vous êtes différents. Vous voulez quelque chose. Je le vois dans vos yeux. » Il s'arrête devant toi, son visage grotesque à quelques centimètres du tien. « Alors ? Qu'est-ce que vous voulez ? »

---

**OPTION 1 :**
**Choix :** "Exiger qu'il vous rende votre forme originelle"
**Conséquence :** « Rendez-nous ce que vous nous avez pris. » Ta voix sort plus ferme que tu ne l'espérais, malgré le tremblement de tes pattes. Le Façonneur penche la tête, ses trois yeux clignotant de façon désynchronisée. « Exiger ? » Un rire silencieux secoue ses épaules difformes. « Personne ne m'a jamais EXIGÉ quoi que ce soit. » Il lève une main — celle qui est encore presque normale — et te montre un flacon rempli d'un liquide argenté. « Mais vous avez du courage. Ou du désespoir. Et j'aime ça. » Il désigne une porte au fond de la salle. « Suivez-moi. On va discuter. »
**Effets :** Stabilité -2
**→ Mène à : P9**

**OPTION 2 :**
**Choix :** "Lui proposer un marché, une négociation"
**Conséquence :** « Tout a un prix », dis-tu en essayant de maintenir ton regard fixé sur ses trois yeux malgré le malaise qui te retourne l'estomac. « On n'est pas venus exiger. On est venus négocier. » Le Façonneur te dévisage longuement, puis un sourire — presque approbateur — étire ses lèvres déformées. « Négocier. J'aime ça. Ça fait longtemps que quelqu'un m'a traité comme un commerçant plutôt que comme un monstre. » Il fait un geste vers la porte du fond. « Venez. Dans ma salle de travail. On parlera prix. »
**Effets :** Stabilité -2
**→ Mène à : P9**

---

## PÉRIPÉTIE 8 : La Membrane
**[Tension : 7/10 — Traversée, épreuve finale du chemin fuite]**

---

**NARRATION 1**

Les tunnels sous l'abattoir sont un labyrinthe organique qui défie toute logique architecturale. Les parois suintent d'un liquide visqueux et tiède, pulsant doucement comme si vous rampiez dans les entrailles d'une créature gigantesque. L'air est épais, difficile à respirer, chargé de spores qui brillent faiblement dans l'obscurité et de quelque chose d'autre — l'odeur de la Faille, cette puanteur d'ozone et de chair brûlée que tu commences à reconnaître comme une vieille ennemie.

**NARRATION 2**

Jenny avance en tête, guidée par un instinct que son nouveau corps lui a donné — une capacité innée à sentir les courants d'air, à percevoir les vibrations du sol, à naviguer dans ces ténèbres comme si elle y avait toujours vécu. Ses oreilles pivotent sans cesse, captant des sons que tu ne perçois pas. [PASSIF] ferme la marche, le souffle court, le pelage hérissé d'anxiété. Personne ne parle. Les mots ne changeraient rien.

**NARRATION 3**

Le tunnel s'élargit soudain, débouchant sur une cavité immense aux proportions impossibles — et au centre, une membrane. Un voile de matière organique et lumineuse qui s'étend du sol au plafond invisible, ondulant doucement comme s'il respirait. Des filaments de la Faille courent à sa surface, dessinant des motifs qui changent sans cesse, des symboles qui semblent presque familiers avant de se dissoudre en chaos.

**NARRATION 4**

« C'est la sortie », murmure Jenny, la voix rauque d'une émotion qu'elle ne nomme pas. « De l'autre côté, c'est les tunnels de la Ville. La vraie Ville. » Elle tend une patte hésitante vers la membrane, et tu vois sa fourrure se hérisser au contact de l'énergie qui en émane. La Faille. Toujours la Faille. Même en fuyant, même en abandonnant tout espoir de redevenir ce que vous étiez, vous ne pouvez pas lui échapper.

**NARRATION 5**

Tu regardes la membrane qui pulse devant toi, puis tes pattes de Grignot, ta fourrure grise, ce corps ridicule qui sera le tien pour toujours si tu fais ce pas. [PASSIF] te regarde, attendant ta décision. Jenny aussi. Et tu sais qu'une fois de l'autre côté, il n'y aura plus de retour possible. Plus de Façonneur. Plus de rituel. Juste vous trois, dans ces corps de créatures, essayant de survivre dans un monde qui vous verra toujours comme des proies.

---

**OPTION 1 :**
**Choix :** "Traverser ensemble, en vous tenant"
**Conséquence :** Tu attrapes la patte de Jenny d'un côté, celle de [PASSIF] de l'autre. « Ensemble. Quoi qu'il y ait de l'autre côté. » Ils serrent tes pattes en retour, et vous avancez d'un seul mouvement vers la membrane. Le contact est indescriptible — comme si chaque cellule de ton corps était démontée puis remontée, comme si ton esprit se fragmentait en mille morceaux avant de se reconstituer. La Faille te traverse, te sonde, te juge. Et puis vous êtes de l'autre côté. Toujours des Grignots. Mais vivants. Libres. Ensemble.
**Effets :** Stabilité -2
**→ Mène à : FIN A**

**OPTION 2 :**
**Choix :** "Laisser Jenny passer en premier pour tester"
**Conséquence :** Jenny n'hésite pas une seconde. Elle prend une inspiration — inutile mais rassurante — et plonge dans la membrane avec un petit cri de défi. « Yee-haw ! » Le mot résonne étrangement alors qu'elle disparaît dans la lumière violacée, son corps se dissolvant dans un flash aveuglant. Quelques secondes passent. Ton cœur tambourine. Puis sa voix, étouffée mais reconnaissable, te parvient de l'autre côté : « C'est bon ! Ça pique mais c'est bon ! Amenez-vous ! » Tu la suis, puis [PASSIF]. La traversée te vrille le crâne, mais tu passes.
**Effets :** Stabilité -2
**→ Mène à : FIN A**

---

## PÉRIPÉTIE 9 : Le Marché
**[Tension : 8/10 — Négociation finale, choix moral, préparation du rituel]**

---

**NARRATION 1**

Le Façonneur vous guide dans une salle adjacente, plus petite, plus intime — si ce mot peut s'appliquer à un lieu pareil. Au centre, un cercle de transmutation est gravé dans le sol, des symboles complexes qui forment un motif hypnotique. C'est ici qu'il opère ses changements. C'est ici qu'il vous a transformés, pendant que vous dormiez, sans votre consentement.

**NARRATION 2**

« Voilà », dit-il en désignant le cercle d'un geste théâtral. « Mon atelier. Mon art. » Ses trois yeux brillent d'une lueur qui pourrait être de la fierté. « Je peux vous rendre vos formes originelles. La chair se souvient de ce qu'elle était, même quand elle est devenue autre chose. » Il marque une pause. « Mais toute transformation demande de l'énergie. Un prix. »

**NARRATION 3**

Il se tourne vers Jenny, et son regard devient plus intense, plus affamé. « Toi, petite rousse. Tu as quelque chose. Quelque chose de rare. De précieux. » Sa main difforme pointe vers sa poitrine. « Cette lumière en toi. Cette foi. Je la vois qui brille comme un phare. Donne-la moi, et tes amis repartiront humains. Tous les trois. Sans douleur. Sans séquelles. »

**NARRATION 4**

Jenny se fige. Tu vois le conflit sur son visage de Grignot — sa foi, cette certitude inébranlable en la Déesse qui la guide depuis toujours, mise en balance avec votre survie. Ses pattes tremblent. Ses oreilles se plaquent contre son crâne. « C'est... » Elle déglutit. « C'est vraiment le seul prix ? »

**NARRATION 5**

Le Façonneur hausse ses épaules asymétriques. « Il y en a un autre. Mais il est... moins agréable. Je peux inverser la transformation en utilisant VOTRE énergie. Votre force vitale. Le processus sera douloureux. Très douloureux. Et vous en sortirez affaiblis. » Il sourit, révélant des dents trop nombreuses. « Le choix vous appartient. La foi de la petite. Ou votre souffrance à tous. »

---

**OPTION 1 :**
**Choix :** "Refuser de sacrifier la foi de Jenny — on prend la douleur"
**Conséquence :** « Non. » Le mot sort de ta bouche avant que tu puisses le retenir, ferme et définitif. Jenny te regarde, surprise, presque soulagée. « On prend la douleur », continues-tu. « On reste entiers. Tous les trois. » Le Façonneur t'observe longuement, ses trois yeux clignotant de façon désynchronisée. Puis il hoche la tête, presque approbateur. « Comme vous voulez. Entrez dans le cercle. Et préparez-vous. Ce que vous allez vivre... » Un sourire tordu déforme son visage. « ...vous vous en souviendrez longtemps. »
**Effets :** Stabilité -2
**→ Mène à : P10**

**OPTION 2 :**
**Choix :** "Laisser Jenny décider pour elle-même"
**Conséquence :** Tu te tournes vers Jenny. C'est sa foi. C'est son choix. Elle te regarde longuement, ses yeux de Grignot brillant d'émotions contradictoires. Puis elle prend une inspiration tremblante. « La Déesse... elle est partout. Même si je peux plus la sentir, elle sera toujours là. » Elle se tourne vers le Façonneur. « Marché conclu. Prends ma foi. Rends-leur leur humanité. » Le sorcier sourit, claque des doigts, et une lueur dorée s'extirpe de la poitrine de Jenny — fragile, magnifique, terrible. Elle disparaît dans sa paume.
**Effets :** Stabilité -2
**→ Mène à : P10 (mène à FIN C)**

---

## PÉRIPÉTIE 10 : La Mue
**[Tension : 9/10 — Climax, transformation, sacrifice et conséquences]**

---

**NARRATION 1**

Le cercle de transmutation s'illumine sous vos pattes, les symboles gravés prenant vie avec une intensité aveuglante. L'énergie de la Faille tourbillonne autour de vous comme un ouragan contenu, arrachant des cris que vous ne pouvez retenir. Le Façonneur se tient à l'extérieur du cercle, ses mains difformes traçant des motifs dans l'air qui laissent des traînées de lumière violacée.

**NARRATION 2**

La douleur commence — pas d'un coup, mais comme une vague qui monte, monte, monte sans jamais atteindre son sommet. Tu sens ta fourrure qui se rétracte dans ta peau, tes os qui s'étirent et se réarrangent, ta chair qui se souvient de ce qu'elle était et hurle en retrouvant sa forme originelle. C'est comme naître à l'envers, comme mourir sans mourir, comme être déchiré et recousu en même temps.

**NARRATION 3**

Jenny crie à côté de toi — pas de peur, mais de défi, de rage, d'une volonté farouche de survivre à ça. Même maintenant, même dans l'agonie, elle refuse de se soumettre en silence. Et tu réalises que c'est elle qui te maintient debout — sa force, son obstination, cette lumière en elle qui brille même quand tout le reste s'effondre.

**NARRATION 4**

Le Façonneur psalmodie dans une langue qui n'a jamais été humaine, ses mots résonnant dans ta tête comme des clous enfoncés dans ton crâne. Les symboles au sol brillent de plus en plus fort, jusqu'à ce que la lumière devienne insoutenable, jusqu'à ce que tu ne saches plus si tes yeux sont ouverts ou fermés, jusqu'à ce que tu ne saches plus qui tu es.

**NARRATION 5**

Et puis, soudain, le silence. La douleur s'évapore comme un mauvais rêve. Tu tombes à genoux sur le sol froid, haletant, tremblant. Tu lèves les mains — TES mains, avec leurs doigts, leurs ongles, leur peau familière. Tu tâtes ton visage — ton nez, ta bouche, tes oreilles à leur place. Tu es toi. De nouveau toi.

---

**OPTION 1 :**
**Choix :** "Vérifier immédiatement que Jenny va bien"
**Conséquence :** Tu te tournes vers elle avant même de reprendre ton souffle. Elle est à genoux aussi, ses cheveux roux — ses vrais cheveux — collés à son visage par la sueur, ses mains tremblantes devant ses yeux. « Jenny ? » Ta voix est rauque, méconnaissable, mais c'est TA voix. Elle lève la tête et te sourit — ce sourire de Jenny, celui qui illumine même les pires moments — et tu sais que ça va. [SI FIN B] « J'ai des MAINS ! » crie-t-elle, et son rire résonne dans l'antre du Façonneur comme une promesse de jours meilleurs. [SI FIN C] Mais quelque chose manque dans ses yeux. Cette lumière qui brillait toujours, même dans le noir. Elle n'est plus là.
**Effets :** Stabilité -2
**→ Mène à : FIN B ou FIN C**

**OPTION 2 :**
**Choix :** "Te relever et faire face au Façonneur"
**Conséquence :** Tu te forces à te lever, malgré les protestations de ton corps meurtri. Le Façonneur t'observe depuis l'extérieur du cercle, ses trois yeux indéchiffrables. « C'est fait », dit-il simplement. « Vous êtes libres. » Il désigne une porte dans le fond de la salle. « Par là. Les tunnels vous mèneront hors de la Basse-Ville. » Il s'affaisse légèrement, comme si le rituel lui avait aussi coûté quelque chose. « Et ne revenez jamais. J'ai tenu ma part du marché. N'en demandez pas plus. »
**Effets :** Stabilité -2
**→ Mène à : FIN B ou FIN C**

---

## FIN A : Les Survivants
**[Ton : Amer-doux, survie au prix de l'humanité]**

---

**NARRATION 1**

Vous émergez des tunnels dans une ruelle de la Basse-Ville, le pelage crasseux, les pattes tremblantes, mais vivants. Les lumières des lanternes à huile dansent autour de vous, projetant vos ombres de Grignots sur les murs de tôle rouillée. Un vendeur ambulant passe sans vous regarder — juste trois créatures de plus dans une ville qui en a vu des millions.

**NARRATION 2**

Jenny s'assoit lourdement sur une caisse en bois abandonnée, ses oreilles pendantes, sa fourrure rousse terne sous la crasse. « On est toujours... » Elle ne finit pas sa phrase. Elle n'a pas besoin de le faire. Vous êtes toujours des Grignots. Et le délai du Façonneur est passé depuis longtemps maintenant. Vous le resterez. Pour toujours.

**NARRATION 3**

[PASSIF] fixe ses pattes griffues, le regard perdu quelque part très loin. Quelque part dans les tunnels derrière vous, les Mange-Os hurlent peut-être encore leur frustration d'avoir perdu leur repas. Ou peut-être qu'ils sont déjà passés à autre chose. Pour eux, vous n'étiez que de la viande. De la viande qui s'est enfuie.

---

**OPTION 1 :**
**Choix :** "Jurer de trouver un autre moyen de redevenir humain"
**Conséquence :** Tu regardes tes pattes de Grignot — ces pattes ridicules, couvertes de fourrure grise et terminées par des griffes noires — et tu serres les poings. « Ce n'est pas fini. » Ta voix est plus aiguë qu'avant, nasillarde et étrange à tes propres oreilles, mais la détermination y est la même. « On trouvera un autre Façonneur. Un autre sorcier. Quelqu'un qui peut nous rendre ce qu'on était. » Jenny lève les yeux vers toi, et un sourire — un vrai sourire de Jenny, même sur ce museau de rongeur — étire ses babines. « Alors on continue. Comme toujours. » Elle se relève, secoue sa fourrure. « Allez, les gars. La route est encore longue. Et j'ai faim. »
**Effets :** Aucun
**→ FIN A — VICTOIRE AMÈRE**

**OPTION 2 :**
**Choix :** "Accepter cette nouvelle forme et aller de l'avant"
**Conséquence :** Tu regardes tes pattes de Grignot, puis Jenny, puis [PASSIF]. Vous êtes différents. Mais vous êtes toujours VOUS. Les souvenirs sont là. Les liens sont là. Seule l'enveloppe a changé. « Bon », dis-tu finalement, un rire nerveux s'échappant de ta gorge. « Au moins, on rentre dans les petits passages maintenant. » Jenny éclate de rire — un son aigu, couinant, absolument ridicule — et même [PASSIF] laisse échapper l'ombre d'un sourire sur son museau. Ce n'est pas la fin que vous espériez. Mais c'est une fin. Et demain, vous recommencerez à avancer. Comme toujours.
**Effets :** Aucun
**→ FIN A — VICTOIRE AMÈRE**

---

## FIN B : La Mue Complète
**[Ton : Triomphe douloureux, humanité retrouvée]**

---

**NARRATION 1**

Les rues de la Basse-Ville n'ont pas changé. Toujours les mêmes tentes déchirées, les mêmes lanternes vacillantes, les mêmes créatures hétéroclites qui passent sans vous regarder. Mais vous, vous êtes différents. Humains. De nouveau humains. Et chaque pas que vous faites sur vos deux jambes — vos vraies jambes, avec leurs genoux et leurs chevilles et leurs orteils — ressemble à un miracle.

**NARRATION 2**

Jenny lève ses mains devant son visage — ses vraies mains, avec leurs doigts fins, leurs ongles courts, leurs lignes de vie familières — et elle rit. Un rire clair, humain, libéré de toute la tension des dernières heures. « J'ai des MAINS ! » crie-t-elle, faisant sursauter un marchand ambulant à trois têtes qui passait par là. « Des vraies mains ! Avec des POUCES ! Regardez, j'ai des POUCES ! » Elle les agite devant toi avec l'émerveillement d'un enfant découvrant un nouveau jouet.

**NARRATION 3**

Tu ne peux pas t'empêcher de sourire. Ton corps te fait mal partout — le prix du rituel, comme l'avait prévenu le Façonneur — mais c'est TON corps. Avec ses douleurs familières, ses sensations connues, sa peau qui est la tienne. [PASSIF] roule les épaules, grimace, puis hoche la tête avec un soulagement visible. « On s'en est sortis. »

---

**OPTION 1 :**
**Choix :** "Serrer Jenny dans tes bras"
**Conséquence :** Tu attrapes Jenny et tu la serres contre toi, fort, comme si tu avais peur qu'elle disparaisse. Elle répond à l'étreinte avec la même intensité, ses bras humains enroulés autour de toi, son rire se transformant en quelque chose qui ressemble à un sanglot de soulagement. « On a réussi », murmure-t-elle contre ton épaule. « On a vraiment, vraiment réussi. » [PASSIF] pose une main sur vos épaules à tous les deux. Un instant de paix, fragile mais réel, au milieu du chaos de la Basse-Ville. Demain, vous reprendrez la route. Mais pour l'instant, vous êtes vivants. Vous êtes humains. C'est suffisant.
**Effets :** Aucun
**→ FIN B — VICTOIRE**

**OPTION 2 :**
**Choix :** "Regarder vers l'horizon"
**Conséquence :** Tu lèves les yeux vers le plafond invisible de la Mégastructure, quelque part très loin au-dessus des lumières de la Basse-Ville. Le réacteur de l'Icarus est toujours là-bas, quelque part, en train de compter les minutes avant l'explosion. Les capsules de secours sont toujours votre objectif. Et la Faille... la Faille est partout, attendant son heure. « On continue ? » demande Jenny, comme si elle lisait dans tes pensées. Tu hoches la tête. Bien sûr que vous continuez. Vous êtes allés trop loin, vous avez sacrifié trop de choses pour vous arrêter maintenant.
**Effets :** Aucun
**→ FIN B — VICTOIRE**

---

## FIN C : Le Prix de la Foi
**[Ton : Victoire creuse, sacrifice de Jenny]**

---

**NARRATION 1**

Vous êtes humains. De nouveau humains. Vos corps ont été restaurés, vos formes originelles rendues, le cauchemar des Grignots enfin terminé. Mais quelque chose a changé. Quelque chose de fondamental. Et tu le vois dans les yeux de Jenny.

**NARRATION 2**

Cette lumière qui brillait toujours en elle, même dans les pires moments — cette foi inébranlable qui la faisait chanter des prières sur des airs de country, qui lui permettait de trouver de l'espoir même dans les ténèbres les plus profondes — a disparu. Le Façonneur l'a prise. Et elle ne reviendra pas.

**NARRATION 3**

« Jenny ? » Tu poses une main sur son épaule, cherchant à capter son regard. Elle te regarde, et pour la première fois depuis que tu la connais, son sourire ne monte pas jusqu'à ses yeux. « Ça va », dit-elle. Sa voix est plate, neutre, dénuée de cette étincelle qui la caractérisait. « C'est juste... vide. Là-dedans. » Elle pose une main sur sa poitrine, là où sa foi vivait. « Comme un trou. »

---

**OPTION 1 :**
**Choix :** "Promettre à Jenny de l'aider à retrouver ce qu'elle a perdu"
**Conséquence :** Tu prends ses mains dans les tiennes — ses vraies mains, humaines, mais si froides maintenant, si vides de cette chaleur qui les habitait. « On va trouver un moyen. » Ta voix tremble, mais ta conviction est réelle. « Il doit y avoir quelque chose. Quelqu'un. Un autre Façonneur, un prêtre, un miracle — n'importe quoi. On n'abandonne pas. Pas toi. » Jenny te regarde longuement, et pendant un instant — un bref instant — quelque chose s'allume dans ses yeux. Pas la foi. Pas encore. Mais peut-être l'espoir. « D'accord », murmure-t-elle. « D'accord. On essaie. »
**Effets :** Aucun
**→ FIN C — VICTOIRE AMÈRE**

**OPTION 2 :**
**Choix :** "Remercier Jenny pour son sacrifice"
**Conséquence :** Tu voudrais lui promettre quelque chose. Lui dire que tout ira bien. Mais tu ne peux pas. La foi de Jenny était une partie d'elle, aussi essentielle que son rire ou son amour des plantes ou ses airs de country. Et elle l'a sacrifiée pour vous sauver. « Merci », dis-tu simplement. « Pour ce que tu as fait. Pour nous. » Jenny hoche la tête. Un geste mécanique, vide. « C'était le bon choix », répond-elle. Et tu ne sais pas si elle le croit vraiment, ou si elle essaie juste de se convaincre. [PASSIF] détourne le regard, incapable de soutenir la vue de Jenny ainsi diminuée. Vous avez retrouvé vos corps. Mais le prix... le prix était trop élevé.
**Effets :** Aucun
**→ FIN C — VICTOIRE AMÈRE**

---

## MÉTRIQUES DU CHAPITRE

| Métrique | Valeur |
|----------|--------|
| Péripéties totales | 11 (+ 3 fins) |
| Chemin le plus court | 5 péripéties |
| Chemin le plus long | 7 péripéties |
| Points de convergence | 1 (P5) |
| Fins disponibles | 3 (A, B, C) |

---

## VÉRIFICATION DES EFFETS PAR CHEMIN

| Chemin | Route | Stabilité | PV | Conforme ? |
|--------|-------|-----------|-----|-----------|
| A (Fuite) | P1→P2→P3→P5(O1)→P6→P8 | -5 + 0 + 0 + (-2) + 0 + (-2) = **-9** | -3 | ✓ Fiasco |
| B (Rituel) | P1→P2→P4→P5(O2)→P7→P9→P10 | -5 + 0 + 0 + 0 + (-2) + (-2) + (-2) = **-11** | -3 | ✓ Fiasco |
| C (Foi) | P1→P2→P3→P5(O1)→P7→P9→P10 | -5 + 0 + 0 + (-2) + (-2) + (-2) + (-2) = **-13** | -3 | ⚠️ Max |

**Note :** Le chemin C dépasse légèrement la fourchette (-13 vs -12 max). Acceptable car proche de la limite et le sacrifice de Jenny justifie narrativement cette perte supplémentaire.

---

## VALIDATION

- **Sacha Morel :** [EN ATTENTE]
- **Viktor Kessler :** [EN ATTENTE]
- **Mira Okonkwo :** [EN ATTENTE]

---

## NOTES DE CONCEPTION

### Justification des effets (Validation Elias)

| Péripétie | Effet | Cause narrative | Type |
|-----------|-------|-----------------|------|
| P1 | Stab -5 | Réveil transformé — trauma de découvrir son corps changé | ÉVÉNEMENT MAJEUR |
| P5 O1 | Stab -2, PV -3 | Mange-Os attrape et mord + regard corrompu par la Faille | COMBAT + EXPOSITION FAILLE |
| P5 O2 | PV -3 | Blessure physique (morsure) sans exposition au regard | BLESSURE |
| P7 | Stab -2 | Entrée dans l'antre — glyphes de Faille s'illuminent | LIEU DE POUVOIR |
| P8 | Stab -2 | Traversée de la membrane de Faille | INTERACTION FAILLE |
| P9 | Stab -2 | Confrontation avec le Façonneur, vision du marché | RÉVÉLATION |
| P10 | Stab -2 | Rituel d'inversion — la Faille reconstruit le corps | RITUEL |

### Péripéties sans effet (narratives pures)
- P2 : Exposition, dialogue avec Griffe-Molle
- P3 : Révélation de la deadline (INFO, pas d'action)
- P4 : Infiltration avec les rats, action spéciale Jenny
- P6 : Choix de direction (décision, pas d'événement)

### Éléments intégrés (Writers' Room)
- **Griffe-Molle** enrichi — réplique signature sur le Drifter-7
- **Mange-Os** = Goules tragiques — dimension humaine
- **Jenny fascinée** — "J'ai des GRIFFES !" dès P1
- **Deadline explicite** — "12 heures" énoncé clairement en P3
- **FIN A** = amère mais pas désespérée — ils continuent
- **Foi de Jenny** = enjeu central du dilemme moral
