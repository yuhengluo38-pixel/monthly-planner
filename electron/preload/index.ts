import { contextBridge, ipcRenderer } from 'electron'

// 暴露安全的 API 给渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  getTasks: (): Promise<any[]> => ipcRenderer.invoke('tasks:getAll'),
  saveTasks: (tasks: any[]): Promise<boolean> => ipcRenderer.invoke('tasks:save', tasks)
})
