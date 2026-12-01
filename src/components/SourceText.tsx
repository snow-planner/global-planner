import { resolveSourceLink } from '../utils/links'
import { ExternalLinkIcon } from './icons'

interface Props {
  source: string
  label: string // 링크 설명 (스크린리더용, 예: "공식 안내 새 창으로 열기")
  className?: string
}

// 근거 메뉴 경로를 보여주고, 공식 주소를 알면 새 탭 링크로 만들어요
export default function SourceText({ source, label, className = '' }: Props) {
  const url = resolveSourceLink(source)
  if (!url) return <span className={className}>{source}</span>
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${source} · ${label}`}
      className={`inline-flex items-start gap-1 underline decoration-dotted underline-offset-2 hover:text-brand ${className}`}
    >
      <span>{source}</span>
      <ExternalLinkIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
    </a>
  )
}
