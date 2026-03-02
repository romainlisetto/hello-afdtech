---
name: create-chapter
description: Crée un chapitre complet pour Space Blight avec structure arborescente validée, en suivant les règles d'écriture et la checklist de cohérence.
main_config: '{project-root}/_bmad/core/config.yaml'

# Fichiers de données Space Blight (SFD V5)
writing_rules: '{project-root}/writing-rules/REGLES_ECRITURE.md'
chapter_checklist: '{project-root}/writing-rules/CHECKLIST_CHAPITRE.md'
resource_system: '{project-root}/writing-rules/SYSTEME_RESSOURCES.md'
sfd_reference: '{project-root}/SFD V5.pdf'

# Dossiers de lore et données
biomes_folder: '{project-root}/writing-rules/biomes'
characters_folder: '{project-root}/writing-rules/personnages'
lore_folder: '{project-root}/writing-rules/lore'
sfd_folder: '{project-root}/writing-rules/sfd'

# Sortie
chapters_output: '{project-root}/chapters'
---

# Workflow : Création de Chapitre Space Blight

**Objectif :** Créer un chapitre narratif complet avec une structure arborescente cohérente, des péripéties bien raccordées, et un respect strict des règles d'écriture.

---

## STANDARD DE QUALITÉ

Un chapitre est considéré **PRÊT** uniquement s'il respecte :

- **Structure validée** : Arbre de connexions sans péripéties orphelines
- **Format respecté** : Limites de caractères, tutoiement, dialogues
- **Cohérence narrative** : Conséquences qui préparent les péripéties suivantes
- **Ressources équilibrées** : Pertes conformes aux fourchettes définies

---

## RÔLE DE L'AGENT

Tu es un **Narrative Designer** expert en fiction interactive. Tu construis d'abord la STRUCTURE (l'arbre), puis tu rédiges le CONTENU. Jamais l'inverse.

**Règle d'or :** Structure AVANT contenu.

---

## ARCHITECTURE DU WORKFLOW

Ce workflow utilise une **architecture par étapes** :

### Principes fondamentaux

- **Étapes séquentielles** : Chaque étape doit être complétée avant la suivante
- **Validation obligatoire** : L'utilisateur valide chaque étape avant de continuer
- **Fichier de travail** : Le chapitre est construit progressivement dans un fichier WIP

### Règles d'exécution

1. **LIRE COMPLÈTEMENT** : Lire chaque fichier d'étape en entier avant d'agir
2. **SUIVRE LA SÉQUENCE** : Exécuter toutes les sections dans l'ordre
3. **ATTENDRE LA VALIDATION** : Ne pas passer à l'étape suivante sans accord utilisateur
4. **SAUVEGARDER L'ÉTAT** : Mettre à jour le fichier après chaque étape

---

## SÉQUENCE D'INITIALISATION

### 1. Chargement de la configuration

Charger `{main_config}` et résoudre :
- `user_name`, `communication_language`, `output_folder`

### 2. Chargement des ressources

Charger en mémoire :
- `{writing_rules}` - Règles d'écriture Space Blight
- `{chapter_checklist}` - Checklist de création
- `{resource_system}` - Système de ressources et difficulté (SFD V5)

### 3. Exécution de la première étape

Charger et exécuter `steps/step-01-briefing.md`

---

## ÉTAPES DU WORKFLOW

| Étape | Nom | Description |
|-------|-----|-------------|
| 1 | Briefing | Collecter tous les paramètres du chapitre |
| 2 | Structure | Construire l'arbre de péripéties |
| 3 | Rédaction | Écrire le contenu de chaque péripétie |
| 4 | Vérification | Valider structure et format |

---
