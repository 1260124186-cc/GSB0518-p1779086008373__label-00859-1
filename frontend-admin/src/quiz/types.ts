export type QuestionType = 'single' | 'multiple' | 'judge' | 'code-fill'

export interface QuizQuestion {
  id: string
  type: QuestionType
  question: string
  options?: string[]
  answer: string | string[]
  codeMatchMode?: 'exact' | 'contains'
  explanation: string
  knowledgePath: string
  knowledgeLabel: string
  points: number
}

export interface SectionQuiz {
  sectionKey: string
  sectionTitle: string
  questions: QuizQuestion[]
}

export interface QuizResult {
  sectionKey: string
  score: number
  totalPoints: number
  percentage: number
  mastered: boolean
  wrongAnswers: WrongAnswer[]
  completedAt: number
}

export interface WrongAnswer {
  question: QuizQuestion
  userAnswer: string | string[]
}
