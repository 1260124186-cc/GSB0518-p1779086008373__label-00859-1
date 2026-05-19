<template>
  <GradientBackground />
  <div class="app-container">
    <el-container>
      <el-header class="main-header">
        <div class="header-content">
          <div class="header-left">
            <router-link to="/" class="logo-wrapper">
              <div class="logo-icon">
                <span>JS</span>
              </div>
              <div class="logo-text">
                <h1>JavaScript 快速入门</h1>
                <span class="logo-subtitle">从零开始掌握现代 JavaScript</span>
              </div>
            </router-link>
          </div>
        </div>
      </el-header>

      <!-- Hero Section - 首页 -->
      <div class="hero-section" v-show="isHomePage">
        <FloatingShapes />
        <div class="hero-content">
          <div class="hero-badge">🚀 快速入门指南</div>
          <h2>掌握 JavaScript 基础</h2>
          <p>一份全面、交互式的现代 JavaScript 学习指南，从基础语法到高级特性，助你成为 JS 高手。</p>
          <div class="hero-stats">
            <div class="stat-item">
              <span class="stat-number">6</span>
              <span class="stat-label">知识板块</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">25+</span>
              <span class="stat-label">知识点</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">100%</span>
              <span class="stat-label">免费开源</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Page Header - 知识点页面 -->
      <div class="page-header" v-show="!isHomePage">
        <div class="page-header-content">
          <div class="breadcrumb-wrapper">
            <router-link to="/" class="breadcrumb-home">
              <el-icon><HomeFilled /></el-icon>
              <span>首页</span>
            </router-link>
            <span class="breadcrumb-sep">/</span>
            <span class="breadcrumb-item" v-if="currentCategory">{{ currentCategory }}</span>
            <span class="breadcrumb-sep" v-if="currentPage">/</span>
            <span class="breadcrumb-current" v-if="currentPage">{{ currentPage }}</span>
          </div>
          <div class="page-info">
            <h1 class="page-title">{{ pageTitle }}</h1>
            <div class="page-meta">
              <span class="meta-item">{{ pageSubtitle }}</span>
              <span class="meta-divider">·</span>
              <span class="meta-item">{{ readTime }}</span>
              <span class="meta-divider">·</span>
              <span class="meta-item">{{ difficulty }}</span>
            </div>
          </div>
        </div>
      </div>

      <el-main>
        <router-view />
      </el-main>

      <el-footer class="main-footer" height="80px">
        <div class="footer-content">
          <p>&copy; 2026 JavaScript 快速入门 · 基于 Vue 3 & Element Plus 构建</p>
        </div>
      </el-footer>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import GradientBackground from './collectionLib/GradientBackground.vue';
import FloatingShapes from './collectionLib/FloatingShapes.vue';

const route = useRoute();

const isHomePage = computed(() => route.path === '/');

const isQuizPage = computed(() => route.name === 'Quiz');

const quizSectionMap: Record<string, string> = {
  basics: '基础',
  array: '数组',
  functions: '函数',
  objects: '对象',
  async: '异步',
  dom: 'DOM'
};

