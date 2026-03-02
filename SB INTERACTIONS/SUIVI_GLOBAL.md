# SUIVI GLOBAL - Éléments Narratifs & Interactions

> **Usage** : Fichier de référence pour les 2 personas (Le Narratif, Le Mécanique).
> À consulter **AVANT** chaque phase de conceptualisation.
> À mettre à jour **APRÈS** chaque lot de 6 interactions créées.

---

## ⚠️ DÉFINITIONS DES RESSOURCES

> **Source de vérité unique** : `TEMPLATE_INTERACTION.md` §Définitions des ressources.
> Les 5 ressources : Matériel, Équipage, Stabilité, Relation, PV.
> Consulter `TEMPLATE_INTERACTION.md` pour les définitions complètes, exemples de variations et règles d'amplitudes.

---

## Convention de nommage des éléments

### Catégories

| Préfixe | Catégorie | Description | Exemple |
|---------|-----------|-------------|---------|
| `LORE_` | Lore général | Événements, factions, lieux, histoire du monde | `LORE_VITIM`, `LORE_VULCAN` |
| `TRAU_` | Trauma | Blessures psychologiques profondes | `TRAU_VIRGIL_VITIM`, `TRAU_MARIE_ABANDON` |
| `SECR_` | Secret | Ce que le personnage cache | `SECR_RODRIGUE_DOUTE` |
| `CROY_` | Croyance | Convictions, foi, valeurs | `CROY_RODRIGUE_DEESSE` |
| `PASS_` | Passé | Vie d'avant, souvenirs, routines | `PASS_VIRGIL_VULCAN`, `PASS_MARIE_FAMILLE` |
| `RELA_` | Relation | Liens avec d'autres personnages | `RELA_MARIE_PERE`, `RELA_VIRGIL_MENTOR` |
| `ASPI_` | Aspiration | Rêves, espoirs, objectifs | `ASPI_RODRIGUE_MEDECIN` |
| `PEUR_` | Peur | Craintes profondes | `PEUR_VIRGIL_ECHEC` |
| `PLAI_` | Plaisir | Ce qui rend heureux | `PLAI_VIRGIL_MECANIQUE` |
| `DEPL_` | Déplaisir | Ce qui irrite, dégoûte | `DEPL_MARIE_MENSONGE` |
| `TRAI_` | Trait | Caractéristique de personnalité | `TRAI_VIRGIL_PUDEUR` |

### Format de nommage

```
[PRÉFIXE]_[PERSONNAGE]_[IDENTIFIANT]
```

Exemples :
- `TRAU_VIRGIL_VITIM` → Le trauma de Virgil lié à l'incident Vitim
- `CROY_RODRIGUE_DEESSE` → La foi de Rodrigue en la déesse
- `PASS_VIRGIL_VULCAN` → La vie de Virgil chez Vulcan Armament

---

## Système de progression trans-paliers

### Principe

Un élément narratif peut (et devrait) évoluer à travers les paliers de relation :

| Palier | Traitement | Description |
|--------|------------|-------------|
| **0** | Absent | L'élément n'est pas mentionné |
| **1** | Effleuré | Vague allusion, le joueur devine quelque chose |
| **2** | Abordé | Discussion directe, le sujet est sur la table |
| **3** | Révélé | Confrontation totale, vérité mise à nu |

### Double perspective

Un même élément peut être traité par les deux personnages de la paire avec des approches différentes :

| Personnage | Approche typique |
|------------|------------------|
| **Actif** | Évoque, confie, révèle son vécu |
| **Passif questionneur** | Interroge, pousse, provoque la révélation |
| **Passif témoin** | Réagit, compare, partage son propre vécu |

**Règle d'or** : Jamais de redondance. Si Marie questionne Virgil sur VITIM au palier 1, Virgil ne doit pas répondre exactement la même chose quand il est actif. Il l'évoque différemment, avec son intériorité.

---

## Éléments trans-paliers par paire

