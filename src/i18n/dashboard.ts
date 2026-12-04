// 대시보드 레이아웃에서 새로 쓰는 문구 (기계 번역 초안: 원어민 검토 필요)
import type { ChecklistItem, ViewLang } from '../types'

type Category = ChecklistItem['category']

export interface DashboardText {
  brand: string
  brandSub: string
  menu: string
  nav: { chat: string; plan: string; checklist: string; conditions: string }
  myConditions: string
  editConditions: string
  footer: string
  chatTitle: string
  chatSub: string
  dday: (n: number) => string
  langSelect: string
  close: string
  ask: string
  askTemplate: (item: string) => string
  goTo: string // 할 일 바로가기 버튼
  openOfficial: string // 근거 링크 설명 (스크린리더)
  forYou: string // 내 계획에서 만든 추천 질문 배지
  cardTemplate: (item: string) => string // 내 할 일로 만드는 추천 질문
  due: { inDays: (n: number) => string; today: string; overdue: string }
  push: {
    title: string
    desc: string
    on: string
    off: string
    test: string
    enabled: (n: number) => string
    noDates: string
    testSent: string
    unsupported: string
    iosInstall: string
    denied: string
    unconfigured: string
    error: string
    visaItem: string
  }
  all: string
  planTitle: string
  checklistTitle: string
  viewPlan: string
  homeTitle: string
  homeSub: (summary: string) => string
  homeCards: { cat: Category; q: string }[]
  today: string
  openChecklist: string
  modalTitle: string
  modalDesc: string
  cancel: string
  save: string
  heroTitle: string
  heroFeatures: string[]
}

const ko: DashboardText = {
  brand: 'SNOW 글로벌 플래너',
  brandSub: '숙명 유학생을 위한',
  menu: 'MENU',
  nav: { chat: '질문하기', plan: '내 계획', checklist: '체크리스트', conditions: '내 조건 수정' },
  myConditions: '내 조건',
  editConditions: '조건 수정하기 →',
  footer: '학교 규정 기반 안내 · 최종 확인은 담당 부서',
  chatTitle: '질문하기',
  chatSub: '모르는 건 모국어로 물어보세요',
  dday: (n) => `비자 만료 D-${n}`,
  langSelect: '화면 언어',
  close: '닫기',
  ask: '물어보기',
  askTemplate: (item) => `"${item}" 자세히 알려줘`,
  goTo: '바로가기',
  openOfficial: '공식 안내 새 창으로 열기',
  forYou: '내 할 일',
  cardTemplate: (item) => `"${item}" 어떻게, 언제까지 해야 해요?`,
  due: { inDays: (n) => `D-${n}`, today: '오늘 마감', overdue: '마감 지남' },
  push: {
    title: '마감 알림',
    desc: '마감 7일 전과 1일 전에 이 기기로 알려드려요.',
    on: '알림 받기',
    off: '알림 끄기',
    test: '테스트 알림 보내기',
    enabled: (n) => `알림이 켜져 있어요 · 마감일이 있는 할 일 ${n}개`,
    noDates: '알림이 켜져 있어요 · 아직 마감일이 정해진 할 일이 없어요',
    testSent: '테스트 알림을 보냈어요. 잠시 뒤 알림이 떠요.',
    unsupported: '이 브라우저는 알림을 지원하지 않아요. Chrome이나 Edge에서 열어 주세요.',
    iosInstall: '아이폰은 Safari 공유 버튼 → "홈 화면에 추가"로 설치한 뒤, 홈 화면 앱에서 알림을 켤 수 있어요.',
    denied: '알림이 차단돼 있어요. 브라우저 사이트 설정에서 알림을 허용해 주세요.',
    unconfigured: '알림 기능을 준비하고 있어요.',
    error: '알림 설정에 실패했어요. 잠시 뒤 다시 시도해 주세요.',
    visaItem: '유학(D-2) 체류만료일',
  },
  all: '전체',
  planTitle: '내 계획',
  checklistTitle: '체크리스트',
  viewPlan: '학기별 계획 전체 보기 →',
  homeTitle: '무엇이 궁금하세요?',
  homeSub: (s) => `입력한 조건(${s})에 맞춰 학교 규정으로 답해 드려요`,
  homeCards: [
    { cat: 'stay', q: '비자 연장은 언제부터 신청해?' },
    { cat: 'academics', q: '다음 학기 최소 몇 학점 들어야 해?' },
    { cat: 'stay', q: '유학생 보험은 꼭 들어야 해?' },
    { cat: 'scholarship', q: '유학생이 받을 수 있는 장학금은?' },
  ],
  today: '오늘 할 일',
  openChecklist: '체크리스트',
  modalTitle: '내 조건 수정',
  modalDesc: '바꾸면 계획과 체크리스트를 새 조건으로 다시 만들어요.',
  cancel: '취소',
  save: '저장하고 다시 만들기',
  heroTitle: '내 조건에 맞춘\n유학생 학기 플래너',
  heroFeatures: ['학기별 계획표', '마감일 체크리스트 · 비자 D-day', '6개 언어로 질문하기'],
}

