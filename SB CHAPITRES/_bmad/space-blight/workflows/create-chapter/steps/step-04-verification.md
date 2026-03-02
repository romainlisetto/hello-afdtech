---
name: 'step-04-verification'
description: 'Vérification finale et export du chapitre'

workflow_path: '{project-root}/_bmad/space-blight/workflows/create-chapter'
prevStepFile: './step-03-redaction.md'
wipFile: '{chapters_output}/chapitre-wip.md'
writing_rules: '{project-root}/_bmad-output/writing-rules/REGLES_ECRITURE.md'
chapter_checklist: '{project-root}/_bmad-output/writing-rules/CHECKLIST_CHAPITRE.md'
---

# Étape 4 : Vérification Finale

**Progression : Étape 4 sur 4** - Dernière étape

---

## OBJECTIF

Effectuer toutes les vérifications de la checklist et exporter le chapitre finalisé.

---

## SÉQUENCE D'INSTRUCTIONS

### 1. Charger la checklist

a) **Lire** `{chapter_checklist}` - Partie 2 (Vérifications après écriture)

---

### 2. Vérifications structurelles

a) **Exécuter les vérifications automatiques :**

```
╔══════════════════════════════════════════════════════════════╗
║              VÉRIFICATIONS STRUCTURELLES                     ║
╠══════════════════════════════════════════════════════════════╣
║ Connexions entrantes (sauf P1)                               ║
║ • P2  : {n} entrée(s) ✓/✗                                    ║
║ • P3  : {n} entrée(s) ✓/✗                                    ║
║ • ... : {n} entrée(s) ✓/✗                                    ║
╠══════════════════════════════════════════════════════════════╣
║ Connexions sortantes (sauf FINs)                             ║
║ • P1  : {n} sortie(s) ✓/✗ (doit être 2)                      ║
║ • P2  : {n} sortie(s) ✓/✗ (doit être 2)                      ║
║ • ... : {n} sortie(s) ✓/✗ (doit être 2)                      ║
╠══════════════════════════════════════════════════════════════╣
║ Péripéties orphelines : {n} (doit être 0)                    ║
║ Fins inaccessibles    : {n} (doit être 0)                    ║
╚══════════════════════════════════════════════════════════════╝
```

b) **Si erreurs détectées** → Retourner à l'étape 2 pour corriger la structure

---

### 3. Vérifications de format

a) **Compter les caractères de chaque élément :**

```
╔══════════════════════════════════════════════════════════════╗
║              VÉRIFICATIONS DE FORMAT                         ║
╠══════════════════════════════════════════════════════════════╣
║ NARRATIONS (max 300 car)                                     ║
║ • P1  : {n} car ✓/✗                                          ║
║ • P2  : {n} car ✓/✗                                          ║
║ • ... : {n} car ✓/✗                                          ║
╠══════════════════════════════════════════════════════════════╣
║ CHOIX (max 140 car)                                          ║
║ • P1 A : {n} car ✓/✗                                         ║
║ • P1 B : {n} car ✓/✗                                         ║
║ • ... : {n} car ✓/✗                                          ║
╠══════════════════════════════════════════════════════════════╣
║ CONSÉQUENCES (max 500 car)                                   ║
║ • P1 A : {n} car ✓/✗                                         ║
║ • P1 B : {n} car ✓/✗                                         ║
║ • ... : {n} car ✓/✗                                          ║
╚══════════════════════════════════════════════════════════════╝
```

b) **Si dépassements** → Lister les éléments à raccourcir

---

### 4. Vérifications de style

a) **Scanner le texte pour :**

```
╔══════════════════════════════════════════════════════════════╗
║              VÉRIFICATIONS DE STYLE                          ║
╠══════════════════════════════════════════════════════════════╣
║ Tutoiement dans conséquences                                 ║
║ • "Tu" trouvé     : {n} fois ✓                               ║
║ • "Vous" trouvé   : {n} fois ✗ (doit être 0)                 ║
╠══════════════════════════════════════════════════════════════╣
║ Guillemets                                                   ║
║ • Anglais (" ")   : {n} fois ✓                               ║
║ • Français (« »)  : {n} fois ✗ (doit être 0)                 ║
╠══════════════════════════════════════════════════════════════╣
║ Syntaxe genre                                                ║
║ • <e> utilisé     : {n} fois                                 ║
║ • <x/y> utilisé   : {n} fois                                 ║
╚══════════════════════════════════════════════════════════════╝
```