> Les éléments, matrices de traitement et registres d'interactions sont dans les **fichiers SUIVI par paire** :
> `SUIVI/SUIVI_[Paire].md` — un fichier par paire, créé lors de la Phase 0.
>
> Ce fichier (SUIVI_GLOBAL) ne contient que les éléments **transverses** à toutes les paires.

| Paire | Fichier | Statut |
|-------|---------|--------|
| Chuck ↔ Eunji (Amour) | `SUIVI/SUIVI_CHUCK_EUNJI.md` | À créer |
| Chandra ↔ Rodrigue (Amour) | `SUIVI/SUIVI_CHANDRA_RODRIGUE.md` | À créer |
| Farah ↔ Jenny (Amitié) | `SUIVI/SUIVI_FARAH_JENNY.md` | À créer |
| Marie ↔ Virgil (Amitié) | `SUIVI/SUIVI_MARIE_VIRGIL.md` | ✅ N0 complété |
| Eunji ↔ Marie (Rivalité) | `SUIVI/SUIVI_EUNJI_MARIE.md` | À créer |
| Chandra ↔ Jenny (Rivalité) | `SUIVI/SUIVI_CHANDRA_JENNY.md` | À créer |
| Chuck ↔ Farah (Rivalité) | `SUIVI/SUIVI_CHUCK_FARAH.md` | À créer |
| Rodrigue ↔ Virgil (Haine) | `SUIVI/SUIVI_RODRIGUE_VIRGIL.md` | À créer |

---

## Éléments de Lore transverses

### LORE_CRASH_ICARUS — Le Crash du Vaisseau

> Détails complets dans `BIBLE/BIBLE_ICARUS_CRASH.md`. Résumé ci-dessous.

**Événement partagé par TOUTES les paires.** Le vaisseau Icarus s'est crashé contre la mégastructure. Usage par niveau : P0-P1 = comportement sous pression ; P2-P3 = secrets et traumas.

---

## ⛔ MATRICE DE COHÉRENCE INTER-PAIRES

> **Usage** : Vérifier qu'un personnage ne se contredit pas entre ses différentes paires.
> **OBLIGATOIRE** : Consulter cette matrice AVANT chaque Phase 0 d'une nouvelle paire.

### Principe

Un personnage apparaît dans **plusieurs paires**. Ce qu'il révèle dans l'une doit être cohérent avec ce qu'il cache dans l'autre. Cette matrice traque les conflits potentiels.

### Personnages multi-paires

| Personnage | Paires | Statut |
|------------|--------|--------|
| **Virgil** | Marie (Amitié), Rodrigue (Haine) | Marie N0 ✅ |
| **Marie** | Virgil (Amitié), Eunji (Rivalité) | Virgil N0 ✅ |
| **Eunji** | Chuck (Amour), Marie (Rivalité) | — |
| **Chuck** | Eunji (Amour), Farah (Rivalité) | — |
| **Chandra** | Rodrigue (Amour), Jenny (Rivalité) | — |
| **Rodrigue** | Chandra (Amour), Virgil (Haine) | — |
| **Jenny** | Farah (Amitié), Chandra (Rivalité) | — |
| **Farah** | Jenny (Amitié), Chuck (Rivalité) | — |

### Conflits détectés et résolutions

