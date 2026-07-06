import { useMemo, useState } from 'react'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent
} from '@dnd-kit/core'
import { useAppStore } from '@/store/useAppStore'
import { getCalendarDays, WEEKDAY_NAMES } from '@/utils/calendar'
import DayCell from './DayCell'

export default function CalendarGrid(): JSX.Element {
  const { currentYear, currentMonth, tasks, moveTask, setEditingTask } = useAppStore()
  const [activeTask, setActiveTask] = useState<{ id: string; content: string } | null>(null)

  const days = useMemo(
    () => getCalendarDays(currentYear, currentMonth),
    [currentYear, currentMonth]
  )

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 }
    })
  )

  const getTasksForDate = (dateStr: string) =>
    tasks.filter((t) => t.date === dateStr).sort((a, b) => a.order - b.order)

  const handleDragStart = (event: DragStartEvent): void => {
    const task = tasks.find((t) => t.id === event.active.id)
    if (task) {
      setActiveTask({ id: task.id, content: task.content })
    }
  }

  const handleDragEnd = (event: DragEndEvent): void => {
    const { active, over } = event
    setActiveTask(null)

    if (!over) return

    const taskId = active.id as string
    const toDate = over.id as string
    moveTask(taskId, toDate)
  }

  return (
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="flex-1 flex flex-col rounded-xl overflow-hidden border border-primary-100 shadow-sm bg-white">
        {/* 星期标题行 */}
        <div className="grid grid-cols-7 border-b border-primary-100">
          {WEEKDAY_NAMES.map((name) => (
            <div
              key={name}
              className="py-2 text-center text-xs font-medium text-gray-500 border-r border-primary-100 last:border-r-0 bg-primary-50/30"
            >
              {name}
            </div>
          ))}
        </div>

        {/* 日期网格 */}
        <div className="flex-1 grid grid-cols-7 auto-rows-fr">
          {days.map((day) => {
            const dateTasks = getTasksForDate(day.dateStr)
            return (
              <DayCell
                key={day.dateStr}
                date={day.dateStr}
                dayOfMonth={day.dayOfMonth}
                isCurrentMonth={day.isCurrentMonth}
                isToday={day.isToday}
                tasks={dateTasks}
                onEditTask={setEditingTask}
              />
            )
          })}
        </div>
      </div>

      {/* 拖拽覆盖层 */}
      <DragOverlay>
        {activeTask ? (
          <div className="px-3 py-1.5 bg-primary-500 text-white text-sm rounded-lg shadow-lg opacity-90">
            {activeTask.content}
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}
