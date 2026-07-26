import { useEffect, useRef } from 'react'
import { hasFullContent } from '@/data/content'
import { CATEGORIES } from '@/data/categories'
import type { Tool } from '@/data/tools'
import { useI18n } from '@/i18n/I18nProvider'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'
import { CheckIcon, CloseIcon, CopyIcon, ExternalIcon, LinkIcon, StarIcon } from './Icons'

interface Props {
  tool: Tool | null
  favorite: boolean
  shareUrl: string
  onToggleFavorite: (id: string) => void
  onClose: () => void
}

const COLOR_BY_CATEGORY = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.colorVar]))

export function Inspector({ tool, favorite, shareUrl, onToggleFavorite, onClose }: Props) {
  const { locale, t, category, copy: copyOf } = useI18n()
  const { copy, copiedKey } = useCopyToClipboard()
  const panelRef = useRef<HTMLElement>(null)

  // 패널이 열려 있는 동안 Escape 로 닫는다.
  useEffect(() => {
    if (!tool) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [tool, onClose])

  // 도구가 바뀌면 패널을 맨 위로 되돌린다. 아래쪽을 보던 스크롤이 유지되면 새 도구의 제목을 놓친다.
  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 })
  }, [tool?.id])

  // 모바일에서는 시트가 전체 화면을 덮으므로 뒤쪽 스크롤을 잠근다.
  useEffect(() => {
    if (!tool) return
    const mobile = window.matchMedia('(max-width: 1023px)').matches
    if (!mobile) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [tool])

  if (!tool) return <EmptyInspector />

  const c = copyOf(tool.id)
  const color = `rgb(var(${COLOR_BY_CATEGORY[tool.category]}))`
  const fullPrompt = [c.prompt.role, c.prompt.context, c.prompt.format].join('\n\n')

  return (
    <>
      {/* 모바일 시트 뒤쪽을 눌러도 닫히게 한다. */}
      <div
        className="fixed inset-0 z-40 bg-black/30 lg:hidden"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={tool.name}
        className="fixed inset-x-0 bottom-0 top-14 z-50 animate-sheet-up overflow-y-auto overscroll-contain border-t border-line bg-surface lg:sticky lg:top-14 lg:z-0 lg:inset-auto lg:block lg:h-[calc(100vh-3.5rem)] lg:w-[24rem] lg:shrink-0 lg:animate-slide-in lg:border-s lg:border-t-0 xl:w-[28rem]"
      >
        <div className="sticky top-0 z-10 flex items-start gap-3 border-b border-line bg-surface/95 px-5 py-4 backdrop-blur">
          <span
            className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-sm"
            style={{ backgroundColor: color }}
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-xl font-semibold tracking-tight text-ink">{tool.name}</h2>
            <p className="mt-0.5 truncate text-2xs text-faint">
              {tool.maker} <span className="mx-1 opacity-40">/</span> {category(tool.category).name}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="-me-1 flex h-7 w-7 shrink-0 items-center justify-center rounded text-muted transition-colors hover:bg-canvas hover:text-ink"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="px-5 pb-24 pt-5 lg:pb-10">
          {!hasFullContent(locale) && (
            <p className="mb-4 rounded-md border border-line bg-canvas px-3 py-2 text-2xs text-muted">
              {t.fallbackNote}
            </p>
          )}

          <p className="text-base font-medium text-ink">{c.tagline}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{c.description}</p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <a
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-canvas"
            >
              {t.visit}
              <ExternalIcon className="h-3.5 w-3.5 text-faint" />
            </a>

            <button
              type="button"
              onClick={() => onToggleFavorite(tool.id)}
              aria-pressed={favorite}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-sm font-medium transition-colors ${
                favorite ? 'border-accent bg-accent-soft text-ink' : 'border-line text-ink hover:bg-canvas'
              }`}
            >
              <StarIcon className="h-3.5 w-3.5" filled={favorite} />
              {favorite ? t.favoriteRemove : t.favoriteAdd}
            </button>

            <button
              type="button"
              onClick={() => copy(shareUrl, `${tool.id}:link`)}
              className="inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-canvas"
            >
              {copiedKey === `${tool.id}:link` ? (
                <>
                  <CheckIcon className="h-3.5 w-3.5 text-accent" />
                  {t.linkCopied}
                </>
              ) : (
                <>
                  <LinkIcon className="h-3.5 w-3.5 text-faint" />
                  {t.shareLink}
                </>
              )}
            </button>
          </div>

          <Section label={t.strengths}>
            <ul className="space-y-1.5">
              {c.strengths.map((s) => (
                <li key={s} className="flex gap-2 text-sm text-ink">
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full"
                    style={{ backgroundColor: color }}
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{s}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section label={t.tips}>
            <ul className="space-y-2.5">
              {c.tips.map((tip) => (
                <li key={tip} className="text-sm leading-relaxed text-muted">
                  {tip}
                </li>
              ))}
            </ul>
          </Section>

          <Section label={t.template}>
            <p className="mb-3 text-sm font-medium text-ink">{c.prompt.title}</p>

            <div className="overflow-hidden rounded-lg border border-line">
              <Field
                label={t.role}
                value={c.prompt.role}
                copied={copiedKey === `${tool.id}:role`}
                onCopy={() => copy(c.prompt.role, `${tool.id}:role`)}
                copyLabel={t.copy}
                copiedLabel={t.copied}
              />
              <Field
                label={t.context}
                value={c.prompt.context}
                copied={copiedKey === `${tool.id}:context`}
                onCopy={() => copy(c.prompt.context, `${tool.id}:context`)}
                copyLabel={t.copy}
                copiedLabel={t.copied}
              />
              <Field
                label={t.format}
                value={c.prompt.format}
                copied={copiedKey === `${tool.id}:format`}
                onCopy={() => copy(c.prompt.format, `${tool.id}:format`)}
                copyLabel={t.copy}
                copiedLabel={t.copied}
                last
              />
            </div>

            <button
              type="button"
              onClick={() => copy(fullPrompt, `${tool.id}:all`)}
              className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-md bg-accent text-sm font-semibold text-on-accent transition-opacity hover:opacity-90"
            >
              {copiedKey === `${tool.id}:all` ? (
                <>
                  <CheckIcon /> {t.copied}
                </>
              ) : (
                <>
                  <CopyIcon /> {t.copyAll}
                </>
              )}
            </button>
          </Section>
        </div>
      </aside>
    </>
  )
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="mt-7">
      <h3 className="prop-label mb-2.5">{label}</h3>
      {children}
    </section>
  )
}

interface FieldProps {
  label: string
  value: string
  copied: boolean
  onCopy: () => void
  copyLabel: string
  copiedLabel: string
  last?: boolean
}

/**
 * 프롬프트 한 조각을 보여주는 속성 행.
 * 디자인 툴의 속성 패널처럼 라벨과 값을 위아래로 쌓고, 값은 고정폭 글꼴로 둔다.
 */
function Field({ label, value, copied, onCopy, copyLabel, copiedLabel, last }: FieldProps) {
  return (
    <div className={`bg-canvas px-3 py-2.5 ${last ? '' : 'border-b border-line'}`}>
      <div className="mb-1.5 flex items-center gap-2">
        <span className="prop-label">{label}</span>
        <button
          type="button"
          onClick={onCopy}
          aria-label={`${copyLabel}: ${label}`}
          className="ms-auto flex items-center gap-1 rounded px-1.5 py-0.5 text-2xs font-medium text-muted transition-colors hover:bg-surface hover:text-ink"
        >
          {copied ? (
            <>
              <CheckIcon className="h-3 w-3 text-accent" /> {copiedLabel}
            </>
          ) : (
            <>
              <CopyIcon className="h-3 w-3" /> {copyLabel}
            </>
          )}
        </button>
      </div>
      <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-ink">
        {value}
      </pre>
    </div>
  )
}

/** 데스크톱에서 아무 도구도 고르지 않았을 때 패널 자리를 지키는 안내 화면 */
function EmptyInspector() {
  const { t } = useI18n()
  return (
    <aside className="dot-grid sticky top-14 hidden h-[calc(100vh-3.5rem)] w-[24rem] shrink-0 border-s border-line bg-surface lg:block xl:w-[28rem]">
      <div className="flex h-full flex-col items-center justify-center px-10 text-center">
        <div className="mb-4 grid h-10 w-10 grid-cols-2 gap-px overflow-hidden rounded-md opacity-30">
          {CATEGORIES.map((c) => (
            <span key={c.id} style={{ backgroundColor: `rgb(var(${c.colorVar}))` }} />
          ))}
        </div>
        <p className="text-sm font-semibold text-ink">{t.pickTitle}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{t.pickBody}</p>
      </div>
    </aside>
  )
}
