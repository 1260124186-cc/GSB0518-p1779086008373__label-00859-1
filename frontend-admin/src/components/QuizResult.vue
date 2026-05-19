<template>
  <div class="quiz-result">
    <div class="result-header">
      <div class="result-icon" :class="result.passed ? 'passed' : 'failed'">
        <el-icon :size="64">
          <component :is="result.passed ? 'CircleCheck' : 'CircleClose'" />
        </el-icon>
      </div>
      <h2 class="result-title">{{ result.passed ? '恭喜通过！' : '继续加油！' }}</h2>
      <p class="result-subtitle">{{ sectionTitle }} - 测验结果</p>
    </div>

    <div class="score-card">
      <div class="score-main">
        <span class="score-value">{{ result.score }}</span>
        <span class="score-total">/ {{ result.totalScore }} 分</span>
      </div>
      <div class="score-bar">
        <div class="score-progress" :style="{ width: scorePercent + '%' }" :class="result.passed ? 'passed' : 'failed'"></div>
      </div>
      <div class="score-meta">
        <span>正确率: {{ scorePercent }}%</span>
        <span>及格线: {{ passingScore }} 分</span>
      </div>
    </div>

    <div class="stats-row">
      <div class="stat-item">
        <span class="stat-icon correct"><el-icon><CircleCheck /></el-icon></span>
        <span class="stat-label">答对</span>
        <span class="stat-value">{{ correctCount }} 题</span>
      </div>
      <div class="stat-item">
        <span class="stat-icon wrong"><el-icon><CircleClose /></el-icon></span>
        <span class="stat-label">答错</span>
        <span class="stat-value">{{ result.wrongAnswers.length }} 题</span>
      </div>
      <div class="stat-item">
        <span class="stat-icon total"><el-icon><Document /></el-icon></span>
        <span class="stat-label">总计</span>
        <span class="stat-value">{{ totalCount }} 题</span>
      </div>
    </div>

    <div v-if="result.wrongAnswers.length > 0" class="wrong-answers-section">
      <div class="section-title">
        <el-icon><Warning /></el-icon>
        <span>错题解析</span>
        <span class="wrong-count">({{ result.wrongAnswers.length }} 题)</span>
      </div>

      <div class="wrong-answers-list">
        <div v-for="wrong in result.wrongAnswers" :key="wrong.questionId" class="wrong-answer-card">
          <div class="wrong-answer-header">
            <span class="wrong-number">第 {{ getQuestionIndex(wrong.questionId) }} 题</span>
            <el-tag size="small" type="danger">答错</el-tag>
            <router-link :to="wrong.question.knowledgePath" class="knowledge-link">
              <el-icon><Link /></el-icon>
              查看知识点
            </router-link>
          </div>

          <div class="wrong-answer-content">
            <p class="question-text">{{ wrong.question.content }}</p>
          </div>

          <div class="answer-comparison">
            <div class="answer-row user-answer">
              <span class="answer-label">你的答案：</span>
              <span class="answer-value">{{ formatAnswer(wrong.userAnswer) }}</span>
            </div>
            <div class="answer-row correct-answer">
              <span class="answer-label">正确答案：</span>
              <span class="answer-value">{{ formatAnswer(wrong.correctAnswer) }}</span>
            </div>
          </div>

          <div class="explanation-box">
            <div class="explanation-label">
              <el-icon><Bulb /></el-icon>
              解析
            </div>
            <p class="explanation-text">{{ wrong.question.explanation }}</p>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="all-correct">
      <el-icon :size="48" color="#67c23a"><Trophy /></el-icon>
      <p>太棒了！全部答对！</p>
    </div>

    <div class="result-actions">
      <el-button size="large" @click="$emit('go-back')">返回首页</el-button>
      <el-button type="primary" size="large" @click="$emit('retry')">再测一次</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { QuizResult } from '../types/quiz'

const props = defineProps<{
  result: QuizResult
  sectionTitle: string
  passingScore?: number
}>()

defineEmits<{
  retry: []
  'go-back': []
}>()

const scorePercent = computed(() => {
  return Math.round((props.result.score / props.result.totalScore) * 100)
})

const totalCount = computed(() => {
  return props.result.wrongAnswers.length + (props.result.totalScore -
    props.result.wrongAnswers.reduce((sum, w) => sum + w.question.score, 0)) /
    (props.result.wrongAnswers[0]?.question.score || 20)
})

const correctCount = computed(() => {
  return Math.round((props.result.score / props.result.totalScore) * totalCount.value)
})

function getQuestionIndex(questionId: number): number {
  return questionId
}

