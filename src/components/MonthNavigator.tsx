import { useAppStore } from '@/store/useAppStore'
import { formatMonthTitle } from '@/utils/calendar'

export default function MonthNavigator(): JSX.Element {
  const { currentYear, currentMonth, goToPrevMonth, goToNextMonth, goToToday } = useAppStore()

  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-sm border-b border-primary-100">
      <h1 className="text-2xl font-bold text-primary-700 select-none">
        {formatMonthTitle(currentYear, currentMonth)}
      </h1>
      <div className="flex items-center gap-2">
        <button
          onClick={goToToday}
          className="px-3 py-1.5 text-sm text-primary-600 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors cursor-pointer"
        >
          今天
        </button>
        <button
          onClick={goToPrevMonth}
          className="w-9 h-9 flex items-center justify-center text-primary-500 hover:bg-primary-50 rounded-lg transition-colors cursor-pointer text-lg"
          title="上个月"
        >
          ←
        </button>
        <button
          onClick={goToNextMonth}
          className="w-9 h-9 flex items-center justify-center text-primary-500 hover:bg-primary-50 rounded-lg transition-colors cursor-pointer text-lg"
          title="下个月"
        >
          →
        </button>
      </div>
    </div>
  )
}
