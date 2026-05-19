<template>
  <div class="quiz-view">
    <div class="quiz-container" v-if="quiz">
      <div class="quiz-header">
        <div class="quiz-header-left">
          <h2>{{ quiz.sectionTitle }} · 章节测验</h2>
          <span class="quiz-progress-text">{{ currentIndex + 1 }} / {{ quiz.questions.length }}</span>
        </div>
        <el-progress :percentage="progressPercent" :stroke-width="8" :show-text="false" class="quiz-progress" />
      </div>

      <div class="quiz-body" v-if="!submitted">
        <div class="question-card">
          <div class="question-meta">
            <el-tag :type="questionTypeTag" size="small">{{ questionTypeLabel }}</el-tag>
            <span class="question-points">{{ currentQuestion.points }} 分</span>
          </div>
          <h3 class="question-text">{{ currentQuestion.question }}</h3>

          <div class="question-options" v-if="currentQuestion.type === 'single' || currentQuestion.type === 'judge'">
            <div
              v-for="(opt, idx) in currentQuestion.options"
              :key="idx"
              role="button"
              tabindex="0"
              :class="['option-item', { 'is-selected': singleAnswer === opt }]"
              @click="singleAnswer = opt"
              @keydown.enter="singleAnswer = opt"
            >
              <span class="option-letter">{{ String.fromCharCode(65 + idx) }}</span>
              <span class="option-text">{{ opt }}</span>
              <el-icon v-if="singleAnswer === opt" class="option-check"><Check /></el-icon>
            </div>
          </div>

          <div class="question-options" v-if="currentQuestion.type === 'multiple'">
            <div
              v-for="(opt, idx) in currentQuestion.options"
              :key="idx"
              role="button"
              tabindex="0"
              :class="['option-item', { 'is-selected': multipleAnswer.includes(opt) }]"
              @click="toggleMultiple(opt)"
              @keydown.enter="toggleMultiple(opt)"
            >
              <span class="option-letter">{{ String.fromCharCode(65 + idx) }}</span>
              <span class="option-text">{{ opt }}</span>
              <el-icon v-if="multipleAnswer.includes(opt)" class="option-check"><Check /></el-icon>
            </div>
            <p class="multi-hint">（可多选）</p>
          </div>

          <div class="question-code-fill" v-if="currentQuestion.type === 'code-fill'">
            <el-input
              v-model="codeFillAnswer"
              type="textarea"
              :rows="3"
              placeholder="请输入你的答案..."
              class="code-input"
            />
            <p class="match-hint">
              匹配模式：{{ currentQuestion.codeMatchMode === 'exact' ? '精确匹配' : '包含匹配' }}
            </p>
          </div>
        </div>

        <div class="quiz-actions">
          <el-button @click="prevQuestion" :disabled="currentIndex === 0">
            <el-icon><ArrowLeft /></el-icon> 上一题
          </el-button>
          <el-button v-if="currentIndex < quiz.questions.length - 1" type="primary" @click="nextQuestion" :disabled="!canNext">
            下一题 <el-icon><ArrowRight /></el-icon>
          </el-button>
          <el-button v-else type="success" @click="handleSubmit" :disabled="!canSubmit">
            提交测验 <el-icon><Check /></el-icon>
          </el-button>
        </div>
      </div>

      <div class="quiz-result" v-else>
        <div class="result-header">
          <div :class="['score-circle', { 'is-pass': result.percentage >= 60 }]">
            <span class="score-number">{{ result.percentage }}</span>
            <span class="score-unit">分</span>
          </div>
          <h3 :class="['result-title', { 'is-pass': result.percentage >= 60 }]">
            {{ result.percentage >= 60 ? '🎉 恭喜通过！' : '💪 继续加油！' }}
          </h3>
          <p class="result-desc">
            共 {{ quiz.questions.length }} 题，得分 {{ result.score }} / {{ result.totalPoints }}，正确率 {{ result.percentage }}%
          </p>
          <el-tag v-if="result.mastered" type="success" size="large" class="mastered-tag">✅ 已掌握</el-tag>
          <el-tag v-else type="warning" size="large">需达到 60 分才算掌握</el-tag>
        </div>

        <div class="wrong-section" v-if="result.wrongAnswers.length > 0">
          <h4 class="wrong-title">❌ 错题解析（{{ result.wrongAnswers.length }} 题）</h4>
          <div v-for="(wa, idx) in result.wrongAnswers" :key="idx" class="wrong-card">
            <div class="wrong-card-header">
              <el-tag :type="getTypeTag(wa.question.type)" size="small">{{ getTypeLabel(wa.question.type) }}</el-tag>
              <router-link :to="wa.question.knowledgePath" class="knowledge-link">
                📖 {{ wa.question.knowledgeLabel }}
              </router-link>
            </div>
            <p class="wrong-question">{{ wa.question.question }}</p>
            <div class="wrong-answer-row">
              <span class="wrong-label">你的答案：</span>
              <span class="wrong-value">{{ formatAnswer(wa.userAnswer) }}</span>
            </div>
            <div class="wrong-answer-row correct">
              <span class="wrong-label">正确答案：</span>
              <span class="wrong-value">{{ formatAnswer(wa.question.answer) }}</span>
            </div>
            <div class="wrong-explanation">
              <strong>解析：</strong>{{ wa.question.explanation }}
            </div>
            <router-link :to="wa.question.knowledgePath" class="review-link">
              <el-button type="primary" link>🔗 回顾知识点：{{ wa.question.knowledgeLabel }}</el-button>
            </router-link>
          </div>
        </div>

        <div class="all-correct" v-else>
          <p>🎊 全部答对，太棒了！</p>
        </div>

        <div class="result-actions">
          <el-button @click="retry">重新测验</el-button>
          <router-link to="/">
            <el-button type="primary">返回首页</el-button>
          </router-link>
        </div>
      </div>
    </div>

    <div class="quiz-not-found" v-else>
      <el-empty description="未找到该板块的测验">
        <router-link to="/"><el-button type="primary">返回首页</el-button></router-link>
      </el-empty>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getQuizBySection } from '../../quiz/questions'