const en: DashboardText = {
  brand: 'SNOW Global Planner',
  brandSub: 'For Sookmyung international students',
  menu: 'MENU',
  nav: { chat: 'Ask', plan: 'My plan', checklist: 'Checklist', conditions: 'Edit conditions' },
  myConditions: 'My conditions',
  editConditions: 'Edit →',
  footer: 'Based on school rules · Confirm with the office',
  chatTitle: 'Ask',
  chatSub: 'Ask in your own language',
  dday: (n) => `Visa expires D-${n}`,
  langSelect: 'Screen language',
  close: 'Close',
  ask: 'Ask',
  askTemplate: (item) => `Tell me more about "${item}"`,
  goTo: 'Go',
  openOfficial: 'Open the official page in a new tab',
  forYou: 'My to-do',
  cardTemplate: (item) => `How and by when should I do "${item}"?`,
  due: { inDays: (n) => `D-${n}`, today: 'Due today', overdue: 'Past due' },
  push: {
    title: 'Deadline reminders',
    desc: 'We will notify this device 7 days and 1 day before each deadline.',
    on: 'Turn on',
    off: 'Turn off',
    test: 'Send a test notification',
    enabled: (n) => `Reminders are on · ${n} to-do${n === 1 ? '' : 's'} with a deadline`,
    noDates: 'Reminders are on · no to-dos with a set deadline yet',
    testSent: 'Test notification sent. It will appear shortly.',
    unsupported: 'This browser does not support notifications. Please open it in Chrome or Edge.',
    iosInstall: 'On iPhone, tap Share → "Add to Home Screen" in Safari, then turn on reminders in the home screen app.',
    denied: 'Notifications are blocked. Allow them in your browser site settings.',
    unconfigured: 'Reminders are being prepared.',
    error: 'Could not set up reminders. Please try again shortly.',
    visaItem: 'D-2 stay expiry date (유학(D-2) 체류만료일)',
  },
  all: 'All',
  planTitle: 'My plan',
  checklistTitle: 'Checklist',
  viewPlan: 'See full semester plan →',
  homeTitle: 'What would you like to know?',
  homeSub: (s) => `Answers follow school rules for your conditions (${s})`,
  homeCards: [
    { cat: 'stay', q: 'When can I apply for a visa extension?' },
    { cat: 'academics', q: 'How many credits do I need next semester?' },
    { cat: 'stay', q: 'Do I need student health insurance?' },
    { cat: 'scholarship', q: 'What scholarships can I get?' },
  ],
  today: "Today's to-do",
  openChecklist: 'Checklist',
  modalTitle: 'Edit conditions',
  modalDesc: 'Your plan and checklist will be rebuilt with the new conditions.',
  cancel: 'Cancel',
  save: 'Save and rebuild',
  heroTitle: 'A semester planner\nmade for your conditions',
  heroFeatures: ['Semester plan', 'Deadline checklist · visa D-day', 'Ask in 6 languages'],
}

