# Mini Immobilière - Test Technique

Projet minimal pour le test technique CFP GROUP.

## Structure
- `/backend` : Fastify + TypeScript API (routes, services, schemas, models)
- `/frontend` : React + Vite + TypeScript (pages, components, services, types)

## Comment lancer

1) Backend (port 5000)

```powershell
cd "C:/Users/admin/Desktop/Test Technique CFP GROUP/backend"
npm install
npm run dev
# API: http://localhost:5000
```

2) Frontend

```powershell
cd "C:/Users/admin/Desktop/Test Technique CFP GROUP/frontend"
npm install
# Optionnel: créer .env.local pour surcharger l'URL API
# VITE_API_BASE=http://localhost:5000
npm run dev
```

## Architecture choisie et pourquoi

- Backend multi‑couches (critère majeur de scalabilité)
  - `src/routes`: endpoints REST minces
  - `src/services`: logique métier, découplée des routes
  - `src/schemas`: Zod pour valider body/params/query et typer les DTO
  - `src/models`: interfaces TypeScript
  - Objectif: ajouter des features sans gonfler les routes (maintenabilité, tests)

- Frontend organisé
  - `src/pages`: Liste, Détail, Form (3 écrans max)
  - `src/components`: ItemCard
  - `src/services`: appels API (gestion erreurs, res.ok)
  - `src/types`: `Item`, `ItemListResponse`, `ItemListQuery`
  - Objectif: séparer UI/logique, préparer l’ajout de features (filtres/pagination)

## Validation & TypeScript
- Zod: validation stricte sur body (POST/PUT) + params (`:id`) + query (filtres/pagination)
- TypeScript strict: DTO et retours API typés, pas de `any` dans les routes

## Données
- Persistance simple par fichier JSON (`backend/data/items.json`)
- Suffisant pour le test; permet d’illustrer filtres/pagination et images 

## Bonus inclus 
- Filtres (ville, prix min/max, surface min/max) et pagination côté UI
- Suppression côté UI (avec confirmation)
- États de chargement/erreur front
- Images sur les cards (+ fallback automatique)



