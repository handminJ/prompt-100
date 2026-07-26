/**
 * 수록된 도구의 가격 정책과 기능을 마지막으로 확인한 시점.
 *
 * AI 도구의 요금제는 분기 단위로도 바뀌기 때문에, 목록이 언제 기준인지
 * 밝히지 않으면 사용자가 신선도를 판단할 방법이 없다.
 * 데이터를 훑고 나면 이 값을 함께 올린다.
 *
 * 도구별이 아니라 데이터셋 단위로 두는 이유는, 100개를 한 번에 훑는 방식으로
 * 관리하기 때문이다. 도구마다 날짜를 달면 정확해 보이지만 실제로는
 * 갱신되지 않은 날짜가 섞여 오히려 신뢰를 떨어뜨린다.
 */
export const DATA_VERIFIED_AT = '2026-07-01'

/**
 * 기준 시점을 사용자의 언어로 연월까지만 표기한다.
 * 일 단위는 정확성을 과장하는 셈이라 일부러 생략했다.
 */
export function formatVerifiedAt(locale: string): string {
  const date = new Date(DATA_VERIFIED_AT)
  try {
    return new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long' }).format(date)
  } catch {
    // 런타임이 해당 로케일을 모르면 ISO 연월로 떨어뜨린다.
    return DATA_VERIFIED_AT.slice(0, 7)
  }
}