const zh: DashboardText = {
  brand: 'SNOW Global Planner',
  brandSub: '为淑明留学生打造',
  menu: 'MENU',
  nav: { chat: '提问', plan: '我的计划', checklist: '清单', conditions: '修改条件' },
  myConditions: '我的条件',
  editConditions: '修改 →',
  footer: '依据学校规定 · 最终请向负责部门确认',
  chatTitle: '提问',
  chatSub: '用母语提问即可',
  dday: (n) => `签证到期 D-${n}`,
  langSelect: '界面语言',
  close: '关闭',
  ask: '提问',
  askTemplate: (item) => `请详细说明“${item}”`,
  goTo: '前往',
  openOfficial: '在新标签页打开官方页面',
  forYou: '我的待办',
  cardTemplate: (item) => `“${item}”应该怎么做？截止到什么时候？`,
  due: { inDays: (n) => `D-${n}`, today: '今天截止', overdue: '已过截止' },
  push: {
    title: '截止提醒',
    desc: '我们会在截止前7天和前1天通知这台设备。',
    on: '开启提醒',
    off: '关闭提醒',
    test: '发送测试通知',
    enabled: (n) => `提醒已开启 · ${n}项待办有截止日期`,
    noDates: '提醒已开启 · 暂无设定截止日期的待办',
    testSent: '已发送测试通知，稍后会显示。',
    unsupported: '此浏览器不支持通知，请用 Chrome 或 Edge 打开。',
    iosInstall: 'iPhone 请在 Safari 点击分享 →“添加到主屏幕”，然后在主屏幕应用中开启提醒。',
    denied: '通知已被阻止，请在浏览器网站设置中允许通知。',
    unconfigured: '提醒功能正在准备中。',
    error: '提醒设置失败，请稍后再试。',
    visaItem: 'D-2 居留到期日（유학(D-2) 체류만료일）',
  },
  all: '全部',
  planTitle: '我的计划',
  checklistTitle: '清单',
  viewPlan: '查看完整学期计划 →',
  homeTitle: '想了解什么？',
  homeSub: (s) => `根据你的条件（${s}）按学校规定回答`,
  homeCards: [
    { cat: 'stay', q: '签证延期什么时候可以申请？' },
    { cat: 'academics', q: '下学期至少要修多少学分？' },
    { cat: 'stay', q: '留学生必须买保险吗？' },
    { cat: 'scholarship', q: '留学生能申请哪些奖学金？' },
  ],
  today: '今日待办',
  openChecklist: '清单',
  modalTitle: '修改条件',
  modalDesc: '修改后会按新条件重新生成计划和清单。',
  cancel: '取消',
  save: '保存并重新生成',
  heroTitle: '按你的条件定制的\n留学生学期规划',
  heroFeatures: ['学期计划表', '截止日期清单 · 签证倒计时', '6种语言提问'],
}

