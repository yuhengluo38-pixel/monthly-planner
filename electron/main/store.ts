import { app } from 'electron'
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs'
import { join } from 'path'

const DATA_FILE = 'tasks.json'

function getDataPath(): string {
  const userDataPath = app.getPath('userData')
  return join(userDataPath, DATA_FILE)
}

interface StoreData {
  tasks: any[]
}

// 读取数据
export function loadData(): StoreData {
  const filePath = getDataPath()
  try {
    if (existsSync(filePath)) {
      const raw = readFileSync(filePath, 'utf-8')
      return JSON.parse(raw)
    }
  } catch (err) {
    console.error('读取数据失败:', err)
  }
  return { tasks: [] }
}

// 保存数据
export function saveData(data: StoreData): boolean {
  const filePath = getDataPath()
  try {
    const dir = app.getPath('userData')
    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true })
    }
    writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8')
    return true
  } catch (err) {
    console.error('保存数据失败:', err)
    return false
  }
}
