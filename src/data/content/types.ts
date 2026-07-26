/**
 * 프롬프트는 언제나 세 조각으로 쪼개서 보여준다.
 * 역할 부여, 컨텍스트, 출력 형식이 이 서비스의 핵심 구조다.
 */
export interface PromptTemplate {
  title: string
  role: string
  context: string
  format: string
}

export interface ToolCopy {
  tagline: string
  description: string
  strengths: string[]
  tips: string[]
  prompt: PromptTemplate
}

/** 키는 tools.ts 의 Tool.id 와 1:1로 대응한다. */
export type ContentDict = Record<string, ToolCopy>