| Personnage | Élément | Paire A : état | Paire B : état | Conflit ? | Résolution |
|------------|---------|----------------|----------------|-----------|------------|
| **Virgil** | `LORE_ANTARCTIQUE` (trigger) | Marie N0 : visible (se ferme) | Rodrigue N0 : à venir | **ATTENTION** | Rodrigue doit voir la même réaction. Virgil ne s'ouvre pas plus qu'avec Marie à N0. |
| **Virgil** | `PASS_VIRGIL_DORMEURS` (Kowalski) | Marie N0 : prénom lâché (branche choix A) | Rodrigue N0 : à venir | OK si conditionnel | Si le joueur a choisi B avec Marie, Kowalski est inconnu. Rodrigue peut l'entendre en premier. |
| **Virgil** | `PLAI_VIRGIL_ENSEIGNER` | Marie N0 : visible (corrige posture) | Rodrigue N0 : à venir | Aucun | Trait observable, pas un secret. |
| **Marie** | `SECR_MARIE_ROMAN` (carnet) | Virgil N0 : carnet VU (pas lu) | Eunji N0 : à venir | **ATTENTION** | Eunji ne doit PAS savoir que Virgil a vu le carnet. Traiter comme une découverte indépendante. |
| **Marie** | Compétence linguistique | Virgil N0 : démontrée | Eunji N0 : à venir | Aucun | Compétence publique, connue de l'équipage. |
| **Marie** | `TRAI_MARIE_TESTS` | Virgil N0 : non visible | Eunji N0 : à venir | Aucun | Pas encore exposé dans aucune paire. |

### Règles de cohérence

1. **Un secret révélé dans une paire ne peut pas être "re-caché" dans une autre** — sauf si la révélation était conditionnelle (choix A uniquement)
2. **Les triggers sont universels** — Virgil réagit à "Antarctique" de la même manière avec tout le monde
3. **Les anecdotes doivent varier** — Ne pas raconter la même histoire de Kowalski à Marie et Rodrigue
4. **Consulter les Fiches Vérité** avant chaque Phase 0 — elles tracent exactement ce qui est révélé à qui
5. **Les traits observables sont publics** — Pas besoin de synchroniser (compétence, habitudes visibles)

---

## Index global des éléments

> Liste de tous les éléments identifiés dans le projet, avec leur utilisation.

| Élément | Description | Paires concernées | Interactions |
|---------|-------------|-------------------|--------------|
| `LORE_CRASH_ICARUS` | Crash du vaisseau contre la mégastructure | Toutes | À définir |

---

## Consignes pour les 2 personas (Le Narratif + Le Mécanique)

### Avant la conceptualisation d'une paire

1. **Consulter ce fichier** en entier
2. **⛔ Consulter les Fiches Vérité** des deux personnages (`PERSONNAGES/FICHE_VERITE_*.md`)
3. **⛔ Consulter la Matrice de Cohérence Inter-Paires** (ci-dessus)
4. **Lire les fiches enrichies** des deux personnages
5. **Identifier les éléments potentiels** à exploiter
6. **Définir la progression trans-paliers** pour chaque élément
7. **Remplir la matrice de traitement** (qui dit quoi, comment)
8. **Vérifier les autres paires** pour éviter les redondances inter-paires

### Questions à se poser

- "Quels éléments de ce personnage méritent une révélation progressive ?"
- "Comment cet élément résonne différemment selon qui est actif ?"
- "Est-ce que cet élément a déjà été traité dans une autre paire ?"
- "Quelle émotion vise-t-on à chaque palier pour cet élément ?"

### Après la validation d'un lot de 6 interactions

1. **⛔ Mettre à jour les Fiches Vérité** des deux personnages (BLOQUANT)
2. **⛔ Mettre à jour la Matrice de Cohérence Inter-Paires** si nouveaux conflits détectés
3. **Remplir le registre** avec titres et éléments utilisés
4. **Mettre à jour l'index global** des éléments
5. **Cocher la validation**

---

## Historique des mises à jour

| Date | Paire | Palier | Action | Auteur |
|------|-------|--------|--------|--------|
| 2026-02-02 | - | - | Création du fichier SUIVI_GLOBAL.md | Claude |
| 2026-02-02 | Marie ↔ Virgil | - | Phase 0 complétée : 18 éléments trans-paliers définis | Claude + Auteur |
| 2026-02-06 | - | - | Ajout Matrice de Cohérence Inter-Paires | Claude |
| 2026-02-06 | - | - | Fiches Vérité rendues BLOQUANTES dans le workflow | Claude |

