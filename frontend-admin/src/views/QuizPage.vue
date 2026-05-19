<template>
  <div class="quiz-page">
    <div v-if="!quiz" class="loading-state">
      <el-empty description="未找到该章节测验" />
      <el-button type="primary" @click="goBack">返回首页</el-button>
    </div>

    <div v-else-if="!showResult" class="quiz-content">
      <div class="quiz-header">
        <div class="header-left">
          <el-button link @click="goBack">
            <el-icon><ArrowLeft /></el-icon>
            返回
          </el-button>
          <h2>{{ quiz.sectionTitle }} - 章节测验</h2>
        </div>
        <div class="header-right">
          <el-tag :type="progress.mastered ? 'success' : 'info'" size="large">
            {{ progress.mastered ? '已掌握' : '未掌握' }}
          </el-tag>
        </div>
      </div>

      <div class="quiz-meta">
        <span>共 {{ quiz.questions.length }} 题</span>
        <span>满分 {{ totalScore }} 分</span>
        <span>及格线 {{ quiz.passingScore }} 分</span>
      </div>

      <div class="questions-container">
        <div v-for="(question, index) in quiz.questions" :key="question.id" class="question-card">
          <div class="question-header">
            <span class="question-number">第 {{ index + 1 }} 题</span>
            <el-tag size="small" :type="getQuestionTypeTag(question.type)">
              {{ getQuestionTypeLabel(question.type) }}
            </el-tag>
            <span class="question-score">({{ question.score }} 分)</span>
          </div>

          <div class="question-content">
            <p v-html="formatContent(question.content)"></p>
          </div>

          <div class="question-options">
            <template v-if="question.type === 'single' || question.type === 'judge'">
              <el-radio-group v-model="answers[question.id]" class="radio-group">
                <el-radio
                  v-for="option in question.options"
                  :key="option.value"
                  :value="option.value"
                  class="option-item"
                >
                  <span class="option-label">{{ option.value }}.</span>
                  <span>{{ option.label }}</span>
                </el-radio>
              </el-radio-group>
            </template>

            <template v-else-if="question.type === 'multiple'">
              <el-checkbox-group v-model="answers[question.id]" class="checkbox-group">
                <el-checkbox
                  v-for="option in question.options"
                  :key="option.value"
                  :value="option.value"
                  class="option-item"
                >
                  <span class="option-label">{{ option.value }}.</span>
                  <span>{{ option.label }}</span>
                </el-checkbox>
              </el-checkbox-group>
            </template>

            <template v-else-if="question.type === 'code-fill'">
              <el-input
                v-model="answers[question.id]"
                type="textarea"
                :rows="3"
                placeholder="请输入答案..."
                class="code-input"
              />
              <p class="match-hint">
                <el-tag size="small" type="info">
                  匹配模式：{{ question.matchMode === 'includes' ? '包含匹配' : '精确匹配' }}
                </el-tag>
              </p>
            </template>
          </div>
        </div>
      </div>

      <div class="quiz-footer">
        <el-button type="primary" size="large" @click="submitQuiz" :loading="submitting">
          提交测验
        </el-button>
      </div>
    </div>

    <div v-else class="result-content">
      <QuizResult
        :result="quizResult!"
        :section-title="quiz.sectionTitle"
        @retry="resetQuiz"
        @go-back="goBack"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import { getQuizBySectionKey } from '../data/quizData'
import { useQuiz } from '../composables/useQuiz'
import type { QuizSection, QuizResult as QuizResultType } from '../types/quiz'
import QuizResult from '../components/QuizResult.vue'

const route = useRoute()
const router = useRouter()
const { submitQuiz: submitQuizFn, getProgress } = useQuiz()

const quiz = ref<QuizSection | undefined>()
const answers = ref<Record<number, string | string[]>>({})
const showResult = ref(false)
const quizResult = ref<QuizResultType | null>(null)
const submitting = ref(false)

const sectionKey = computed(() => route.params.sectionKey as string)
const progress = computed(() => getProgress(sectionKey.value))
const totalScore = computed(() => quiz.value?.questions.reduce((sum, q) => sum + q.score, 0) || 0)

onMounted(() => {
  quiz.value = getQuizBySectionKey(sectionKey.value)
  if (quiz.value) {
    initAnswers()
  }
})

