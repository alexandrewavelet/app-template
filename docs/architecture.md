# Architecture

> Vue d'ensemble de l'application : les modules, comment ils communiquent, les services externes.
> Les décisions importantes sont détaillées dans `docs/adr/`.

## Vue d'ensemble

```
Navigateur ──► App Nuxt (Cloudflare Workers) ──► Supabase (Postgres + Auth + Storage)
                  │
                  ├── server/api      routes HTTP (fines : validation, droits, 1 cas d'usage)
                  ├── server/tasks    tâches planifiées (cron Cloudflare)
                  └── server/modules  le métier, module par module
                                         domain/          règles métier, sans dépendance technique
                                         application/     cas d'usage
                                         infrastructure/  Supabase, API externes, API Claude
```

Principe : **le code métier ne dépend de rien de technique**. On peut changer de base de données ou de fournisseur sans toucher aux règles métier. Ces frontières sont vérifiées automatiquement (ESLint).

## Modules

| Module | Rôle | Dépend de |
|---|---|---|
| `notes` | Exemple à copier, puis à supprimer | — |

## Services externes

| Service | Usage | Adaptateur |
|---|---|---|
| Supabase | Données, comptes utilisateurs, fichiers | `server/modules/*/infrastructure/` |
| Cloudflare Workers | Hébergement, tâches planifiées, logs | — |

## Flux de données importants

_À compléter : par exemple « collecte quotidienne des appels d'offres : cron 6h → collecte BOAMP/TED → tri → analyse → validation humaine »._
