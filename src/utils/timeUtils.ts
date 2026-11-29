export function addMinutes(date: Date, minutes: number): Date {
  const newDate = new Date(date)
  newDate.setMinutes(date.getMinutes() + minutes)
  return newDate
}

export function parseTime(timeString: string): Date {
  if (!timeString) throw new Error('Empty time string')

  const time = timeString.match(/(\d+)(:(\d\d))?\s*(p?)/i)
  if (!time) throw new Error('Invalid time format')

  let hours = parseInt(time[1], 10)
  if (hours === 12 && !time[4]) {
    hours = 0
  } else {
    hours += hours < 12 && time[4] ? 12 : 0
  }
  const d = new Date()
  d.setHours(hours)
  d.setMinutes(parseInt(time[3], 10) || 0)
  d.setSeconds(0, 0)
  return d
}

export function formatTimeString(timeString: string): string {
  const targetIndex = timeString.indexOf(':')
  let hour: string
  let minute: string

  if (targetIndex === 1) {
    // 시간이 한자리인 경우. 예) 5:50
    hour = timeString.substring(0, 1)
    minute = timeString.substring(2)
  } else {
    // 시간이 두자리인 경우
    hour = timeString.substring(0, 2)
    minute = timeString.substring(3)
  }

  const hourNum = parseInt(hour, 10)
  const minuteNum = parseInt(minute, 10)

  if (hourNum < 12) {
    return minuteNum < 10 ? `${hour}:0${minute}AM` : `${hour}:${minute}AM`
  } else {
    return minuteNum < 10 ? `${hour}:0${minute}PM` : `${hour}:${minute}PM`
  }
}
