# TaskFlow — AI-Driven Task Management Dashboard

A Trello-like task management board built with React, Zustand, and Framer Motion.

## 🚀 Features

- **Kanban Board** — 4 columns: To Do, In Progress, In Review, Done
- **Drag & Drop** — move tasks between columns with `@hello-pangea/dnd`
- **Framer Motion** — smooth micro-interactions on every card, modal, and transition
- **Zustand State Management** — centralized store with full CRUD for tasks
- **Search & Filter** — filter by keyword, priority (high/medium/low), and tag
- **Stats Dashboard** — live totals and animated progress bar
- **Add / Edit / Delete Tasks** — inline editing + animated modal
- **Unit Tests (Vitest)** — 18 tests covering all store functions

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI library |
| Vite | Build tool & dev server |
| Zustand | State management |
| Framer Motion | Animations & micro-interactions |
| @hello-pangea/dnd | Drag & drop |
| Vitest | Unit testing |
| @testing-library/react | Component testing utilities |

## 📦 Installation

```bash
npm install
```

## 💻 Development

```bash
npm run dev
```

Opens at `http://localhost:5173`

## 🧪 Run Tests

```bash
npm test
```

All 18 unit tests cover:
- `addTask` — creates tasks with correct data, unique IDs, timestamps
- `deleteTask` — removes targeted task only
- `updateTask` — partial updates without side effects
- `moveTask` — cross-column and same-column reordering
- `getFilteredTasks` — search, priority, and tag filters
- `getTotalStats` — accurate counters across all columns

## 🏗️ Build for Production

```bash
npm run build
```

## 🌐 Deploy to Vercel

1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repository
4. Framework preset: **Vite**
5. Click **Deploy** ✅

## 📁 Project Structure

```
src/
├── components/
│   ├── TaskCard.jsx       # Individual task card with edit/delete
│   ├── Column.jsx         # Droppable column container
│   ├── AddTaskModal.jsx   # Animated modal for new tasks
│   ├── StatsBar.jsx       # Stats + progress bar
│   └── SearchFilter.jsx   # Search and filter controls
├── store/
│   └── taskStore.js       # Zustand store (all state & actions)
├── tests/
│   ├── setup.js
│   └── taskStore.test.js  # 18 unit tests
├── App.jsx
└── main.jsx
```

## 🎨 Design Decisions

- **Syne** display font for headings — bold, modern
- **Inter** for body text — clean readability
- Priority accent bar on each card (red/amber/green)
- Drag rotation effect (2°) for tactile feedback
- Expand/collapse task descriptions to keep board compact
