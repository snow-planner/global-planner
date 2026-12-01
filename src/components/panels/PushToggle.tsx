import { useEffect, useRef, useState } from 'react'
import { BellIcon } from '../icons'
import { getDashboardText } from '../../i18n/dashboard'
import { disablePush, enablePush, pushStatus, sendTestPush, syncPush, type PushItem, type PushStatus } from '../../services/push'
import type { ChecklistItem, ViewLang } from '../../types'
import { daysUntil } from '../../utils/today'

interface Props {
  lang: ViewLang
  items: PushItem[] // 마감일이 있는 할 일 (완료 여부 포함)
  preview: ChecklistItem | null // 테스트 알림을 이 할 일의 마감 알림 모양으로 보여줘요
}

const PREVIEW_DAYS = 7 // 마감일을 모르면 D-7 알림 모양으로 보여줘요

const SYNC_DELAY_MS = 800 // 체크를 연달아 바꿔도 한 번만 서버에 보내요

export default function PushToggle({ lang, items, preview }: Props) {
  const P = getDashboardText(lang).push
  const [status, setStatus] = useState<PushStatus | null>(null)
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState<string | null>(null)
  const itemsKey = JSON.stringify(items)
  const synced = useRef<string | null>(null)

  useEffect(() => {
    let alive = true
    pushStatus().then((s) => alive && setStatus(s))
    return () => {
      alive = false
    }
  }, [])

  // 알림이 켜져 있으면 할 일·체크 상태가 바뀔 때 구독 정보를 맞춰요
  useEffect(() => {
    if (status !== 'on' || synced.current === itemsKey) return
    const timer = setTimeout(() => {
      syncPush(lang, JSON.parse(itemsKey) as PushItem[])
        .then(() => {
          synced.current = itemsKey
        })
        .catch(() => {})
    }, SYNC_DELAY_MS)
    return () => clearTimeout(timer)
  }, [status, itemsKey, lang])

  if (status === null) return null

  const run = async (action: () => Promise<void>) => {
    setBusy(true)
    setNote(null)
    try {
      await action()
    } catch {
      setNote(P.error)
    } finally {
      setBusy(false)
    }
  }

  const turnOn = () =>
    run(async () => {
      const next = await enablePush(lang, items)
      synced.current = itemsKey
      setStatus(next)
    })

  const turnOff = () =>
    run(async () => {
      await disablePush()
      setStatus('off')
    })

  const test = () =>
    run(async () => {
      const left = preview?.dueDate ? daysUntil(preview.dueDate) : null
      await sendTestPush(lang, preview ? { title: preview.text, days: left !== null && left >= 0 ? left : PREVIEW_DAYS } : undefined)
      setNote(P.testSent)
    })

  const blocked: Partial<Record<PushStatus, string>> = {
    unconfigured: P.unconfigured,
    unsupported: P.unsupported,
    'ios-install': P.iosInstall,
    denied: P.denied,
  }
  const active = items.filter((i) => !i.done).length

  return (
    <section aria-label={P.title} className="mt-3 rounded-xl border border-line bg-white p-3.5">
      <div className="flex items-start gap-3">
        <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${status === 'on' ? 'bg-brand text-white' : 'bg-brand-soft text-brand'}`}>
          <BellIcon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-ink">{P.title}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-gray-500">
            {blocked[status] ?? (status === 'on' ? (active > 0 ? P.enabled(active) : P.noDates) : P.desc)}
          </p>
        </div>
        {(status === 'off' || status === 'on') && (
          <button
            type="button"
            onClick={status === 'on' ? turnOff : turnOn}
            disabled={busy}
            aria-pressed={status === 'on'}
            className={`h-8 shrink-0 cursor-pointer rounded-full px-3.5 text-xs font-semibold disabled:opacity-50 ${
              status === 'on' ? 'border border-line text-gray-600 hover:bg-surface' : 'bg-brand text-white hover:bg-brand-dark'
            }`}
          >
            {status === 'on' ? P.off : P.on}
          </button>
        )}
      </div>
      {status === 'on' && (
        <button
          type="button"
          onClick={test}
          disabled={busy}
          className="mt-3 h-8 w-full cursor-pointer rounded-lg bg-surface text-xs font-semibold text-brand hover:bg-brand-soft disabled:opacity-50"
        >
          {P.test}
        </button>
      )}
      {note && (
        <p role="status" className="mt-2 text-xs leading-relaxed text-gray-600">
          {note}
        </p>
      )}
    </section>
  )
}
