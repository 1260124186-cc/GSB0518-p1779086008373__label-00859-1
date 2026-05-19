<template>
  <div class="quiz-view">
    <div class="quiz-container">
      <template v-if="!submitted">
        <div class="quiz-header">
          <el-button link @click="goHome">
            <el-icon><ArrowLeft /></el-icon>
            返回首页
          </el-button>
          <h2>{{ quiz.title }} · 章节测验</h2>
          <div class="quiz-progress">
            <span>第 {{ currentIndex + 1 }} / {{ quiz.questions.length }} 题</span>
          </div>
        </div>

        <el-card class="question-card" shadow="never">
          <div class="question-type-tag">
            <el-tag :type="typeTagType" size="small">{{ typeLabel }}</el-tag>
          </div>

          <h3 class="question-text">{{ currentQuestion.question }}</h3>

          <template v-if="currentQuestion.type === 'single'">
            <div class="options-list">
              <div
                v-for="(opt, idx) in (currentQuestion as SingleChoiceQuestion).options"
                :key="idx"
                class="option-item"
                :class="{ 'is-selected': userAnswers[currentIndex] === idx }"
                @click="userAnswers[currentIndex] = idx"
              >
                <span class="option-letter">{{ optionLetters[idx] }}</span>
                <span class="option-text">{{ opt }}</span>
              </div>
            </div>
          </template>

          <template v-else-if="currentQuestion.type === 'multiple'">
            <div class="options-list">
              <div
                v-for="(opt, idx) in (currentQuestion as MultipleChoiceQuestion).options"
                :key="idx"
                class="option-item"
                :class="{ 'is-selected': (userAnswers[currentIndex] as number[]).includes(idx) }"
                @click="toggleMultiple(idx)"
              >
                <span class="option-letter">{{ optionLetters[idx] }}</span>
                <span class="option-text">{{ opt }}</span>
                <el-icon class="check-icon" v-if="(userAnswers[currentIndex] as number[]).includes(idx)">
                  <Check />
                </el-icon>
              </div>
            </div>
          </template>

          <template v-else-if="currentQuestion.type === 'judge'">
            <div class="options-list">
              <div
                class="option-item"
                :class="{ 'is-selected': userAnswers[currentIndex] === true }"
                @click="userAnswers[currentIndex] = true"
              >
                <span class="option-letter">✓</span>
                <span class="option-text">正确</span>
              </div>
              <div
                class="option-item"
                :class="{ 'is-selected': userAnswers[currentIndex] === false }"
                @click="userAnswers[currentIndex] = false"
              >
                <span class="option-letter">✗</span>
                <span class="option-text">错误</span>
              </div>
            </div>
          </template>

          <template v-else-if="currentQuestion.type === 'code-fill'">
            <div class="code-fill-wrapper">
              <pre class="code-template"><code>{{ codeTemplateWithInput }}</code></pre>
              <el-input
                v-model="userAnswers[currentIndex]"
                class="code-fill-input"
                placeholder="在此填写答案"
                size="large"
              />
              <div class="match-mode">
                <el-tag size="small" :type="matchModeTagType">
                  匹配方式：{{ matchModeLabel }}
                </el-tag>
              </div>
            </div>
          </template>
        </el-card>

        <div class="quiz-footer">
          <el-button
            :disabled="currentIndex === 0"
            @click="prevQuestion"
            size="large"
          >
            <el-icon><ArrowLeft /></el-icon>
            上一题
          </el-button>
          <el-button
            v-if="currentIndex < quiz.questions.length - 1"
            type="primary"
            size="large"
            @click="nextQuestion"
          >
            下一题
            <el-icon><ArrowRight /></el-icon>
          </el-button>
          <el-button
            v-else
            type="success"
            size="large"
            @click="submitQuiz"
          >
            提交答卷
          </el-button>
        </div>
      </template>

      <template v-else>
        <div class="result-section">
          <div class="result-score-card">
            <div class="score-circle" :class="scoreClass">
              <div class="score-number">{{ score }}</div>
              <div class="score-label">得分</div>
            </div>
            <div class="result-summary">
              <h2>{{ passStatus }}</h2>
              <p>共 {{ quiz.questions.length }} 题，答对 {{ correctCount }} 题</p>
              <el-tag :type="mastered ? 'success' : 'info'" size="large">
                {{ mastered ? '已掌握' : '未掌握' }}
              </el-tag>
            </div>
          </div>

          <div class="wrong-section">
            <h3 class="section-title">
              <el-icon><Warning /></el-icon>
              错题解析（{{ wrongQuestions.length }} 题）
            </h3>

            <el-empty
              v-if="wrongQuestions.length === 0"
              description="太棒了！全部答对，没有错题"
            />

            <div v-else class="wrong-list">
              <el-card
                v-for="(item, idx) in wrongQuestions"
                :key="item.question.id"
                class="wrong-card"
                shadow="never"
              >
                <div class="wrong-header">
                  <span class="wrong-index">第 {{ item.index + 1 }} 题</span>
                  <el-tag :type="typeTagTypeOf(item.question)" size="small">
                    {{ typeLabelOf(item.question) }}
                  </el-tag>
                </div>

                <div class="wrong-question">{{ item.question.question }}</div>

                <div v-if="item.question.type !== 'code-fill'" class="wrong-options">
                  <div
                    v-for="(opt, optIdx) in getOptions(item.question)"
                    :key="optIdx"
                    class="option-item"
                    :class="getOptionClass(item.question, optIdx, item.userAnswer)"
                  >
                    <span class="option-letter">{{ optionLetters[optIdx] }}</span>
                    <span class="option-text">{{ opt }}</span>
                    <el-icon v-if="isCorrectOption(item.question, optIdx)">
                      <Check />
                    </el-icon>
                    <el-icon v-else-if="isWrongSelected(item.question, optIdx, item.userAnswer)">
                      <Close />
                    </el-icon>
                  </div>
                </div>

                <div v-else class="wrong-code">
                  <div class="wrong-code-template">
                    <pre class="code-template"><code>{{ (item.question as CodeFillQuestion).codeTemplate }}</code></pre>
                  </div>
                  <div class="wrong-answers">
                    <div class="answer-row">
                      <span class="answer-label">你的答案：</span>
                      <code class="answer-code wrong">{{ item.userAnswer as string || '(未作答)' }}</code>
                    </div>
                    <div class="answer-row">
                      <span class="answer-label">正确答案：</span>
                      <code class="answer-code correct">{{ (item.question as CodeFillQuestion).answer }}</code>
                    </div>
                  </div>
                </div>

                <div class="wrong-explanation">
                  <div class="explanation-title">
                    <el-icon><InfoFilled /></el-icon>
                    解析
                  </div>
                  <p>{{ item.question.explanation }}</p>
                  <router-link :to="item.question.topicPath" class="topic-link">
                    查看原知识点 →
                  </router-link>
                </div>
              </el-card>
            </div>
          </div>

          <div class="result-actions">
            <el-button size="large" @click="retry">
              <el-icon><RefreshLeft /></el-icon>
              重新测验
            </el-button>
            <el-button type="primary" size="large" @click="goHome">
              返回首页
              <el-icon><ArrowRight /></el-icon>
            </el-button>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { QUIZZES } from '../data/questions';
