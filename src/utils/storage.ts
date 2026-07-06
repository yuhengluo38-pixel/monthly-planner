import type { Task } from '@/types'

const STORAGE_KEY = 'monthly-planner-tasks'

// 从 localStorage 读取所有任务
export function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      return JSON.parse(raw)
    }
  } catch (err) {
    console.error('读取数据失败:', err)
  }
  return []
}

// 保存所有任务到 localStorage
export function saveTasks(tasks: Task[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch (err) {
    console.error('保存数据失败:', err)
  }
}
