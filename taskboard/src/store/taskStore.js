import { create } from 'zustand'
import { v4 as uuidv4 } from 'uuid'

const initialColumns = {
  todo: {
    id: 'todo',
    title: 'To Do',
    color: '#6366f1',
    tasks: [
      { id: uuidv4(), title: 'Design system setup', description: 'Create base design tokens and component library', priority: 'high', tag: 'Design', createdAt: new Date().toISOString() },
      { id: uuidv4(), title: 'API integration plan', description: 'Document all endpoints and auth strategy', priority: 'medium', tag: 'Backend', createdAt: new Date().toISOString() },
    ],
  },
  inprogress: {
    id: 'inprogress',
    title: 'In Progress',
    color: '#f59e0b',
    tasks: [
      { id: uuidv4(), title: 'Build task board UI', description: 'Implement drag & drop Trello-like interface', priority: 'high', tag: 'Frontend', createdAt: new Date().toISOString() },
      { id: uuidv4(), title: 'Zustand store setup', description: 'State management for tasks and columns', priority: 'medium', tag: 'Frontend', createdAt: new Date().toISOString() },
    ],
  },
  review: {
    id: 'review',
    title: 'In Review',
    color: '#8b5cf6',
    tasks: [
      { id: uuidv4(), title: 'Auth module', description: 'JWT-based authentication flow', priority: 'high', tag: 'Backend', createdAt: new Date().toISOString() },
    ],
  },
  done: {
    id: 'done',
    title: 'Done',
    color: '#10b981',
    tasks: [
      { id: uuidv4(), title: 'Project scaffolding', description: 'Vite + React + Vitest base setup', priority: 'low', tag: 'DevOps', createdAt: new Date().toISOString() },
    ],
  },
}

const columnOrder = ['todo', 'inprogress', 'review', 'done']

export const useTaskStore = create((set, get) => ({
  columns: initialColumns,
  columnOrder,
  searchQuery: '',
  filterPriority: 'all',
  filterTag: 'all',

  setSearchQuery: (query) => set({ searchQuery: query }),
  setFilterPriority: (priority) => set({ filterPriority: priority }),
  setFilterTag: (tag) => set({ filterTag: tag }),

  addTask: (columnId, taskData) => {
    const newTask = {
      id: uuidv4(),
      title: taskData.title,
      description: taskData.description || '',
      priority: taskData.priority || 'medium',
      tag: taskData.tag || 'General',
      createdAt: new Date().toISOString(),
    }
    set((state) => ({
      columns: {
        ...state.columns,
        [columnId]: {
          ...state.columns[columnId],
          tasks: [...state.columns[columnId].tasks, newTask],
        },
      },
    }))
    return newTask
  },

  deleteTask: (columnId, taskId) => {
    set((state) => ({
      columns: {
        ...state.columns,
        [columnId]: {
          ...state.columns[columnId],
          tasks: state.columns[columnId].tasks.filter((t) => t.id !== taskId),
        },
      },
    }))
  },

  updateTask: (columnId, taskId, updates) => {
    set((state) => ({
      columns: {
        ...state.columns,
        [columnId]: {
          ...state.columns[columnId],
          tasks: state.columns[columnId].tasks.map((t) =>
            t.id === taskId ? { ...t, ...updates } : t
          ),
        },
      },
    }))
  },

  moveTask: (sourceColId, destColId, sourceIndex, destIndex) => {
    set((state) => {
      const sourceTasks = Array.from(state.columns[sourceColId].tasks)
      const [moved] = sourceTasks.splice(sourceIndex, 1)

      if (sourceColId === destColId) {
        sourceTasks.splice(destIndex, 0, moved)
        return {
          columns: {
            ...state.columns,
            [sourceColId]: { ...state.columns[sourceColId], tasks: sourceTasks },
          },
        }
      }

      const destTasks = Array.from(state.columns[destColId].tasks)
      destTasks.splice(destIndex, 0, moved)
      return {
        columns: {
          ...state.columns,
          [sourceColId]: { ...state.columns[sourceColId], tasks: sourceTasks },
          [destColId]: { ...state.columns[destColId], tasks: destTasks },
        },
      }
    })
  },

  getFilteredTasks: (columnId) => {
    const { columns, searchQuery, filterPriority, filterTag } = get()
    let tasks = columns[columnId]?.tasks || []
    if (searchQuery) {
      tasks = tasks.filter(
        (t) =>
          t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }
    if (filterPriority !== 'all') {
      tasks = tasks.filter((t) => t.priority === filterPriority)
    }
    if (filterTag !== 'all') {
      tasks = tasks.filter((t) => t.tag === filterTag)
    }
    return tasks
  },

  getTotalStats: () => {
    const { columns } = get()
    const all = Object.values(columns).flatMap((c) => c.tasks)
    return {
      total: all.length,
      done: columns.done.tasks.length,
      high: all.filter((t) => t.priority === 'high').length,
      inProgress: columns.inprogress.tasks.length,
    }
  },
}))
