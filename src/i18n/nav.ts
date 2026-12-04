// 새 메뉴 구조(홈 / 캘린더 / 할 일 / 질문하기 / 내 조건)에서 쓰는 문구
// 기계 번역 초안: 원어민 검토 필요
import type { ViewLang } from '../types'

export type PageKey = 'home' | 'calendar' | 'tasks' | 'chat'

export interface NavText {
  nav: Record<PageKey | 'conditions', string>
  pages: Record<PageKey, { title: string; sub: string }>
  upcoming: string // 홈 "다가오는 일"
  noUpcoming: string
  seeAll: string
}

const ko: NavText = {
  nav: { home: '홈', calendar: '캘린더', tasks: '할 일', chat: '질문하기', conditions: '내 조건' },
  pages: {
    home: { title: '홈', sub: '지금 해야 할 일을 먼저 보여드려요' },
    calendar: { title: '캘린더', sub: '날짜별로 무엇을 해야 하는지 한눈에 보여요' },
    tasks: { title: '할 일', sub: '할 일마다 다음에 무엇을 하면 되는지 알려드려요' },
    chat: { title: '질문하기', sub: '모르는 건 모국어로 물어보세요' },
  },
  upcoming: '다가오는 일',
  noUpcoming: '남은 마감이 없어요',
  seeAll: '전체 보기',
}

const en: NavText = {
  nav: { home: 'Home', calendar: 'Calendar', tasks: 'To-dos', chat: 'Ask', conditions: 'My info' },
  pages: {
    home: { title: 'Home', sub: 'What to do now and what is coming up' },
    calendar: { title: 'Calendar', sub: 'Your semester at a glance' },
    tasks: { title: 'To-dos', sub: 'To do · In progress · Done' },
    chat: { title: 'Ask', sub: 'Ask in your own language' },
  },
  upcoming: 'Coming up',
  noUpcoming: 'No upcoming deadlines',
  seeAll: 'See all',
}

const zh: NavText = {
  nav: { home: '首页', calendar: '日历', tasks: '待办', chat: '提问', conditions: '我的信息' },
  pages: {
    home: { title: '首页', sub: '现在要做的事和即将到来的截止日期' },
    calendar: { title: '日历', sub: '一眼看清本学期日程' },
    tasks: { title: '待办', sub: '待办 · 进行中 · 已完成' },
    chat: { title: '提问', sub: '用母语提问吧' },
  },
  upcoming: '即将到来',
  noUpcoming: '没有即将到来的截止日期',
  seeAll: '查看全部',
}

const vi: NavText = {
  nav: { home: 'Trang chủ', calendar: 'Lịch', tasks: 'Việc cần làm', chat: 'Hỏi', conditions: 'Thông tin' },
  pages: {
    home: { title: 'Trang chủ', sub: 'Việc cần làm ngay và hạn sắp tới' },
    calendar: { title: 'Lịch', sub: 'Toàn bộ học kỳ trong một màn hình' },
    tasks: { title: 'Việc cần làm', sub: 'Cần làm · Đang làm · Xong' },
    chat: { title: 'Hỏi', sub: 'Hãy hỏi bằng tiếng mẹ đẻ' },
  },
  upcoming: 'Sắp tới',
  noUpcoming: 'Không có hạn sắp tới',
  seeAll: 'Xem tất cả',
}

const mn: NavText = {
  nav: { home: 'Нүүр', calendar: 'Хуанли', tasks: 'Хийх зүйл', chat: 'Асуух', conditions: 'Миний мэдээлэл' },
  pages: {
    home: { title: 'Нүүр', sub: 'Одоо хийх зүйл ба ойртож буй хугацаа' },
    calendar: { title: 'Хуанли', sub: 'Улирлын хуваарийг нэг дор' },
    tasks: { title: 'Хийх зүйл', sub: 'Хийх · Хийж байгаа · Дууссан' },
    chat: { title: 'Асуух', sub: 'Эх хэлээрээ асуугаарай' },
  },
  upcoming: 'Ойртож буй',
  noUpcoming: 'Ойртож буй хугацаа алга',
  seeAll: 'Бүгдийг харах',
}

const my: NavText = {
  nav: { home: 'ပင်မ', calendar: 'ပြက္ခဒိန်', tasks: 'လုပ်ရန်များ', chat: 'မေးရန်', conditions: 'ကျွန်ုပ်၏ အချက်အလက်' },
  pages: {
    home: { title: 'ပင်မ', sub: 'ယခု လုပ်ရမည့်အရာနှင့် လာမည့် အစီအစဉ်' },
    calendar: { title: 'ပြက္ခဒိန်', sub: 'စာသင်နှစ်ဝက်ကို တစ်ချက်တည်းဖြင့် ကြည့်ရန်' },
    tasks: { title: 'လုပ်ရန်များ', sub: 'လုပ်ရန် · လုပ်နေဆဲ · ပြီးပြီ' },
    chat: { title: 'မေးရန်', sub: 'သင့်ဘာသာစကားဖြင့် မေးပါ' },
  },
  upcoming: 'လာမည့် အစီအစဉ်',
  noUpcoming: 'နီးကပ်နေသော နောက်ဆုံးရက် မရှိပါ',
  seeAll: 'အားလုံး ကြည့်ရန်',
}

const texts: Record<ViewLang, NavText> = { ko, en, zh, vi, my, mn }

export function getNavText(lang: ViewLang): NavText {
  return texts[lang]
}