function initAnswers() {
  if (!quiz.value) return
  const initial: Record<number, string | string[]> = {}
  quiz.value.questions.forEach(q => {
    initial[q.id] = q.type === 'multiple' ? [] : ''
  })
  answers.value = initial
}

function formatContent(content: string): string {
  return content.replace(/\n/g, '<br>')
}

function getQuestionTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    single: '单选题',
    multiple: '多选题',
    judge: '判断题',
    'code-fill': '代码填空'
  }
  return labels[type] || type
}

function getQuestionTypeTag(type: string): string {
  const tags: Record<string, string> = {
    single: 'primary',
    multiple: 'warning',
    judge: 'success',
    'code-fill': 'info'
  }
  return tags[type] || 'info'
}

function submitQuiz() {
  if (!quiz.value) return

  const unanswered = quiz.value.questions.filter(q => {
    const answer = answers.value[q.id]
    return q.type === 'multiple' ? (answer as string[]).length === 0 : !answer
  })

  if (unanswered.length > 0) {
    ElMessageBox.confirm(
      `还有 ${unanswered.length} 道题未作答，确定提交吗？`,
      '提示',
      {
        confirmButtonText: '确定提交',
        cancelButtonText: '继续作答',
        type: 'warning'
      }
    ).then(() => {
      doSubmit()
    }).catch(() => {})
    return
  }

  doSubmit()
}

function doSubmit() {
  if (!quiz.value) return
  submitting.value = true

  setTimeout(() => {
    const answerMap = new Map<number, string | string[]>()
    Object.entries(answers.value).forEach(([id, answer]) => {
      answerMap.set(Number(id), answer)
    })

    quizResult.value = submitQuizFn(sectionKey.value, answerMap)
    showResult.value = true
    submitting.value = false
  }, 500)
}

function resetQuiz() {
  initAnswers()
  showResult.value = false
  quizResult.value = null
}

function goBack() {
  router.push('/')
}
</script>

<style scoped>
.quiz-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e9f2 100%);
  padding: 24px;
}

.loading-state {
  max-width: 600px;
  margin: 100px auto;
  text-align: center;
}

.quiz-content,
.result-content {
  max-width: 900px;
  margin: 0 auto;
}

.quiz-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding: 20px 24px;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-left h2 {
  margin: 0;
  font-size: 22px;
  color: #1a365d;
  font-weight: 700;
}

.quiz-meta {
  display: flex;
  gap: 24px;
  margin-bottom: 24px;
  padding: 16px 24px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.quiz-meta span {
  font-size: 14px;
  color: #4a5568;
  display: flex;
  align-items: center;
  gap: 6px;
}

.quiz-meta span::before {
  content: '•';
  color: #2b6cb0;
  font-weight: bold;
}

.questions-container {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 32px;
}

.question-card {
  background: #ffffff;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  transition: box-shadow 0.3s ease;
}

.question-card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.question-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e2e8f0;
}

.question-number {
  font-size: 16px;
  font-weight: 700;
  color: #1a365d;
}

.question-score {
  font-size: 14px;
  color: #718096;
  margin-left: auto;
}

.question-content {
  margin-bottom: 20px;
}

.question-content p {
  font-size: 16px;
  line-height: 1.8;
  color: #2d3748;
  margin: 0;
  white-space: pre-wrap;
}

.question-options {
  padding-left: 8px;
}

.radio-group,
.checkbox-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.option-item {
  padding: 12px 16px;
  background: #f7fafc;
  border-radius: 10px;
  transition: all 0.2s ease;
  margin: 0;
  width: 100%;
  box-sizing: border-box;
}

.option-item:hover {
  background: #ebf8ff;
}

.option-label {
  font-weight: 600;
  color: #2b6cb0;
  margin-right: 8px;
}

.code-input {
  width: 100%;
}

.code-input :deep(textarea) {
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  font-size: 14px;
  line-height: 1.6;
}

.match-hint {
  margin-top: 8px;
  margin-bottom: 0;
}

.quiz-footer {
  position: sticky;
  bottom: 24px;
  display: flex;
  justify-content: center;
  padding: 16px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.08);
}

.quiz-footer .el-button {
  min-width: 200px;
  height: 48px;
  font-size: 16px;
  font-weight: 600;
}
</style>
