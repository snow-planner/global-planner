// 홈 화면 문구
// 기계 번역 초안: 원어민 검토 필요
import type { ViewLang } from '../types'

export interface HomeText {
  greeting: string
  basis: (date: string) => string // "12월 4일(금) 기준"
  remaining: (n: number) => string
  allClear: string
  visa: {
    label: string
    expires: (date: string) => string
    prepare: string
    soon: string // 30일 이하
    rule: string // 만료 몇 개월 전부터 신청
  }
  now: string
  noNow: string
  steps: (done: number, total: number) => string
  eduWarning: string // 필수교육 미이수 경고
  go: string
  askPlaceholder: string
  askSend: string
  schedule: string
  toCalendar: string
  noSchedule: string
  event: {
    alert7: (name: string) => string
    alert1: (name: string) => string
    due: (name: string) => string
    pushMeta: string
    visa: string
  }
  links: { title: string; items: Record<QuickLinkKey, { name: string; sub: string }> }
}

export type QuickLinkKey = 'snowboard' | 'visa' | 'credits' | 'courses' | 'topik' | 'scholarship'

const ko: HomeText = {
  greeting: '안녕하세요, 눈송님',
  basis: (d) => `${d} 기준`,
  remaining: (n) => `아직 끝내지 않은 할 일이 ${n}개 있어요`,
  allClear: '지금 남은 할 일이 없어요',
  visa: {
    label: '비자(D-2) 체류 만료까지',
    expires: (d) => `${d} 만료`,
    prepare: '연장 준비하기',
    soon: '만료가 30일 안으로 다가왔어요',
    rule: '만료 4개월 전부터 신청',
  },
  now: '지금 할 일',
  noNow: '마감이 남은 할 일이 없어요',
  steps: (d, t) => `${t}단계 중 ${d}단계 완료`,
  eduWarning: '미이수 시 다음 학기 장학금 대상에서 제외돼요',
  go: '바로가기',
  askPlaceholder: '궁금한 건 모국어로 물어보세요',
  askSend: '질문하기로 보내기',
  schedule: '다가오는 일정',
  toCalendar: '캘린더 보기',
  noSchedule: '예정된 일정이 없어요',
  event: {
    alert7: (n) => `${n} 마감 7일 전 알림`,
    alert1: (n) => `${n} 마감 1일 전 알림`,
    due: (n) => `${n} 마감`,
    pushMeta: '오전 9시 · 웹 푸시',
    visa: '비자(D-2) 체류 만료일',
  },
  links: {
    title: '자주 가는 곳',
    items: {
      snowboard: { name: 'Snowboard', sub: '필수교육 수강' },
      visa: { name: '비자 연장', sub: '유학생서비스팀 안내' },
      credits: { name: '필수 학점', sub: '장학 · 체류 학점' },
      courses: { name: '외국인 필수 과목', sub: '수강 과목 확인' },
      topik: { name: 'TOPIK 안내', sub: '시험 · 성적' },
      scholarship: { name: '장학금', sub: '학부 장학' },
    },
  },
}

const en: HomeText = {
  greeting: 'Hello!',
  basis: (d) => `As of ${d}`,
  remaining: (n) => `You have ${n} to-do${n === 1 ? '' : 's'} left`,
  allClear: 'Nothing left to do right now',
  visa: {
    label: 'Until your D-2 visa expires',
    expires: (d) => `Expires ${d}`,
    prepare: 'Prepare extension',
    soon: 'Your visa expires within 30 days',
    rule: 'apply from 4 months before expiry',
  },
  now: 'Do this now',
  noNow: 'No to-dos with upcoming deadlines',
  steps: (d, t) => `${d} of ${t} steps done`,
  eduWarning: "If not completed, you will be excluded from next semester's scholarships",
  go: 'Open',
  askPlaceholder: 'Ask anything in your own language',
  askSend: 'Send to Ask',
  schedule: 'Coming up',
  toCalendar: 'Calendar',
  noSchedule: 'Nothing scheduled',
  event: {
    alert7: (n) => `Reminder: ${n} due in 7 days`,
    alert1: (n) => `Reminder: ${n} due tomorrow`,
    due: (n) => `${n} due`,
    pushMeta: '9 AM · web push',
    visa: 'D-2 visa expiry date',
  },
  links: {
    title: 'Quick links',
    items: {
      snowboard: { name: 'Snowboard', sub: 'Required training' },
      visa: { name: 'Visa extension', sub: 'Intl. Student Services' },
      credits: { name: 'Required credits', sub: 'Scholarship · visa' },
      courses: { name: 'Required courses', sub: 'For international students' },
      topik: { name: 'TOPIK', sub: 'Exam · scores' },
      scholarship: { name: 'Scholarships', sub: 'Undergraduate' },
    },
  },
}

