import { useCallback, useEffect, useState } from 'react'

const KEY = 'p100.favorites'

/** 저장소가 막혀 있거나 값이 깨져 있어도 앱이 죽지 않도록 항상 배열을 돌려준다. */
function read(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : []
  } catch {
    return []
  }
}

/**
 * 즐겨찾기한 도구 id 집합을 localStorage에 유지한다.
 * 서버 렌더링과 하이드레이션 불일치를 피하기 위해 첫 렌더는 빈 값으로 시작하고
 * 마운트 이후에 저장된 값을 읽어온다.
 */
export function useFavorites() {
  const [ids, setIds] = useState<Set<string>>(() => new Set())

  useEffect(() => {
    setIds(new Set(read()))
  }, [])

  const persist = useCallback((next: Set<string>) => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify([...next]))
    } catch {
      // 저장에 실패해도 현재 세션 동작에는 영향을 주지 않는다.
    }
  }, [])

  const toggle = useCallback(
    (id: string) => {
      setIds((prev) => {
        const next = new Set(prev)
        if (next.has(id)) next.delete(id)
        else next.add(id)
        persist(next)
        return next
      })
    },
    [persist],
  )

  const has = useCallback((id: string) => ids.has(id), [ids])

  return { ids, has, toggle, count: ids.size }
}
