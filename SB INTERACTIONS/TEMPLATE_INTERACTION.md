# TEMPLATE - INTERACTION PERSONNAGE

> **Usage** : Ce fichier définit la **MÉCANIQUE** des interactions (quoi écrire, combien, quels effets).
> Il contient les règles de ressources, quotas, amplitudes, structure de template.
>
> **Périmètre** : Ressources, dilemmes, quotas, amplitudes, symétrie, structure du template.
> **Hors périmètre** : Style d'écriture (phrases, verbes, sensorialité, voix) → voir `STYLE_ECRITURE.md`

---

## RÈGLES FONDAMENTALES

### 1. Logique Action → Conséquence → Ressources

**Principe absolu** : Chaque effet sur les ressources doit être la **conséquence logique et directe** d'une action dans la scène.

```
CONTEXTE (situation avec enjeux physiques/émotionnels)
              ↓
      CHOIX A ←→ CHOIX B
              ↓
    CONSÉQUENCES LOGIQUES
```

### DÉFINITIONS DES RESSOURCES

| Ressource | Ce que c'est | +X signifie | −X signifie |
|-----------|--------------|-------------|-------------|
| **Matériel** | Objets physiques, équipement, outils | On récupère, trouve, répare quelque chose | Quelque chose se casse, se perd, est consommé |
| **Équipage** | Nombre de membres vivants | Quelqu'un rejoint l'équipage, on sauve une vie | Quelqu'un meurt ou quitte l'équipage définitivement |
| **Stabilité** | État de la Faille (anomalie spatio-temporelle) | On stabilise la Faille, on referme un portail | La Faille s'amplifie, devient instable, un portail s'ouvre |
| **Relation** | Lien entre les deux personnages | Confiance, rapprochement | Distance, méfiance, conflit |
| **PV** | Points de vie du personnage actif | — | Blessure physique grave |

**⚠️ CE QUE LES RESSOURCES NE SONT PAS :**
- **Équipage ≠ moral, humeur, état émotionnel** — C'est le nombre de personnes vivantes
- **Stabilité ≠ tension émotionnelle** — C'est l'état physique de la Faille
- **Matériel = objets concrets** — Une radio, un gilet pare-balles, une arme, des rations

**Exemples concrets** :

| Contexte | Action | Conséquence logique |
|----------|--------|---------------------|
| Récupération dans des ruines | Trouver une vieille radio | Matériel +1 (objet récupéré) |
| Combat contre une créature | Le gilet pare-balles est troué | Matériel −1 (objet détruit) |
| Quelqu'un est coincé sous les décombres | On ne parvient pas à le sauver à temps | Équipage −1 (mort) |
| On trouve un survivant | On le ramène au camp | Équipage +1 (nouveau membre) |
| La Faille s'ouvre devant nous | On parvient à refermer le portail | Stabilité +1 (Faille stabilisée) |
| Un choix déstabilise la Faille | Un nouveau portail s'ouvre | Stabilité −1 (Faille amplifiée) |

---

## ⛔ RÈGLES OBLIGATOIRES DE DISPATCH RESSOURCES

> **Ces règles sont NON NÉGOCIABLES. Un brief qui ne les respecte pas est INVALIDE.**

### Règle 1 : Minimum 2 ressources par interaction

**Chaque interaction DOIT affecter AU MOINS 2 ressources différentes** (en comptant les deux choix combinés).

| ❌ INTERDIT | ✅ OBLIGATOIRE |
|-------------|----------------|
| Choix A : Rel +1 / Choix B : Rel −1 | Choix A : Rel +1, Mat −1 / Choix B : Rel −1, Stab −1 |
| Interaction "conversation pure" sans enjeu physique | Toute scène a un contexte à enjeux physiques/matériels |

**Justification** : Une interaction où seule la Relation varie n'est PAS une interaction de jeu. C'est une cinématique.

### Règle 2 : Quotas OBLIGATOIRES par niveau (sur 6 interactions)

