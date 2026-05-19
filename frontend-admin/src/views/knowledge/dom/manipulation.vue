<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. 创建和添加元素</h3>
        <p>动态创建 DOM 元素并添加到页面中。</p>
        <CodeBlock :code="createCode" />

        <h3>2. 修改和删除元素</h3>
        <p>修改元素的内容、属性，或从 DOM 中移除元素。</p>
        <CodeBlock :code="modifyCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const createCode = `// 创建元素
const div = document.createElement('div');
div.className = 'card';
div.textContent = 'Hello';

// 添加到 DOM
document.body.appendChild(div);
container.prepend(div);  // 添加到开头`;

const modifyCode = `const element = document.querySelector('.item');

// 修改内容
element.textContent = '新文本';
element.innerHTML = '<strong>加粗</strong>';

// 修改属性和样式
element.setAttribute('data-id', '123');
element.style.color = 'red';
element.classList.add('active');

// 删除元素
element.remove();`;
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
