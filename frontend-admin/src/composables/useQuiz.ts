import { useStorage } from '@vueuse/core'
import type { QuizProgress, QuizResult, WrongAnswer, Question } from '../types/quiz'
import { getQuizBySectionKey } from '../data/quizData'

const quizProgress = useStorage<QuizProgress>('quiz-progress', {})

export function useQuiz() {
  function checkAnswer(question: Question, userAnswer: string | string[]): boolean {
    if (question.type === 'multiple') {
      if (!Array.isArray(userAnswer) || !Array.isArray(question.answer)) return false
      const sortedUser = [...userAnswer].sort()
      const sortedCorrect = [...question.answer].sort()
      return sortedUser.length === sortedCorrect.length &&
        sortedUser.every((val, idx) => val === sortedCorrect[idx])
    }

    if (question.type === 'code-fill') {
      const userStr = String(userAnswer).trim()
      const correctStr = String(question.answer).trim()
      if (question.matchMode === 'includes') {
        return userStr.toLowerCase().includes(correctStr.toLowerCase())
      }
      return userStr.toLowerCase() === correctStr.toLowerCase()
    }

    return userAnswer === question.answer
  }

  function submitQuiz(sectionKey: string, answers: Map<number, string | string[]>): QuizResult {
    const quiz = getQuizBySectionKey(sectionKey)
    if (!quiz) throw new Error(`Quiz for section ${sectionKey} not found`)

    let score = 0
    const wrongAnswers: WrongAnswer[] = []
    const totalScore = quiz.questions.reduce((sum, q) => sum + q.score, 0)

    quiz.questions.forEach(question => {
      const userAnswer = answers.get(question.id) ?? (question.type === 'multiple' ? [] : '')
      const isCorrect = checkAnswer(question, userAnswer)

      if (isCorrect) {
        score += question.score
      } else {
        wrongAnswers.push({
          questionId: question.id,
          userAnswer,
          correctAnswer: question.answer,
          question
        })
      }
    })

    const passed = score >= quiz.passingScore
    const result: QuizResult = {
      sectionKey,
      score,
      totalScore,
      passed,
      wrongAnswers,
      timestamp: Date.now()
    }

    updateProgress(sectionKey, score, passed)

    return result
  }

  function updateProgress(sectionKey: string, score: number, passed: boolean): void {
    const current = quizProgress.value[sectionKey] || {
      mastered: false,
      bestScore: 0,
      attempts: 0,
      lastAttempt: null
    }

    quizProgress.value[sectionKey] = {
      mastered: current.mastered || passed,
      bestScore: Math.max(current.bestScore, score),
      attempts: current.attempts + 1,
      lastAttempt: Date.now()
    }
  }

  function getProgress(sectionKey: string) {
    return quizProgress.value[sectionKey] || {
      mastered: false,
      bestScore: 0,
      attempts: 0,
      lastAttempt: null
    }
  }

  function isMastered(sectionKey: string): boolean {
    return getProgress(sectionKey).mastered
  }

  function getAllProgress(): QuizProgress {
    return quizProgress.value
  }

  function resetProgress(sectionKey?: string): void {
    if (sectionKey) {
      delete quizProgress.value[sectionKey]
    } else {
      quizProgress.value = {}
    }
  }

  return {
    checkAnswer,
    submitQuiz,
    getProgress,
    isMastered,
    getAllProgress,
    resetProgress
  }
}
