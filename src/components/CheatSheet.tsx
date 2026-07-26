import { useI18n } from '@/i18n/I18nProvider'

/**
 * 이 서비스의 교육적 축.
 * 모든 프롬프트 템플릿이 같은 세 조각으로 쪼개져 있다는 사실을 목록 위에서 한 번 못 박는다.
 */
export function CheatSheet() {
  const { t } = useI18n()

  const parts = [
    { label: t.role, color: '--cat-text' },
    { label: t.context, color: '--cat-code' },
    { label: t.format, color: '--cat-image' },
  ]

  return (
    <section className="mb-6 rounded-lg border border-line bg-surface p-4 sm:p-5">
      <h2 className="text-sm font-semibold tracking-tight text-ink">{t.cheatTitle}</h2>
      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">{t.cheatBody}</p>

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {parts.map((p, i) => (
          <div
            key={p.label}
            className="flex items-center gap-2.5 rounded-md border border-line bg-canvas px-3 py-2.5"
          >
            {/* 배지는 채움 대신 외곽선으로 둔다. 카테고리 색 위에 흰 글자를 얹으면
                노랑이나 초록에서 대비가 무너지기 때문이다. */}
            <span
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded border font-mono text-2xs font-semibold"
              style={{ borderColor: `rgb(var(${p.color}))`, color: `rgb(var(${p.color}))` }}
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <span className="truncate text-sm font-medium text-ink">{p.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