import { useQuizStore } from '../../stores/quiz'
import type { QuizQuestion, WrongAnswer, QuizResult as QuizResultType } from '../../quiz/types'

const route = useRoute()
const router = useRouter()
const quizStore = useQuizStore()

const sectionKey = computed(() => route.params.section as string)
const quiz = computed(() => getQuizBySection(sectionKey.value))

const currentIndex = ref(0)
const singleAnswer = ref('')
const multipleAnswer = ref<string[]>([])
const codeFillAnswer = ref('')
const submitted = ref(false)
const result = ref<QuizResultType>({
  sectionKey: '',
  score: 0,
  totalPoints: 0,
  percentage: 0,
  mastered: false,
  wrongAnswers: [],
  completedAt: 0
})

const answers = ref<Record<string, string | string[]>>({})

const currentQuestion = computed(() => quiz.value!.questions[currentIndex.value])
const progressPercent = computed(() =>
  quiz.value ? Math.round(((currentIndex.value + 1) / quiz.value.questions.length) * 100) : 0
)

const questionTypeLabel = computed(() => {
  const map: Record<string, string> = { single: '单选题', multiple: '多选题', judge: '判断题', 'code-fill': '代码填空' }
  return map[currentQuestion.value.type] || '未知'
})

const questionTypeTag = computed(() => {
  const map: Record<string, string | undefined> = { single: undefined, multiple: 'warning', judge: 'success', 'code-fill': 'danger' }
  return map[currentQuestion.value.type]
})

const canNext = computed(() => {
  return hasCurrentAnswer()
})

const canSubmit = computed(() => {
  if (!quiz.value) return false
  return quiz.value.questions.every(q => hasAnswer(q))
})

function hasCurrentAnswer(): boolean {
  const q = currentQuestion.value
  if (q.type === 'single' || q.type === 'judge') return !!singleAnswer.value
  if (q.type === 'multiple') return multipleAnswer.value.length > 0
  if (q.type === 'code-fill') return codeFillAnswer.value.trim().length > 0
  return false
}

