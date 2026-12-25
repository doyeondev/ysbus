import { useEffect, useState } from 'react'
import Layout from './components/Layout'
import { findNextBuses, toMinutesUntil } from './utils/busSchedule'
import { addMinutes, formatHourMinute } from './utils/timeUtils'

interface Station {
  name: string
  str1?: string
  str2?: string
  leadTime: number
}

interface TableScheduleProps {
  now: Date
  nextBuses: Date[]
  screenSize: number
}

export default function YongsanBus(): JSX.Element {
  const [now, setNow] = useState<Date>(() => new Date())
  const [screenSize] = useState<number>(() => window.innerWidth)

  useEffect(() => {
    const intervalId = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(intervalId)
  }, [])

  const nextBuses = findNextBuses(now)
  // 상단에는 하얏트를 아직 출발하지 않은 버스만 보여 준다. 운행 중인 버스는 표에만 남는다
  const nextDepartures = nextBuses.filter((bus) => bus > now)

  return (
    <>
      <Layout>
        <div className="w-full">
          <div className="flex h-screen flex-col">
            <div className="flex h-full w-full flex-col place-content-center items-center space-y-8 bg-[#1DB807] px-4 pb-6 pt-12 dark:bg-slate-800 sm:px-[10vw] sm:pb-10 sm:pt-16">
              <div className="mt-4 rounded-md bg-[#E8F9E8] px-4 py-4 md:mt-3">
                <img alt="용산03" src="/icon/yongsan_light.svg" className="w-[480px]" />
              </div>
              <main className="mx-auto flex w-full flex-col place-content-center items-center pt-2 text-base text-white dark:text-white sm:text-base md:pt-4 md:text-2xl">
                <div className="flex place-content-center items-center space-x-8 md:space-x-16">
                  <NextDeparture label="다음 하얏트 출발" now={now} departure={nextDepartures[0]} />
                  <NextDeparture label="그 다음 하얏트 출발" now={now} departure={nextDepartures[1]} />
                </div>
              </main>
            </div>
            <div className="mx-auto w-screen px-[6vw] py-12 dark:bg-slate-700 sm:px-[12vw] sm:py-12 md:px-[14vw] lg:px-[20vw] xl:px-[25vw]">
              <div className="mx-auto flex w-full flex-col place-content-center items-center text-center text-2xl font-bold md:text-3xl">
                용산03 도착정보
                <br />
                <span className="text-lg text-blue-500 dark:text-blue-300 md:pt-1 md:text-xl">(현재시간 {now.toTimeString().substring(0, 8)})</span>
              </div>
              <div className="mx-auto pt-8">
                <p className="pb-2 text-xs font-semibold md:text-sm">하얏트호텔 → 남영 방향 입니다. (경리단길 하행선 버스탑승 시간표)</p>
                <TableSchedule now={now} nextBuses={nextBuses} screenSize={screenSize} />
                <p className="pb-2 pt-2 text-right text-xs font-semibold md:text-sm">
                  * 본 시간표는 용산03 출발 시간표를 기준으로 제작되었습니다
                  <br /> * 운행 지연 등의 사유로 실제 도착시간에 차이가 있을 수 있습니다
                </p>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  )
}

function NextDeparture({ label, now, departure }: { label: string; now: Date; departure?: Date }): JSX.Element {
  return (
    <div className="flex w-fit text-center font-bold">
      <p className="text-white dark:text-white">
        {label}
        <br />
        <span className="text-white dark:text-white">{departure ? `${toMinutesUntil(now, departure)}분 후(${formatHourMinute(departure)})` : '-'}</span>
      </p>
    </div>
  )
}

/** 정류장에 닿기까지 남은 분에 맞는 글과 글자색 */
function toTimeMessage(minutesUntil: number): { message: string; style: string } {
  if (minutesUntil < 0) {
    return { message: `${-minutesUntil}분전 출발`, style: 'text-gray-500 dark:text-gray-400' }
  }
  if (minutesUntil === 0) {
    return { message: '지금 여기', style: 'text-blue-500 dark:text-blue-400 font-bold' }
  }
  return { message: `${minutesUntil}분 뒤`, style: 'text-red-500 dark:text-rose-500' }
}

function TableSchedule({ now, nextBuses, screenSize }: TableScheduleProps): JSX.Element {
  return (
    <>
      <table className="h-full w-[100%] table-fixed divide-y divide-gray-200 rounded dark:divide-gray-700">
        <thead>
          {stations.map((station, i) => {
            return (
              <tr key={`row${i}`} className="text-[14px] hover:bg-slate-50 dark:hover:bg-slate-600 sm:text-sm md:text-base">
                <td className="md:px6 w-[22%] border bg-gray-50 text-center font-bold dark:bg-slate-900 md:w-[20%]">
                  {screenSize < 800 && station.str1 ? (
                    <p>
                      {station.str1} <br /> {station.str2}
                    </p>
                  ) : (
                    station.name
                  )}
                </td>
                {nextBuses.map((bus, i) => {
                  const arrivalTime = addMinutes(bus, station.leadTime)
                  const { message, style } = toTimeMessage(toMinutesUntil(now, arrivalTime))

                  return (
                    <td key={i} className={`md:px6 w-[26%] border px-1 py-2 text-center text-[15px] sm:text-sm md:w-[20%] md:text-base ${i === 3 && screenSize < 768 ? 'hidden' : ''}`}>
                      <span className={style}>{message}</span>
                      <br />
                      <p className="flex w-full place-content-center text-[13px] text-gray-500 dark:text-gray-400 sm:text-sm md:text-[15px]">
                        ({formatHourMinute(arrivalTime)}
                        <span className="hidden md:block">&nbsp;{station.name.includes('하얏트') ? '출발' : '도착'}</span>)
                      </p>
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </thead>
      </table>
    </>
  )
}

/** 정류장 이름과 종점에서부터의 소요시간 */
const stations: Station[] = [
  { name: '하얏트호텔(기점)', str1: '하얏트', str2: '기점출발', leadTime: 0 },
  { name: '필리핀대사관', str1: '필리핀', str2: '대사관', leadTime: 1 },
  { name: '가야랑앞', leadTime: 2 },
  { name: '디지텍고등학교', str1: '디지텍', str2: '고등학교', leadTime: 3 },
  { name: '성도약국', leadTime: 4 },
  { name: '시장', leadTime: 4 }
]
