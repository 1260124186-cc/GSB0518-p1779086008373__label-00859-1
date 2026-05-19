<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. 父子节点遍历</h3>
        <p>访问元素的父节点和子节点。</p>
        <CodeBlock :code="parentChildCode" />

        <h3>2. 兄弟节点遍历</h3>
        <p>访问元素的前后兄弟节点。</p>
        <CodeBlock :code="siblingCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const parentChildCode = `const element = document.querySelector('.item');

// 父节点
element.parentElement;

// 子节点
element.children;          // 所有子元素
element.firstElementChild; // 第一个子元素
element.lastElementChild;  // 最后一个子元素`;

const siblingCode = `const element = document.querySelector('.current');

// 兄弟节点
element.previousElementSibling; // 前一个元素
element.nextElementSibling;     // 后一个元素

// closest - 向上查找最近匹配的祖先
const card = element.closest('.card');`;
</script>

<style scoped>
.knowledge-page { width: 100%; }
.content-container { max-width: 1200px; margin: 0 auto; padding: 24px; }
.content-card { border: none; border-radius: 16px; box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06); background: #ffffff; }
.content-card:deep(.el-card__body) { padding: 40px; }
h3 { margin-top: 32px; margin-bottom: 16px; border-left: 4px solid #2b6cb0; padding-left: 16px; font-size: 20px; color: #1a365d; }
h3:first-child { margin-top: 0; }
p { line-height: 1.8; color: #4a5568; font-size: 15px; }
code { background: #ebf8ff; padding: 2px 8px; border-radius: 4px; font-family: 'Fira Code', monospace; font-size: 14px; color: #2b6cb0; border: 1px solid #bee3f8; }
</style>