import type {
  Question,
  SingleChoiceQuestion,
  MultipleChoiceQuestion,
  JudgeQuestion,
  CodeFillQuestion
} from '../data/questions';

const route = useRoute();
const router = useRouter();

const sectionKey = computed(() => route.params.section as string);
const quiz = computed(() => QUIZZES[sectionKey.value]);

const currentIndex = ref(0);
const submitted = ref(false);

const userAnswers = ref<(number | number[] | boolean | string)[]>([]);

const optionLetters = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

const currentQuestion = computed<Question>(() => quiz.value.questions[currentIndex.value]);

const initAnswers = () => {
  if (!quiz.value) return;
  userAnswers.value = quiz.value.questions.map(q => {
    if (q.type === 'single') return -1;
    if (q.type === 'multiple') return [] as number[];
    if (q.type === 'judge') return null as unknown as boolean;
    return '';
  });
};

const typeLabel = computed(() => {
  const q = currentQuestion.value;
  const map: Record<string, string> = {
    single: '单选题',
    multiple: '多选题',
    judge: '判断题',
    'code-fill': '代码填空'
  };
  return map[q.type];
});

const typeTagType = computed(() => {
  const q = currentQuestion.value;
  const map: Record<string, string> = {
    single: '',
    multiple: 'warning',
    judge: 'success',
    'code-fill': 'danger'
  };
  return map[q.type];
});

const matchModeLabel = computed(() => {
  const q = currentQuestion.value;
  if (q.type !== 'code-fill') return '';
  return q.matchMode === 'contains' ? '包含匹配' : '精确匹配';
});

const matchModeTagType = computed(() => {
  const q = currentQuestion.value;
  if (q.type !== 'code-fill') return '';
  return q.matchMode === 'contains' ? 'warning' : '';
});

const codeTemplateWithInput = computed(() => {
  const q = currentQuestion.value;
  if (q.type !== 'code-fill') return '';
  return q.codeTemplate;
});

const toggleMultiple = (idx: number) => {
  const arr = userAnswers.value[currentIndex.value] as number[];
  const i = arr.indexOf(idx);
  if (i >= 0) {
    arr.splice(i, 1);
  } else {
    arr.push(idx);
  }
  userAnswers.value = [...userAnswers.value];
};

