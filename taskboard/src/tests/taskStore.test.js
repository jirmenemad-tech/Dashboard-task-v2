import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useTaskStore } from '../store/taskStore'

// Reset store state before each test
beforeEach(() => {
  const store = useTaskStore.getState()
  // Reset to clean state with no tasks for isolated tests
  useTaskStore.setState({
    columns: {
      todo: { id: 'todo', title: 'To Do', color: '#6366f1', tasks: [] },
      inprogress: { id: 'inprogress', title: 'In Progress', color: '#f59e0b', tasks: [] },
      review: { id: 'review', title: 'In Review', color: '#8b5cf6', tasks: [] },
      done: { id: 'done', title: 'Done', color: '#10b981', tasks: [] },
    },
    columnOrder: ['todo', 'inprogress', 'review', 'done'],
    searchQuery: '',
    filterPriority: 'all',
    filterTag: 'all',
  })
})

// ─── addTask ───────────────────────────────────────────────────────────────

describe('addTask', () => {
  it('adds a task to the correct column', () => {
    const { result } = renderHook(() => useTaskStore())
    act(() => {
      result.current.addTask('todo', { title: 'Test Task', priority: 'high', tag: 'Frontend' })
    })
    expect(result.current.columns.todo.tasks).toHaveLength(1)
    expect(result.current.columns.todo.tasks[0].title).toBe('Test Task')
  })

  it('assigns a unique id to each task', () => {
    const { result } = renderHook(() => useTaskStore())
    act(() => {
      result.current.addTask('todo', { title: 'Task A' })
      result.current.addTask('todo', { title: 'Task B' })
    })
    const [a, b] = result.current.columns.todo.tasks
    expect(a.id).toBeTruthy()
    expect(b.id).toBeTruthy()
    expect(a.id).not.toBe(b.id)
  })

  it('defaults priority to "medium" when not provided', () => {
    const { result } = renderHook(() => useTaskStore())
    act(() => {
      result.current.addTask('todo', { title: 'No Priority' })
    })
    expect(result.current.columns.todo.tasks[0].priority).toBe('medium')
  })

  it('stores the createdAt timestamp', () => {
    const { result } = renderHook(() => useTaskStore())
    act(() => {
      result.current.addTask('todo', { title: 'Timestamped' })
    })
    expect(result.current.columns.todo.tasks[0].createdAt).toBeTruthy()
  })
})

// ─── deleteTask ────────────────────────────────────────────────────────────

describe('deleteTask', () => {
  it('removes a task from the column', () => {
    const { result } = renderHook(() => useTaskStore())
    let taskId
    act(() => {
      const task = result.current.addTask('todo', { title: 'Delete Me' })
      taskId = task.id
    })
    act(() => {
      result.current.deleteTask('todo', taskId)
    })
    expect(result.current.columns.todo.tasks).toHaveLength(0)
  })

  it('only removes the targeted task', () => {
    const { result } = renderHook(() => useTaskStore())
    let taskIdToDelete
    act(() => {
      taskIdToDelete = result.current.addTask('todo', { title: 'Delete Me' }).id
      result.current.addTask('todo', { title: 'Keep Me' })
    })
    act(() => {
      result.current.deleteTask('todo', taskIdToDelete)
    })
    expect(result.current.columns.todo.tasks).toHaveLength(1)
    expect(result.current.columns.todo.tasks[0].title).toBe('Keep Me')
  })
})

// ─── updateTask ────────────────────────────────────────────────────────────

describe('updateTask', () => {
  it('updates the title of a task', () => {
    const { result } = renderHook(() => useTaskStore())
    let taskId
    act(() => {
      taskId = result.current.addTask('todo', { title: 'Old Title' }).id
    })
    act(() => {
      result.current.updateTask('todo', taskId, { title: 'New Title' })
    })
    expect(result.current.columns.todo.tasks[0].title).toBe('New Title')
  })

  it('updates priority without touching other fields', () => {
    const { result } = renderHook(() => useTaskStore())
    let taskId
    act(() => {
      taskId = result.current.addTask('todo', { title: 'Keep Title', priority: 'low' }).id
    })
    act(() => {
      result.current.updateTask('todo', taskId, { priority: 'high' })
    })
    const task = result.current.columns.todo.tasks[0]
    expect(task.priority).toBe('high')
    expect(task.title).toBe('Keep Title')
  })
})