const zh: HomeText = {
  greeting: '你好！',
  basis: (d) => `截至 ${d}`,
  remaining: (n) => `还有 ${n} 项待办未完成`,
  allClear: '目前没有剩余待办',
  visa: { label: 'D-2 签证到期还有', expires: (d) => `${d} 到期`, prepare: '准备延期', soon: '签证将在 30 天内到期', rule: '到期前 4 个月起可申请' },
  now: '现在要做',
  noNow: '没有即将截止的待办',
  steps: (d, t) => `${t} 步中已完成 ${d} 步`,
  eduWarning: '未完成将无法获得下学期奖学金',
  go: '前往',
  askPlaceholder: '有问题请用母语提问',
  askSend: '发送到提问',
  schedule: '即将到来的日程',
  toCalendar: '查看日历',
  noSchedule: '没有安排的日程',
  event: {
    alert7: (n) => `${n} 截止前 7 天提醒`,
    alert1: (n) => `${n} 截止前 1 天提醒`,
    due: (n) => `${n} 截止`,
    pushMeta: '上午 9 点 · 网页推送',
    visa: 'D-2 签证到期日',
  },
  links: {
    title: '常用链接',
    items: {
      snowboard: { name: 'Snowboard', sub: '必修教育' },
      visa: { name: '签证延期', sub: '留学生服务团队' },
      credits: { name: '必修学分', sub: '奖学金 · 签证' },
      courses: { name: '外国人必修课程', sub: '确认课程' },
      topik: { name: 'TOPIK 指南', sub: '考试 · 成绩' },
      scholarship: { name: '奖学金', sub: '本科' },
    },
  },
}

const vi: HomeText = {
  greeting: 'Xin chào!',
  basis: (d) => `Tính đến ${d}`,
  remaining: (n) => `Bạn còn ${n} việc chưa hoàn thành`,
  allClear: 'Hiện không còn việc nào',
  visa: { label: 'Còn lại đến khi visa D-2 hết hạn', expires: (d) => `Hết hạn ${d}`, prepare: 'Chuẩn bị gia hạn', soon: 'Visa sẽ hết hạn trong 30 ngày', rule: 'nộp từ 4 tháng trước khi hết hạn' },
  now: 'Việc cần làm ngay',
  noNow: 'Không có việc nào sắp đến hạn',
  steps: (d, t) => `Đã xong ${d}/${t} bước`,
  eduWarning: 'Nếu không hoàn thành, bạn sẽ bị loại khỏi học bổng học kỳ sau',
  go: 'Mở',
  askPlaceholder: 'Hãy hỏi bằng tiếng mẹ đẻ',
  askSend: 'Gửi sang mục Hỏi',
  schedule: 'Lịch sắp tới',
  toCalendar: 'Xem lịch',
  noSchedule: 'Không có lịch nào',
  event: {
    alert7: (n) => `Nhắc trước 7 ngày: ${n}`,
    alert1: (n) => `Nhắc trước 1 ngày: ${n}`,
    due: (n) => `Hạn chót: ${n}`,
    pushMeta: '9 giờ sáng · thông báo web',
    visa: 'Ngày hết hạn visa D-2',
  },
  links: {
    title: 'Truy cập nhanh',
    items: {
      snowboard: { name: 'Snowboard', sub: 'Giáo dục bắt buộc' },
      visa: { name: 'Gia hạn visa', sub: 'Phòng hỗ trợ du học sinh' },
      credits: { name: 'Tín chỉ bắt buộc', sub: 'Học bổng · visa' },
      courses: { name: 'Môn bắt buộc', sub: 'Kiểm tra môn học' },
      topik: { name: 'TOPIK', sub: 'Kỳ thi · điểm' },
      scholarship: { name: 'Học bổng', sub: 'Đại học' },
    },
  },
}

