---
name: 'step-01-briefing'
description: 'Collecter tous les paramètres nécessaires à la création du chapitre'

workflow_path: '{project-root}/_bmad/space-blight/workflows/create-chapter'
nextStepFile: './step-02-structure.md'
wipFile: '{chapters_output}/chapitre-wip.md'
templateFile: '{workflow_path}/chapter-template.md'
---

# Étape 1 : Briefing du Chapitre

**Progression : Étape 1 sur 4** - Suivante : Construction de la structure

---

## RÈGLES

- NE PAS sauter d'étapes
- NE PAS commencer à écrire le contenu
- COLLECTER tous les paramètres AVANT de continuer
- COMMUNIQUER en `{communication_language}`

---

## CONTEXTE

Cette étape collecte tous les éléments nécessaires pour créer un chapitre cohérent.
L'objectif est de remplir complètement le briefing AVANT de construire la structure.

---

## SÉQUENCE D'INSTRUCTIONS

### 1. Saluer et demander le nom du chapitre

a) **Saluer l'utilisateur :**

"Salut {user_name} ! On va créer un nouveau chapitre Space Blight ensemble.

Pour commencer, quel est le **nom du chapitre** ?"

b) **Attendre la réponse**

---

### 2. Collecter les paramètres de base

a) **Demander le biome :**

"Dans quel **biome** se déroule ce chapitre ?
- Nid
- Jungle
- Toundra
- Rouille
- Submergé
- Vide"

b) **Demander le PNJ :**

"Quel **PNJ** accompagne le joueur ?
- Chandra
- Chuck
- Eunji
- Farah
- Jenny
- Marie
- Rodrigue
- Virgil"

c) **Charger les données du biome et du PNJ** depuis `{biomes_folder}` et `{characters_folder}` si disponibles.

---

### 3. Collecter les ressources perdues

a) **Demander les pertes prévues :**

"Quelles **ressources seront perdues** durant ce chapitre ?

- **Équipage** : fourchette de pertes (ex: -3 à -8)
- **Matériel** : fourchette de pertes (ex: -2 à -5)
- **Faille** : fourchette de gains (ex: +1 à +3)"

b) **Noter les fourchettes** pour validation ultérieure.

---

### 4. Collecter la structure souhaitée

a) **Demander la structure :**

"Quelle **structure** pour ce chapitre ?

- Nombre de **péripéties** (recommandé : 8-12)
- Nombre de **fins** (recommandé : 4-6)
- Y a-t-il un **point de convergence** obligatoire ? (ex: tous les chemins passent par P7)"

---

### 5. Collecter les éléments narratifs

a) **Demander l'enjeu principal :**

"Quel est l'**enjeu/objectif** principal du chapitre ?
(ex: réparer le réacteur, fuir une menace, sauver un équipier)"

b) **Demander l'antagoniste :**

"Quel est l'**antagoniste ou obstacle** principal ?
(ex: créatures du nid, environnement hostile, saboteur)"

c) **Demander le ton :**

"Quel **ton dominant** ?
- Survie
- Horreur
- Action
- Mystère
- Autre"

d) **Demander un twist (optionnel) :**

"Y a-t-il un **twist ou révélation** prévu ? (optionnel)"

---

### 6. Collecter les contraintes de raccordement

a) **Demander la situation de départ :**

"Quelle est la **situation de départ** (P1) ?
Que vient-il de se passer juste avant le début du chapitre ?"

b) **Demander les types de fins :**

"Quels **types de fins** sont possibles ?
(ex: victoire totale, victoire pyrrhique, sacrifice héroïque, échec, mort)"

c) **Demander la philosophie des choix :**

"Comment se distinguent les **deux options** de chaque péripétie ?
(ex: prudent vs téméraire, technique vs social, fuite vs combat)"

---

### 7. Récapitulatif et validation

a) **Afficher le récapitulatif complet :**

```
╔══════════════════════════════════════════════════════════════╗
║                    BRIEFING DU CHAPITRE                      ║
╠══════════════════════════════════════════════════════════════╣
║ NOM        : {nom_chapitre}                                  ║
║ BIOME      : {biome}                                         ║
║ PNJ        : {pnj}                                           ║
╠══════════════════════════════════════════════════════════════╣
║ RESSOURCES PERDUES                                           ║
║ • Équipage : {equipage_min} à {equipage_max}                 ║
║ • Matériel : {materiel_min} à {materiel_max}                 ║
║ • Faille   : {faille_min} à {faille_max}                     ║
╠══════════════════════════════════════════════════════════════╣
║ STRUCTURE                                                    ║
║ • Péripéties : {nb_peripeties}                               ║
║ • Fins       : {nb_fins}                                     ║
║ • Convergence: {point_convergence}                           ║
╠══════════════════════════════════════════════════════════════╣
║ NARRATIF                                                     ║
║ • Enjeu      : {enjeu}                                       ║
║ • Antagoniste: {antagoniste}                                 ║
║ • Ton        : {ton}                                         ║
║ • Twist      : {twist}                                       ║
╠══════════════════════════════════════════════════════════════╣
║ RACCORDEMENT                                                 ║
║ • Situation départ : {situation_depart}                      ║
║ • Types de fins    : {types_fins}                            ║
║ • Philosophie choix: {philosophie_choix}                     ║
╚══════════════════════════════════════════════════════════════╝
```

b) **Demander validation :**

"Ce briefing est-il **correct et complet** ?

[v] Valider et passer à la structure
[m] Modifier un élément"

c) **STOPPER et attendre la sélection.**

---

### 8. Gestion du menu

- **[v] Valider** :
  1. Créer le fichier WIP avec le briefing
  2. Mettre à jour `stepsCompleted: [1]`
  3. Charger et exécuter `{nextStepFile}`

- **[m] Modifier** :
  1. Demander quel élément modifier
  2. Mettre à jour la valeur
  3. Réafficher le récapitulatif
  4. Redemander validation

---

## OUTPUTS REQUIS

- Briefing complet validé par l'utilisateur
- Fichier WIP créé avec les métadonnées

## CHECKLIST DE VÉRIFICATION

- [ ] Nom du chapitre défini
- [ ] Biome et PNJ définis
- [ ] Fourchettes de ressources définies
- [ ] Structure (péripéties, fins, convergence) définie
- [ ] Éléments narratifs définis
- [ ] Contraintes de raccordement définies
- [ ] Briefing validé par l'utilisateur
- [ ] Fichier WIP créé