// ─── moveTask ──────────────────────────────────────────────────────────────

describe('moveTask', () => {
  it('moves a task from todo to inprogress', () => {
    const { result } = renderHook(() => useTaskStore())
    act(() => {
      result.current.addTask('todo', { title: 'Moving Task' })
    })
    act(() => {
      result.current.moveTask('todo', 'inprogress', 0, 0)
    })
    expect(result.current.columns.todo.tasks).toHaveLength(0)
    expect(result.current.columns.inprogress.tasks).toHaveLength(1)
    expect(result.current.columns.inprogress.tasks[0].title).toBe('Moving Task')
  })

  it('reorders tasks within the same column', () => {
    const { result } = renderHook(() => useTaskStore())
    act(() => {
      result.current.addTask('todo', { title: 'First' })
      result.current.addTask('todo', { title: 'Second' })
    })
    act(() => {
      result.current.moveTask('todo', 'todo', 0, 1)
    })
    expect(result.current.columns.todo.tasks[0].title).toBe('Second')
    expect(result.current.columns.todo.tasks[1].title).toBe('First')
  })
})

// ─── getFilteredTasks ──────────────────────────────────────────────────────

describe('getFilteredTasks', () => {
  it('returns all tasks when no filters are active', () => {
    const { result } = renderHook(() => useTaskStore())
    act(() => {
      result.current.addTask('todo', { title: 'A' })
      result.current.addTask('todo', { title: 'B' })
    })
    const tasks = result.current.getFilteredTasks('todo')
    expect(tasks).toHaveLength(2)
  })

  it('filters by search query (title)', () => {
    const { result } = renderHook(() => useTaskStore())
    act(() => {
      result.current.addTask('todo', { title: 'Fix login bug' })
      result.current.addTask('todo', { title: 'Update README' })
      result.current.setSearchQuery('login')
    })
    const tasks = result.current.getFilteredTasks('todo')
    expect(tasks).toHaveLength(1)
    expect(tasks[0].title).toBe('Fix login bug')
  })

  it('filters by priority', () => {
    const { result } = renderHook(() => useTaskStore())
    act(() => {
      result.current.addTask('todo', { title: 'High Task', priority: 'high' })
      result.current.addTask('todo', { title: 'Low Task', priority: 'low' })
      result.current.setFilterPriority('high')
    })
    const tasks = result.current.getFilteredTasks('todo')
    expect(tasks).toHaveLength(1)
    expect(tasks[0].priority).toBe('high')
  })

  it('filters by tag', () => {
    const { result } = renderHook(() => useTaskStore())
    act(() => {
      result.current.addTask('todo', { title: 'UI Work', tag: 'Frontend' })
      result.current.addTask('todo', { title: 'DB Work', tag: 'Backend' })
      result.current.setFilterTag('Frontend')
    })
    const tasks = result.current.getFilteredTasks('todo')
    expect(tasks).toHaveLength(1)
    expect(tasks[0].tag).toBe('Frontend')
  })
})

// ─── getTotalStats ─────────────────────────────────────────────────────────

describe('getTotalStats', () => {
  it('returns zero stats on empty board', () => {
    const { result } = renderHook(() => useTaskStore())
    const stats = result.current.getTotalStats()
    expect(stats.total).toBe(0)
    expect(stats.done).toBe(0)
    expect(stats.high).toBe(0)
    expect(stats.inProgress).toBe(0)
  })

  it('counts tasks across all columns', () => {
    const { result } = renderHook(() => useTaskStore())
    act(() => {
      result.current.addTask('todo', { title: 'T1' })
      result.current.addTask('inprogress', { title: 'T2' })
      result.current.addTask('done', { title: 'T3' })
    })
    const stats = result.current.getTotalStats()
    expect(stats.total).toBe(3)
    expect(stats.done).toBe(1)
    expect(stats.inProgress).toBe(1)
  })

  it('counts high priority tasks correctly', () => {
    const { result } = renderHook(() => useTaskStore())
    act(() => {
      result.current.addTask('todo', { title: 'H1', priority: 'high' })
      result.current.addTask('todo', { title: 'H2', priority: 'high' })
      result.current.addTask('todo', { title: 'L1', priority: 'low' })
    })
    const stats = result.current.getTotalStats()
    expect(stats.high).toBe(2)
  })
})
