import { useCallback, useEffect, useMemo, useState } from 'react'
import { Header } from '@/components/Header'
import { Sidebar } from '@/components/Sidebar'
import { ToolCard } from '@/components/ToolCard'
import { Inspector } from '@/components/Inspector'
import { CheatSheet } from '@/components/CheatSheet'
import { useI18n } from '@/i18n/I18nProvider'
import { useFavorites } from '@/hooks/useFavorites'
import { useHashRoute } from '@/hooks/useHashRoute'
import { TOOL_BY_ID, type Pricing } from '@/data/tools'
import { DATA_VERIFIED_AT, formatVerifiedAt } from '@/data/meta'
import { EMPTY_FILTERS, filterTools, isFiltered, type Filters } from '@/lib/search'
import type { CategoryId } from '@/data/categories'

export default function App() {
  const { locale, t, format, category, copy } = useI18n()
  const favorites = useFavorites()
  const { toolId, select, linkTo } = useHashRoute()

  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS)

  const patch = useCallback((next: Partial<Filters>) => {
    setFilters((prev) => ({ ...prev, ...next }))
  }, [])

  const tools = useMemo(
    () => filterTools(filters, copy, favorites.ids),
    [filters, copy, favorites.ids],
  )

  const selected = toolId ? (TOOL_BY_ID.get(toolId) ?? null) : null

  // 주소에 없는 도구 id가 들어오면 조용히 정리한다.
  useEffect(() => {
    if (toolId && !TOOL_BY_ID.has(toolId)) select(null)
  }, [toolId, select])

  const heading = filters.onlyFavorites
    ? t.favorites
    : filters.category === 'all'
      ? t.allTools
      : category(filters.category).name

  const subheading = filters.onlyFavorites
    ? t.favoritesEmpty
    : filters.category === 'all'
      ? t.tagline
      : category(filters.category).purpose

  return (
    <div className="min-h-screen bg-canvas">
      <a
        href="#tools"
        className="sr-only focus:not-sr-only focus:absolute focus:start-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:text-on-accent"
      >
        {t.skipToContent}
      </a>

      <Header query={filters.query} onQueryChange={(query) => patch({ query })} />

      {/* 최대 너비 제한을 두지 않는다. 넓은 화면에서는 카드 열이 늘어나 여백 대신 정보가 들어간다. */}
      <div className="flex w-full flex-col md:flex-row">
        <Sidebar
          category={filters.category}
          pricing={filters.pricing}
          onlyFavorites={filters.onlyFavorites}
          favoriteCount={favorites.count}
          onCategory={(next: CategoryId | 'all') => patch({ category: next, onlyFavorites: false })}
          onPricing={(next: Pricing | 'any') => patch({ pricing: next })}
          onToggleFavorites={() => patch({ onlyFavorites: !filters.onlyFavorites })}
        />

        <main id="tools" className="min-w-0 flex-1 px-4 py-6 sm:px-5">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <h1 className="text-2xl font-semibold tracking-tight text-ink">{heading}</h1>
              <p className="mt-1 text-sm text-muted">{subheading}</p>
              <p className="mt-2 font-mono text-2xs text-faint">
                {format(t.toolCount, { n: tools.length })}
              </p>
            </div>

            {isFiltered(filters) && (
              <button
                type="button"
                onClick={() => setFilters(EMPTY_FILTERS)}
                className="rounded-md border border-line px-2.5 py-1.5 text-2xs font-medium text-muted transition-colors hover:bg-surface hover:text-ink"
              >
                {t.resetFilters}
              </button>
            )}
          </div>

          <CheatSheet />

          {tools.length === 0 ? (
            <div className="dot-grid flex flex-col items-center justify-center rounded-lg border border-dashed border-line px-6 py-20 text-center">
              <p className="text-sm font-semibold text-ink">
                {filters.onlyFavorites ? t.favorites : t.emptyTitle}
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-muted">
                {filters.onlyFavorites ? t.favoritesEmpty : t.emptyBody}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 3xl:grid-cols-5">
              {tools.map((tool) => (
                <ToolCard
                  key={tool.id}
                  tool={tool}
                  selected={toolId === tool.id}
                  favorite={favorites.has(tool.id)}
                  onSelect={select}
                  onToggleFavorite={favorites.toggle}
                />
              ))}
            </div>
          )}

          <footer className="mt-10 border-t border-line pt-5 text-2xs leading-relaxed text-faint">
            <p>
              {t.footerNote}{' '}
              {/* 기준 시점을 문구 옆에 붙여 목록의 신선도를 사용자가 스스로 판단하게 한다. */}
              <time dateTime={DATA_VERIFIED_AT.slice(0, 7)} className="text-muted">
                {format(t.footerAsOf, { date: formatVerifiedAt(locale) })}
              </time>
            </p>
            <p className="mt-1.5">Prompt 100</p>
          </footer>
        </main>

        <Inspector
          tool={selected}
          favorite={selected ? favorites.has(selected.id) : false}
          shareUrl={selected ? linkTo(selected.id) : ''}
          onToggleFavorite={favorites.toggle}
          onClose={() => select(null)}
        />
      </div>
    </div>
  )
}