b) **Si erreurs** → Lister les corrections à apporter

---

### 5. Vérifications de ressources

a) **Calculer les pertes par chemin :**

```
╔══════════════════════════════════════════════════════════════╗
║              VÉRIFICATIONS DE RESSOURCES                     ║
╠══════════════════════════════════════════════════════════════╣
║ Fourchettes définies                                         ║
║ • Équipage : {min} à {max}                                   ║
║ • Matériel : {min} à {max}                                   ║
║ • Faille   : {min} à {max}                                   ║
╠══════════════════════════════════════════════════════════════╣
║ Pertes par chemin                                            ║
║ • Chemin 1 (→ FIN A) : Éq {n}, Mat {n}, Faille {n} ✓/✗       ║
║ • Chemin 2 (→ FIN B) : Éq {n}, Mat {n}, Faille {n} ✓/✗       ║
║ • Chemin 3 (→ FIN C) : Éq {n}, Mat {n}, Faille {n} ✓/✗       ║
║ • ...                                                        ║
╚══════════════════════════════════════════════════════════════╝
```

b) **Si hors fourchettes** → Ajuster les effets des options

---

### 6. Rapport final

a) **Générer le rapport de validation :**

```
╔══════════════════════════════════════════════════════════════╗
║                    RAPPORT FINAL                             ║
║                  {nom_chapitre}                              ║
╠══════════════════════════════════════════════════════════════╣
║ STRUCTURE                                                    ║
║ • Péripéties       : {n}                                     ║
║ • Fins             : {n}                                     ║
║ • Chemins possibles: {n}                                     ║
║ • Orphelines       : 0 ✓                                     ║
╠══════════════════════════════════════════════════════════════╣
║ FORMAT                                                       ║
║ • Dépassements     : 0 ✓                                     ║
╠══════════════════════════════════════════════════════════════╣
║ STYLE                                                        ║
║ • Erreurs          : 0 ✓                                     ║
╠══════════════════════════════════════════════════════════════╣
║ RESSOURCES                                                   ║
║ • Dans fourchettes : OUI ✓                                   ║
╠══════════════════════════════════════════════════════════════╣
║                                                              ║
║              ★ CHAPITRE VALIDÉ ★                             ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
```

---

### 7. Export du chapitre

a) **Si toutes les vérifications passent :**

1. Renommer le fichier WIP en fichier final :
   `{chapters_output}/Chapitre_{slug}.md`

2. Supprimer les métadonnées de travail

3. Confirmer l'export :

"Chapitre exporté avec succès !
Fichier : `{chapters_output}/Chapitre_{slug}.md`"

b) **Si des erreurs persistent :**

"Des erreurs doivent être corrigées avant l'export.

[c] Corriger les erreurs (retour à l'étape appropriée)
[f] Forcer l'export malgré les erreurs (non recommandé)"

---

### 8. Fin du workflow

a) **Afficher le résumé final :**

"Workflow terminé pour **{nom_chapitre}**

Fichier créé : `{fichier_final}`

Vous pouvez maintenant :
- Importer ce fichier dans Last
- Créer un autre chapitre
- Réviser ce chapitre manuellement"

b) **Proposer les options suivantes :**

"[n] Nouveau chapitre
[q] Quitter le workflow"

---

## OUTPUTS REQUIS

- Rapport de validation complet
- Fichier chapitre finalisé exporté
- Confirmation de succès ou liste d'erreurs

## CHECKLIST FINALE

- [ ] Structure validée (0 orphelines, 0 fins inaccessibles)
- [ ] Format validé (0 dépassements de caractères)
- [ ] Style validé (tutoiement, guillemets)
- [ ] Ressources validées (dans fourchettes)
- [ ] Fichier exporté
- [ ] Workflow complété