function formatAnswer(answer: string | string[]): string {
  if (Array.isArray(answer)) {
    return answer.length > 0 ? answer.join('、') : '未作答'
  }
  return answer || '未作答'
}
</script>

<style scoped>
.quiz-result {
  max-width: 900px;
  margin: 0 auto;
  padding-bottom: 40px;
}

.result-header {
  text-align: center;
  padding: 40px 24px 32px;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  margin-bottom: 24px;
}

.result-icon {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}

.result-icon.passed {
  background: linear-gradient(135deg, #67c23a 0%, #85ce61 100%);
  color: #ffffff;
}

.result-icon.failed {
  background: linear-gradient(135deg, #f56c6c 0%, #f78989 100%);
  color: #ffffff;
}

.result-title {
  margin: 0 0 8px;
  font-size: 28px;
  font-weight: 700;
  color: #1a365d;
}

.result-subtitle {
  margin: 0;
  font-size: 16px;
  color: #718096;
}

.score-card {
  background: #ffffff;
  border-radius: 16px;
  padding: 32px 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  margin-bottom: 24px;
}

.score-main {
  text-align: center;
  margin-bottom: 24px;
}

.score-value {
  font-size: 64px;
  font-weight: 800;
  color: #1a365d;
  line-height: 1;
}

.score-total {
  font-size: 24px;
  color: #718096;
  margin-left: 8px;
}

.score-bar {
  height: 12px;
  background: #e2e8f0;
  border-radius: 6px;
  overflow: hidden;
  margin-bottom: 16px;
}

.score-progress {
  height: 100%;
  border-radius: 6px;
  transition: width 0.8s ease;
}

.score-progress.passed {
  background: linear-gradient(90deg, #67c23a 0%, #85ce61 100%);
}

.score-progress.failed {
  background: linear-gradient(90deg, #f56c6c 0%, #f78989 100%);
}

.score-meta {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: #4a5568;
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-item {
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  text-align: center;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.stat-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
}

.stat-icon.correct {
  background: #f0f9eb;
  color: #67c23a;
}

.stat-icon.wrong {
  background: #fef0f0;
  color: #f56c6c;
}

.stat-icon.total {
  background: #ecf5ff;
  color: #409eff;
}

.stat-label {
  font-size: 14px;
  color: #718096;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #1a365d;
}

.wrong-answers-section {
  background: #ffffff;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  margin-bottom: 24px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 700;
  color: #1a365d;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e2e8f0;
}

.section-title .el-icon {
  color: #e6a23c;
}

.wrong-count {
  margin-left: auto;
  font-size: 14px;
  font-weight: 500;
  color: #f56c6c;
}

.wrong-answers-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.wrong-answer-card {
  background: #fef0f0;
  border: 1px solid #fbc4c4;
  border-radius: 12px;
  padding: 20px;
}

.wrong-answer-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.wrong-number {
  font-size: 16px;
  font-weight: 700;
  color: #c45656;
}

.knowledge-link {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 4px;
  color: #409eff;
  font-size: 14px;
  text-decoration: none;
  transition: color 0.2s;
}

.knowledge-link:hover {
  color: #66b1ff;
  text-decoration: underline;
}

.question-text {
  font-size: 15px;
  line-height: 1.8;
  color: #2d3748;
  margin: 0 0 16px;
  white-space: pre-wrap;
}

.answer-comparison {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
  padding: 12px;
  background: #ffffff;
  border-radius: 8px;
}

.answer-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
}

.answer-label {
  font-weight: 600;
  flex-shrink: 0;
}

.user-answer .answer-label {
  color: #f56c6c;
}

.user-answer .answer-value {
  color: #c45656;
}

.correct-answer .answer-label {
  color: #67c23a;
}

.correct-answer .answer-value {
  color: #529b2e;
  font-weight: 500;
}

.explanation-box {
  background: #fffbe6;
  border-left: 4px solid #e6a23c;
  padding: 12px 16px;
  border-radius: 4px;
}

.explanation-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 700;
  color: #b88230;
  margin-bottom: 8px;
}

.explanation-text {
  font-size: 14px;
  line-height: 1.7;
  color: #5a4d2b;
  margin: 0;
}

.all-correct {
  background: #f0f9eb;
  border: 2px dashed #67c23a;
  border-radius: 16px;
  padding: 48px 24px;
  text-align: center;
  margin-bottom: 24px;
}

.all-correct p {
  margin: 16px 0 0;
  font-size: 18px;
  font-weight: 600;
  color: #529b2e;
}

.result-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
  padding-top: 16px;
}

.result-actions .el-button {
  min-width: 160px;
  height: 48px;
  font-size: 16px;
  font-weight: 600;
}
</style>
