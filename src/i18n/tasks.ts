// 할 일(칸반 · 상세) 화면 문구
// 기계 번역 초안: 원어민 검토 필요
import type { TaskStatus, ViewLang } from '../types'

export interface TasksText {
  cols: Record<TaskStatus, string>
  empty: Record<TaskStatus, string>
  pinned: string
  pinnedNote: string
  next: (step: string) => string
  open: string // 단계가 없을 때 카드 버튼
  stepsDone: (done: number, total: number) => string
  left: string // D-56 "남음"
  noDate: string
  doneLabel: string
  footer: string
  footerMobile: string
  detail: {
    title: string
    progress: string
    stepsDone: (done: number, total: number) => string
    nextLabel: string
    markStep: string
    unmarkStep: string
    stepAria: (n: number, step: string) => string
    noSteps: string
    aiNote: string
    status: string
    go: string
  }
}

const ko: TasksText = {
  cols: { todo: '할 일', doing: '진행 중', done: '완료' },
  empty: { todo: '남은 할 일이 없어요', doing: '진행 중인 일이 없어요', done: '아직 완료한 일이 없어요' },
  pinned: '고정 · 꼭 챙겨야 할 일',
  pinnedNote: '숨길 수 없어요',
  next: (s) => `다음 단계: ${s}`,
  open: '자세히 보기',
  stepsDone: (d, t) => `${d}/${t} 완료`,
  left: '남음',
  noDate: '날짜 미정',
  doneLabel: '완료',
  footer: '카드를 끌어서 상태를 바꾸면 마감 알림도 함께 정리돼요 · 완료한 일은 알림이 가지 않아요',
  footerMobile: '카드를 눌러 단계를 체크하거나 상태를 바꿀 수 있어요 · 완료한 일은 알림이 가지 않아요',
  detail: {
    title: '할 일 상세',
    progress: '진행률',
    stepsDone: (d, t) => `${t}단계 중 ${d}단계 완료`,
    nextLabel: '다음 단계',
    markStep: '완료 표시',
    unmarkStep: '완료 취소',
    stepAria: (n, s) => `${n}단계 ${s}`,
    noSteps: '이 할 일은 단계 정보가 없어요. 담당 부서에 절차를 확인해 주세요.',
    aiNote: '단계는 학교 지식자료를 바탕으로 AI가 정리했어요. 최종 확인은 담당 부서에서 해 주세요.',
    status: '상태',
    go: '바로가기',
  },
}

const en: TasksText = {
  cols: { todo: 'To do', doing: 'In progress', done: 'Done' },
  empty: { todo: 'Nothing left to do', doing: 'Nothing in progress', done: 'Nothing done yet' },
  pinned: 'Pinned · Must do',
  pinnedNote: 'Always shown',
  next: (s) => `Next: ${s}`,
  open: 'View details',
  stepsDone: (d, t) => `${d}/${t} done`,
  left: 'left',
  noDate: 'No date yet',
  doneLabel: 'Done',
  footer: 'Drag a card to change its status — deadline reminders update too · Done items get no reminders',
  footerMobile: 'Tap a card to check steps or change its status · Done items get no reminders',
  detail: {
    title: 'To-do details',
    progress: 'Progress',
    stepsDone: (d, t) => `${d} of ${t} steps done`,
    nextLabel: 'Next step',
    markStep: 'Mark done',
    unmarkStep: 'Undo',
    stepAria: (n, s) => `Step ${n}: ${s}`,
    noSteps: 'No steps for this to-do yet. Please check the procedure with the office in charge.',
    aiNote: 'AI organized these steps from school materials. Please confirm with the office in charge.',
    status: 'Status',
    go: 'Open',
  },
}

const zh: TasksText = {
  cols: { todo: '待办', doing: '进行中', done: '已完成' },
  empty: { todo: '没有剩余待办', doing: '没有进行中的事项', done: '还没有完成的事项' },
  pinned: '置顶 · 必须完成',
  pinnedNote: '无法隐藏',
  next: (s) => `下一步：${s}`,
  open: '查看详情',
  stepsDone: (d, t) => `已完成 ${d}/${t}`,
  left: '剩余',
  noDate: '日期未定',
  doneLabel: '已完成',
  footer: '拖动卡片更改状态，截止提醒也会一起更新 · 已完成的事项不会再提醒',
  footerMobile: '点击卡片可勾选步骤或更改状态 · 已完成的事项不会再提醒',
  detail: {
    title: '待办详情',
    progress: '进度',
    stepsDone: (d, t) => `${t} 步中已完成 ${d} 步`,
    nextLabel: '下一步',
    markStep: '标记完成',
    unmarkStep: '取消完成',
    stepAria: (n, s) => `第 ${n} 步：${s}`,
    noSteps: '此待办暂无步骤信息，请向负责部门确认流程。',
    aiNote: '步骤由 AI 根据学校资料整理，最终请向负责部门确认。',
    status: '状态',
    go: '前往',
  },
}