| Ressource | N0 | N1 | N2 | N3 |
|-----------|----|----|----|----|
| **Matériel** | ≥3 interactions | ≥3 | ≥2 | ≥2 |
| **Équipage** | ≥2 interactions | ≥3 | ≥3 | ≥4 |
| **Stabilité** | ≥2 interactions | ≥2 | ≥3 | ≥3 |
| **PV** | 0 | ≤1 | ≤2 | ≤2 |
| **Relation** | 6 (toujours) | 6 | 6 | 6 |

**Lecture** : Au niveau 0, sur 6 interactions, au moins 3 doivent affecter le Matériel, au moins 2 doivent affecter l'Équipage, etc.

### Règle 3 : Amplitudes OBLIGATOIRES (sur 6 interactions)

**Les amplitudes des 3 ressources principales (Matériel, Équipage, Stabilité) varient selon le niveau :**

| Niveau | Plage | Neutre (2 interactions) | Faible (2 interactions) | Fort (2 interactions) |
|--------|-------|-------------------------|-------------------------|-----------------------|
| **N0** | −2 à +2 | 0, ±1 | ±1 à ±2 | ±2 |
| **N1** | −3 à +3 | 0, ±1 | ±2 | ±2 à ±3 |
| **N2** | −4 à +4 | 0, ±1 | ±2 à ±3 | ±3 à ±4 |
| **N3** | −5 à +5 | 0, ±1 | ±2 à ±3 | ±4 à ±5 |

**Distribution obligatoire** : Sur 6 interactions, exactement **2 Neutre + 2 Faible + 2 Fort**.

