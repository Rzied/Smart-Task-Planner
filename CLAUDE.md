# Smart Task Planner - Guide Claude Code

Ce fichier guide Claude Code pour travailler efficacement sur ce projet.

## Contexte du projet

Smart Task Planner est un gestionnaire de tâches intelligent avec:
- **Kanban Board** avec drag & drop fluide
- **AI Priority Suggestion** via OpenAI API
- **Focus Mode** pour travail profond
- **Keyboard Shortcuts** pour power users

## Tech Stack

- React 18 + TypeScript (strict)
- Vite
- Zustand (state management)
- Framer Motion (animations)
- @dnd-kit (drag & drop)
- Tailwind CSS + shadcn/ui
- Vitest (tests)
- Playwright (E2E)

## Conventions de code

### Structure des fichiers
```
src/
├── components/
│   ├── ui/          # shadcn/ui - NE PAS MODIFIER
│   ├── task/        # Feature components
│   └── layout/      # Layout components
├── store/           # Zustand stores
├── hooks/           # Custom hooks
├── lib/             # Utilities & API clients
└── types/           # TypeScript types
```

### Patterns à suivre

1. **Components**
   - Utiliser `React.memo` pour les composants listés
   - Props interfaces exportées dans le même fichier
   - Export nommé uniquement

2. **Store (Zustand)**
   - Un store par domaine (taskStore, aiStore)
   - Actions dans le même fichier que le store
   - Utiliser `immer` middleware pour mutations

3. **Tests**
   - Tests unitaires: `Component.test.tsx`
   - Tests E2E: `src/__tests__/e2e/`
   - Maintenir 80%+ couverture

4. **Styles**
   - Utiliser les composants shadcn/ui
   - Tailwind classes avec clsx/tailwind-merge
   - Pas de CSS inline (sauf dynamique)

5. **AI Integration**
   - Toutes les appels IA passent par `src/lib/ai.ts`
   - Gestion d'erreur robuste avec fallback
   - Rate limiting côté client

## Commandes utiles

```bash
# Développement
npm run dev              # Serveur dev
npm run build            # Build production
npm run preview          # Preview build

# Tests
npm run test             # Tests unitaires
npm run test:ui          # UI tests
npm run test:coverage    # Couverture
npm run test:e2e         # Tests E2E

# Linting
npm run lint             # ESLint
npm run type-check       # TypeScript check
```

## Workflows courants

### Ajouter une nouvelle feature

1. Créer l'issue dans ROADMAP.md
2. Créer les types dans `src/types/`
3. Créer/mettre à jour le store dans `src/store/`
4. Créer les hooks dans `src/hooks/`
5. Créer les composants dans `src/components/`
6. Écrire les tests
7. Mettre à jour ROADMAP.md

### Débugger un bug

1. Reproduire avec npm run dev
2. Vérifier les logs console
3. Ajouter breakpoints si nécessaire
4. Écrire un test qui reproduit le bug
5. Fix et vérifier avec tests

## Guidelines spécifiques

### Drag & Drop
- Toujours tester manuellement après changements
- Vérifier les animations (60fps)
- Tester sur mobile (touch events)

### AI Features
- Toujours avoir un fallback si API fail
- Afficher un loading state
- Ne pas bloquer l'UI pendant l'appel

### Focus Mode
- Transition smooth in/out
- Échap pour quitter
- Sauvegarder l'état avant d'entrer

## Checklist avant commit

- [ ] Tests passent (npm run test)
- [ ] Pas de TypeScript errors (npm run type-check)
- [ ] Nouvelles features testées
- [ ] ROADMAP.md mis à jour
- [ ] Pas de console.log laissés

## Ressources

- [Vite Docs](https://vitejs.dev/)
- [Framer Motion](https://www.framer.com/motion/)
- [@dnd-kit](https://docs.dndkit.com/)
- [Zustand](https://docs.pmnd.rs/zustand)
- [Vitest](https://vitest.dev/)
- [Playwright](https://playwright.dev/)
