import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { QuizResult } from '../quiz/types'

export const useQuizStore = defineStore('quiz', () => {
  const results = ref<Record<string, QuizResult>>({})

  function loadFromStorage() {
    try {
      const saved = localStorage.getItem('quiz-results')
      if (saved) {
        results.value = JSON.parse(saved)
      }
    } catch {
      results.value = {}
    }
  }

  function saveResult(result: QuizResult) {
    results.value[result.sectionKey] = result
    localStorage.setItem('quiz-results', JSON.stringify(results.value))
  }

  function isMastered(sectionKey: string): boolean {
    return results.value[sectionKey]?.mastered ?? false
  }

  function getScore(sectionKey: string): number {
    return results.value[sectionKey]?.percentage ?? -1
  }

  function getResult(sectionKey: string): QuizResult | undefined {
    return results.value[sectionKey]
  }

  loadFromStorage()

  return { results, saveResult, isMastered, getScore, getResult }
})
