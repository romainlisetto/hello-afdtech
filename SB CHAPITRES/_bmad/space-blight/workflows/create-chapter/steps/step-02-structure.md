---
name: 'step-02-structure'
description: 'Construire l arbre de péripéties avant toute rédaction'

workflow_path: '{project-root}/_bmad/space-blight/workflows/create-chapter'
prevStepFile: './step-01-briefing.md'
nextStepFile: './step-03-redaction.md'
wipFile: '{chapters_output}/chapitre-wip.md'
---

# Étape 2 : Construction de la Structure

**Progression : Étape 2 sur 4** - Suivante : Rédaction du contenu

---

## RÈGLES CRITIQUES

- **STRUCTURE AVANT CONTENU** : Ne jamais écrire de texte narratif à cette étape
- Chaque péripétie DOIT avoir exactement 2 connexions sortantes (sauf FINs)
- Chaque péripétie DOIT avoir au moins 1 connexion entrante (sauf P1)
- **ZÉRO péripétie orpheline**
- COMMUNIQUER en `{communication_language}`

---

## CONTEXTE

Cette étape construit l'arborescence complète du chapitre.
On définit UNIQUEMENT :
- Les noms des péripéties
- Les connexions entre elles
- Les types de fins

**Aucun texte narratif n'est écrit à cette étape.**

---

## SÉQUENCE D'INSTRUCTIONS

### 1. Rappeler les paramètres de structure

a) **Afficher les contraintes :**

"Construction de la structure pour **{nom_chapitre}**

Contraintes :
- {nb_peripeties} péripéties
- {nb_fins} fins
- Convergence : {point_convergence}
- Philosophie : {philosophie_choix}"

---

### 2. Construire l'arbre visuel

a) **Créer l'arborescence en ASCII :**

Construire un diagramme montrant :
- P1 au sommet (entrée unique)
- Les divergences (1 péripétie → 2 péripéties)
- Les convergences (2+ péripéties → 1 péripétie)
- Les FINs en bas (sorties)

b) **Exemple de format :**

```
                    P1
                   /  \
                 P2    P3
                / \    / \
              P4  P5  P6  P5
               \  /    \  /
                P7 (convergence)
               /  \
             P8    P9
            / \    / \
        FIN A FIN B P10 FIN E
                   / \
               FIN C FIN D
```

c) **Nommer chaque noeud** avec un titre court (3-5 mots) :

```
P1 : L'entrée du nid
P2 : La prudence paie
P3 : La confiance coûte cher
...
FIN A : Victoire totale
FIN B : Victoire pyrrhique
...
```

---

### 3. Créer le tableau de connexions

a) **Générer le tableau de vérification :**

| Péripétie | Option A mène à | Option B mène à |
|-----------|-----------------|-----------------|
| P1        | P2              | P3              |
| P2        | P4              | P5              |
| P3        | P6              | P5              |
| ...       | ...             | ...             |

b) **Vérifier automatiquement :**

- [ ] Toutes les péripéties apparaissent au moins une fois dans les colonnes "mène à" (sauf P1)
- [ ] Toutes les péripéties ont exactement 2 sorties (sauf FINs)
- [ ] Toutes les FINs apparaissent au moins une fois
- [ ] Aucune péripétie n'est orpheline

---

### 4. Lister tous les chemins possibles

a) **Énumérer chaque chemin de P1 à une FIN :**

```
Chemin 1 : P1 → P2 → P4 → P7 → P8 → FIN A
Chemin 2 : P1 → P2 → P4 → P7 → P8 → FIN B
Chemin 3 : P1 → P2 → P5 → P7 → P9 → P10 → FIN C
...
```

b) **Vérifier la longueur des chemins :**

- Chemin le plus court : {n} péripéties
- Chemin le plus long : {n} péripéties
- Écart acceptable : max 2 péripéties de différence

---

### 5. Définir le squelette narratif

a) **Pour chaque péripétie, définir en UNE phrase :**

```
P1 : [Situation initiale] L'équipe arrive à l'entrée du nid
P2 : [Résultat prudent] L'approche discrète révèle un passage sûr
P3 : [Résultat téméraire] L'entrée directe attire l'attention
...
```

b) **Vérifier la cohérence des enchaînements :**

- P2 découle logiquement de l'Option A de P1 ?
- P3 découle logiquement de l'Option B de P1 ?
- Les convergences ont du sens narrativement ?

---

### 6. Afficher la structure complète

a) **Présenter à l'utilisateur :**

```
╔══════════════════════════════════════════════════════════════╗
║                 STRUCTURE DU CHAPITRE                        ║
╠══════════════════════════════════════════════════════════════╣
║ ARBRE VISUEL                                                 ║
╠══════════════════════════════════════════════════════════════╣
{arbre_ascii}
╠══════════════════════════════════════════════════════════════╣
║ TABLEAU DE CONNEXIONS                                        ║
╠══════════════════════════════════════════════════════════════╣
{tableau_connexions}
╠══════════════════════════════════════════════════════════════╣
║ CHEMINS POSSIBLES ({nb_chemins} chemins)                     ║
╠══════════════════════════════════════════════════════════════╣
{liste_chemins}
╠══════════════════════════════════════════════════════════════╣
║ VÉRIFICATIONS                                                ║
╠══════════════════════════════════════════════════════════════╣
║ ✓ Péripéties orphelines : 0                                  ║
║ ✓ Connexions manquantes : 0                                  ║
║ ✓ Toutes les fins accessibles : OUI                          ║
╚══════════════════════════════════════════════════════════════╝
```

---

### 7. Demander validation

a) **Afficher le menu :**

"Cette structure est-elle **correcte** ?

[v] Valider et passer à la rédaction
[m] Modifier la structure
[r] Reconstruire entièrement"

b) **STOPPER et attendre la sélection.**

---

### 8. Gestion du menu

- **[v] Valider** :
  1. Sauvegarder la structure dans le fichier WIP
  2. Mettre à jour `stepsCompleted: [1, 2]`
  3. Charger et exécuter `{nextStepFile}`

- **[m] Modifier** :
  1. Demander quelle connexion modifier
  2. Mettre à jour l'arbre
  3. Revérifier les orphelins
  4. Réafficher la structure
  5. Redemander validation

- **[r] Reconstruire** :
  1. Repartir à la section 2
  2. Reconstruire l'arbre depuis zéro

---

## OUTPUTS REQUIS

- Arbre visuel ASCII
- Tableau de connexions complet
- Liste de tous les chemins
- Squelette narratif (1 phrase par péripétie)
- Structure validée par l'utilisateur

## CHECKLIST DE VÉRIFICATION

- [ ] Arbre visuel créé
- [ ] Nombre de péripéties = {nb_peripeties}
- [ ] Nombre de fins = {nb_fins}
- [ ] Point de convergence respecté
- [ ] 0 péripéties orphelines
- [ ] Toutes les fins accessibles
- [ ] Tous les chemins listés
- [ ] Structure validée par l'utilisateur