**Escalade narrative** : Les niveaux supérieurs permettent des conséquences plus dramatiques. Un effet ±5 à N3 représente un bouleversement majeur (perte massive, sauvetage héroïque d'envergure).

**Ressources à échelle propre** (NON concernées par le tableau ci-dessus) :
- **Relation** : échelle propre par niveau (N0: ±1/±2, N1: ±1-2, N2: ±1-2, N3: ±1-3) — voir Règle par niveau de relation
- **PV** : limites propres par niveau (N0: 0, N1: ≤1, N2: ≤2, N3: ≤2) — voir tableau Quotas

**Justification** : L'escalade des amplitudes par niveau crée une montée en puissance narrative. Les niveaux bas ont des conséquences mesurées ; les niveaux hauts permettent des retournements dramatiques.

### Règle 4 : Symétrie des enjeux

**Si un choix affecte N ressources, l'autre choix doit affecter AU MOINS N−1 ressources.**

| ❌ INTERDIT | ✅ CORRECT |
|-------------|------------|
| Choix A : Mat −2, Équi +1, Rel +1 (3 ressources) / Choix B : Rel −1 (1 ressource) | Choix A : Mat −2, Équi +1, Rel +1 / Choix B : Mat −3, Rel −1 (2 ressources) |

**Justification** : Un choix "vide" face à un choix "riche" n'est pas un vrai dilemme.

### Règle 5 : Contexte à enjeux OBLIGATOIRE

**Chaque interaction DOIT avoir un contexte justifiant des enjeux physiques/matériels.**

| Type de scène | Enjeu physique possible |
|---------------|------------------------|
| Conversation calme | La Faille est instable, un portail menace de s'ouvrir |
| Souvenir doux | Le lieu s'effondre, des objets peuvent être perdus/trouvés |
| Moment intime | Un danger approche (patrouille, créature, effondrement) |
| Futur espoir | Quelque chose menace le moment (serveur, alarme, Faille qui reprend) |

**Il n'existe PAS de scène "purement émotionnelle".** Chaque scène a des conséquences tangibles.

### Règle 6 : Dilemmes authentiques (OBLIGATOIRE)

**Chaque choix doit être MOTIVÉ et DÉFENDABLE.** Un joueur doit pouvoir justifier pourquoi il choisirait A ou B.

| ❌ INTERDIT (dilemme factice) | ✅ OBLIGATOIRE (dilemme vrai) |
|-------------------------------|------------------------------|
| Montrer le livre vs Ranger et changer de sujet | Montrer le livre (risque d'être jugé) vs Parler du livre sans le montrer (garde le contrôle, mais moins de connexion) |
| Aider vs Ne pas aider | Aider immédiatement (risque X) vs Aider autrement (risque Y) |
| Parler vs Se taire | Poser la question directe (risque de fermeture) vs Aborder par un détour (plus lent, moins percutant) |
| Faire A vs Ne rien faire | Faire A (coût/risque) vs Faire B (autre coût/risque) |

**Test du dilemme** : Si le joueur peut dire *"Pourquoi je ferais le choix B ?"*, le dilemme est **RATÉ**.

**Structure minimale d'un dilemme authentique** :

```
Choix A : GAIN A + COÛT A
Choix B : GAIN B + COÛT B
```

- Chaque choix DOIT avoir un **gain** (ce qu'on obtient)
- Chaque choix DOIT avoir un **coût** (ce qu'on risque ou perd)
- Les gains et coûts doivent être **différents** entre A et B
- Le joueur choisit **quel gain il préfère** et **quel coût il accepte**

**Exemples de dilemmes authentiques** :

| Contexte | Choix A | Choix B |
|----------|---------|---------|
| Marie trouve le carnet de Virgil | Le rendre immédiatement (Gain : honnêteté. Coût : pas d'info sur lui) | Le feuilleter avant (Gain : comprendre Virgil. Coût : violer son intimité) |
| Virgil voit Marie en difficulté | L'aider sans demander (Gain : efficace. Coût : peut paraître condescendant) | Proposer d'aider (Gain : respectueux. Coût : elle pourrait refuser, perdre du temps) |
| Un silence gênant s'installe | Briser le silence avec une question personnelle (Gain : avancer. Coût : risque de fermeture) | Partager quelque chose sur soi (Gain : ouvrir la voie. Coût : se rendre vulnérable) |

**Ce qui fait la différence** :
- **Dilemme factice** : Un choix est "neutre" ou "passif" → aucune raison de le choisir
- **Dilemme vrai** : Les deux choix sont **actifs**, avec des **conséquences différentes mais équivalentes en poids**

### ⛔ INTERDICTION DES SILENCES COMME CHOIX

**Le silence, l'inaction ou le retrait NE SONT PAS des choix valides.** Un silence = facilité narrative (éviter d'inventer une deuxième action intéressante).

| ❌ INTERDIT | ✅ OBLIGATOIRE |
|-------------|----------------|
| Parler vs Se taire | Question directe vs Aborder par un autre angle |
| Aider vs Ne pas aider | Aider ainsi vs Aider autrement |
| Agir vs Attendre | Agir maintenant (coût X) vs Préparer d'abord (coût Y) |

**Test** : Si un choix se résume à "ne rien faire" / "garder pour soi" / "attendre" → **INVALIDE**.

**Quota exception** : Maximum **1/6 interactions** peut contenir un retrait, avec COÛT + GAIN explicites.

---

## CHECKLIST QUANTITATIVE OBLIGATOIRE (Brief)

Avant de valider un brief de 6 interactions, VÉRIFIER :

```
DISPATCH RESSOURCES
- [ ] 0 interaction avec Relation seule (ZÉRO toléré)
- [ ] ≥X interactions avec Matériel (selon tableau niveau)
- [ ] ≥X interactions avec Équipage (selon tableau niveau)
- [ ] ≥X interactions avec Stabilité (selon tableau niveau)
- [ ] PV dans les limites (selon tableau niveau)

AMPLITUDES (ressources principales : Matériel, Équipage, Stabilité)
- [ ] Distribution 2 Neutre + 2 Faible + 2 Fort respectée
- [ ] Plage d'amplitude conforme au niveau (N0: ±2, N1: ±3, N2: ±4, N3: ±5)
- [ ] Aucune ressource principale ne dépasse la plage du niveau
- [ ] Relation et PV restent dans leurs échelles propres

SYMÉTRIE
- [ ] Aucun choix avec 3+ ressources face à un choix avec 1 ressource

DILEMMES
- [ ] Chaque choix B a une MOTIVATION claire (pas de "ne rien faire")
- [ ] Chaque choix a un GAIN + un COÛT
- [ ] Test réussi : "Pourquoi choisir B ?" a une réponse évidente
- [ ] 0 choix "neutre" ou "passif" (se taire, ranger, ignorer sans raison)

SILENCES (QUOTA STRICT)
- [ ] Maximum 1 silence sur 6 interactions (quota : ~17%)
- [ ] Si silence présent : GAIN + COÛT explicites et justifiés
- [ ] Test du silence : aucun choix ne peut se résumer à "ne rien faire"
- [ ] Les deux choix sont des ACTIONS (pas "agir vs ne pas agir")

ÉPOQUES
- [ ] Ratio respecté : 50% Passé / 50% Futur (3P + 3F)
- [ ] 0 interaction au présent (ZÉRO toléré)

COMPOSITION DU PALIER
- [ ] 1 Icarus + 2 Personnelles + 3 Palpitantes
- [ ] Icarus : 1 seule apparition, zone conforme au palier (N0=intérieur, N1=intermédiaire, N2=périphérie, N3=extérieur)
- [ ] Alternance : pas 3 palpitantes d'affilée, pas 2 personnelles consécutives
```

**Si UN SEUL critère échoue, le brief est INVALIDE et doit être corrigé.**

---

### 2. Règles par niveau de relation

| Niveau | Ton | Relation typique | Relation max | Fermeture obligatoire |
|--------|-----|------------------|--------------|----------------------|
| **0** | Curiosité prudente | ±1 | ±2 | **80% des interactions doivent permettre Rel −1** |
| **1** | On se cherche | ±1 | ±2 | 60% |
| **2** | Franchise | ±1-2 | ±2 | 40% |
| **3** | Passion / Extrême | ±1-2 | ±3 | 20% |

### 3. La Faille : Mémoire et temporalité

**⚠️ RÈGLE ABSOLUE : La Faille projette UNIQUEMENT dans le passé ou le futur. JAMAIS dans le présent.**

Le présent n'existe pas dans la Faille. Chaque interaction se déroule :
- **Dans le passé** : tout passé, pas seulement celui des personnages
  - *Personnel* : souvenirs, traumas, jeunesse, lieux liés à l'histoire du personnage
  - *Historique / Aventure* : n'importe quelle époque réelle (Tchernobyl, cavalerie napoléonienne, navire en perdition, montagne enneigée, tranchées, temple antique, etc.)
- **Dans le futur** : aventures variées dans la mégastructure alien et au-delà
  - Faune hostile, troc avec des voyageurs aqualins, ruines technologiques, tempêtes d'énergie, territoires inconnus, etc.

**Règle fondamentale** : Les personnages conservent **toujours** leur mémoire actuelle.

- Projetés dans le **passé** → ils revivent l'événement avec leur conscience actuelle
- Projetés dans le **futur** → ils vivent un moment pas encore arrivé, mais savent que ce n'est pas "réel"
- Leur **corps** peut être celui de l'époque (plus jeune, plus vieux)
- Ils peuvent **parler, agir, réagir** avec leur connaissance complète

**Ce que ça permet** :
- "Je te vois jeune, et je sais ce que tu vas traverser" → émotion
- "Je revis ce moment, mais maintenant je comprends pourquoi" → catharsis

### 4. Variété des contextes

Chaque lot de 6 interactions doit varier :

| Aspect | Objectif |
|--------|----------|
| **Tons** | Mélanger : Action, Danger, Doux, Quotidien, Mystère, Contemplatif |
| **Lieux** | Passé personnel, passé historique/aventure, futur mégastructure, Icarus (1 par palier) |
| **Époques** | 50% Passé / 50% Futur (3P + 3F) — **JAMAIS de présent** |
| **Ressources** | Toutes les ressources doivent être utilisées sur le niveau |

### 5. Références aux autres personnages

- **Fréquence** : 2-3 interactions par niveau (pas systématique)
- **Principe** : Le personnage passif peut évoquer brièvement un autre membre de l'équipage
- **Règle** : Jamais le personnage actif, jamais une scène complète avec le tiers
- **Objectif** : Révéler quelque chose sur le personnage qui parle, pas sur le tiers

**Exemple** : Virgil mentionne Farah — "Elle aurait su quoi garder. On a passé une soirée à réparer un vieux moteur, sur le tarmac de..." (il coupe)

---

## INFORMATIONS GÉNÉRALES

| Champ | Valeur |
|-------|--------|
| **ID** | [Paire]_N[niveau]_[PersoActif]_[numero] |
| **Personnage actif** | [Nom du personnage contrôlé par le joueur] |
| **Personnage passif** | [Nom du personnage accompagnant] |
| **Niveau de relation** | [0 / 1 / 2 / 3] |
| **Type d'affinité** | [Amour / Amitié / Rivalité / Haine] |
| **Lieu de la Faille** | [Description du lieu + époque : PASSÉ ou FUTUR uniquement] |
| **Lien avec le personnage actif** | [Pourquoi ce lieu résonne avec son histoire] |
| **Fil rouge** | [Thème abordé + intensité] |
| **Émotion cible** | [L'émotion principale visée] |
| **Contexte à enjeux** | [Quels enjeux physiques/matériels/émotionnels justifient les ressources] |

---

## NARRATIONS

> **Règles :**
> - 4 à 6 blocs de narration
> - Maximum 300 caractères par bloc
> - Tutoiement pour le personnage actif ("Tu entres...", "Tu ressens...")
> - Présent de narration ou passé simple
> - Vocabulaire sensoriel (odeurs, sons, textures)
> - Le personnage passif **PARLE** (au moins une réplique)

### Narration 1 - Contexte initial
```
[Poser le décor, l'arrivée dans la Faille, les premières sensations. Établir les ENJEUX physiques ou matériels.]
```
**Caractères :** X/300

### Narration 2 - Développement
```
[Introduction du personnage passif, premiers échanges ou observations]
```
**Caractères :** X/300

### Narration 3 - Montée dramatique
```
[Élément perturbateur, tension, révélation ou danger. Ce qui crée l'enjeu de ressources.]
```
**Caractères :** X/300

### Narration 4 - Point de bascule
```
[La tension culmine. Le personnage passif réagit physiquement (geste, souffle, regard).
⛔ NE PAS écrire "tu dois choisir/décider" ni "il attend ton choix".
Montrer l'urgence par le CORPS et le CONTEXTE, pas par une adresse au joueur.]
```
**Caractères :** X/300

### Narration 5 (optionnelle)
```
[Approfondissement émotionnel ou contextuel]
```
**Caractères :** X/300

### Narration 6 (optionnelle)
```
[Dernière tension avant le choix]
```
**Caractères :** X/300

---

## CHOIX

> **Règles :**
> - Deux choix distincts, ni bon ni mauvais objectivement
> - Chaque choix reflète une facette du personnage actif ou un dilemme moral
> - Formulation courte et claire : **5-10 mots, maximum 60 caractères**
> - Pas de choix manichéen (bien vs mal)
> - Chaque choix a des **conséquences logiques différentes** sur les ressources

| Choix | Libellé |
|-------|---------|
| **A** | [Action ou décision A] |
| **B** | [Action ou décision B] |

---

## CONSÉQUENCES

> **Règles :**
> - Maximum 500 caractères par conséquence
> - Décrire le résultat du choix et son impact émotionnel
> - Les effets ressources **DÉCOULENT LOGIQUEMENT** de l'action décrite
> - Variation de relation obligatoire
> - Si une ressource varie, **expliquer pourquoi dans la narration**

### Conséquence A
```
[Description narrative de ce qui se passe suite au choix A.
INCLURE ce qui justifie chaque variation de ressource.]
```
**Caractères :** X/500

**Effets :**
| Ressource | Variation | Justification |
|-----------|-----------|---------------|
| Stabilité de la Faille | [selon plage du niveau] | [Pourquoi ?] |
| Matériel | [selon plage du niveau] | [Pourquoi ?] |
| Équipage | [selon plage du niveau] | [Pourquoi ?] |
| Relation | [selon échelle Relation du niveau] | [Pourquoi ?] |
| PV (si applicable) | [selon limite PV du niveau] | [Pourquoi ?] |

---

### Conséquence B
```
[Description narrative de ce qui se passe suite au choix B.
INCLURE ce qui justifie chaque variation de ressource.]
```
**Caractères :** X/500

**Effets :**
| Ressource | Variation | Justification |
|-----------|-----------|---------------|
| Stabilité de la Faille | [selon plage du niveau] | [Pourquoi ?] |
| Matériel | [selon plage du niveau] | [Pourquoi ?] |
| Équipage | [selon plage du niveau] | [Pourquoi ?] |
| Relation | [selon échelle Relation du niveau] | [Pourquoi ?] |
| PV (si applicable) | [selon limite PV du niveau] | [Pourquoi ?] |

---

## MÉTADONNÉES (usage interne)

### Éléments de personnalité respectés (personnage actif)
- [Trait utilisé]
- [Trigger/bouton rouge exploité ou évité]
- [Mécanisme de défense visible]

### Éléments de personnalité respectés (personnage passif)
- [Trait utilisé]
- [Rôle dans l'interaction]
- [Référence à un tiers ? Lequel ?]

### Position dans le fil rouge
- [Comment cette interaction s'inscrit dans la progression thématique]
- [Écho avec d'autres niveaux]

---

## CHECKLIST DE VALIDATION

### ⛔ Par interaction (5 critères BLOQUANTS)

- [ ] **Dilemme authentique** : les deux choix ont un GAIN et un COÛT (test : "Pourquoi choisir B ?" a une réponse)
- [ ] **≥2 ressources** affectées (les deux choix combinés). Pas de Relation seule
- [ ] **Effets LOGIQUES** : chaque variation découle d'une action visible dans la narration
- [ ] **Pas de silence** : les deux choix sont des ACTIONS (pas "agir vs ne pas agir")
- [ ] **Limites** : Narrations ≤300, Conséquences ≤500, Choix ≤60 car.

### ⚠️ Par niveau (vérification en lot après les 6 interactions)

- [ ] Distribution 2 Neutre + 2 Faible + 2 Fort respectée sur le niveau
- [ ] Amplitudes des ressources principales dans la plage du niveau (N0: ±2, N1: ±3, N2: ±4, N3: ±5)
- [ ] Relation et PV dans leurs échelles propres
- [ ] ≥50% des choix affectent 2+ ressources
- [ ] ≥3 archétypes de péripéties différents utilisés
- [ ] Fermeture possible (Rel −1) : N0=80%, N1=60%, N2=40%, N3=20%
- [ ] Personnages "in character" (actif ET passif) — voix, gestes, registre
- [ ] Lieu de Faille cohérent (PASSÉ ou FUTUR, jamais présent)
- [ ] Variété de tons et d'émotions sur l'ensemble
- [ ] Symétrie : si un choix affecte N ressources, l'autre affecte ≥N−1
- [ ] Justification écrite pour chaque variation de ressource

---

## EXEMPLES DE LOGIQUE RESSOURCES

### ⛔ RÈGLE OBLIGATOIRE : EFFETS MULTI-RESSOURCES ET AMPLITUDES PAR NIVEAU

**Chaque interaction DOIT affecter PLUSIEURS ressources.** Une interaction "Relation seule" est INTERDITE.

**L'amplitude des ressources principales (Matériel, Équipage, Stabilité) varie selon le niveau. Utiliser TOUTE la gamme du niveau est OBLIGATOIRE.**

#### Plages d'amplitude par niveau (ressources principales)

| Niveau | Plage | Neutre (0, ±1) | Faible (mid-range) | Fort (near max) |
|--------|-------|----------------|---------------------|-------------------|
| **N0** | −2 à +2 | 0, ±1 | ±1 à ±2 | ±2 |
| **N1** | −3 à +3 | 0, ±1 | ±2 | ±2 à ±3 |
| **N2** | −4 à +4 | 0, ±1 | ±2 à ±3 | ±3 à ±4 |
| **N3** | −5 à +5 | 0, ±1 | ±2 à ±3 | ±4 à ±5 |

**Distribution obligatoire sur 6 interactions** : 2 Neutre + 2 Faible + 2 Fort.

#### Signification narrative des amplitudes

| Catégorie | Signification | Exemple N1 | Exemple N3 |
|-----------|---------------|------------|------------|
| **Neutre** | Effet mineur ou nul | Un outil légèrement abîmé (±1) | Une égratignure, un objet déplacé (±1) |
| **Faible** | Effet significatif | Plusieurs outils perdus (±2) | Équipement détruit, équipe blessée (±2-3) |
| **Fort** | Effet majeur / dramatique | Perte critique, sauvetage héroïque (±3) | Catastrophe totale, renversement d'envergure (±4-5) |

#### Échelles propres (NON concernées par le tableau ci-dessus)

| Ressource | N0 | N1 | N2 | N3 |
|-----------|----|----|----|----|
| **Relation** | ±1 (rarement ±2) | ±1-2 | ±1-2 | ±1-3 |
| **PV** | 0 | ≤1 | ≤2 | ≤2 |

---

### EXEMPLE COMPLET : Incendie dans un baraquement

**Contexte** : Le feu s'est déclaré dans un baraquement. Des cris. Virgil et Marie sont sur place. Marie voit un téléphone de secours au loin. Virgil veut enfoncer la porte immédiatement avec les outils à disposition.

**Choix A** : Utiliser les outils présents au sol pour enfoncer la porte
**Choix B** : Courir jusqu'au téléphone de secours le plus proche

| Choix A | Ressource | Variation | Justification |
|---------|-----------|-----------|---------------|
| | Matériel | **−2** | La hache se brise (−1), la porte est éclatée (−1) |
| | PV | **−1** | Virgil se blesse dans le processus |
| | Équipage | **+2** | Deux personnes sont sauvées à temps |
| | Relation | **+1** | Marie a aidé, Virgil la respecte |

| Choix B | Ressource | Variation | Justification |
|---------|-----------|-----------|---------------|
| | Matériel | **0** | Rien n'est utilisé ni détruit |
| | Équipage | **−2** | Deux personnes meurent pendant l'attente des secours |
| | Relation | **−1** | Virgil frustré de n'avoir pas pu agir comme il voulait |

**Ce que cet exemple illustre** :
- Plusieurs ressources varient en même temps
- Les amplitudes sont justifiées par le nombre d'objets/personnes affectés
- Chaque variation découle d'une action concrète dans la narration
- Les deux choix ont des coûts et des gains différents (pas de "bon" choix)

---

### Exemple 2 : Brèche dans un sas

**Contexte** : Sas endommagé, fuite d'air. Virgil veut souder. Marie voit une vanne de secours.

| Choix | Action | Conséquences |
|-------|--------|--------------|
| A | Aider Virgil à souder | Soudure réussie mais consomme du matériel. Rel +1, **Mat −1** |
| B | Courir vers la vanne | Vanne fonctionne, matériel préservé. Mais Virgil furieux. **Rel −1** |

### Exemple 3 : Tranchée de glace (Antarctique)

**Contexte** : Passé de Virgil. Froid, explosions au loin. Il est figé.

| Choix | Action | Conséquences |
|-------|--------|--------------|
| A | Demander où on est | Virgil se ferme. La Faille réagit à sa tension. Rel −1, **Stab −1** |
| B | Rester immobile et observer la Faille | La Faille se calme. Rel 0, **Stab +1** |

### Exemple 4 : Récupération dans des ruines

**Contexte** : Crash, matériel éparpillé, pluie fine. Débris partout.

| Choix | Action | Conséquences |
|-------|--------|--------------|
| A | Travailler avec Virgil | Efficacité maximale. Rel +1, **Mat +3** (plusieurs pièces récupérées) |
| B | Fouiller seule | Partiel, rate des pièces clés. Rel −1, **Mat +1** |

### Exemple 5 : Extraction sous le feu

**Contexte** : La Zone, passé de Virgil. Tirs, une cible à extraire. Marie peut couvrir ou rester en retrait.

| Choix | Action | Conséquences |
|-------|--------|--------------|
| A | Couvrir Virgil | Marie touchée (**PV −1**), mais cible + blessé sauvés. **Équi +2**, Rel +1 |
| B | Rester en retrait | Virgil seul, la cible meurt. **Équi −1**, Rel −1 |

---

## MANTRA

> "Une action a une conséquence. Si du matériel casse, c'est parce que quelqu'un l'a cassé. Si quelqu'un meurt, c'est parce que quelque chose l'a tué. Si la Faille s'amplifie, c'est parce qu'un portail s'est ouvert. Jamais d'effet arbitraire."
