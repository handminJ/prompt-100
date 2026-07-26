import { useCallback, useEffect, useState } from 'react'

const PREFIX = '#/tool/'

function parse(): string | null {
  if (typeof window === 'undefined') return null
  const hash = window.location.hash
  if (!hash.startsWith(PREFIX)) return null
  const id = decodeURIComponent(hash.slice(PREFIX.length)).trim()
  return id || null
}

/**
 * 선택된 도구를 주소창의 해시에 반영한다.
 * 해시를 쓰는 이유는 정적 호스팅에서 서버 리라이트 설정 없이도
 * 새로고침과 링크 공유가 그대로 동작하기 때문이다.
 */
export function useHashRoute() {
  const [toolId, setToolId] = useState<string | null>(null)

  // 첫 진입 시 주소에 담긴 도구를 복원하고, 뒤로 가기에도 반응한다.
  useEffect(() => {
    const sync = () => setToolId(parse())
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  const select = useCallback((id: string | null) => {
    setToolId(id)
    const next = id ? `${PREFIX}${encodeURIComponent(id)}` : ' '
    // 히스토리를 더럽히지 않도록 push 대신 replace를 쓴다.
    // 목록을 훑는 동안 뒤로 가기가 카드 선택 기록으로 가득 차는 것을 막는다.
    if (id) {
      window.history.replaceState(null, '', next)
    } else {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
  }, [])

  const linkTo = useCallback((id: string) => {
    const { origin, pathname, search } = window.location
    return `${origin}${pathname}${search}${PREFIX}${encodeURIComponent(id)}`
  }, [])

  return { toolId, select, linkTo }
}
