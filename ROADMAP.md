# Roadmap - Smart Task Planner

## Vision
Create a smart task manager with premium UX and AI-powered suggestions.

## Progression globale

| Phase | Status | Completion |
|-------|--------|------------|
| Phase 1: Foundation | ✅ Complete | 100% |
| Phase 2: Core Features | ✅ Complete | 100% |
| Phase 3: AI Integration | ✅ Complete | 100% |
| Phase 4: Focus Mode | ✅ Complete | 100% |
| Phase 5: Polish | 🟡 In Progress | 60% |

---

## Phase 1: Foundation ✅

### Project Setup
- [x] Initialisation Vite + React + TypeScript
- [x] Configuration Tailwind CSS
- [x] Setup shadcn/ui components
- [x] Configuration Vitest
- [x] Configuration Playwright

### Structure de base
- [x] Créer les dossiers (components, store, hooks, lib, types)
- [x] Définir les types TypeScript
- [x] Store Zustand initial

---

## Phase 2: Core Features 🟡

### Kanban Board
- [x] Composant TaskCard
- [x] Composant TaskColumn (4 colonnes)
- [x] Drag & Drop avec @dnd-kit
- [x] Animations Framer Motion

### CRUD Tâches
- [x] Formulaire création
- [x] Formulaire édition
- [x] Suppression avec confirmation
- [x] Système de tags
- [ ] Date picker pour échéances
- [ ] Sous-tâches

---

## Phase 3: AI Integration 🟡

### OpenAI Setup
- [x] Client OpenAI configuré
- [x] Prompt engineering
- [x] Rate limiting

### Priority Suggestion
- [x] Hook useAIPriority
- [x] UI pour afficher suggestion
- [x] Score de confiance
- [x] Override manuel
- [ ] Cache des suggestions
- [ ] Règles personnalisables

### Tests
- [x] Mocks OpenAI
- [ ] Tests unitaires IA
- [ ] Tests E2E suggestions

---

## Phase 4: Focus Mode 🟡

### Interface
- [x] Layout minimaliste
- [x] Timer Pomodoro
- [x] Animations entrée/sortie
- [ ] Statistiques de session
- [ ] Sons pour timer
- [ ] Break reminders

---

## Phase 5: Polish 🔵

### Keyboard Shortcuts
- [x] Hook raccourcis globaux
- [x] Modal aide raccourcis
- [ ] Customisable shortcuts

### Micro-interactions
- [ ] Confetti completion
- [x] Hover effects
- [ ] Loading skeletons

### Performance
- [ ] React.memo optimisation
- [ ] Virtualization (si nécessaire)
- [ ] Bundle optimisation

### Tests
- [ ] Tests E2E complets
- [ ] Performance tests
- [ ] Accessibility audit

---

## Bugs & Issues

| ID | Issue | Priority | Status |
|----|-------|----------|--------|
| - | - | - | - |
