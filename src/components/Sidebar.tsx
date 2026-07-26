import { CATEGORIES, type CategoryId } from '@/data/categories'
import type { Pricing } from '@/data/tools'
import { useI18n } from '@/i18n/I18nProvider'
import { countByCategory } from '@/lib/search'
import { StarIcon } from './Icons'

interface Props {
  category: CategoryId | 'all'
  pricing: Pricing | 'any'
  onlyFavorites: boolean
  favoriteCount: number
  onCategory: (next: CategoryId | 'all') => void
  onPricing: (next: Pricing | 'any') => void
  onToggleFavorites: () => void
}

const counts = countByCategory()

export function Sidebar({
  category: active,
  pricing,
  onlyFavorites,
  favoriteCount,
  onCategory,
  onPricing,
  onToggleFavorites,
}: Props) {
  const { t, category } = useI18n()

  const pricingOptions: { id: Pricing | 'any'; label: string }[] = [
    { id: 'any', label: t.pricingAny },
    { id: 'free', label: t.free },
    { id: 'freemium', label: t.freemium },
    { id: 'paid', label: t.paid },
  ]

  return (
    <>
      {/* 데스크톱: 좌측 고정 패널 */}
      <nav
        aria-label={t.categories}
        className="hidden w-56 shrink-0 border-e border-line bg-surface md:block lg:w-60"
      >
        <div className="sticky top-14 max-h-[calc(100vh-3.5rem)] overflow-y-auto p-3">
          <div className="prop-label px-2 pb-2">{t.categories}</div>

          <Row
            label={t.allTools}
            count={counts.all}
            selected={active === 'all'}
            onClick={() => onCategory('all')}
          />

          <div className="my-2 divider" />

          {CATEGORIES.map((c) => (
            <Row
              key={c.id}
              label={category(c.id).name}
              hint={category(c.id).purpose}
              count={counts[c.id]}
              color={c.colorVar}
              selected={active === c.id}
              onClick={() => onCategory(c.id)}
            />
          ))}

          <div className="my-3 divider" />

          <button
            type="button"
            onClick={onToggleFavorites}
            aria-pressed={onlyFavorites}
            className={`flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-start transition-colors ${
              onlyFavorites ? 'bg-accent-soft' : 'hover:bg-canvas'
            }`}
          >
            <StarIcon
              className={`h-4 w-4 shrink-0 ${onlyFavorites ? 'text-accent' : 'text-faint'}`}
              filled={onlyFavorites}
            />
            <span className={`flex-1 truncate text-sm ${onlyFavorites ? 'font-semibold text-ink' : 'text-ink'}`}>
              {t.favorites}
            </span>
            <span className="shrink-0 font-mono text-2xs text-faint">{favoriteCount}</span>
          </button>

          <div className="my-3 divider" />

          <div className="prop-label px-2 pb-2">{t.pricing}</div>
          <div className="flex flex-wrap gap-1 px-1">
            {pricingOptions.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onPricing(p.id)}
                aria-pressed={pricing === p.id}
                className={`rounded border px-2 py-1 text-2xs font-medium transition-colors ${
                  pricing === p.id
                    ? 'border-accent bg-accent-soft text-ink'
                    : 'border-line text-muted hover:bg-canvas'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* 모바일: 가로 스크롤 칩 */}
      <div className="border-b border-line bg-surface md:hidden">
        <div
          className="flex gap-1.5 overflow-x-auto px-3 py-2.5"
          style={{ scrollbarWidth: 'none' }}
          role="tablist"
          aria-label={t.categories}
        >
          <Chip
            label={t.allTools}
            count={counts.all}
            selected={active === 'all' && !onlyFavorites}
            onClick={() => onCategory('all')}
          />
          <Chip
            label={t.favorites}
            count={favoriteCount}
            selected={onlyFavorites}
            onClick={onToggleFavorites}
            star
          />
          {CATEGORIES.map((c) => (
            <Chip
              key={c.id}
              label={category(c.id).name}
              count={counts[c.id]}
              color={c.colorVar}
              selected={active === c.id}
              onClick={() => onCategory(c.id)}
            />
          ))}
        </div>
      </div>
    </>
  )
}

interface RowProps {
  label: string
  hint?: string
  count: number
  color?: string
  selected: boolean
  onClick: () => void
}

function Row({ label, hint, count, color, selected, onClick }: RowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={selected ? 'true' : undefined}
      className={`group flex w-full items-start gap-2.5 rounded-md px-2 py-2 text-start transition-colors ${
        selected ? 'bg-accent-soft' : 'hover:bg-canvas'
      }`}
    >
      <span
        className="mt-1.5 h-2 w-2 shrink-0 rounded-sm"
        style={{ backgroundColor: color ? `rgb(var(${color}))` : 'rgb(var(--c-faint))' }}
        aria-hidden="true"
      />
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className={`truncate text-sm ${selected ? 'font-semibold text-ink' : 'text-ink'}`}>
            {label}
          </span>
          <span className="ms-auto shrink-0 font-mono text-2xs text-faint">{count}</span>
        </span>
        {hint && <span className="mt-0.5 block truncate text-2xs text-faint">{hint}</span>}
      </span>
    </button>
  )
}

function Chip({
  label,
  count,
  color,
  selected,
  onClick,
  star,
}: Omit<RowProps, 'hint'> & { star?: boolean }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      onClick={onClick}
      className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-sm transition-colors ${
        selected
          ? 'border-accent bg-accent-soft font-semibold text-ink'
          : 'border-line bg-surface text-muted'
      }`}
    >
      {star && <StarIcon className="h-3 w-3" filled={selected} />}
      {color && (
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: `rgb(var(${color}))` }}
          aria-hidden="true"
        />
      )}
      {label}
      <span className="font-mono text-2xs text-faint">{count}</span>
    </button>
  )
}
