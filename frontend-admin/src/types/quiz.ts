export type QuestionType = 'single' | 'multiple' | 'judge' | 'code-fill'

export interface QuestionOption {
  label: string
  value: string
}

export interface Question {
  id: number
  type: QuestionType
  content: string
  options?: QuestionOption[]
  answer: string | string[]
  matchMode?: 'exact' | 'includes'
  explanation: string
  knowledgePath: string
  score: number
}

export interface QuizSection {
  sectionKey: string
  sectionTitle: string
  questions: Question[]
  passingScore: number
}

export interface QuizResult {
  sectionKey: string
  score: number
  totalScore: number
  passed: boolean
  wrongAnswers: WrongAnswer[]
  timestamp: number
}

export interface WrongAnswer {
  questionId: number
  userAnswer: string | string[]
  correctAnswer: string | string[]
  question: Question
}

export interface QuizProgress {
  [sectionKey: string]: {
    mastered: boolean
    bestScore: number
    attempts: number
    lastAttempt: number | null
  }
}
