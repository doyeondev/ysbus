import { yongsan } from './busData.ts'
import { addMinutes } from './timeUtils.ts'

/** 시간표 0번째 줄의 시각 */
const FIRST_HOUR = 5
/** 하얏트에서 마지막 정류장(시장)까지 걸리는 시간 */
const LAST_STATION_LEAD_MINUTES = 4
/** 오늘 남은 버스가 이만큼 이하면 다음날 첫차부터 이어서 보여 준다 */
const NEXT_DAY_THRESHOLD = 2
const MAX_BUS_COUNT = 4

function buildDepartures(now: Date, dayOffset: number): Date[] {
  return yongsan.flatMap((minutes, hourIndex) => minutes.map((minute) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + dayOffset, FIRST_HOUR + hourIndex, minute)))
}

/** 운행 중이거나 앞으로 출발할 버스의 하얏트 출발 시각. 이른 순서로 최대 4대 */
export function findNextBuses(now: Date): Date[] {
  const remainingBuses = buildDepartures(now, 0).filter((departure) => addMinutes(departure, LAST_STATION_LEAD_MINUTES) >= now)
  const buses = remainingBuses.length <= NEXT_DAY_THRESHOLD ? [...remainingBuses, ...buildDepartures(now, 1)] : remainingBuses
  return buses.slice(0, MAX_BUS_COUNT)
}

/** now부터 target까지 남은 분. 이미 지났으면 음수 */
export function toMinutesUntil(now: Date, target: Date): number {
  return Math.round((target.getTime() - now.getTime()) / 60000)
}
