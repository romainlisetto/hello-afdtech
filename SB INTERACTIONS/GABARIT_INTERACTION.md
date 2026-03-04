# GABARIT DE SORTIE — INTERACTION PERSONNAGE

> **Usage** : Ce fichier est le **gabarit de sortie** pour le Conteur en Phase 2.
> Il définit la structure exacte du fichier à produire pour chaque interaction.
>
> **Ce fichier ne contient PAS de règles.** Les règles sont dans le Brief.
> Pour les règles mécaniques complètes, voir `TEMPLATE_INTERACTION.md`.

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

> **Rappels :**
> - 4 à 6 blocs de narration
> - Maximum 300 caractères par bloc (cible : 200-280)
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

> **Rappels :**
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

> **Rappels :**
> - Maximum 500 caractères par conséquence
> - 4 éléments obligatoires : action du joueur + réaction du passif + impact visible + image de fin
> - Les effets ressources **DÉCOULENT LOGIQUEMENT** de l'action décrite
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
