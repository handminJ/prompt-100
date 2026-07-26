import { TOOLS, type Pricing, type Tool } from '@/data/tools'
import type { CategoryId } from '@/data/categories'
import type { ToolCopy } from '@/data/content'

export interface Filters {
  category: CategoryId | 'all'
  pricing: Pricing | 'any'
  onlyFavorites: boolean
  query: string
}

export const EMPTY_FILTERS: Filters = {
  category: 'all',
  pricing: 'any',
  onlyFavorites: false,
  query: '',
}

export function isFiltered(f: Filters): boolean {
  return (
    f.category !== 'all' || f.pricing !== 'any' || f.onlyFavorites || f.query.trim().length > 0
  )
}

/**
 * 도구 하나에 대한 검색 인덱스를 만든다.
 * 제품명과 영문 태그는 언어와 무관하게 항상 포함하고,
 * 현재 언어의 설명 텍스트를 덧붙여 자국어 검색어도 잡히게 한다.
 */
function haystack(tool: Tool, copy: ToolCopy): string {
  return [
    tool.name,
    tool.maker,
    tool.tags.join(' '),
    copy.tagline,
    copy.description,
    copy.strengths.join(' '),
  ]
    .join(' ')
    .toLowerCase()
}

export function filterTools(
  filters: Filters,
  copyOf: (toolId: string) => ToolCopy,
  favorites: Set<string>,
): Tool[] {
  const query = filters.query.trim().toLowerCase()
  // 공백으로 나눈 모든 조각이 포함되어야 한다. 순서와 무관한 AND 검색이다.
  const terms = query ? query.split(/\s+/) : []

  return TOOLS.filter((tool) => {
    if (filters.category !== 'all' && tool.category !== filters.category) return false
    if (filters.pricing !== 'any' && tool.pricing !== filters.pricing) return false
    if (filters.onlyFavorites && !favorites.has(tool.id)) return false
    if (terms.length === 0) return true

    const text = haystack(tool, copyOf(tool.id))
    return terms.every((term) => text.includes(term))
  })
}

export function countByCategory(): Record<CategoryId | 'all', number> {
  const counts = {
    all: TOOLS.length,
    text: 0,
    image: 0,
    video: 0,
    audio: 0,
    code: 0,
    agent: 0,
  } as Record<CategoryId | 'all', number>

  for (const tool of TOOLS) counts[tool.category] += 1
  return counts
}
