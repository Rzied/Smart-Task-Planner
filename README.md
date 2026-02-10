# Smart Task Planner

[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green)](./LICENSE)

A modern, intelligent task management application with AI-powered priority suggestions, focus mode, and seamless drag & drop interface.

## Features

- **Kanban Board** - Visual task management with smooth drag & drop
- **AI Priority** - Automatic priority suggestions powered by OpenAI
- **Focus Mode** - Distraction-free interface with integrated Pomodoro timer
- **Keyboard Shortcuts** - Power-user friendly navigation
- **Micro-interactions** - Fluid animations with Framer Motion

## Getting Started

### Prerequisites

- Node.js 20+
- npm or pnpm
- OpenAI API key (optional for AI features)

### Installation

```bash
# Clone the repo
git clone https://github.com/yourusername/taskManager.git
cd taskManager

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env.local
# Edit .env.local with your OpenAI API key

# Start development server
npm run dev
```

### Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| New Task | `Cmd/Ctrl + N` |
| Focus Mode | `Cmd/Ctrl + Shift + F` |
| Toggle Sidebar | `Cmd/Ctrl + \` |
| Search | `Cmd/Ctrl + K` |
| Close Dialog | `Escape` |

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Zustand** - State management
- **Framer Motion** - Animations
- **@dnd-kit** - Drag & drop
- **Tailwind CSS** - Styling
- **OpenAI API** - AI features
- **Vitest** - Testing
- **Playwright** - E2E tests

## Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn/ui base components
│   ├── task/            # Task-related components
│   ├── layout/          # Layout components
│   └── ai/              # AI feature components
├── store/               # Zustand stores
├── hooks/               # Custom React hooks
├── lib/                 # Utilities and API clients
└── types/               # TypeScript types
```

## Development

```bash
# Development
npm run dev              # Start dev server

# Build
npm run build            # Production build
npm run preview          # Preview build

# Testing
npm run test             # Run unit tests
npm run test:ui          # Vitest UI
npm run test:coverage    # Coverage report
npm run test:e2e         # E2E tests

# Linting
npm run lint             # ESLint
npm run type-check       # TypeScript check
```

## License

MIT License - see LICENSE for details.
