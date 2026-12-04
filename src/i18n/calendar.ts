// 캘린더 화면 문구
// 기계 번역 초안: 원어민 검토 필요
import type { ViewLang } from '../types'

export type CalendarView = 'month' | 'week' | 'semester'

export interface CalendarText {
  views: Record<CalendarView, string>
  sub: Record<CalendarView, string> // 상단바 부제목
  today: string
  prev: string
  next: string
  legend: string // 막대·칩 설명
  confirmed: string
  undated: string
  due: string
  alert7: string
  alert1: string
  visaExpiry: string
  school: string // 학교 학사일정 (범례 · 날짜 패널 제목)
  schoolLink: string
  todayLine: (date: string) => string
  panel: {
    fromToday: (n: number) => string
    isToday: string
    overlaps: string
    alerts: string
    alertAt: (dates: string) => string
    nothing: string
    open: string
  }
  undatedTitle: string
  weekNote: string
  semesterNote: string
}

const ko: CalendarText = {
  views: { month: '월', week: '주', semester: '학기' },
  sub: { month: '날짜별로 무엇을 해야 하는지 한눈에 보여요', week: '이번 주에 할 일을 날짜별로 보여드려요', semester: '학기 전체 흐름을 기간 막대로 보여드려요' },
  today: '오늘',
  prev: '이전',
  next: '다음',
  legend: '막대 = 신청·이수 기간 · 칩 = 마감·알림',
  confirmed: '확정 일정 (학교 공지)',
  undated: '날짜 미정 · 공지가 나오면 자동 표시',
  due: '마감',
  alert7: '7일 전 알림',
  alert1: '1일 전 알림',
  visaExpiry: '비자 만료',
  school: '학교 학사일정',
  schoolLink: '학사일정 전체 보기',
  todayLine: (d) => `오늘 ${d}`,
  panel: {
    fromToday: (n) => (n > 0 ? `오늘부터 ${n}일 남았어요` : `${-n}일 지났어요`),
    isToday: '오늘이에요',
    overlaps: '이 날과 겹치는 기간',
    alerts: '알림',
    alertAt: (d) => `${d} 오전 9시에 마감 알림을 보내요`,
    nothing: '이 날은 일정이 없어요',
    open: '자세히 보기',
  },
  undatedTitle: '날짜 미정',
  weekNote: '표시된 할 일만 챙기면 이번 주 마감은 모두 지킬 수 있어요',
  semesterNote: '막대를 누르면 그 할 일의 단계와 바로가기가 열려요',
}

const en: CalendarText = {
  views: { month: 'Month', week: 'Week', semester: 'Semester' },
  sub: { month: 'See what to do on each day', week: "This week's to-dos by day", semester: 'The whole semester as period bars' },
  today: 'Today',
  prev: 'Previous',
  next: 'Next',
  legend: 'Bar = application period · Chip = deadline or reminder',
  confirmed: 'Confirmed (school notice)',
  undated: 'No date yet · shown once announced',
  due: 'Due',
  alert7: '7-day reminder',
  alert1: '1-day reminder',
  visaExpiry: 'Visa expires',
  school: 'School calendar',
  schoolLink: 'See full academic calendar',
  todayLine: (d) => `Today ${d}`,
  panel: {
    fromToday: (n) => (n > 0 ? `${n} days from today` : `${-n} days ago`),
    isToday: 'Today',
    overlaps: 'Periods on this day',
    alerts: 'Reminders',
    alertAt: (d) => `Deadline reminders go out at 9 AM on ${d}`,
    nothing: 'Nothing scheduled on this day',
    open: 'View details',
  },
  undatedTitle: 'No date yet',
  weekNote: 'Do what is shown here and you will meet every deadline this week',
  semesterNote: 'Tap a bar to open its steps and links',
}

const zh: CalendarText = {
  views: { month: '月', week: '周', semester: '学期' },
  sub: { month: '一眼看清每天要做的事', week: '按日期显示本周待办', semester: '用期间条显示整个学期' },
  today: '今天',
  prev: '上一个',
  next: '下一个',
  legend: '条 = 申请·完成期间 · 标签 = 截止·提醒',
  confirmed: '已确定日程（学校公告）',
  undated: '日期未定 · 公告后自动显示',
  due: '截止',
  alert7: '提前 7 天提醒',
  alert1: '提前 1 天提醒',
  visaExpiry: '签证到期',
  school: '学校学事日程',
  schoolLink: '查看完整学事日程',
  todayLine: (d) => `今天 ${d}`,
  panel: {
    fromToday: (n) => (n > 0 ? `距今天还有 ${n} 天` : `已过 ${-n} 天`),
    isToday: '就是今天',
    overlaps: '与这一天重叠的期间',
    alerts: '提醒',
    alertAt: (d) => `${d} 上午 9 点发送截止提醒`,
    nothing: '这一天没有日程',
    open: '查看详情',
  },
  undatedTitle: '日期未定',
  weekNote: '完成这里显示的事项，就能赶上本周所有截止日期',
  semesterNote: '点击条形可打开该待办的步骤和链接',
}

