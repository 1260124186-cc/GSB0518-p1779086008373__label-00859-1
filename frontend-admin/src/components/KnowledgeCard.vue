<template>
  <el-card class="knowledge-card" :body-style="{ padding: '0px', display: 'flex', flexDirection: 'column', height: '100%' }">
    <div class="card-header">
      <div class="header-left">
        <div class="icon-wrapper">
          <el-icon :size="22"><component :is="icon" /></el-icon>
        </div>
        <h3 class="card-title">{{ title }}</h3>
      </div>
      <div class="item-count">{{ items.length }} 个知识点</div>
    </div>

    <div class="card-content">
      <ul class="knowledge-list">
        <li
          v-for="(item, index) in visibleItems"
          :key="item.label"
          @click="navigate(item)"
          :class="['knowledge-item', { 'is-disabled': item.disabled }]"
        >
          <span class="item-index">{{ String(index + 1).padStart(2, '0') }}</span>
          <span class="item-label">{{ item.label }}</span>
          <el-tag v-if="item.disabled" size="small" type="info" class="coming-soon-tag">即将上线</el-tag>
          <el-icon v-else class="item-arrow"><ArrowRight /></el-icon>
        </li>

        <el-collapse-transition>
          <div v-show="isExpanded">
            <li
              v-for="(item, index) in hiddenItems"
              :key="item.label"
              @click="navigate(item)"
              :class="['knowledge-item', { 'is-disabled': item.disabled }]"
            >
              <span class="item-index">{{ String(index + 4).padStart(2, '0') }}</span>
              <span class="item-label">{{ item.label }}</span>
              <el-tag v-if="item.disabled" size="small" type="info" class="coming-soon-tag">即将上线</el-tag>
              <el-icon v-else class="item-arrow"><ArrowRight /></el-icon>
            </li>
          </div>
        </el-collapse-transition>
      </ul>
    </div>

    <div class="card-footer" v-if="items.length > 3 || quizAvailable">
      <div class="footer-actions">
        <el-button
          v-if="items.length > 3"
          link
          type="primary"
          @click="toggleExpand"
        >
          {{ isExpanded ? '收起' : `展开更多 (${hiddenItems.length})` }}
          <el-icon class="el-icon--right">
            <component :is="isExpanded ? 'ArrowUp' : 'ArrowDown'" />
          </el-icon>
        </el-button>
        <el-button
          v-if="quizAvailable"
          type="primary"
          size="small"
          class="quiz-btn"
          :class="{ 'is-mastered': isMastered }"
          @click="startQuiz"
        >
          <el-icon><Document /></el-icon>
          {{ isMastered ? '已掌握 · 再测' : '章节测验' }}
        </el-button>
      </div>
    </div>
  </el-card>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { QUIZZES } from '../data/questions';

interface KnowledgeItem {
  label: string;
  path: string;
  disabled?: boolean;
}

const props = defineProps<{
  title: string;
  icon: string;
  items: KnowledgeItem[];
  quizKey?: string;
}>();

const router = useRouter();
const isExpanded = ref(false);

const visibleItems = computed(() => props.items.slice(0, 3));
const hiddenItems = computed(() => props.items.slice(3));

const quizKey = computed(() => props.quizKey || '');
const quizAvailable = computed(() => !!QUIZZES[quizKey.value]);
const isMastered = ref(false);

const loadMastered = () => {
  if (!quizKey.value) return;
  const stored = JSON.parse(localStorage.getItem('quiz-mastered-sections') || '{}');
  const score = stored[quizKey.value];
  isMastered.value = typeof score === 'number' && score >= 60;
};

const toggleExpand = () => {
  isExpanded.value = !isExpanded.value;
};

const navigate = (item: KnowledgeItem) => {
  if (!item.disabled && item.path) {
    router.push(item.path);
  }
};

const startQuiz = () => {
  if (quizKey.value) {
    router.push(`/quiz/${quizKey.value}`);
  }
};

onMounted(() => {
  loadMastered();
});
</script>

<style scoped>
.knowledge-card {
  height: 320px;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s, box-shadow 0.3s;
  border: none;
  background: #ffffff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.knowledge-card:hover {
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
}

.card-header {
  padding: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(135deg, #1a365d 0%, #2c5282 100%);
  flex-shrink: 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 14px;
}

.icon-wrapper {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  background: rgba(255, 255, 255, 0.2);
}

.card-title {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: #ffffff;
}

.item-count {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
  background: rgba(255, 255, 255, 0.15);
  padding: 4px 12px;
  border-radius: 12px;
}

.card-content {
  flex: 1;
  overflow-y: auto;
  background: #ffffff;
}

.knowledge-list {
  list-style: none;
  padding: 8px 0;
  margin: 0;
}

.knowledge-item {
  padding: 14px 24px;
  cursor: pointer;
  color: #4a5568;
  display: flex;
  align-items: center;
  gap: 12px;
  transition: all 0.2s ease;
  border-left: 3px solid transparent;
}

.knowledge-item:hover {
  background: linear-gradient(90deg, #ebf8ff 0%, #ffffff 100%);
  border-left-color: #2b6cb0;
}

.knowledge-item:hover .item-index {
  background: #2b6cb0;
  color: #ffffff;
}

.knowledge-item:hover .item-arrow {
  color: #2b6cb0;
  transform: translateX(4px);
}

.item-index {
  width: 28px;
  height: 28px;
  background: #edf2f7;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  color: #718096;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.item-label {
  flex: 1;
  font-size: 14px;
  font-weight: 500;
}

.item-arrow {
  color: #a0aec0;
  transition: all 0.2s ease;
}

.knowledge-item.is-disabled {
  color: #a0aec0;
  cursor: not-allowed;
}

.knowledge-item.is-disabled:hover {
  background: transparent;
  border-left-color: transparent;
}

.knowledge-item.is-disabled:hover .item-index {
  background: #edf2f7;
  color: #718096;
}

.coming-soon-tag {
  margin-left: auto;
  font-size: 10px;
}

.card-footer {
  padding: 12px 16px;
  border-top: 1px solid #e2e8f0;
  background: #f7fafc;
  flex-shrink: 0;
}

.footer-actions {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
}

.quiz-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.quiz-btn.is-mastered {
  background: #48bb78 !important;
  border-color: #48bb78 !important;
}

.quiz-btn.is-mastered:hover {
  background: #38a169 !important;
  border-color: #38a169 !important;
}
</style>
