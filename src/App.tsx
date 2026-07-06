import { useEffect } from 'react'
import { useAppStore } from '@/store/useAppStore'
import MonthNavigator from '@/components/MonthNavigator'
import CalendarGrid from '@/components/CalendarGrid'
import TaskEditModal from '@/components/TaskEditModal'

function App(): JSX.Element {
  const loadData = useAppStore((s) => s.loadData)
  const editingTask = useAppStore((s) => s.editingTask)

  useEffect(() => {
    loadData()
  }, [loadData])

  return (
    <div className="h-screen flex flex-col bg-primary-50">
      {/* 顶部导航栏 */}
      <MonthNavigator />

      {/* 日历主体 */}
      <div className="flex-1 flex flex-col overflow-hidden px-4 pb-4">
        <CalendarGrid />
      </div>

      {/* 编辑弹窗 */}
      <TaskEditModal task={editingTask} />
    </div>
  )
}

export default App
