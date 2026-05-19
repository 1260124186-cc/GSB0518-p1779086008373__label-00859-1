<template>
  <div class="home-view">
    <div class="cards-section">
      <div class="section-header">
        <h3>📚 知识板块</h3>
        <p>选择你想学习的内容，开始你的 JavaScript 之旅</p>
      </div>
      <el-row :gutter="24">
        <el-col v-for="section in sections" :key="section.title" :xs="24" :sm="12" :md="8" :lg="6" class="card-col">
          <KnowledgeCard :title="section.title" :icon="section.icon" :items="section.items" :quiz-path="section.quizPath" :section-key="section.sectionKey" />
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup lang="ts">
import KnowledgeCard from '../components/KnowledgeCard.vue';

const sections = [
  {
    title: '基础',
    icon: 'Edit',
    sectionKey: 'basics',
    quizPath: '/quiz/basics',
    items: [
      { label: '变量 (let/const)', path: '/knowledge/basics/variables' },
      { label: '数据类型', path: '/knowledge/basics/datatypes' },
      { label: '运算符', path: '/knowledge/basics/operators' },
      { label: '类型转换', path: '/knowledge/basics/typeconversion' },
      { label: '严格模式', path: '/knowledge/basics/strictmode' }
    ]
  },
  {
    title: '数组',
    icon: 'List',
    sectionKey: 'array',
    quizPath: '/quiz/array',
    items: [
      { label: '排序', path: '/knowledge/array/sorting' },
      { label: 'Map & Filter', path: '/knowledge/array/mapfilter' },
      { label: 'Reduce', path: '/knowledge/array/reduce' },
      { label: '截取与拼接', path: '/knowledge/array/splice' },
      { label: '解构赋值', path: '/knowledge/array/destructuring' }
    ]
  },
  {
    title: '函数',
    icon: 'VideoPlay',
    sectionKey: 'functions',
    quizPath: '/quiz/functions',
    items: [
      { label: '箭头函数', path: '/knowledge/functions/arrow' },
      { label: '闭包', path: '/knowledge/functions/closures' },
      { label: '高阶函数', path: '/knowledge/functions/higherorder' },
      { label: '递归', path: '/knowledge/functions/recursion' }
    ]
  },
  {
    title: '对象',
    icon: 'Box',
    sectionKey: 'objects',
    quizPath: '/quiz/objects',
    items: [
      { label: '原型', path: '/knowledge/objects/prototypes' },
      { label: '类', path: '/knowledge/objects/classes' },
      { label: '继承', path: '/knowledge/objects/inheritance' },
      { label: 'Object 方法', path: '/knowledge/objects/methods' }
    ]
  },
  {
    title: '异步',
    icon: 'Timer',
    sectionKey: 'async',
    quizPath: '/quiz/async',
    items: [
      { label: '回调函数', path: '/knowledge/async/callbacks' },
      { label: 'Promise', path: '/knowledge/async/promise' },
      { label: 'Async/Await', path: '/knowledge/async/asyncawait' },
      { label: '事件循环', path: '/knowledge/async/eventloop' }
    ]
  },
  {
    title: 'DOM',
    icon: 'Monitor',
    sectionKey: 'dom',
    quizPath: '/quiz/dom',
    items: [
      { label: '选择器', path: '/knowledge/dom/selectors' },
      { label: '事件监听', path: '/knowledge/dom/eventlisteners' },
      { label: '遍历', path: '/knowledge/dom/traversal' },
      { label: '操作', path: '/knowledge/dom/manipulation' }
    ]
  }
];
</script>

<style scoped>
.home-view { width: 100%; }
.cards-section { max-width: 1200px; margin: 0 auto; padding: 48px 24px; }
.section-header { text-align: center; margin-bottom: 48px; }
.section-header h3 { font-size: 28px; color: #1a365d; margin: 0 0 12px; font-weight: 700; }
.section-header p { color: #718096; font-size: 16px; margin: 0; }
.card-col { margin-bottom: 24px; }
</style>
