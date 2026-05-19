<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. 声明</h3>
        <p>现代 JavaScript 使用 <code>let</code> 和 <code>const</code> 来声明变量。在现代项目中应避免使用 <code>var</code>，以防止作用域问题。</p>

        <CodeBlock :code="declarationCode" />

        <h3>2. 作用域</h3>
        <p><code>let</code> 和 <code>const</code> 是块级作用域，意味着它们只能在最近的花括号内（函数、if 语句或循环）访问。</p>

        <CodeBlock :code="scopeCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const declarationCode = `// 常量（不可重新赋值）
const pi = 3.14159;

// 可重新赋值的变量
let count = 0;
count = 1;

// 旧写法（应避免使用）
var user = "John";`;

const scopeCode = `if (true) {
  let blockScoped = "仅在此处可见";
  var globalScoped = "全局可见";
}

// console.log(blockScoped); // 错误：blockScoped 未定义
console.log(globalScoped); // 输出："全局可见"`;
</script>

<style scoped>
.knowledge-page {
  width: 100%;
}


.header-container {
  max-width: 1200px;
  margin: 0 auto;
}

.breadcrumb {
  margin-bottom: 32px;
}

.breadcrumb :deep(.el-breadcrumb__item) {
  display: flex;
  align-items: center;
}

.breadcrumb :deep(.el-breadcrumb__inner) {
  display: flex;
  align-items: center;
  gap: 6px;
  color: rgba(255, 255, 255, 0.7);
}

.breadcrumb :deep(.el-breadcrumb__inner.is-link) {
  color: rgba(255, 255, 255, 0.85);
  font-weight: 500;
}

.breadcrumb :deep(.el-breadcrumb__inner.is-link:hover) {
  color: #ffffff;
}

.breadcrumb :deep(.el-breadcrumb__separator) {
  color: rgba(255, 255, 255, 0.5);
}

.content-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
}

.content-card {
  border: none;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  background: #ffffff;
}

.content-card:deep(.el-card__body) {
  padding: 40px;
}

h3 {
  margin-top: 32px;
  margin-bottom: 16px;
  border-left: 4px solid #2b6cb0;
  padding-left: 16px;
  font-size: 20px;
  color: #1a365d;
}

h3:first-child {
  margin-top: 0;
}

p {
  line-height: 1.8;
  color: #4a5568;
  font-size: 15px;
}

code {
  background: #ebf8ff;
  padding: 2px 8px;
  border-radius: 4px;
  font-family: 'Fira Code', monospace;
  font-size: 14px;
  color: #2b6cb0;
  border: 1px solid #bee3f8;
}
</style>
