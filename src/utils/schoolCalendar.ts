import type { Conditions, ViewLang } from '../types'

// 학교 학사일정: 지식자료 09(학교 홈페이지 > 대학생활 > 학사일정)의 학부 공통 일정 중 학생 대부분에게 해당하는 것만 골랐어요.
// AI가 만드는 할 일과 따로, 캘린더에 회색으로 보여 줘요. 학기마다 학사일정이 나오면 이 표를 사람이 갱신해요.
export const ACADEMIC_CALENDAR_URL = 'https://www.sookmyung.ac.kr/kr/university-life/academic-calendar.do'

export interface SchoolEvent {
  id: string
  start: string // YYYY-MM-DD
  end: string // 하루짜리는 start와 같게
  name: Record<ViewLang, string>
}

export const SCHOOL_EVENTS: SchoolEvent[] = [
  {
    id: 'finals-2026-2',
    start: '2026-12-08',
    end: '2026-12-21',
    name: { ko: '보강·기말고사', en: 'Make-up classes & finals', zh: '补课及期末考试', vi: 'Học bù & thi cuối kỳ', my: 'အစားထိုး သင်ခန်းစာ · နောက်ဆုံး စာမေးပွဲ', mn: 'Нөхөх хичээл, шалгалт' },
  },
  {
    id: 'winter-break-2026',
    start: '2026-12-22',
    end: '2026-12-22',
    name: { ko: '겨울방학 시작', en: 'Winter break begins', zh: '寒假开始', vi: 'Bắt đầu nghỉ đông', my: 'ဆောင်းရာသီ ကျောင်းပိတ်ရက် စတင်', mn: 'Өвлийн амралт эхлэнэ' },
  },
  {
    id: 'winter-session-2026',
    start: '2026-12-22',
    end: '2027-01-13',
    name: { ko: '겨울계절학기', en: 'Winter session', zh: '冬季学期', vi: 'Học kỳ mùa đông', my: 'ဆောင်းရာသီ သင်တန်း', mn: 'Өвлийн улирлын сургалт' },
  },
  {
    id: 'grades-2026-2',
    start: '2026-12-29',
    end: '2027-01-04',
    name: { ko: '성적조회·이의신청', en: 'Grade check & appeals', zh: '成绩查询及异议申请', vi: 'Xem điểm & khiếu nại', my: 'အမှတ်ကြည့်ခြင်း · ကန့်ကွက်ခြင်း', mn: 'Дүн шалгах, гомдол гаргах' },
  },
  {
    id: 'grades-final-2026-2',
    start: '2027-01-05',
    end: '2027-01-05',
    name: { ko: '성적 확정', en: 'Grades finalized', zh: '成绩确定', vi: 'Chốt điểm', my: 'အမှတ် အတည်ပြု', mn: 'Дүн баталгаажна' },
  },
  {
    id: 'registration-2027-1',
    start: '2027-02-11',
    end: '2027-02-15',
    name: { ko: '1학기 수강신청', en: 'Course registration', zh: '选课', vi: 'Đăng ký môn học', my: 'ဘာသာရပ် စာရင်းသွင်းခြင်း', mn: 'Хичээл сонголт' },
  },
  {
    id: 'registration-result-2027-1',
    start: '2027-02-18',
    end: '2027-02-18',
    name: { ko: '수강신청 확정결과 조회', en: 'Registration results', zh: '选课结果查询', vi: 'Xem kết quả đăng ký', my: 'စာရင်းသွင်းမှု ရလဒ်', mn: 'Сонголтын үр дүн' },
  },
  {
    id: 'pre-adddrop-2027-1',
    start: '2027-02-25',
    end: '2027-02-25',
    name: { ko: '개강 전 수강정정', en: 'Add/drop before classes', zh: '开学前选课调整', vi: 'Điều chỉnh môn trước khai giảng', my: 'ကျောင်းမဖွင့်မီ ဘာသာရပ် ပြင်ဆင်ခြင်း', mn: 'Хичээл эхлэхээс өмнөх засвар' },
  },
  {
    id: 'start-2027-1',
    start: '2027-03-02',
    end: '2027-03-02',
    name: { ko: '1학기 개강', en: 'Classes begin', zh: '开学', vi: 'Khai giảng', my: 'ကျောင်းဖွင့်', mn: 'Хичээл эхлэнэ' },
  },
  {
    id: 'adddrop-2027-1',
    start: '2027-03-02',
    end: '2027-03-08',
    name: { ko: '수강정정', en: 'Add/drop', zh: '选课调整', vi: 'Điều chỉnh môn học', my: 'ဘာသာရပ် ပြင်ဆင်ခြင်း', mn: 'Хичээлийн засвар' },
  },
  {
    id: 'withdrawal-2027-1',
    start: '2027-03-23',
    end: '2027-03-29',
    name: { ko: '수강신청 포기', en: 'Course withdrawal', zh: '放弃课程', vi: 'Rút môn học', my: 'ဘာသာရပ် ရုတ်သိမ်းခြင်း', mn: 'Хичээлээс татгалзах' },
  },
]

export function schoolEventName(e: SchoolEvent, lang: ViewLang) {
  return e.name[lang]
}

// 학부 공통 학사일정이라 학부생에게만 보여 줘요 (대학원 · 교환학생 · 어학연수는 일정이 달라요)
export function schoolEventsFor(status: Conditions['status']): SchoolEvent[] {
  return status === 'ug' ? SCHOOL_EVENTS : []
}

// 그날에 걸친 학교 일정
export function schoolEventsOn(events: SchoolEvent[], day: string) {
  return events.filter((e) => e.start <= day && e.end >= day)
}