const vi: CalendarText = {
  views: { month: 'Tháng', week: 'Tuần', semester: 'Học kỳ' },
  sub: { month: 'Xem việc cần làm theo từng ngày', week: 'Việc cần làm trong tuần theo ngày', semester: 'Toàn bộ học kỳ dưới dạng thanh thời gian' },
  today: 'Hôm nay',
  prev: 'Trước',
  next: 'Sau',
  legend: 'Thanh = thời gian đăng ký · Nhãn = hạn chót·nhắc nhở',
  confirmed: 'Đã xác nhận (thông báo của trường)',
  undated: 'Chưa có ngày · sẽ hiện khi có thông báo',
  due: 'Hạn chót',
  alert7: 'Nhắc trước 7 ngày',
  alert1: 'Nhắc trước 1 ngày',
  visaExpiry: 'Visa hết hạn',
  school: 'Lịch học vụ của trường',
  schoolLink: 'Xem toàn bộ lịch học vụ',
  todayLine: (d) => `Hôm nay ${d}`,
  panel: {
    fromToday: (n) => (n > 0 ? `Còn ${n} ngày nữa` : `Đã qua ${-n} ngày`),
    isToday: 'Hôm nay',
    overlaps: 'Khoảng thời gian trùng ngày này',
    alerts: 'Nhắc nhở',
    alertAt: (d) => `Nhắc hạn chót lúc 9 giờ sáng ngày ${d}`,
    nothing: 'Không có lịch vào ngày này',
    open: 'Xem chi tiết',
  },
  undatedTitle: 'Chưa có ngày',
  weekNote: 'Làm theo những việc ở đây là kịp mọi hạn chót trong tuần',
  semesterNote: 'Chạm vào thanh để mở các bước và liên kết',
}

const mn: CalendarText = {
  views: { month: 'Сар', week: 'Долоо хоног', semester: 'Улирал' },
  sub: { month: 'Өдөр бүр юу хийхийг харуулна', week: 'Энэ долоо хоногийн ажлыг өдрөөр', semester: 'Улирлыг хугацааны мөрөөр' },
  today: 'Өнөөдөр',
  prev: 'Өмнөх',
  next: 'Дараах',
  legend: 'Мөр = хүсэлтийн хугацаа · Шошго = эцсийн хугацаа·сануулга',
  confirmed: 'Баталгаажсан (сургуулийн мэдэгдэл)',
  undated: 'Огноо тодорхойгүй · мэдэгдэл гармагц харагдана',
  due: 'Эцсийн хугацаа',
  alert7: '7 хоногийн өмнөх сануулга',
  alert1: '1 хоногийн өмнөх сануулга',
  visaExpiry: 'Виз дуусна',
  school: 'Сургуулийн хуанли',
  schoolLink: 'Бүтэн хуанли харах',
  todayLine: (d) => `Өнөөдөр ${d}`,
  panel: {
    fromToday: (n) => (n > 0 ? `${n} хоногийн дараа` : `${-n} хоногийн өмнө`),
    isToday: 'Өнөөдөр',
    overlaps: 'Энэ өдөртэй давхцах хугацаа',
    alerts: 'Сануулга',
    alertAt: (d) => `${d}-ны өглөө 9 цагт сануулга илгээнэ`,
    nothing: 'Энэ өдөр хуваарь алга',
    open: 'Дэлгэрэнгүй',
  },
  undatedTitle: 'Огноо тодорхойгүй',
  weekNote: 'Энд харагдах ажлыг хийвэл энэ долоо хоногийн бүх хугацааг амжина',
  semesterNote: 'Мөр дээр дарж алхам, холбоосыг нээнэ',
}

const my: CalendarText = {
  views: { month: 'လ', week: 'အပတ်', semester: 'စာသင်နှစ်ဝက်' },
  sub: { month: 'နေ့တိုင်း လုပ်ရမည့်အရာကို ကြည့်ရန်', week: 'ဤအပတ်၏ လုပ်ရန်များကို နေ့အလိုက်', semester: 'စာသင်နှစ်ဝက် တစ်ခုလုံးကို ကာလ ဘားများဖြင့်' },
  today: 'ယနေ့',
  prev: 'ယခင်',
  next: 'နောက်',
  legend: 'ဘား = လျှောက်ထားရမည့် ကာလ · အကွက်ငယ် = နောက်ဆုံးရက် သို့မဟုတ် သတိပေးချက်',
  confirmed: 'အတည်ပြုပြီး (ကျောင်း ကြေညာချက်)',
  undated: 'ရက်စွဲ မသတ်မှတ်ရသေး · ကြေညာပြီးမှ ပြမည်',
  due: 'နောက်ဆုံးရက်',
  alert7: 'ရက် 7 ရက် သတိပေးချက်',
  alert1: 'ရက် 1 ရက် သတိပေးချက်',
  visaExpiry: 'ဗီဇာ သက်တမ်းကုန်ရက်',
  school: 'ကျောင်း ပြက္ခဒိန်',
  schoolLink: 'ပညာရေး ပြက္ခဒိန် အပြည့်အစုံ ကြည့်ရန်',
  todayLine: (d) => `ယနေ့ ${d}`,
  panel: {
    fromToday: (n) => (n > 0 ? `ယနေ့မှ ရက် ${n} ရက်အကြာ` : `ရက် ${-n} ရက်က`),
    isToday: 'ယနေ့',
    overlaps: 'ဤနေ့ရှိ ကာလများ',
    alerts: 'သတိပေးချက်များ',
    alertAt: (d) => `နောက်ဆုံးရက် သတိပေးချက်ကို ${d} နံနက် 9 နာရီတွင် ပို့မည်`,
    nothing: 'ဤနေ့တွင် အစီအစဉ် မရှိပါ',
    open: 'အသေးစိတ် ကြည့်ရန်',
  },
  undatedTitle: 'ရက်စွဲ မသတ်မှတ်ရသေးပါ',
  weekNote: 'ဤနေရာတွင် ပြထားသည့်အတိုင်း လုပ်ပါက ဤအပတ်၏ နောက်ဆုံးရက်အားလုံးကို မီပါမည်',
  semesterNote: 'ဘားကို နှိပ်၍ အဆင့်များနှင့် လင့်များကို ဖွင့်ပါ',
}

const texts: Record<ViewLang, CalendarText> = { ko, en, zh, vi, my, mn }

export function getCalendarText(lang: ViewLang): CalendarText {
  return texts[lang]
}