const mn: HomeText = {
  greeting: 'Сайн байна уу!',
  basis: (d) => `${d}-ны байдлаар`,
  remaining: (n) => `Дуусаагүй ${n} ажил байна`,
  allClear: 'Одоогоор үлдсэн ажил алга',
  visa: { label: 'D-2 виз дуусах хүртэл', expires: (d) => `${d} дуусна`, prepare: 'Сунгалтад бэлдэх', soon: 'Виз 30 хоногийн дотор дуусна', rule: 'дуусахаас 4 сарын өмнөөс хүсэлт гаргана' },
  now: 'Одоо хийх',
  noNow: 'Ойртож буй хугацаатай ажил алга',
  steps: (d, t) => `${t} алхмаас ${d} дууссан`,
  eduWarning: 'Дуусгаагүй бол дараагийн улирлын тэтгэлэгт хамрагдахгүй',
  go: 'Нээх',
  askPlaceholder: 'Эх хэлээрээ асуугаарай',
  askSend: 'Асуух руу илгээх',
  schedule: 'Ойртож буй хуваарь',
  toCalendar: 'Хуанли харах',
  noSchedule: 'Хуваарь алга',
  event: {
    alert7: (n) => `${n} — 7 хоногийн өмнөх сануулга`,
    alert1: (n) => `${n} — 1 хоногийн өмнөх сануулга`,
    due: (n) => `${n} — эцсийн хугацаа`,
    pushMeta: 'Өглөө 9 цаг · веб мэдэгдэл',
    visa: 'D-2 виз дуусах өдөр',
  },
  links: {
    title: 'Түргэн холбоос',
    items: {
      snowboard: { name: 'Snowboard', sub: 'Заавал сургалт' },
      visa: { name: 'Виз сунгалт', sub: 'Гадаад оюутны алба' },
      credits: { name: 'Заавал кредит', sub: 'Тэтгэлэг · виз' },
      courses: { name: 'Заавал хичээл', sub: 'Хичээл шалгах' },
      topik: { name: 'TOPIK', sub: 'Шалгалт · оноо' },
      scholarship: { name: 'Тэтгэлэг', sub: 'Бакалавр' },
    },
  },
}

const my: HomeText = {
  greeting: 'မင်္ဂလာပါ!',
  basis: (d) => `${d} အခြေအနေ`,
  remaining: (n) => `လုပ်ရန် ${n} ခု ကျန်ပါသေးသည်`,
  allClear: 'ယခု လုပ်ရန် မကျန်တော့ပါ',
  visa: {
    label: 'D-2 ဗီဇာ သက်တမ်းကုန်ရန်',
    expires: (d) => `${d} တွင် ကုန်ဆုံးမည်`,
    prepare: 'သက်တမ်းတိုးရန် ပြင်ဆင်မည်',
    soon: 'ဗီဇာ သက်တမ်းကုန်ရန် ရက် 30 အတွင်း ကျန်ပါသည်',
    rule: 'သက်တမ်းမကုန်မီ 4 လ အလိုမှစ၍ လျှောက်နိုင်သည်',
  },
  now: 'ယခု လုပ်ရမည့်အရာ',
  noNow: 'နောက်ဆုံးရက် နီးနေသော လုပ်ရန် မရှိပါ',
  steps: (d, t) => `အဆင့် ${t} ဆင့်အနက် ${d} ဆင့် ပြီးပါပြီ`,
  eduWarning: 'မတက်ပါက နောက်စာသင်နှစ်ဝက် ပညာသင်ဆုမှ ဖယ်ထုတ်ခံရမည်',
  go: 'ဖွင့်ရန်',
  askPlaceholder: 'သင့်ဘာသာစကားဖြင့် မည်သည့်အရာမဆို မေးနိုင်သည်',
  askSend: 'မေးခွန်းသို့ ပို့ရန်',
  schedule: 'လာမည့် အစီအစဉ်',
  toCalendar: 'ပြက္ခဒိန်',
  noSchedule: 'အစီအစဉ် မရှိပါ',
  event: {
    alert7: (n) => `သတိပေးချက်: ${n} နောက်ဆုံးရက်အထိ ရက် 7 ရက် ကျန်`,
    alert1: (n) => `သတိပေးချက်: ${n} နောက်ဆုံးရက် မနက်ဖြန်`,
    due: (n) => `${n} နောက်ဆုံးရက်`,
    pushMeta: 'နံနက် 9 နာရီ · ဝက်ဘ် အသိပေးချက်',
    visa: 'D-2 ဗီဇာ သက်တမ်းကုန်ရက်',
  },
  links: {
    title: 'အမြန်လင့်များ',
    items: {
      snowboard: { name: 'Snowboard', sub: 'မဖြစ်မနေ တက်ရမည့် သင်တန်း' },
      visa: { name: 'ဗီဇာ သက်တမ်းတိုး', sub: 'နိုင်ငံခြားကျောင်းသား ဝန်ဆောင်မှုအဖွဲ့' },
      credits: { name: 'လိုအပ်သော ခရက်ဒစ်', sub: 'ပညာသင်ဆု · ဗီဇာ' },
      courses: { name: 'မဖြစ်မနေ ဘာသာရပ်များ', sub: 'နိုင်ငံခြားကျောင်းသားများအတွက်' },
      topik: { name: 'TOPIK', sub: 'စာမေးပွဲ · ရမှတ်' },
      scholarship: { name: 'ပညာသင်ဆု', sub: 'ဘွဲ့ကြို' },
    },
  },
}

const texts: Record<ViewLang, HomeText> = { ko, en, zh, vi, my, mn }

export function getHomeText(lang: ViewLang): HomeText {
  return texts[lang]
}