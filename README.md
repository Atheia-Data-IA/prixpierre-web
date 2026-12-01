# prixpierre-web

Front Angular de **PrixPierre**, un SaaS **fictif** de données immobilières créé par Atheïa pour la formation « Claude AI pour la tech Flash ».

## Stack

Angular 22 (composants autonomes, signaux, nouveau control flow), HttpClient, tests unitaires Vitest.

## Lancer

Prérequis : Node.js 22 (22.22 ou plus récent) ou 24, et l'API `prixpierre-api` lancée sur le port 8080.

```
npm install
npm start      # http://localhost:4200, les appels /api sont redirigés vers http://localhost:8080
npm test       # tests unitaires
```

## Écrans

| Route | Écran |
| :- | :- |
| `/` | Liste des annonces avec filtre par ville et prix au m² |
| `/annonces/:id` | Détail d'une annonce |

Le code des annonces est dans `src/app/annonces/` : modèle (`annonce.ts`), service HTTP (`annonce.service.ts`), composants liste et détail.
