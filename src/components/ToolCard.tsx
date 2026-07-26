import { CATEGORIES } from '@/data/categories'
import type { Tool } from '@/data/tools'
import { useI18n } from '@/i18n/I18nProvider'
import { StarIcon } from './Icons'

interface Props {
  tool: Tool
  selected: boolean
  favorite: boolean
  onSelect: (id: string) => void
  onToggleFavorite: (id: string) => void
}

const COLOR_BY_CATEGORY = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.colorVar]))

export function ToolCard({ tool, selected, favorite, onSelect, onToggleFavorite }: Props) {
  const { t, copy: copyOf } = useI18n()
  const copy = copyOf(tool.id)
  const color = `rgb(var(${COLOR_BY_CATEGORY[tool.category]}))`
  const pricingLabel = { free: t.free, freemium: t.freemium, paid: t.paid }[tool.pricing]

  return (
    // 카드 전체를 버튼으로 만들면 즐겨찾기 버튼을 그 안에 넣을 수 없다.
    // 바깥은 div로 두고 카드 본문만 버튼으로 만들어 중첩을 피한다.
    <div
      className={`group relative flex h-full flex-col rounded-lg border bg-surface transition-all ${
        selected ? 'border-accent shadow-panel' : 'border-line hover:border-faint hover:shadow-panel'
      }`}
    >
      <span
        className="absolute inset-y-4 start-0 w-0.5 rounded-full opacity-0 transition-opacity group-hover:opacity-100"
        style={{ backgroundColor: color, opacity: selected ? 1 : undefined }}
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={() => onSelect(tool.id)}
        aria-pressed={selected}
        className="flex h-full flex-col p-4 pe-11 text-start"
      >
        <span className="block min-w-0">
          <span className="block truncate text-base font-semibold tracking-tight text-ink">
            {tool.name}
          </span>
          <span className="mt-0.5 block truncate text-2xs text-faint">{tool.maker}</span>
        </span>

        <span className="mt-3 line-clamp-3 text-sm text-muted">{copy.tagline}</span>

        <span className="mt-auto flex flex-wrap items-center gap-1 pt-3">
          <span
            className="rounded border px-1.5 py-0.5 text-2xs font-medium"
            style={{ borderColor: color, color }}
          >
            {pricingLabel}
          </span>
          {tool.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="rounded bg-canvas px-1.5 py-0.5 font-mono text-2xs text-faint">
              {tag}
            </span>
          ))}
        </span>
      </button>

      <button
        type="button"
        onClick={() => onToggleFavorite(tool.id)}
        aria-pressed={favorite}
        aria-label={favorite ? t.favoriteRemove : t.favoriteAdd}
        title={favorite ? t.favoriteRemove : t.favoriteAdd}
        className={`absolute end-2 top-2 flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
          favorite ? 'text-accent' : 'text-faint hover:bg-canvas hover:text-muted'
        }`}
      >
        <StarIcon filled={favorite} />
      </button>
    </div>
  )
}
