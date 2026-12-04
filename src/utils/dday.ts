import type { ViewLang } from '../types'
import { LOCALES } from '../i18n'
import { VISA_APPLY_MONTHS_BEFORE } from '../constants'
import { todayDate } from './today'
import { dateFormat } from '../i18n/dateFormat'

function parseDate(value: string) {
  const [y, m, d] = value.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function getDday(expiry: string) {
  const today = todayDate()
  const end = parseDate(expiry)
  const diff = Math.ceil((end.getTime() - today.getTime()) / 86400000)
  const expired = diff < 0 // 만료일 다음 날부터 만료 (만료일 당일은 D-0)
  const daysLeft = Math.max(0, diff)
  const daysOver = Math.max(0, -diff) // 만료 후 지난 날 수 (D+n)
  const opens = new Date(end)
  opens.setMonth(opens.getMonth() - VISA_APPLY_MONTHS_BEFORE) // 만료 N개월 전부터 신청 가능
  return { daysLeft, daysOver, expired, windowOpen: !expired && today >= opens, end, opens }
}

export function formatDate(date: Date, lang: ViewLang) {
  return dateFormat(LOCALES[lang], { year: 'numeric', month: 'short', day: 'numeric' }).format(date)
}