const prevQuestion = () => {
  if (currentIndex.value > 0) currentIndex.value--;
};

const nextQuestion = () => {
  if (currentIndex.value < quiz.value.questions.length - 1) currentIndex.value++;
};

const isAnswerCorrect = (q: Question, ans: number | number[] | boolean | string): boolean => {
  if (q.type === 'single') {
    return ans === (q as SingleChoiceQuestion).answer;
  }
  if (q.type === 'multiple') {
    const correct = (q as MultipleChoiceQuestion).answer;
    const arr = Array.isArray(ans) ? ans.sort() : [];
    return arr.length === correct.length && arr.every((v, i) => v === correct[i]);
  }
  if (q.type === 'judge') {
    return ans === (q as JudgeQuestion).answer;
  }
  if (q.type === 'code-fill') {
    if (ans === '' || ans == null) return false;
    const mode = (q as CodeFillQuestion).matchMode || 'exact';
    if (mode === 'exact') {
      return String(ans).trim() === (q as CodeFillQuestion).answer;
    }
    return String(ans).includes((q as CodeFillQuestion).answer);
  }
  return false;
};

const submitQuiz = () => {
  const unanswered = userAnswers.value.findIndex(a => {
    if (typeof a === 'number') return a === -1;
    if (Array.isArray(a)) return a.length === 0;
    if (typeof a === 'boolean') return false;
    return !a;
  });

  if (unanswered >= 0 && unanswered < quiz.value.questions.length) {
    ElMessage.warning(`还有未作答的题目（第 ${unanswered + 1} 题），确认提交？`);
  }

  submitted.value = true;
  saveMastered();
};

const results = computed(() => {
  return quiz.value.questions.map((q, i) => ({
    question: q,
    userAnswer: userAnswers.value[i],
    correct: isAnswerCorrect(q, userAnswers.value[i])
  }));
});

const correctCount = computed(() => results.value.filter(r => r.correct).length);
const score = computed(() => Math.round((correctCount.value / quiz.value.questions.length) * 100));
const mastered = computed(() => score.value >= 60);

const passStatus = computed(() => {
  if (mastered.value) return '🎉 恭喜你，本章节已掌握！';
  return '📝 还需加强练习，继续加油！';
});

const scoreClass = computed(() => (mastered.value ? 'is-pass' : 'is-fail'));

const wrongQuestions = computed(() => {
  return results.value
    .map((r, i) => ({ ...r, index: i }))
    .filter(r => !r.correct);
});

const getOptions = (q: Question): string[] => {
  if (q.type === 'single') return (q as SingleChoiceQuestion).options;
  if (q.type === 'multiple') return (q as MultipleChoiceQuestion).options;
  return [];
};

const isCorrectOption = (q: Question, idx: number): boolean => {
  if (q.type === 'single') return (q as SingleChoiceQuestion).answer === idx;
  if (q.type === 'multiple') return (q as MultipleChoiceQuestion).answer.includes(idx);
  return false;
};

const isWrongSelected = (q: Question, idx: number, userAns: unknown): boolean => {
  if (q.type === 'single') return userAns === idx && !isCorrectOption(q, idx);
  if (q.type === 'multiple') {
    const arr = userAns as number[];
    return Array.isArray(arr) && arr.includes(idx) && !isCorrectOption(q, idx);
  }
  return false;
};

const getOptionClass = (q: Question, idx: number, userAns: unknown): string => {
  if (isCorrectOption(q, idx)) return 'is-correct';
  if (isWrongSelected(q, idx, userAns)) return 'is-wrong';
  if ((q.type === 'single' && userAns === idx) ||
      (q.type === 'multiple' && Array.isArray(userAns) && userAns.includes(idx))) {
    return 'is-selected';
  }
  return '';
};

const typeLabelOf = (q: Question) => {
  const map: Record<string, string> = {
    single: '单选题',
    multiple: '多选题',
    judge: '判断题',
    'code-fill': '代码填空'
  };
  return map[q.type];
};

const typeTagTypeOf = (q: Question) => {
  const map: Record<string, string> = {
    single: '',
    multiple: 'warning',
    judge: 'success',
    'code-fill': 'danger'
  };
  return map[q.type];
};

const saveMastered = () => {
  const key = 'quiz-mastered-sections';
  const stored = JSON.parse(localStorage.getItem(key) || '{}');
  stored[sectionKey.value] = score.value;
  localStorage.setItem(key, JSON.stringify(stored));
};

const retry = () => {
  submitted.value = false;
  currentIndex.value = 0;
  initAnswers();
};

const goHome = () => {
  router.push('/');
};

onMounted(() => {
  if (!quiz.value) {
    ElMessage.error('未找到该章节的测验');
    router.push('/');
    return;
  }
  initAnswers();
});
</script>

