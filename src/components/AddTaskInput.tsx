import { useState, useRef, useEffect } from 'react'
import { useAppStore } from '@/store/useAppStore'

interface Props {
  date: string
}

export default function AddTaskInput({ date }: Props): JSX.Element {
  const [isOpen, setIsOpen] = useState(false)
  const [content, setContent] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const addTask = useAppStore((s) => s.addTask)

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const handleSubmit = (): void => {
    const trimmed = content.trim()
    if (trimmed) {
      addTask(trimmed, date)
      setContent('')
      setIsOpen(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent): void => {
    if (e.key === 'Enter') {
      handleSubmit()
    } else if (e.key === 'Escape') {
      setContent('')
      setIsOpen(false)
    }
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="w-full mt-1 py-1 text-xs text-primary-400 hover:text-primary-500 hover:bg-primary-50 rounded transition-colors cursor-pointer opacity-0 group-hover:opacity-100"
      >
        + 添加
      </button>
    )
  }

  return (
    <div className="mt-1">
      <input
        ref={inputRef}
        type="text"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => {
          if (!content.trim()) {
            setIsOpen(false)
          }
        }}
        placeholder="输入计划..."
        className="w-full px-2 py-1 text-sm border border-primary-300 rounded focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-300 placeholder-gray-400"
      />
    </div>
  )
}
