import { useAppStore } from '@/store/useAppStore'

interface Props {
  id: string
  content: string
  completed: boolean
  onEdit: () => void
}

export default function TaskItem({ id, content, completed, onEdit }: Props): JSX.Element {
  const toggleTask = useAppStore((s) => s.toggleTask)
  const deleteTask = useAppStore((s) => s.deleteTask)

  return (
    <div className="group flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-primary-50/50 transition-colors">
      {/* 完成状态复选框 */}
      <button
        onClick={() => toggleTask(id)}
        className={`flex-shrink-0 w-4 h-4 rounded border-2 flex items-center justify-center transition-colors cursor-pointer ${
          completed
            ? 'bg-primary-400 border-primary-400 text-white'
            : 'border-gray-300 hover:border-primary-400'
        }`}
      >
        {completed && (
          <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
            <path
              d="M2.5 6L5 8.5L9.5 3.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      {/* 任务文字 */}
      <span
        className={`flex-1 text-sm truncate ${
          completed ? 'text-gray-400 line-through' : 'text-gray-700'
        }`}
      >
        {content}
      </span>

      {/* 操作按钮 - 悬停显示 */}
      <div className="flex-shrink-0 hidden group-hover:flex items-center gap-0.5">
        <button
          onClick={onEdit}
          className="w-5 h-5 flex items-center justify-center text-gray-400 hover:text-primary-500 rounded transition-colors cursor-pointer"
          title="编辑"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none">
            <path
              d="M10 1.5L12.5 4L4.5 12H2V9.5L10 1.5Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          onClick={() => deleteTask(id)}
          className="w-5 h-5 flex items-center justify-center text-gray-400 hover:text-red-500 rounded transition-colors cursor-pointer"
          title="删除"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none">
            <path d="M3 4H11M5.5 4V2.5H8.5V4M4 4V11.5H10V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  )
}
