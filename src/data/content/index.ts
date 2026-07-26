import type { Locale } from '@/i18n/locales'
import type { ContentDict, ToolCopy } from './types'
import { en } from './en'

export type { ToolCopy, PromptTemplate } from './types'

/**
 * 도구 상세 콘텐츠가 완전히 번역된 언어 목록.
 * UI는 16개 언어를 지원하지만 상세 콘텐츠는 이 4개만 갖춘다.
 * 나머지 언어는 영어로 폴백하고 사용자에게 그 사실을 안내한다.
 */
export const FULL_CONTENT_LOCALES: Locale[] = ['en', 'ko', 'ja', 'zh-CN']

export function hasFullContent(locale: Locale): boolean {
  return FULL_CONTENT_LOCALES.includes(locale)
}

/**
 * 영어 사전만 정적으로 묶고 나머지는 동적으로 불러온다.
 * 100개 도구 x 4개 언어를 전부 초기 번들에 넣으면 첫 로드가 무거워지는데,
 * 실제로 한 사용자가 보는 언어는 하나뿐이라 낭비가 크다.
 * 영어는 폴백 기준이라 항상 필요하므로 정적으로 유지한다.
 */
const LOADERS: Partial<Record<Locale, () => Promise<{ default: ContentDict }>>> = {
  ko: () => import('./ko').then((m) => ({ default: m.ko })),
  ja: () => import('./ja').then((m) => ({ default: m.ja })),
  'zh-CN': () => import('./zh-CN').then((m) => ({ default: m.zhCN })),
}

const cache = new Map<Locale, ContentDict>([['en', en]])

export function getLoaded(locale: Locale): ContentDict | undefined {
  return cache.get(locale)
}

export async function loadContent(locale: Locale): Promise<ContentDict> {
  const cached = cache.get(locale)
  if (cached) return cached

  const loader = LOADERS[locale]
  if (!loader) return en

  try {
    const mod = await loader()
    cache.set(locale, mod.default)
    return mod.default
  } catch {
    // 청크 로드에 실패해도 영어로 계속 읽을 수 있어야 한다.
    return en
  }
}

/** 사전이 아직 없거나 항목이 비어 있으면 영어로 떨어뜨린다. */
export function pickCopy(dict: ContentDict | undefined, toolId: string): ToolCopy {
  return dict?.[toolId] ?? en[toolId]
}

export { en as enContent }
