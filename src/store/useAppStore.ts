import { create } from 'zustand'
import type { Task } from '@/types'
import { loadTasks, saveTasks } from '@/utils/storage'
import { v4 as uuidv4 } from 'uuid'

interface AppState {
  // 状态
  tasks: Task[]
  currentYear: number
  currentMonth: number // 0-11
  editingTask: Task | null

  // 操作
  loadData: () => void
  setMonth: (year: number, month: number) => void
  goToPrevMonth: () => void
  goToNextMonth: () => void
  goToToday: () => void

  addTask: (content: string, date: string) => void
  updateTask: (id: string, content: string) => void
  deleteTask: (id: string) => void
  toggleTask: (id: string) => void
  moveTask: (taskId: string, toDate: string) => void
  reorderTask: (taskId: string, toDate: string, newOrder: number) => void

  setEditingTask: (task: Task | null) => void
}

const today = new Date()

export const useAppStore = create<AppState>((set, get) => ({
  tasks: [],
  currentYear: today.getFullYear(),
  currentMonth: today.getMonth(),
  editingTask: null,

  loadData: () => {
    const tasks = loadTasks()
    set({ tasks })
  },

  setMonth: (year: number, month: number) => {
    set({ currentYear: year, currentMonth: month })
  },

  goToPrevMonth: () => {
    const { currentYear, currentMonth } = get()
    if (currentMonth === 0) {
      set({ currentYear: currentYear - 1, currentMonth: 11 })
    } else {
      set({ currentMonth: currentMonth - 1 })
    }
  },

  goToNextMonth: () => {
    const { currentYear, currentMonth } = get()
    if (currentMonth === 11) {
      set({ currentYear: currentYear + 1, currentMonth: 0 })
    } else {
      set({ currentMonth: currentMonth + 1 })
    }
  },

  goToToday: () => {
    const now = new Date()
    set({ currentYear: now.getFullYear(), currentMonth: now.getMonth() })
  },

  addTask: (content: string, date: string) => {
    const { tasks } = get()
    const sameDateTasks = tasks.filter((t) => t.date === date)
    const newTask: Task = {
      id: uuidv4(),
      content,
      completed: false,
      date,
      createdAt: new Date().toISOString(),
      order: sameDateTasks.length
    }
    const newTasks = [...tasks, newTask]
    set({ tasks: newTasks })
    saveTasks(newTasks)
  },

  updateTask: (id: string, content: string) => {
    const { tasks } = get()
    const newTasks = tasks.map((t) => (t.id === id ? { ...t, content } : t))
    set({ tasks: newTasks })
    saveTasks(newTasks)
  },

  deleteTask: (id: string) => {
    const { tasks } = get()
    const newTasks = tasks.filter((t) => t.id !== id)
    set({ tasks: newTasks })
    saveTasks(newTasks)
  },

  toggleTask: (id: string) => {
    const { tasks } = get()
    const newTasks = tasks.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    )
    set({ tasks: newTasks })
    saveTasks(newTasks)
  },

  moveTask: (taskId: string, toDate: string) => {
    const { tasks } = get()
    const toDateTasks = tasks.filter((t) => t.date === toDate && t.id !== taskId)
    const newTasks = tasks.map((t) =>
      t.id === taskId ? { ...t, date: toDate, order: toDateTasks.length } : t
    )
    set({ tasks: newTasks })
    saveTasks(newTasks)
  },

  reorderTask: (taskId: string, toDate: string, newOrder: number) => {
    const { tasks } = get()
    const updatedTasks = tasks.map((t) =>
      t.id === taskId ? { ...t, date: toDate, order: newOrder } : t
    )
    // 重新排序同一日期的其他任务
    const sameDateTasks = updatedTasks
      .filter((t) => t.date === toDate && t.id !== taskId)
      .sort((a, b) => a.order - b.order)

    sameDateTasks.forEach((t, index) => {
      const adjustedOrder = index >= newOrder ? index + 1 : index
      const found = updatedTasks.find((x) => x.id === t.id)
      if (found) found.order = adjustedOrder
    })

    set({ tasks: updatedTasks })
    saveTasks(updatedTasks)
  },

  setEditingTask: (task: Task | null) => {
    set({ editingTask: task })
  }
}))
