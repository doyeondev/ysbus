export function addMinutes(date: Date, minutes: number): Date {
  const newDate = new Date(date)
  newDate.setMinutes(date.getMinutes() + minutes)
  return newDate
}

/** 예) 05:50 */
export function formatHourMinute(date: Date): string {
  return date.toTimeString().substring(0, 5)
}