const pageConfig: Record<string, { category: string; page: string; title: string; subtitle: string; readTime: string; difficulty: string }> = {
  // 基础
  '/knowledge/basics/variables': { category: '基础', page: '变量', title: 'JavaScript 中的变量', subtitle: '理解 let、const 和 var', readTime: '5 分钟', difficulty: '入门' },
  '/knowledge/basics/datatypes': { category: '基础', page: '数据类型', title: 'JavaScript 数据类型', subtitle: '原始类型与引用类型', readTime: '6 分钟', difficulty: '入门' },
  '/knowledge/basics/operators': { category: '基础', page: '运算符', title: 'JavaScript 运算符', subtitle: '算术、比较与逻辑运算', readTime: '5 分钟', difficulty: '入门' },
  '/knowledge/basics/typeconversion': { category: '基础', page: '类型转换', title: '类型转换', subtitle: '显式与隐式转换', readTime: '6 分钟', difficulty: '入门' },
  '/knowledge/basics/strictmode': { category: '基础', page: '严格模式', title: '严格模式', subtitle: '更安全的 JavaScript', readTime: '4 分钟', difficulty: '入门' },
  // 数组
  '/knowledge/array/sorting': { category: '数组', page: '排序', title: '数组排序', subtitle: '掌握 sort() 方法', readTime: '8 分钟', difficulty: '入门' },
  '/knowledge/array/mapfilter': { category: '数组', page: 'Map & Filter', title: 'Map 与 Filter', subtitle: '数组转换与筛选', readTime: '7 分钟', difficulty: '入门' },
  '/knowledge/array/reduce': { category: '数组', page: 'Reduce', title: 'Reduce 方法', subtitle: '数组归约操作', readTime: '10 分钟', difficulty: '进阶' },
  '/knowledge/array/splice': { category: '数组', page: '截取与拼接', title: '数组截取与拼接', subtitle: 'splice、slice 与 concat', readTime: '6 分钟', difficulty: '入门' },
  '/knowledge/array/destructuring': { category: '数组', page: '解构赋值', title: '解构赋值', subtitle: '优雅地提取数据', readTime: '8 分钟', difficulty: '入门' },
  // 函数
  '/knowledge/functions/arrow': { category: '函数', page: '箭头函数', title: '箭头函数', subtitle: 'ES6 简洁函数语法', readTime: '6 分钟', difficulty: '入门' },
  '/knowledge/functions/closures': { category: '函数', page: '闭包', title: '闭包', subtitle: '理解词法作用域', readTime: '10 分钟', difficulty: '进阶' },
  '/knowledge/functions/higherorder': { category: '函数', page: '高阶函数', title: '高阶函数', subtitle: '函数式编程基础', readTime: '8 分钟', difficulty: '进阶' },
  '/knowledge/functions/recursion': { category: '函数', page: '递归', title: '递归', subtitle: '函数调用自身', readTime: '8 分钟', difficulty: '进阶' },
  // 对象
  '/knowledge/objects/prototypes': { category: '对象', page: '原型', title: '原型与原型链', subtitle: 'JavaScript 继承机制', readTime: '12 分钟', difficulty: '进阶' },
  '/knowledge/objects/classes': { category: '对象', page: '类', title: 'ES6 类', subtitle: '面向对象编程', readTime: '8 分钟', difficulty: '入门' },
  '/knowledge/objects/inheritance': { category: '对象', page: '继承', title: '类继承', subtitle: 'extends 与 super', readTime: '8 分钟', difficulty: '进阶' },
  '/knowledge/objects/methods': { category: '对象', page: 'Object 方法', title: 'Object 常用方法', subtitle: 'keys、values、entries', readTime: '6 分钟', difficulty: '入门' },
  // 异步
  '/knowledge/async/promise': { category: '异步', page: 'Promise', title: 'Promise', subtitle: '异步操作的优雅处理', readTime: '10 分钟', difficulty: '进阶' },
  '/knowledge/async/asyncawait': { category: '异步', page: 'Async/Await', title: 'Async/Await', subtitle: '同步风格的异步代码', readTime: '8 分钟', difficulty: '进阶' },
  '/knowledge/async/eventloop': { category: '异步', page: '事件循环', title: '事件循环', subtitle: '理解 JavaScript 运行机制', readTime: '12 分钟', difficulty: '高级' },
  '/knowledge/async/callbacks': { category: '异步', page: '回调函数', title: '回调函数', subtitle: '异步编程基础', readTime: '6 分钟', difficulty: '入门' },
  // DOM
  '/knowledge/dom/selectors': { category: 'DOM', page: '选择器', title: 'DOM 选择器', subtitle: '获取页面元素', readTime: '6 分钟', difficulty: '入门' },
  '/knowledge/dom/eventlisteners': { category: 'DOM', page: '事件监听', title: '事件监听', subtitle: '响应用户交互', readTime: '8 分钟', difficulty: '入门' },
  '/knowledge/dom/traversal': { category: 'DOM', page: '遍历', title: 'DOM 遍历', subtitle: '导航 DOM 树', readTime: '6 分钟', difficulty: '入门' },
  '/knowledge/dom/manipulation': { category: 'DOM', page: '操作', title: 'DOM 操作', subtitle: '创建、修改、删除元素', readTime: '8 分钟', difficulty: '入门' }
};

const defaultConfig = { category: '', page: '', title: '', subtitle: '', readTime: '', difficulty: '' };

const quizConfig = computed(() => {
  if (!isQuizPage.value) return defaultConfig;
  const section = route.params.section as string;
  const sectionTitle = quizSectionMap[section] || section;
  return {
    category: sectionTitle,
    page: '章节测验',
    title: `${sectionTitle} · 章节测验`,
    subtitle: '检验你的学习成果',
    readTime: '10 分钟',
    difficulty: '综合'
  };
});

const currentConfig = computed(() => {
  if (isQuizPage.value) return quizConfig.value;
  return pageConfig[route.path] || defaultConfig;
});
const currentCategory = computed(() => currentConfig.value.category);
const currentPage = computed(() => currentConfig.value.page);
const pageTitle = computed(() => currentConfig.value.title);
const pageSubtitle = computed(() => currentConfig.value.subtitle);
const readTime = computed(() => currentConfig.value.readTime);
const difficulty = computed(() => currentConfig.value.difficulty);
</script>

