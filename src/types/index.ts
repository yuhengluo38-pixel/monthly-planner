// Electron API 类型定义
export interface ElectronAPI {
  getTasks: () => Promise<Task[]>
  saveTasks: (tasks: Task[]) => Promise<boolean>
}

declare global {
  interface Window {
    electronAPI: ElectronAPI
  }
}

// 任务数据模型
export interface Task {
  id: string
  content: string
  completed: boolean
  date: string // YYYY-MM-DD
  createdAt: string
  order: number
}
