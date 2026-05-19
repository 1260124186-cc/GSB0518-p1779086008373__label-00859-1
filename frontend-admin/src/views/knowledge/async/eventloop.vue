<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. 事件循环概念</h3>
        <p>JavaScript 是单线程的，通过事件循环机制处理异步操作。</p>
        <CodeBlock :code="conceptCode" />

        <h3>2. 宏任务与微任务</h3>
        <p>任务队列分为宏任务和微任务，执行顺序有所不同。</p>
        <CodeBlock :code="taskCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const conceptCode = `console.log("1");  // 同步

setTimeout(() => {
  console.log("2");  // 宏任务
}, 0);

Promise.resolve().then(() => {
  console.log("3");  // 微任务
});

console.log("4");  // 同步

// 输出顺序: 1, 4, 3, 2`;

const taskCode = `// 宏任务：setTimeout、setInterval、I/O
// 微任务：Promise.then、queueMicrotask

setTimeout(() => console.log("宏任务"), 0);

Promise.resolve()
  .then(() => console.log("微任务1"))
  .then(() => console.log("微任务2"));

// 输出: 微任务1, 微任务2, 宏任务`;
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
