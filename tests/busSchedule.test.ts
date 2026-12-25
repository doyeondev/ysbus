import assert from 'node:assert/strict'
import { test } from 'node:test'
import { findNextBuses, toMinutesUntil } from '../src/utils/busSchedule.ts'

function findDepartureTexts(hour: number, minute: number): string[] {
  return findNextBuses(new Date(2026, 11, 31, hour, minute)).map((bus) => `${bus.getDate()}일 ${bus.toTimeString().substring(0, 5)}`)
}

test('낮에는 앞으로 출발할 버스 4대를 고른다', () => {
  assert.deepEqual(findDepartureTexts(12, 35), ['31일 12:41', '31일 12:52', '31일 13:03', '31일 13:14'])
})

test('출발한 지 4분까지는 운행 중인 버스로 남긴다', () => {
  assert.equal(findDepartureTexts(12, 34)[0], '31일 12:30')
})

test('막차 무렵에는 다음날 첫차를 이어 붙인다', () => {
  assert.deepEqual(findDepartureTexts(23, 5), ['31일 23:02', '31일 23:12', '1일 05:50', '1일 05:59'])
})

test('남은 분은 반올림하고 지난 시각은 음수다', () => {
  const now = new Date(2026, 11, 31, 12, 0, 40)
  assert.equal(toMinutesUntil(now, new Date(2026, 11, 31, 12, 3)), 2)
  assert.equal(toMinutesUntil(now, new Date(2026, 11, 31, 11, 59)), -2)
})
