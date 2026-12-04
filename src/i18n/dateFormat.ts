// 날짜 표시: 브라우저에 그 언어의 날짜 데이터가 없으면(크롬의 미얀마어·몽골어 등) 영어로 나와서 직접 만들어요

type DateFmt = { format: (date?: Date | number) => string }
type Names = { months: string[]; monthsShort: string[]; weekdays: string[] }

const NAMES: Record<string, Names> = {
  my: {
    months: ['ဇန်နဝါရီ', 'ဖေဖော်ဝါရီ', 'မတ်', 'ဧပြီ', 'မေ', 'ဇွန်', 'ဇူလိုင်', 'ဩဂုတ်', 'စက်တင်ဘာ', 'အောက်တိုဘာ', 'နိုဝင်ဘာ', 'ဒီဇင်ဘာ'],
    monthsShort: ['ဇန်', 'ဖေ', 'မတ်', 'ဧ', 'မေ', 'ဇွန်', 'ဇူ', 'ဩ', 'စက်', 'အောက်', 'နို', 'ဒီ'],
    weekdays: ['တနင်္ဂနွေ', 'တနင်္လာ', 'အင်္ဂါ', 'ဗုဒ္ဓဟူး', 'ကြာသပတေး', 'သောကြာ', 'စနေ'],
  },
  mn: {
    months: ['нэгдүгээр сар', 'хоёрдугаар сар', 'гуравдугаар сар', 'дөрөвдүгээр сар', 'тавдугаар сар', 'зургаадугаар сар', 'долдугаар сар', 'наймдугаар сар', 'есдүгээр сар', 'аравдугаар сар', 'арван нэгдүгээр сар', 'арван хоёрдугаар сар'],
    monthsShort: Array.from({ length: 12 }, (_, i) => `${i + 1}-р сар`),
    weekdays: ['ням', 'даваа', 'мягмар', 'лхагва', 'пүрэв', 'баасан', 'бямба'],
  },
}

function supported(locale: string) {
  try {
    return new Intl.DateTimeFormat(locale).resolvedOptions().locale.split('-')[0] === locale.split('-')[0]
  } catch {
    return false
  }
}

function build(n: Names, date: Date, o: Intl.DateTimeFormatOptions) {
  const month = o.month === 'short' ? n.monthsShort[date.getMonth()] : o.month ? n.months[date.getMonth()] : ''
  const parts: string[] = []
  if (o.year) parts.push(String(date.getFullYear()))
  if (month) parts.push(month)
  if (o.day) parts.push(String(date.getDate()))
  const text = parts.join(' ')
  if (!o.weekday) return text
  const weekday = n.weekdays[date.getDay()]
  return text ? `${text}, ${weekday}` : weekday
}

// new Intl.DateTimeFormat(locale, options) 대신 써요
export function dateFormat(locale: string, options: Intl.DateTimeFormatOptions): DateFmt {
  const names = NAMES[locale.split('-')[0]]
  if (!names || supported(locale)) return new Intl.DateTimeFormat(locale, options)
  return { format: (date) => build(names, new Date(date ?? Date.now()), options) }
}