const vi: TasksText = {
  cols: { todo: 'Cần làm', doing: 'Đang làm', done: 'Xong' },
  empty: { todo: 'Không còn việc nào', doing: 'Không có việc đang làm', done: 'Chưa có việc nào xong' },
  pinned: 'Ghim · Việc bắt buộc',
  pinnedNote: 'Luôn hiển thị',
  next: (s) => `Bước tiếp: ${s}`,
  open: 'Xem chi tiết',
  stepsDone: (d, t) => `Xong ${d}/${t}`,
  left: 'còn lại',
  noDate: 'Chưa có ngày',
  doneLabel: 'Xong',
  footer: 'Kéo thẻ để đổi trạng thái, nhắc hạn cũng được cập nhật · Việc đã xong sẽ không được nhắc',
  footerMobile: 'Chạm vào thẻ để đánh dấu bước hoặc đổi trạng thái · Việc đã xong sẽ không được nhắc',
  detail: {
    title: 'Chi tiết công việc',
    progress: 'Tiến độ',
    stepsDone: (d, t) => `Đã xong ${d}/${t} bước`,
    nextLabel: 'Bước tiếp theo',
    markStep: 'Đánh dấu xong',
    unmarkStep: 'Hủy',
    stepAria: (n, s) => `Bước ${n}: ${s}`,
    noSteps: 'Chưa có các bước cho việc này. Hãy hỏi phòng phụ trách về thủ tục.',
    aiNote: 'AI đã sắp xếp các bước từ tài liệu của trường. Hãy xác nhận lại với phòng phụ trách.',
    status: 'Trạng thái',
    go: 'Mở',
  },
}

const mn: TasksText = {
  cols: { todo: 'Хийх', doing: 'Хийж байгаа', done: 'Дууссан' },
  empty: { todo: 'Үлдсэн ажил алга', doing: 'Хийж байгаа ажил алга', done: 'Дууссан ажил алга' },
  pinned: 'Тогтоосон · Заавал хийх',
  pinnedNote: 'Үргэлж харагдана',
  next: (s) => `Дараагийн алхам: ${s}`,
  open: 'Дэлгэрэнгүй',
  stepsDone: (d, t) => `${d}/${t} дууссан`,
  left: 'үлдсэн',
  noDate: 'Огноо тодорхойгүй',
  doneLabel: 'Дууссан',
  footer: 'Картыг чирж төлөвийг өөрчлөхөд сануулга ч шинэчлэгдэнэ · Дууссан ажилд сануулга ирэхгүй',
  footerMobile: 'Карт дээр дарж алхмыг тэмдэглэх эсвэл төлөв өөрчилнө · Дууссан ажилд сануулга ирэхгүй',
  detail: {
    title: 'Ажлын дэлгэрэнгүй',
    progress: 'Явц',
    stepsDone: (d, t) => `${t} алхмаас ${d} дууссан`,
    nextLabel: 'Дараагийн алхам',
    markStep: 'Дууссан гэж тэмдэглэх',
    unmarkStep: 'Болих',
    stepAria: (n, s) => `${n}-р алхам: ${s}`,
    noSteps: 'Энэ ажилд алхмын мэдээлэл алга. Хариуцсан албанаас журмыг лавлана уу.',
    aiNote: 'Алхмуудыг AI сургуулийн материалаас цэгцэлсэн. Эцсийн баталгааг хариуцсан албанаас авна уу.',
    status: 'Төлөв',
    go: 'Нээх',
  },
}

const my: TasksText = {
  cols: { todo: 'လုပ်ရန်', doing: 'လုပ်နေဆဲ', done: 'ပြီးပြီ' },
  empty: { todo: 'လုပ်ရန် မကျန်တော့ပါ', doing: 'လုပ်နေဆဲ မရှိပါ', done: 'ပြီးသည့်အရာ မရှိသေးပါ' },
  pinned: 'ပင်ထိုးထားသည် · မဖြစ်မနေ လုပ်ရန်',
  pinnedNote: 'အမြဲ ပြထားသည်',
  next: (s) => `နောက်တစ်ဆင့်: ${s}`,
  open: 'အသေးစိတ် ကြည့်ရန်',
  stepsDone: (d, t) => `${d}/${t} ပြီး`,
  left: 'ကျန်',
  noDate: 'ရက်စွဲ မသတ်မှတ်ရသေးပါ',
  doneLabel: 'ပြီးပြီ',
  footer: 'ကတ်ကို ဆွဲရွှေ့၍ အခြေအနေ ပြောင်းနိုင်သည် — နောက်ဆုံးရက် သတိပေးချက်လည်း လိုက်ပြောင်းမည် · ပြီးသည့်အရာများကို သတိမပေးပါ',
  footerMobile: 'ကတ်ကို နှိပ်၍ အဆင့်များ စစ်ဆေးရန် သို့မဟုတ် အခြေအနေ ပြောင်းရန် · ပြီးသည့်အရာများကို သတိမပေးပါ',
  detail: {
    title: 'လုပ်ရန် အသေးစိတ်',
    progress: 'တိုးတက်မှု',
    stepsDone: (d, t) => `အဆင့် ${t} ဆင့်အနက် ${d} ဆင့် ပြီးပါပြီ`,
    nextLabel: 'နောက်တစ်ဆင့်',
    markStep: 'ပြီးကြောင်း မှတ်ရန်',
    unmarkStep: 'ပြန်ဖျက်ရန်',
    stepAria: (n, s) => `အဆင့် ${n}: ${s}`,
    noSteps: 'ဤလုပ်ရန်အတွက် အဆင့်များ မရှိသေးပါ။ တာဝန်ခံ ဌာနတွင် လုပ်ထုံးလုပ်နည်းကို အတည်ပြုပါ။',
    aiNote: 'AI က ကျောင်း၏ အချက်အလက်များမှ ဤအဆင့်များကို စီစဉ်ထားသည်။ တာဝန်ခံ ဌာနတွင် အတည်ပြုပါ။',
    status: 'အခြေအနေ',
    go: 'ဖွင့်ရန်',
  },
}

const texts: Record<ViewLang, TasksText> = { ko, en, zh, vi, my, mn }

export function getTasksText(lang: ViewLang): TasksText {
  return texts[lang]
}