function hasAnswer(q: QuizQuestion): boolean {
  const a = answers.value[q.id]
  if (q.type === 'multiple') return Array.isArray(a) && a.length > 0
  if (q.type === 'code-fill') return typeof a === 'string' && a.trim().length > 0
  return !!a
}

function syncToStore() {
  if (!currentQuestion.value) return
  const q = currentQuestion.value
  if (q.type === 'single' || q.type === 'judge') {
    answers.value[q.id] = singleAnswer.value
  } else if (q.type === 'multiple') {
    answers.value[q.id] = [...multipleAnswer.value]
  } else if (q.type === 'code-fill') {
    answers.value[q.id] = codeFillAnswer.value
  }
}

function syncFromStore() {
  if (!currentQuestion.value) return
  const q = currentQuestion.value
  const a = answers.value[q.id]
  if (q.type === 'single' || q.type === 'judge') {
    singleAnswer.value = typeof a === 'string' ? a : ''
  } else if (q.type === 'multiple') {
    multipleAnswer.value = Array.isArray(a) ? [...a] : []
  } else if (q.type === 'code-fill') {
    codeFillAnswer.value = typeof a === 'string' ? a : ''
  }
}

function toggleMultiple(opt: string) {
  const idx = multipleAnswer.value.indexOf(opt)
  if (idx >= 0) {
    multipleAnswer.value.splice(idx, 1)
  } else {
    multipleAnswer.value.push(opt)
  }
}

function prevQuestion() {
  syncToStore()
  if (currentIndex.value > 0) {
    currentIndex.value--
    syncFromStore()
  }
}

function nextQuestion() {
  syncToStore()
  if (currentIndex.value < quiz.value!.questions.length - 1) {
    currentIndex.value++
    syncFromStore()
  }
}

function checkAnswer(q: QuizQuestion, userAns: string | string[]): boolean {
  if (q.type === 'multiple') {
    const correct = (q.answer as string[]).sort()
    const user = (userAns as string[]).sort()
    return JSON.stringify(correct) === JSON.stringify(user)
  }
  if (q.type === 'code-fill') {
    const ua = (userAns as string).trim()
    const ca = (q.answer as string).trim()
    return q.codeMatchMode === 'contains' ? ca.includes(ua) : ua === ca
  }
  return userAns === q.answer
}

function handleSubmit() {
  syncToStore()
  if (!quiz.value) return

  let score = 0
  const totalPoints = quiz.value.questions.reduce((s, q) => s + q.points, 0)
  const wrongAnswers: WrongAnswer[] = []

  for (const q of quiz.value.questions) {
    const ua = answers.value[q.id]
    if (checkAnswer(q, ua)) {
      score += q.points
    } else {
      wrongAnswers.push({ question: q, userAnswer: ua })
    }
  }

  const percentage = Math.round((score / totalPoints) * 100)
  const mastered = percentage >= 60

  const r: QuizResultType = {
    sectionKey: sectionKey.value,
    score,
    totalPoints,
    percentage,
    mastered,
    wrongAnswers,
    completedAt: Date.now()
  }

  result.value = r
  submitted.value = true
  quizStore.saveResult(r)
}

function retry() {
  currentIndex.value = 0
  answers.value = {}
  singleAnswer.value = ''
  multipleAnswer.value = []
  codeFillAnswer.value = ''
  submitted.value = false
  result.value = { sectionKey: '', score: 0, totalPoints: 0, percentage: 0, mastered: false, wrongAnswers: [], completedAt: 0 }
}

function formatAnswer(ans: string | string[]): string {
  if (Array.isArray(ans)) return ans.join('、')
  return ans
}

function getTypeLabel(type: string) {
  const map: Record<string, string> = { single: '单选', multiple: '多选', judge: '判断', 'code-fill': '代码填空' }
  return map[type] || type
}

function getTypeTag(type: string): string | undefined {
  const map: Record<string, string | undefined> = { single: undefined, multiple: 'warning', judge: 'success', 'code-fill': 'danger' }
  return map[type]
}

watch(sectionKey, () => {
  retry()
}, { immediate: true })

watch([singleAnswer, multipleAnswer, codeFillAnswer], () => {
  syncToStore()
})
</script>

