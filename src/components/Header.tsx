import { useEffect, useRef } from 'react'
import { useI18n } from '@/i18n/I18nProvider'
import { useTheme } from '@/hooks/useTheme'
import { LanguageMenu } from './LanguageMenu'
import { CloseIcon, MoonIcon, SearchIcon, SunIcon } from './Icons'

interface Props {
  query: string
  onQueryChange: (value: string) => void
}

export function Header({ query, onQueryChange }: Props) {
  const { t } = useI18n()
  const { theme, toggle } = useTheme()
  const inputRef = useRef<HTMLInputElement>(null)

  // 슬래시 키로 검색창에 바로 들어간다. 도구가 100개라 검색이 주요 진입점이다.
  // 이미 입력 중일 때는 가로채지 않아야 문자로서의 슬래시를 칠 수 있다.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const el = document.activeElement
      const typing =
        el instanceof HTMLInputElement ||
        el instanceof HTMLTextAreaElement ||
        (el instanceof HTMLElement && el.isContentEditable)

      if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault()
        inputRef.current?.focus()
      }
      if (e.key === 'Escape' && el === inputRef.current) {
        inputRef.current?.blur()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/85 backdrop-blur-md">
      <div className="flex h-14 items-center gap-3 px-3 sm:px-5">
        <Brand />

        <div className="relative min-w-0 flex-1 sm:max-w-lg">
          <SearchIcon className="pointer-events-none absolute start-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
            aria-keyshortcuts="/"
            className="h-9 w-full rounded-md border border-line bg-canvas ps-8 pe-16 text-sm text-ink placeholder:text-faint focus:border-accent focus:bg-surface focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              aria-label={t.searchClear}
              className="absolute end-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-faint transition-colors hover:text-ink"
            >
              <CloseIcon className="h-3.5 w-3.5" />
            </button>
          ) : (
            <kbd className="pointer-events-none absolute end-2 top-1/2 hidden -translate-y-1/2 rounded border border-line px-1.5 py-0.5 font-mono text-2xs text-faint sm:block">
              /
            </kbd>
          )}
        </div>

        <div className="ms-auto flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === 'dark' ? t.themeLight : t.themeDark}
            title={theme === 'dark' ? t.themeLight : t.themeDark}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface text-muted transition-colors hover:bg-canvas hover:text-ink"
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <LanguageMenu />
        </div>
      </div>
    </header>
  )
}

function Brand() {
  const { t } = useI18n()
  return (
    <div className="flex shrink-0 items-center gap-2.5">
      <Mark />
      <div className="hidden leading-tight lg:block">
        <div className="text-sm font-semibold tracking-tight text-ink">Prompt 100</div>
        <div className="text-2xs text-faint">{t.tagline}</div>
      </div>
    </div>
  )
}

/**
 * 로고는 카테고리 6색을 한 자리에 모은 2x3 픽셀 격자다.
 * 사이드바 카테고리 색과 같은 변수를 쓰기 때문에 팔레트를 바꾸면 로고도 따라 바뀐다.
 */
function Mark() {
  const cells = ['--cat-text', '--cat-image', '--cat-video', '--cat-audio', '--cat-code', '--cat-agent']
  return (
    <div
      className="grid h-7 w-7 shrink-0 grid-cols-2 gap-px overflow-hidden rounded-md"
      aria-label="Prompt 100"
      role="img"
    >
      {cells.map((v) => (
        <span key={v} style={{ backgroundColor: `rgb(var(${v}))` }} />
      ))}
    </div>
  )
}
