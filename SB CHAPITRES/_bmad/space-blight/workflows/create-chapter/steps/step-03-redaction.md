---
name: 'step-03-redaction'
description: 'Rédiger le contenu narratif de chaque péripétie'

workflow_path: '{project-root}/_bmad/space-blight/workflows/create-chapter'
prevStepFile: './step-02-structure.md'
nextStepFile: './step-04-verification.md'
wipFile: '{chapters_output}/chapitre-wip.md'
writing_rules: '{project-root}/_bmad-output/writing-rules/REGLES_ECRITURE.md'
---

# Étape 3 : Rédaction du Contenu

**Progression : Étape 3 sur 4** - Suivante : Vérification finale

---

## RÈGLES DE RÉDACTION

Charger et appliquer strictement `{writing_rules}` :

### Limites de caractères
- **Narration** : 300 caractères max
- **Choix** : 140 caractères max
- **Conséquence** : 500 caractères max

### Règles de style
- **Tutoiement** dans les conséquences ("Tu découvres...", pas "Vous découvrez...")
- **Guillemets anglais** pour les dialogues (" ")
- **Un seul locuteur** par narration
- **Pas de dialogue direct** dans les conséquences
- **Syntaxe genre** : `secoué<e>`, `<heureux/heureuse>`

### Règles de cohérence
- La **conséquence** DOIT préparer la **péripétie suivante**
- Le ton doit rester cohérent avec {ton}
- Les pertes de ressources doivent correspondre aux fourchettes définies

---

## CONTEXTE

Cette étape rédige le contenu de chaque péripétie en suivant :
1. La structure validée à l'étape 2
2. Les règles d'écriture Space Blight
3. Le squelette narratif défini

---

## SÉQUENCE D'INSTRUCTIONS

### 1. Charger les règles d'écriture

a) **Lire** `{writing_rules}` en entier

b) **Confirmer** la compréhension des règles :

"Règles d'écriture chargées. Je vais rédiger en respectant :
- Narrations ≤ 300 car
- Choix ≤ 140 car
- Conséquences ≤ 500 car
- Tutoiement, guillemets anglais, syntaxe genre"

---

### 2. Rédiger péripétie par péripétie

a) **Pour chaque péripétie, dans l'ordre P1 → Pn :**

1. **Rappeler** le squelette narratif
2. **Rappeler** les connexions (Option A → ?, Option B → ?)
3. **Rédiger** la narration
4. **Rédiger** les deux options (Choix + Conséquence + Effets)
5. **Vérifier** les limites de caractères
6. **Vérifier** que la conséquence prépare la péripétie suivante

b) **Format de rédaction :**

```markdown
## P{n} : {titre}

### Narration
{texte_narration}
[{nb_caracteres}/300 caractères]

### Option A
**Choix** : {texte_choix_a}
[{nb_caracteres}/140 caractères]

**Conséquence** : {texte_consequence_a}
[{nb_caracteres}/500 caractères]

**Effets** :
- Équipage : {effet}
- Matériel : {effet}
- Faille : {effet}

**Mène à** : {peripetie_suivante}

### Option B
**Choix** : {texte_choix_b}
[{nb_caracteres}/140 caractères]

**Conséquence** : {texte_consequence_b}
[{nb_caracteres}/500 caractères]

**Effets** :
- Équipage : {effet}
- Matériel : {effet}
- Faille : {effet}

**Mène à** : {peripetie_suivante}
```

---

### 3. Rédiger les fins

a) **Pour chaque FIN :**

```markdown
## FIN {lettre} : {titre}

### Narration finale
{texte_narration_fin}
[{nb_caracteres}/300 caractères]

### Bilan
- Type : {victoire/défaite/sacrifice/etc}
- Équipage total perdu : {n}
- Matériel total perdu : {n}
- Faille totale gagnée : {n}
```

---

### 4. Vérifier la cohérence des raccordements

a) **Pour chaque connexion, vérifier :**

| De | Vers | Conséquence prépare bien la suite ? |
|----|------|-------------------------------------|
| P1 Option A | P2 | ✓ / ✗ |
| P1 Option B | P3 | ✓ / ✗ |
| ... | ... | ... |

b) **Si incohérence détectée :**
- Réécrire la conséquence pour mieux préparer la péripétie suivante
- OU réécrire la narration de la péripétie suivante pour mieux s'enchaîner

---

### 5. Afficher le chapitre complet

a) **Présenter le chapitre rédigé à l'utilisateur**

b) **Afficher les statistiques :**

```
╔══════════════════════════════════════════════════════════════╗
║                 STATISTIQUES DE RÉDACTION                    ║
╠══════════════════════════════════════════════════════════════╣
║ Péripéties rédigées : {n}/{total}                            ║
║ Fins rédigées       : {n}/{total}                            ║
╠══════════════════════════════════════════════════════════════╣
║ LIMITES DE CARACTÈRES                                        ║
║ • Narrations > 300 car : {n} (doit être 0)                   ║
║ • Choix > 140 car      : {n} (doit être 0)                   ║
║ • Conséquences > 500   : {n} (doit être 0)                   ║
╠══════════════════════════════════════════════════════════════╣
║ COHÉRENCE DES RACCORDEMENTS                                  ║
║ • Raccordements OK     : {n}/{total}                         ║
║ • À vérifier           : {n}                                 ║
╚══════════════════════════════════════════════════════════════╝
```

---

### 6. Demander validation

a) **Afficher le menu :**

"La rédaction est-elle **satisfaisante** ?

[v] Valider et passer à la vérification finale
[p] Modifier une péripétie spécifique
[r] Revoir les raccordements problématiques"

b) **STOPPER et attendre la sélection.**

---

### 7. Gestion du menu

- **[v] Valider** :
  1. Sauvegarder le contenu dans le fichier WIP
  2. Mettre à jour `stepsCompleted: [1, 2, 3]`
  3. Charger et exécuter `{nextStepFile}`

- **[p] Modifier péripétie** :
  1. Demander quelle péripétie modifier
  2. Réafficher la péripétie actuelle
  3. Demander les modifications
  4. Réécrire et revérifier les caractères
  5. Redemander validation

- **[r] Revoir raccordements** :
  1. Lister les raccordements problématiques
  2. Proposer des corrections
  3. Appliquer et revérifier
  4. Redemander validation

---

## OUTPUTS REQUIS

- Contenu complet de toutes les péripéties
- Contenu complet de toutes les fins
- Respect des limites de caractères
- Raccordements cohérents

## CHECKLIST DE VÉRIFICATION

- [ ] Toutes les péripéties rédigées
- [ ] Toutes les fins rédigées
- [ ] 0 narrations > 300 caractères
- [ ] 0 choix > 140 caractères
- [ ] 0 conséquences > 500 caractères
- [ ] Tutoiement respecté
- [ ] Guillemets anglais utilisés
- [ ] Tous les raccordements cohérents
- [ ] Contenu validé par l'utilisateur
