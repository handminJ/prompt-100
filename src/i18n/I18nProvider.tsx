import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getLoaded, loadContent, pickCopy } from '@/data/content'
import type { ContentDict, ToolCopy } from '@/data/content/types'
import { DEFAULT_LOCALE, detectLocale, localeMeta, persistLocale, type Locale } from './locales'
import { UI, type UIStrings } from './ui'
import { CATEGORY_TEXT } from '@/data/categories'
import type { CategoryId } from '@/data/categories'

interface I18nValue {
  locale: Locale
  setLocale: (next: Locale) => void
  t: UIStrings
  /** {n} 같은 자리표시자를 치환해서 돌려준다. */
  format: (template: string, vars: Record<string, string | number>) => string
  category: (id: CategoryId) => { name: string; purpose: string }
  /** 현재 언어의 도구 상세 콘텐츠. 없으면 영어로 폴백한다. */
  copy: (toolId: string) => ToolCopy
  dir: 'ltr' | 'rtl'
}

const I18nContext = createContext<I18nValue | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE)
  const [dict, setDict] = useState<ContentDict | undefined>(() => getLoaded(DEFAULT_LOCALE))

  // 첫 렌더 이후에 감지한다. 서버 렌더링이나 하이드레이션 불일치를 피하기 위한 순서다.
  useEffect(() => {
    setLocaleState(detectLocale())
  }, [])

  const dir = localeMeta(locale).dir

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = dir
  }, [locale, dir])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    persistLocale(next)
  }, [])

  // 언어가 바뀌면 해당 언어의 콘텐츠 청크를 가져온다.
  // 도착 전까지는 이전 사전이나 영어가 그대로 쓰이므로 화면이 비지 않는다.
  useEffect(() => {
    let cancelled = false
    const loaded = getLoaded(locale)
    if (loaded) {
      setDict(loaded)
      return
    }
    void loadContent(locale).then((next) => {
      if (!cancelled) setDict(next)
    })
    return () => {
      cancelled = true
    }
  }, [locale])

  const value = useMemo<I18nValue>(() => {
    const t = UI[locale]
    return {
      locale,
      setLocale,
      t,
      dir,
      format: (template, vars) =>
        template.replace(/\{(\w+)\}/g, (match, key: string) =>
          key in vars ? String(vars[key]) : match,
        ),
      category: (id) => CATEGORY_TEXT[locale][id],
      copy: (toolId) => pickCopy(dict, toolId),
    }
  }, [locale, setLocale, dir, dict])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider')
  return ctx
}
