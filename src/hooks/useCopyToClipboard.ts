import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * 클립보드 복사와 복사됨 상태를 함께 관리한다.
 * navigator.clipboard 는 보안 컨텍스트(HTTPS 또는 localhost)에서만 동작하므로
 * 실패하면 임시 textarea 를 이용한 방식으로 한 번 더 시도한다.
 */
export function useCopyToClipboard(resetAfterMs = 1600) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  const copy = useCallback(
    async (text: string, key: string) => {
      const ok = await writeToClipboard(text)
      if (!ok) return false

      setCopiedKey(key)
      if (timer.current) window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopiedKey(null), resetAfterMs)
      return true
    },
    [resetAfterMs],
  )

  return { copy, copiedKey }
}

async function writeToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // 아래 폴백으로 넘어간다.
  }

  try {
    const el = document.createElement('textarea')
    el.value = text
    el.setAttribute('readonly', '')
    el.style.position = 'fixed'
    el.style.top = '-1000px'
    document.body.appendChild(el)
    el.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(el)
    return ok
  } catch {
    return false
  }
}