const vi: DashboardText = {
  brand: 'SNOW Global Planner',
  brandSub: 'Dành cho du học sinh Sookmyung',
  menu: 'MENU',
  nav: { chat: 'Hỏi đáp', plan: 'Kế hoạch', checklist: 'Danh sách việc', conditions: 'Sửa điều kiện' },
  myConditions: 'Điều kiện của tôi',
  editConditions: 'Sửa →',
  footer: 'Theo quy định của trường · Hãy xác nhận với phòng phụ trách',
  chatTitle: 'Hỏi đáp',
  chatSub: 'Hãy hỏi bằng ngôn ngữ của bạn',
  dday: (n) => `Visa hết hạn D-${n}`,
  langSelect: 'Ngôn ngữ hiển thị',
  close: 'Đóng',
  ask: 'Hỏi',
  askTemplate: (item) => `Cho tôi biết thêm về "${item}"`,
  goTo: 'Đi tới',
  openOfficial: 'Mở trang chính thức trong tab mới',
  forYou: 'Việc của bạn',
  cardTemplate: (item) => `Tôi cần làm "${item}" như thế nào và hạn chót là khi nào?`,
  due: { inDays: (n) => `D-${n}`, today: 'Hạn hôm nay', overdue: 'Đã quá hạn' },
  push: {
    title: 'Nhắc hạn chót',
    desc: 'Chúng tôi sẽ thông báo trên thiết bị này trước hạn chót 7 ngày và 1 ngày.',
    on: 'Bật nhắc',
    off: 'Tắt nhắc',
    test: 'Gửi thông báo thử',
    enabled: (n) => `Đã bật nhắc · ${n} việc có hạn chót`,
    noDates: 'Đã bật nhắc · chưa có việc nào có hạn chót',
    testSent: 'Đã gửi thông báo thử. Thông báo sẽ hiện sau giây lát.',
    unsupported: 'Trình duyệt này không hỗ trợ thông báo. Hãy mở bằng Chrome hoặc Edge.',
    iosInstall: 'Trên iPhone, chạm Chia sẻ → "Thêm vào MH chính" trong Safari, rồi bật nhắc trong ứng dụng trên màn hình chính.',
    denied: 'Thông báo đang bị chặn. Hãy cho phép trong cài đặt trang web của trình duyệt.',
    unconfigured: 'Tính năng nhắc đang được chuẩn bị.',
    error: 'Không thể bật nhắc. Vui lòng thử lại sau.',
    visaItem: 'Ngày hết hạn lưu trú D-2 (유학(D-2) 체류만료일)',
  },
  all: 'Tất cả',
  planTitle: 'Kế hoạch',
  checklistTitle: 'Danh sách việc',
  viewPlan: 'Xem toàn bộ kế hoạch học kỳ →',
  homeTitle: 'Bạn muốn biết điều gì?',
  homeSub: (s) => `Trả lời theo quy định của trường cho điều kiện của bạn (${s})`,
  homeCards: [
    { cat: 'stay', q: 'Khi nào có thể xin gia hạn visa?' },
    { cat: 'academics', q: 'Học kỳ sau cần học tối thiểu bao nhiêu tín chỉ?' },
    { cat: 'stay', q: 'Du học sinh có bắt buộc mua bảo hiểm không?' },
    { cat: 'scholarship', q: 'Du học sinh có thể nhận học bổng nào?' },
  ],
  today: 'Việc hôm nay',
  openChecklist: 'Danh sách',
  modalTitle: 'Sửa điều kiện',
  modalDesc: 'Kế hoạch và danh sách việc sẽ được tạo lại theo điều kiện mới.',
  cancel: 'Hủy',
  save: 'Lưu và tạo lại',
  heroTitle: 'Kế hoạch học kỳ\ntheo điều kiện của bạn',
  heroFeatures: ['Kế hoạch học kỳ', 'Danh sách hạn chót · D-day visa', 'Hỏi bằng 6 ngôn ngữ'],
}

const mn: DashboardText = {
  brand: 'SNOW Global Planner',
  brandSub: 'Сукмёнгийн гадаад оюутнуудад',
  menu: 'MENU',
  nav: { chat: 'Асуух', plan: 'Миний төлөвлөгөө', checklist: 'Шалгах жагсаалт', conditions: 'Нөхцөл засах' },
  myConditions: 'Миний нөхцөл',
  editConditions: 'Засах →',
  footer: 'Сургуулийн журамд үндэслэсэн · Хариуцсан албанаас лавлана уу',
  chatTitle: 'Асуух',
  chatSub: 'Өөрийн хэлээр асуугаарай',
  dday: (n) => `Виз дуусах D-${n}`,
  langSelect: 'Дэлгэцийн хэл',
  close: 'Хаах',
  ask: 'Асуух',
  askTemplate: (item) => `"${item}"-ийн талаар дэлгэрэнгүй хэлээч`,
  goTo: 'Очих',
  openOfficial: 'Албан ёсны хуудсыг шинэ цонхонд нээх',
  forYou: 'Миний ажил',
  cardTemplate: (item) => `"${item}"-ийг хэрхэн, хэзээ хүртэл хийх вэ?`,
  due: { inDays: (n) => `D-${n}`, today: 'Өнөөдөр дуусна', overdue: 'Хугацаа хэтэрсэн' },
  push: {
    title: 'Эцсийн хугацааны сануулга',
    desc: 'Эцсийн хугацаанаас 7 хоног болон 1 хоногийн өмнө энэ төхөөрөмжид мэдэгдэнэ.',
    on: 'Асаах',
    off: 'Унтраах',
    test: 'Туршилтын мэдэгдэл илгээх',
    enabled: (n) => `Сануулга асаалттай · эцсийн хугацаатай ${n} ажил`,
    noDates: 'Сануулга асаалттай · эцсийн хугацаа тогтоосон ажил алга',
    testSent: 'Туршилтын мэдэгдэл илгээлээ. Удахгүй гарч ирнэ.',
    unsupported: 'Энэ хөтөч мэдэгдэл дэмждэггүй. Chrome эсвэл Edge-ээр нээнэ үү.',
    iosInstall: 'iPhone дээр Safari-д Хуваалцах → "Нүүр дэлгэцэнд нэмэх" дарж, нүүр дэлгэцийн апп-аас сануулгыг асаана уу.',
    denied: 'Мэдэгдэл хаагдсан байна. Хөтчийн сайтын тохиргооноос зөвшөөрнө үү.',
    unconfigured: 'Сануулгын функцийг бэлтгэж байна.',
    error: 'Сануулга тохируулж чадсангүй. Түр хүлээгээд дахин оролдоно уу.',
    visaItem: 'D-2 оршин суух хугацаа дуусах өдөр (유학(D-2) 체류만료일)',
  },
  all: 'Бүгд',
  planTitle: 'Миний төлөвлөгөө',
  checklistTitle: 'Шалгах жагсаалт',
  viewPlan: 'Улирлын төлөвлөгөөг бүтнээр харах →',
  homeTitle: 'Юу мэдэхийг хүсэж байна вэ?',
  homeSub: (s) => `Таны нөхцөлд (${s}) тохируулан сургуулийн журмаар хариулна`,
  homeCards: [
    { cat: 'stay', q: 'Визийн сунгалтыг хэзээнээс хүсэх вэ?' },
    { cat: 'academics', q: 'Дараагийн улиралд хамгийн багадаа хэдэн кредит авах вэ?' },
    { cat: 'stay', q: 'Гадаад оюутан даатгалд заавал хамрагдах уу?' },
    { cat: 'scholarship', q: 'Ямар тэтгэлэг авч болох вэ?' },
  ],
  today: 'Өнөөдрийн ажил',
  openChecklist: 'Жагсаалт',
  modalTitle: 'Нөхцөл засах',
  modalDesc: 'Шинэ нөхцөлөөр төлөвлөгөө, жагсаалтыг дахин гаргана.',
  cancel: 'Болих',
  save: 'Хадгалаад дахин гаргах',
  heroTitle: 'Таны нөхцөлд тохирсон\nулирлын төлөвлөгөө',
  heroFeatures: ['Улирлын төлөвлөгөө', 'Хугацааны жагсаалт · визийн D-day', '6 хэлээр асуух'],
}

