import { useState, type FormEvent } from 'react'
import { SendIcon } from '../icons'
import { getHomeText } from '../../i18n/home'
import type { ViewLang } from '../../types'

interface Props {
  lang: ViewLang
  onAsk: (text: string) => void
}

// 홈에서 바로 질문: 질문하기 화면으로 넘어가 입력창에 채워요
export default function AskBox({ lang, onAsk }: Props) {
  const H = getHomeText(lang)
  const [text, setText] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (text.trim()) onAsk(text.trim())
  }

  return (
    <form onSubmit={submit} className="flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-5 pr-1.5">
      <label htmlFor="home-ask" className="sr-only">
        {H.askPlaceholder}
      </label>
      <input
        id="home-ask"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={H.askPlaceholder}
        className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400"
      />
      <button
        type="submit"
        aria-label={H.askSend}
        disabled={!text.trim()}
        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-brand text-white disabled:cursor-not-allowed disabled:bg-brand/40"
      >
        <SendIcon className="h-4 w-4" />
      </button>
    </form>
  )
}