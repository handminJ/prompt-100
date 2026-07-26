import { useEffect, useRef, useState } from 'react'
import { LOCALES, localeMeta } from '@/i18n/locales'
import { useI18n } from '@/i18n/I18nProvider'
import { hasFullContent } from '@/data/content'
import { CheckIcon, ChevronIcon, GlobeIcon } from './Icons'

export function LanguageMenu() {
  const { locale, setLocale, t } = useI18n()
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  // 바깥 클릭과 Escape 로 닫는다. 두 경로 모두 없으면 모바일에서 빠져나갈 방법이 없다.
  useEffect(() => {
    if (!open) return

    function onPointerDown(e: MouseEvent | TouchEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false)
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('touchstart', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('touchstart', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const current = localeMeta(locale)

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.language}
        className="flex h-8 items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 text-sm font-medium text-ink transition-colors hover:bg-canvas"
      >
        <GlobeIcon className="h-4 w-4 text-muted" />
        <span className="hidden max-w-[9rem] truncate sm:inline">{current.native}</span>
        <span className="sm:hidden">{current.code.slice(0, 2).toUpperCase()}</span>
        <ChevronIcon className={`h-4 w-4 text-faint transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t.language}
          className="absolute end-0 z-50 mt-1.5 max-h-[min(70vh,26rem)] w-60 animate-fade-in overflow-y-auto rounded-lg border border-line bg-surface p-1 shadow-pop"
        >
          {LOCALES.map((l) => {
            const active = l.code === locale
            return (
              <button
                key={l.code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  setLocale(l.code)
                  setOpen(false)
                }}
                className={`flex w-full items-center gap-2 rounded px-2 py-1.5 text-start text-sm transition-colors ${
                  active ? 'bg-accent-soft text-ink' : 'text-ink hover:bg-canvas'
                }`}
              >
                <span className="flex-1 truncate">
                  {l.native}
                  <span className="ms-1.5 text-2xs text-faint">{l.english}</span>
                </span>
                {/* 상세 콘텐츠까지 번역된 언어에만 점을 찍어 구분한다. */}
                {hasFullContent(l.code) && !active && (
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                )}
                {active && <CheckIcon className="h-4 w-4 shrink-0 text-accent" />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
