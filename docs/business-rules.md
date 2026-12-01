# Règles métier

> Les règles et invariants que l'application doit toujours respecter, écrits pour un humain.
> Une règle = un titre, une explication, un exemple concret, et où elle est appliquée dans le code.
> Mis à jour dans la même PR que le code (skill `update-docs`).

## Exemple de format (module `notes`, à supprimer)

### Une note a toujours un titre
- **Règle** : impossible d'enregistrer une note sans titre, ou avec un titre de plus de 120 caractères.
- **Exemple** : « Réunion chantier Lyon 3 » est accepté ; un titre vide est refusé avec le message « Le titre est obligatoire ».
- **Appliquée dans** : `server/modules/notes/domain/` (règle) et contrainte `check` en base (filet de sécurité).
