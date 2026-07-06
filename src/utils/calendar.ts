import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isToday
} from 'date-fns'

export interface DayInfo {
  date: Date
  dateStr: string // YYYY-MM-DD
  dayOfMonth: number
  isCurrentMonth: boolean
  isToday: boolean
}

// 生成月历网格的所有日期
export function getCalendarDays(year: number, month: number): DayInfo[] {
  const monthStart = startOfMonth(new Date(year, month))
  const monthEnd = endOfMonth(monthStart)
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 })
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 })

  return eachDayOfInterval({ start: calendarStart, end: calendarEnd }).map((date) => ({
    date,
    dateStr: format(date, 'yyyy-MM-dd'),
    dayOfMonth: date.getDate(),
    isCurrentMonth: isSameMonth(date, monthStart),
    isToday: isToday(date)
  }))
}

// 格式化月份标题
export function formatMonthTitle(year: number, month: number): string {
  return `${year}年${month + 1}月`
}

// 星期标题
export const WEEKDAY_NAMES = ['日', '一', '二', '三', '四', '五', '六']