<style>
/* Global Resets & Typography */
body {
  margin: 0;
  font-family: 'Inter', 'Helvetica Neue', Helvetica, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', Arial, sans-serif;
  color: #303133;
  -webkit-font-smoothing: antialiased;
}

.app-container {
  min-height: 100vh;
  position: relative;
  z-index: 1;
}

.app-container .el-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-container .el-main {
  flex: 1;
}

/* Header Styles */
.main-header {
  height: 72px;
  background: #ffffff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  padding: 0 24px;
}

.header-left {
  display: flex;
  align-items: center;
}

.logo-wrapper {
  display: flex;
  align-items: center;
  gap: 14px;
  text-decoration: none;
}

.logo-icon {
  width: 42px;
  height: 42px;
  background: linear-gradient(135deg, #1a365d 0%, #2c5282 100%);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-icon span {
  font-size: 16px;
  font-weight: 800;
  color: #ffffff;
}

.logo-text h1 {
  margin: 0;
  font-size: 18px;
  color: #1a365d;
  font-weight: 700;
}

.logo-subtitle {
  font-size: 11px;
  color: #718096;
  margin-top: 2px;
  display: block;
}

/* Hero Section */
.hero-section {
  background: linear-gradient(135deg, #1a365d 0%, #2c5282 50%, #2b6cb0 100%);
  padding: 80px 24px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.hero-bg-animation {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.floating-shape {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  animation: float 20s ease-in-out infinite;
}

.shape-1 {
  width: 300px;
  height: 300px;
  top: -100px;
  left: -50px;
}

.shape-2 {
  width: 200px;
  height: 200px;
  top: 50%;
  right: -50px;
  animation-delay: -5s;
}

.shape-3 {
  width: 150px;
  height: 150px;
  bottom: -50px;
  left: 30%;
  animation-delay: -10s;
}

.shape-4 {
  width: 100px;
  height: 100px;
  top: 20%;
  left: 60%;
  animation-delay: -15s;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  25% { transform: translate(30px, -30px) rotate(90deg); }
  50% { transform: translate(0, -50px) rotate(180deg); }
  75% { transform: translate(-30px, -30px) rotate(270deg); }
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.hero-badge {
  display: inline-block;
  background: rgba(255, 255, 255, 0.15);
  color: #ffffff;
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 24px;
  animation: fadeInUp 0.6s ease-out;
}

.hero-section h2 {
  font-size: 48px;
  color: #ffffff;
  margin: 0 0 20px;
  font-weight: 700;
  animation: fadeInUp 0.6s ease-out 0.1s both;
}

.hero-section p {
  color: rgba(255, 255, 255, 0.85);
  font-size: 18px;
  margin: 0 0 40px;
  line-height: 1.7;
  animation: fadeInUp 0.6s ease-out 0.2s both;
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: 48px;
  animation: fadeInUp 0.6s ease-out 0.3s both;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-number {
  font-size: 36px;
  font-weight: 700;
  color: #f6e05e;
}

.stat-label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  margin-top: 4px;
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Page Header - 知识点页面 */
.page-header {
  background: linear-gradient(135deg, #1a365d 0%, #2c5282 100%);
  padding: 24px;
}

.page-header-content {
  max-width: 1200px;
  margin: 0 auto;
}

.breadcrumb-wrapper {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
}

.breadcrumb-home {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #ffffff;
  text-decoration: none;
  font-size: 15px;
  font-weight: 600;
  padding: 8px 14px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 6px;
  transition: all 0.2s ease;
}

.breadcrumb-home:hover {
  background: rgba(255, 255, 255, 0.25);
}

.breadcrumb-sep {
  color: rgba(255, 255, 255, 0.5);
  margin: 0 12px;
  font-size: 14px;
}

.breadcrumb-item {
  color: rgba(255, 255, 255, 0.8);
  font-size: 15px;
  font-weight: 500;
}

.breadcrumb-current {
  color: #f6e05e;
  font-size: 15px;
  font-weight: 600;
}

.page-info {
  display: flex;
  align-items: baseline;
  gap: 16px;
  flex-wrap: wrap;
}

.page-title {
  margin: 0;
  font-size: 24px;
  color: #ffffff;
  font-weight: 700;
}

.page-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.65);
  font-size: 13px;
}

.meta-divider {
  color: rgba(255, 255, 255, 0.4);
}

/* Main Content */
.el-main {
  max-width: 100%;
  margin: 0;
  width: 100%;
  padding: 0;
  min-height: calc(100vh - 300px);
}

/* Footer Styles */
.main-footer {
  height: 80px !important;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #1a365d;
  margin-top: 0;
  padding: 0 !important;
}

.footer-content {
  text-align: center;
}

.footer-content p {
  margin: 0;
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