<style scoped>
.quiz-view {
  min-height: 100vh;
  padding: 32px 16px;
}

.quiz-container {
  max-width: 800px;
  margin: 0 auto;
}

.quiz-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  background: #ffffff;
  padding: 16px 24px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.quiz-header h2 {
  margin: 0;
  font-size: 20px;
  color: #1a365d;
}

.quiz-progress {
  color: #718096;
  font-size: 14px;
  font-weight: 500;
}

.question-card {
  border: none;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  margin-bottom: 24px;
}

.question-type-tag {
  margin-bottom: 16px;
}

.question-text {
  font-size: 18px;
  color: #1a365d;
  margin: 0 0 24px;
  font-weight: 600;
  line-height: 1.6;
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.option-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  background: #f7fafc;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.option-item:hover {
  border-color: #2b6cb0;
  background: #ebf8ff;
}

.option-item.is-selected {
  border-color: #2b6cb0;
  background: #ebf8ff;
}

.option-item.is-correct {
  border-color: #48bb78;
  background: #c6f6d5;
}

.option-item.is-wrong {
  border-color: #f56565;
  background: #fed7d7;
}

.option-letter {
  width: 28px;
  height: 28px;
  background: #edf2f7;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  color: #4a5568;
  flex-shrink: 0;
}

.option-item.is-selected .option-letter {
  background: #2b6cb0;
  color: #ffffff;
}

.option-item.is-correct .option-letter {
  background: #48bb78;
  color: #ffffff;
}

.option-item.is-wrong .option-letter {
  background: #f56565;
  color: #ffffff;
}

.option-text {
  flex: 1;
  font-size: 15px;
  color: #2d3748;
}

.check-icon {
  color: #48bb78;
  margin-left: 8px;
}

.code-fill-wrapper {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.code-template {
  background: #1a202c;
  color: #e2e8f0;
  padding: 20px;
  border-radius: 10px;
  font-family: 'Fira Code', monospace;
  font-size: 15px;
  margin: 0;
  white-space: pre-wrap;
  line-height: 1.6;
}

.code-fill-input {
  width: 100%;
}

.code-fill-input :deep(.el-input__wrapper) {
  border-radius: 10px;
  font-family: 'Fira Code', monospace;
  font-size: 15px;
}

.match-mode {
  display: flex;
  justify-content: flex-end;
}

.quiz-footer {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.result-section {
  background: #ffffff;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
}

.result-score-card {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 48px;
  padding: 32px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  margin-bottom: 32px;
  color: #ffffff;
  flex-wrap: wrap;
}

.score-circle {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

.score-circle.is-pass {
  background: #48bb78;
}

.score-circle.is-fail {
  background: #f56565;
}

.score-number {
  font-size: 48px;
  font-weight: 800;
  color: #ffffff;
  line-height: 1;
}

.score-label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
  margin-top: 4px;
  font-weight: 500;
}

.result-summary {
  flex: 1;
  min-width: 200px;
}

.result-summary h2 {
  margin: 0 0 12px;
  font-size: 24px;
  color: #ffffff;
}

.result-summary p {
  margin: 0 0 16px;
  color: rgba(255, 255, 255, 0.85);
  font-size: 15px;
}

.wrong-section {
  margin-bottom: 24px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 20px;
  font-size: 18px;
  color: #1a365d;
}

.wrong-card {
  border: none;
  border-radius: 12px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.wrong-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.wrong-index {
  font-weight: 600;
  color: #2d3748;
  font-size: 15px;
}

.wrong-question {
  font-size: 16px;
  color: #2d3748;
  margin-bottom: 16px;
  font-weight: 500;
  line-height: 1.6;
}

.wrong-options {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
}

.wrong-code {
  margin-bottom: 16px;
}

.wrong-code-template {
  margin-bottom: 12px;
}

.wrong-answers {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.answer-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.answer-label {
  font-size: 14px;
  color: #718096;
  font-weight: 500;
}

.answer-code {
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 14px;
  font-family: 'Fira Code', monospace;
}

.answer-code.wrong {
  background: #fed7d7;
  color: #c53030;
}

.answer-code.correct {
  background: #c6f6d5;
  color: #276749;
}

.wrong-explanation {
  background: #f7fafc;
  padding: 16px;
  border-radius: 10px;
  border-left: 4px solid #2b6cb0;
}

.explanation-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  color: #1a365d;
  margin-bottom: 8px;
}

.wrong-explanation p {
  margin: 0 0 12px;
  color: #4a5568;
  line-height: 1.7;
  font-size: 14px;
}

.topic-link {
  color: #2b6cb0;
  font-weight: 500;
  font-size: 14px;
  text-decoration: none;
}

.topic-link:hover {
  color: #2c5282;
  text-decoration: underline;
}

.result-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
}
</style>
