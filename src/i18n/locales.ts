export type Locale =
  | 'ko'
  | 'en'
  | 'ja'
  | 'zh-CN'
  | 'zh-TW'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt-BR'
  | 'it'
  | 'ru'
  | 'hi'
  | 'ar'
  | 'id'
  | 'vi'
  | 'th'

export interface LocaleMeta {
  code: Locale
  /** 해당 언어 사용자가 자기 언어로 읽는 이름 */
  native: string
  /** 언어 선택기에서 보조로 노출할 영문 이름 */
  english: string
  dir: 'ltr' | 'rtl'
}

export const LOCALES: LocaleMeta[] = [
  { code: 'ko', native: '한국어', english: 'Korean', dir: 'ltr' },
  { code: 'en', native: 'English', english: 'English', dir: 'ltr' },
  { code: 'ja', native: '日本語', english: 'Japanese', dir: 'ltr' },
  { code: 'zh-CN', native: '简体中文', english: 'Chinese (Simplified)', dir: 'ltr' },
  { code: 'zh-TW', native: '繁體中文', english: 'Chinese (Traditional)', dir: 'ltr' },
  { code: 'es', native: 'Español', english: 'Spanish', dir: 'ltr' },
  { code: 'fr', native: 'Français', english: 'French', dir: 'ltr' },
  { code: 'de', native: 'Deutsch', english: 'German', dir: 'ltr' },
  { code: 'pt-BR', native: 'Português', english: 'Portuguese', dir: 'ltr' },
  { code: 'it', native: 'Italiano', english: 'Italian', dir: 'ltr' },
  { code: 'ru', native: 'Русский', english: 'Russian', dir: 'ltr' },
  { code: 'hi', native: 'हिन्दी', english: 'Hindi', dir: 'ltr' },
  { code: 'ar', native: 'العربية', english: 'Arabic', dir: 'rtl' },
  { code: 'id', native: 'Bahasa Indonesia', english: 'Indonesian', dir: 'ltr' },
  { code: 'vi', native: 'Tiếng Việt', english: 'Vietnamese', dir: 'ltr' },
  { code: 'th', native: 'ไทย', english: 'Thai', dir: 'ltr' },
]

export const DEFAULT_LOCALE: Locale = 'en'
const STORAGE_KEY = 'p100.locale'

const SUPPORTED = new Set<string>(LOCALES.map((l) => l.code))

/**
 * navigator 언어 태그 하나를 지원 로케일로 매핑한다.
 * 브라우저는 zh-Hans-CN, pt-PT, en-GB 처럼 다양한 형태를 넘기므로
 * 1) 완전 일치, 2) 스크립트 기반 중국어 판별, 3) 기본 언어 코드 순으로 좁힌다.
 */
function matchOne(tag: string): Locale | null {
  const t = tag.trim()
  if (!t) return null
  if (SUPPORTED.has(t)) return t as Locale

  const lower = t.toLowerCase()
  const base = lower.split('-')[0]

  if (base === 'zh') {
    // 번체를 쓰는 지역과 Hant 스크립트를 먼저 걸러낸다.
    if (/hant|tw|hk|mo/.test(lower)) return 'zh-TW'
    return 'zh-CN'
  }
  if (base === 'pt') return 'pt-BR'
  if (base === 'in') return 'id' // 구형 브라우저가 인도네시아어를 in 으로 보낸다
  if (base === 'iw') return 'hi' // 잘못된 태그 방어용은 아니지만 안전하게 무시되도록

  if (SUPPORTED.has(base)) return base as Locale
  return null
}

/** 저장값 우선, 없으면 브라우저 언어 순으로 초기 로케일을 정한다. */
export function detectLocale(): Locale {
  if (typeof window === 'undefined') return DEFAULT_LOCALE

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved && SUPPORTED.has(saved)) return saved as Locale
  } catch {
    // 사생활 보호 모드에서 localStorage 접근이 막힐 수 있다. 무시하고 진행한다.
  }

  const tags = navigator.languages?.length ? navigator.languages : [navigator.language]
  for (const tag of tags) {
    const hit = matchOne(tag)
    if (hit) return hit
  }
  return DEFAULT_LOCALE
}

export function persistLocale(locale: Locale): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    // 저장에 실패해도 현재 세션 동작에는 영향이 없다.
  }
}

export function localeMeta(locale: Locale): LocaleMeta {
  return LOCALES.find((l) => l.code === locale) ?? LOCALES[1]
}
