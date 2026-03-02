---
title: '{nom_chapitre}'
slug: '{slug}'
created: '{date}'
status: 'in-progress'
stepsCompleted: []

# Paramètres de base
biome: '{biome}'
pnj: '{pnj}'

# Ressources perdues (fourchettes)
equipage_pertes: '{equipage_min} à {equipage_max}'
materiel_pertes: '{materiel_min} à {materiel_max}'
faille_gains: '{faille_min} à {faille_max}'

# Structure
nb_peripeties: {nb_peripeties}
nb_fins: {nb_fins}
point_convergence: '{point_convergence}'

# Narratif
enjeu: '{enjeu}'
antagoniste: '{antagoniste}'
ton: '{ton}'
twist: '{twist}'

# Raccordement
situation_depart: '{situation_depart}'
types_fins: '{types_fins}'
philosophie_choix: '{philosophie_choix}'
---

# {nom_chapitre}

**Biome** : {biome}
**PNJ** : {pnj}
**Ton** : {ton}

---

## Structure

### Arbre visuel

```
{arbre_ascii}
```

### Tableau de connexions

| Péripétie | Option A | Option B |
|-----------|----------|----------|
| P1 | | |
| P2 | | |
| P3 | | |

### Chemins possibles

1. P1 → ... → FIN A
2. P1 → ... → FIN B

---

## Péripéties

### P1 : {titre_p1}

#### Narration
{narration_p1}

#### Option A
**Choix** : {choix_a}

**Conséquence** : {consequence_a}

**Effets** :
- Équipage :
- Matériel :
- Faille :

**Mène à** : P?

#### Option B
**Choix** : {choix_b}

**Conséquence** : {consequence_b}

**Effets** :
- Équipage :
- Matériel :
- Faille :

**Mène à** : P?

---

## Fins

### FIN A : {titre_fin_a}

#### Narration finale
{narration_fin_a}

#### Bilan
- Type :
- Équipage perdu :
- Matériel perdu :
- Faille gagnée :

---