<style scoped>
.quiz-view {
  max-width: 800px;
  margin: 0 auto;
  padding: 32px 24px;
}

.quiz-container {
  width: 100%;
}

.quiz-header {
  margin-bottom: 32px;
}

.quiz-header-left {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.quiz-header-left h2 {
  margin: 0;
  font-size: 22px;
  color: #1a365d;
  font-weight: 700;
}

.quiz-progress-text {
  color: #718096;
  font-size: 14px;
}

.quiz-progress {
  width: 100%;
}

.question-card {
  background: #ffffff;
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  margin-bottom: 24px;
}

.question-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.question-points {
  color: #718096;
  font-size: 13px;
}

.question-text {
  font-size: 17px;
  color: #2d3748;
  line-height: 1.7;
  margin: 0 0 24px;
  white-space: pre-line;
}

.question-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.option-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.option-item:hover {
  border-color: #90cdf4;
  background: #ebf8ff;
}

.option-item.is-selected {
  border-color: #3182ce;
  background: #ebf8ff;
}

.option-letter {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: #edf2f7;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 14px;
  color: #4a5568;
  flex-shrink: 0;
}

.option-item.is-selected .option-letter {
  background: #3182ce;
  color: #ffffff;
}

.option-text {
  flex: 1;
  font-size: 15px;
  color: #4a5568;
}

.option-check {
  color: #3182ce;
  font-size: 18px;
}

.multi-hint {
  color: #a0aec0;
  font-size: 13px;
  margin: 4px 0 0;
}

.question-code-fill {
  margin-top: 8px;
}

.code-input :deep(.el-textarea__inner) {
  font-family: 'Fira Code', 'Consolas', monospace;
  font-size: 14px;
  border-radius: 12px;
}

.match-hint {
  color: #a0aec0;
  font-size: 13px;
  margin-top: 8px;
}

.quiz-actions {
  display: flex;
  justify-content: space-between;
}

.quiz-result {
  text-align: center;
}

.result-header {
  margin-bottom: 40px;
}

.score-circle {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: #fed7d7;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.score-circle.is-pass {
  background: #c6f6d5;
}

.score-number {
  font-size: 42px;
  font-weight: 800;
  color: #e53e3e;
  line-height: 1;
}

.score-circle.is-pass .score-number {
  color: #38a169;
}

.score-unit {
  font-size: 14px;
  color: #718096;
}

.result-title {
  font-size: 24px;
  color: #e53e3e;
  margin: 0 0 8px;
}

.result-title.is-pass {
  color: #38a169;
}

.result-desc {
  color: #718096;
  font-size: 15px;
  margin: 0 0 16px;
}

.mastered-tag {
  margin-top: 8px;
}

.wrong-section {
  text-align: left;
  margin-bottom: 32px;
}

.wrong-title {
  font-size: 18px;
  color: #2d3748;
  margin: 0 0 20px;
  text-align: left;
}

.wrong-card {
  background: #fff5f5;
  border: 1px solid #fed7d7;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 16px;
}

.wrong-card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.knowledge-link {
  color: #3182ce;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
}

.knowledge-link:hover {
  text-decoration: underline;
}

.wrong-question {
  font-size: 15px;
  color: #2d3748;
  margin: 0 0 12px;
  white-space: pre-line;
}

.wrong-answer-row {
  font-size: 14px;
  margin-bottom: 6px;
}

.wrong-label {
  color: #718096;
}

.wrong-value {
  color: #e53e3e;
  font-weight: 500;
}

.wrong-answer-row.correct .wrong-value {
  color: #38a169;
}

.wrong-explanation {
  font-size: 14px;
  color: #4a5568;
  background: #ffffff;
  border-radius: 8px;
  padding: 12px;
  margin: 12px 0 8px;
  line-height: 1.6;
}

.review-link {
  display: inline-block;
  margin-top: 4px;
}

.all-correct {
  margin: 24px 0;
}

.all-correct p {
  font-size: 18px;
  color: #38a169;
  font-weight: 600;
}

.result-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 24px;
}

.quiz-not-found {
  padding: 80px 24px;
  text-align: center;
}
</style>
