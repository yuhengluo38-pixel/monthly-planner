import { useDroppable, useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import type { Task } from '@/types'
import { useAppStore } from '@/store/useAppStore'
import AddTaskInput from './AddTaskInput'

interface Props {
  date: string
  dayOfMonth: number
  isCurrentMonth: boolean
  isToday: boolean
  tasks: Task[]
  onEditTask: (task: Task) => void
}

// 可拖拽的任务条目
function DraggableTask({
  task,
  onEditTask
}: {
  task: Task
  onEditTask: (task: Task) => void
}): JSX.Element {
  const toggleTask = useAppStore((s) => s.toggleTask)
  const deleteTask = useAppStore((s) => s.deleteTask)

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id
  })

  const style = transform
    ? {
        transform: CSS.Translate.toString(transform),
        zIndex: isDragging ? 50 : undefined,
        opacity: isDragging ? 0.5 : undefined
      }
    : undefined

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="group flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:bg-primary-50/50 transition-colors cursor-grab active:cursor-grabbing"
    >
      {/* 完成复选框 */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          toggleTask(task.id)
        }}
        className={`flex-shrink-0 w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
          task.completed
            ? 'bg-primary-400 border-primary-400 text-white'
            : 'border-gray-300 hover:border-primary-400'
        }`}
      >
        {task.completed && (
          <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
            <path d="M2.5 6L5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>
      {/* 任务文字 */}
      <span className={`flex-1 text-xs truncate ${task.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
        {task.content}
      </span>
      {/* 操作按钮 */}
      <div className="flex-shrink-0 hidden group-hover:flex items-center gap-0.5">
        <button
          onClick={(e) => {
            e.stopPropagation()
            onEditTask(task)
          }}
          className="w-4 h-4 flex items-center justify-center text-gray-400 hover:text-primary-500 rounded cursor-pointer"
        >
          <svg className="w-3 h-3" viewBox="0 0 14 14" fill="none">
            <path d="M10 1.5L12.5 4L4.5 12H2V9.5L10 1.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation()
            deleteTask(task.id)
          }}
          className="w-4 h-4 flex items-center justify-center text-gray-400 hover:text-red-500 rounded cursor-pointer"
        >
          <svg className="w-3 h-3" viewBox="0 0 14 14" fill="none">
            <path d="M3 4H11M5.5 4V2.5H8.5V4M4 4V11.5H10V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default function DayCell({
  date,
  dayOfMonth,
  isCurrentMonth,
  isToday,
  tasks,
  onEditTask
}: Props): JSX.Element {
  const { setNodeRef, isOver } = useDroppable({ id: date })

  return (
    <div
      ref={setNodeRef}
      className={`min-h-[100px] border-r border-b border-primary-100 p-1.5 flex flex-col transition-colors ${
        !isCurrentMonth ? 'bg-gray-50/50' : 'bg-white'
      } ${isOver ? 'bg-primary-100/50' : ''}`}
    >
      {/* 日期头部 */}
      <div className="flex items-center justify-between mb-1">
        <span
          className={`text-xs font-medium w-6 h-6 flex items-center justify-center rounded-full ${
            isToday
              ? 'bg-primary-500 text-white'
              : isCurrentMonth
                ? 'text-gray-700'
                : 'text-gray-400'
          }`}
        >
          {dayOfMonth}
        </span>
      </div>

      {/* 任务列表 */}
      <div className="flex-1 space-y-0.5 overflow-y-auto">
        {tasks.map((task) => (
          <DraggableTask key={task.id} task={task} onEditTask={onEditTask} />
        ))}
      </div>

      {/* 添加按钮 */}
      {isCurrentMonth && <AddTaskInput date={date} />}
    </div>
  )
}
