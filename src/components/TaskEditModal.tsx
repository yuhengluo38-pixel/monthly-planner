import { useState, useEffect, useRef } from 'react'
import type { Task } from '@/types'
import { useAppStore } from '@/store/useAppStore'

interface Props {
  task: Task | null
}

export default function TaskEditModal({ task }: Props): JSX.Element | null {
  const [content, setContent] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const { updateTask, setEditingTask } = useAppStore()

  useEffect(() => {
    if (task) {
      setContent(task.content)
      // 延迟聚焦，等动画完成
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [task])

  if (!task) return null

  const handleSave = (): void => {
    const trimmed = content.trim()
    if (trimmed) {
      updateTask(task.id, trimmed)
    }
    setEditingTask(null)
  }

  const handleKeyDown = (e: React.KeyboardEvent): void => {
    if (e.key === 'Enter') {
      handleSave()
    } else if (e.key === 'Escape') {
      setEditingTask(null)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm"
      onClick={() => setEditingTask(null)}
    >
      <div
        className="bg-white rounded-xl shadow-lg p-6 w-96 mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-semibold text-gray-800 mb-4">编辑计划</h3>
        <input
          ref={inputRef}
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 text-gray-700"
          placeholder="输入计划内容..."
        />
        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={() => setEditingTask(null)}
            className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
          >
            取消
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 text-sm text-white bg-primary-500 hover:bg-primary-600 rounded-lg transition-colors cursor-pointer"
          >
            保存
          </button>
        </div>
      </div>
    </div>
  )
}