const my: DashboardText = {
  brand: 'SNOW Global Planner',
  brandSub: 'Sookmyung နိုင်ငံခြားကျောင်းသားများအတွက်',
  menu: 'MENU',
  nav: { chat: 'မေးရန်', plan: 'ကျွန်ုပ်၏ အစီအစဉ်', checklist: 'စစ်ဆေးစာရင်း', conditions: 'အခြေအနေ ပြင်ရန်' },
  myConditions: 'ကျွန်ုပ်၏ အခြေအနေ',
  editConditions: 'ပြင်ရန် →',
  footer: 'ကျောင်း၏ စည်းမျဉ်းများကို အခြေခံသည် · တာဝန်ခံ ဌာနတွင် အတည်ပြုပါ',
  chatTitle: 'မေးရန်',
  chatSub: 'သင့်ဘာသာစကားဖြင့် မေးပါ',
  dday: (n) => `ဗီဇာ သက်တမ်းကုန်ရန် D-${n}`,
  langSelect: 'မျက်နှာပြင် ဘာသာစကား',
  close: 'ပိတ်ရန်',
  ask: 'မေးရန်',
  askTemplate: (item) => `"${item}" အကြောင်း အသေးစိတ် ပြောပြပါ`,
  goTo: 'သွားရန်',
  openOfficial: 'တရားဝင် စာမျက်နှာကို တက်ဘ်အသစ်တွင် ဖွင့်ရန်',
  forYou: 'ကျွန်ုပ်၏ လုပ်ရန်',
  cardTemplate: (item) => `"${item}" ကို ဘယ်လို၊ ဘယ်နေ့အထိ လုပ်ရမလဲ။`,
  due: { inDays: (n) => `D-${n}`, today: 'ယနေ့ နောက်ဆုံးရက်', overdue: 'နောက်ဆုံးရက် ကျော်သွားပြီ' },
  push: {
    title: 'နောက်ဆုံးရက် သတိပေးချက်',
    desc: 'နောက်ဆုံးရက် မတိုင်မီ ရက် 7 ရက်နှင့် 1 ရက်တွင် ဤစက်သို့ အသိပေးပါမည်။',
    on: 'ဖွင့်ရန်',
    off: 'ပိတ်ရန်',
    test: 'စမ်းသပ် အသိပေးချက် ပို့ရန်',
    enabled: (n) => `သတိပေးချက် ဖွင့်ထားသည် · နောက်ဆုံးရက်ပါသော လုပ်ရန် ${n} ခု`,
    noDates: 'သတိပေးချက် ဖွင့်ထားသည် · နောက်ဆုံးရက် သတ်မှတ်ထားသော လုပ်ရန် မရှိသေးပါ',
    testSent: 'စမ်းသပ် အသိပေးချက် ပို့ပြီးပါပြီ။ မကြာမီ ပေါ်လာပါမည်။',
    unsupported: 'ဤဘရောက်ဇာသည် အသိပေးချက်ကို မပံ့ပိုးပါ။ Chrome သို့မဟုတ် Edge ဖြင့် ဖွင့်ပါ။',
    iosInstall: 'iPhone တွင် Safari ၌ မျှဝေရန် → "Add to Home Screen" ကို နှိပ်ပြီး ပင်မ မျက်နှာပြင်ရှိ အက်ပ်တွင် သတိပေးချက်ကို ဖွင့်ပါ။',
    denied: 'အသိပေးချက်များကို ပိတ်ထားသည်။ ဘရောက်ဇာ၏ ဆိုက် ဆက်တင်တွင် ခွင့်ပြုပါ။',
    unconfigured: 'သတိပေးချက်ကို ပြင်ဆင်နေဆဲ ဖြစ်သည်။',
    error: 'သတိပေးချက် သတ်မှတ်၍ မရပါ။ ခဏနေပြီး ထပ်ကြိုးစားပါ။',
    visaItem: 'D-2 နေထိုင်ခွင့် သက်တမ်းကုန်ရက် (유학(D-2) 체류만료일)',
  },
  all: 'အားလုံး',
  planTitle: 'ကျွန်ုပ်၏ အစီအစဉ်',
  checklistTitle: 'စစ်ဆေးစာရင်း',
  viewPlan: 'စာသင်နှစ်ဝက် အစီအစဉ် အပြည့်အစုံ ကြည့်ရန် →',
  homeTitle: 'ဘာသိချင်ပါသလဲ။',
  homeSub: (s) => `သင့်အခြေအနေ (${s}) အတွက် ကျောင်းစည်းမျဉ်းအတိုင်း ဖြေပေးပါသည်`,
  homeCards: [
    { cat: 'stay', q: 'ဗီဇာ သက်တမ်းတိုးကို ဘယ်အချိန်ကစပြီး လျှောက်လို့ရလဲ။' },
    { cat: 'academics', q: 'နောက်စာသင်နှစ်ဝက်မှာ ခရက်ဒစ် ဘယ်လောက် ယူရမလဲ။' },
    { cat: 'stay', q: 'ကျောင်းသား ကျန်းမာရေး အာမခံ လိုအပ်သလား။' },
    { cat: 'scholarship', q: 'ဘယ်ပညာသင်ဆုတွေ ရနိုင်လဲ။' },
  ],
  today: 'ယနေ့ လုပ်ရန်',
  openChecklist: 'စစ်ဆေးစာရင်း',
  modalTitle: 'အခြေအနေ ပြင်ရန်',
  modalDesc: 'အခြေအနေအသစ်ဖြင့် အစီအစဉ်နှင့် စစ်ဆေးစာရင်းကို ပြန်လည် ပြုလုပ်ပါမည်။',
  cancel: 'မလုပ်တော့ပါ',
  save: 'သိမ်းပြီး ပြန်ပြုလုပ်ရန်',
  heroTitle: 'သင့်အခြေအနေအတွက်\nပြုလုပ်ထားသော စာသင်နှစ်ဝက် အစီအစဉ်',
  heroFeatures: ['စာသင်နှစ်ဝက် အစီအစဉ်', 'နောက်ဆုံးရက် စစ်ဆေးစာရင်း · ဗီဇာ D-day', 'ဘာသာစကား 6 မျိုးဖြင့် မေးရန်'],
}

const dashboard: Record<ViewLang, DashboardText> = { ko, en, zh, vi, my, mn }

export function getDashboardText(lang: ViewLang): DashboardText {
  return dashboard[lang]
}