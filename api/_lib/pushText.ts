// 알림 문구 (구독할 때 저장한 화면 언어로 보내요)
export const PUSH_LANGS = ['en', 'ko', 'zh', 'vi', 'my', 'mn'] as const
export type PushLang = (typeof PUSH_LANGS)[number]

interface PushText {
  testTitle: string
  testBody: string
  previewPrefix: string
  dueTitle: (days: number) => string
  dueBody: (item: string, days: number) => string
}

const text: Record<PushLang, PushText> = {
  ko: {
    testTitle: 'SNOW 글로벌 플래너',
    testBody: '알림이 잘 연결됐어요. 마감 7일 전과 1일 전에 알려드릴게요.',
    previewPrefix: '[미리보기]',
    dueTitle: (d) => `마감 D-${d}`,
    dueBody: (item, d) => `${item} · 마감까지 ${d}일 남았어요. 지금 확인하세요.`,
  },
  en: {
    testTitle: 'SNOW Global Planner',
    testBody: 'Notifications are on. We will remind you 7 days and 1 day before each deadline.',
    previewPrefix: '[Preview]',
    dueTitle: (d) => `Due in ${d} day${d === 1 ? '' : 's'}`,
    dueBody: (item, d) => `${item} · ${d} day${d === 1 ? '' : 's'} left. Check it now.`,
  },
  zh: {
    testTitle: 'SNOW 全球规划',
    testBody: '通知已开启。我们会在截止前7天和前1天提醒你。',
    previewPrefix: '[预览]',
    dueTitle: (d) => `截止 D-${d}`,
    dueBody: (item, d) => `${item} · 距截止还有${d}天，请尽快确认。`,
  },
  vi: {
    testTitle: 'SNOW Global Planner',
    testBody: 'Đã bật thông báo. Chúng tôi sẽ nhắc bạn trước hạn chót 7 ngày và 1 ngày.',
    previewPrefix: '[Xem trước]',
    dueTitle: (d) => `Còn ${d} ngày đến hạn`,
    dueBody: (item, d) => `${item} · còn ${d} ngày. Hãy kiểm tra ngay.`,
  },
  my: {
    testTitle: 'SNOW Global Planner',
    testBody: 'အသိပေးချက် ဖွင့်ပြီးပါပြီ။ နောက်ဆုံးရက် ၇ ရက်အလို နှင့် ၁ ရက်အလိုတွင် သတိပေးပါမည်။',
    previewPrefix: '[နမူနာ]',
    dueTitle: (d) => `နောက်ဆုံးရက် D-${d}`,
    dueBody: (item, d) => `${item} · ${d} ရက်သာ ကျန်ပါသည်။ ယခု စစ်ဆေးပါ။`,
  },
  mn: {
    testTitle: 'SNOW Global Planner',
    testBody: 'Мэдэгдэл асаалаа. Эцсийн хугацаанаас 7 хоног болон 1 хоногийн өмнө сануулна.',
    previewPrefix: '[Урьдчилан харах]',
    dueTitle: (d) => `Эцсийн хугацаа D-${d}`,
    dueBody: (item, d) => `${item} · ${d} хоног үлдлээ. Одоо шалгаарай.`,
  },
}

export function pushText(lang: string): PushText {
  return (PUSH_LANGS as readonly string[]).includes(lang) ? text[lang as PushLang] : text.en
}
