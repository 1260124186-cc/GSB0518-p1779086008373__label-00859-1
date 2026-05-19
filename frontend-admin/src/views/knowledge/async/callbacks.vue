<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. 回调函数基础</h3>
        <p>回调函数是作为参数传递给另一个函数的函数，在特定时机被调用。</p>
        <CodeBlock :code="basicCode" />

        <h3>2. 异步回调</h3>
        <p>回调函数常用于处理异步操作的结果。</p>
        <CodeBlock :code="asyncCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const basicCode = `// 同步回调
const numbers = [1, 2, 3];
numbers.forEach(function(num) {
  console.log(num);
});

// 回调作为参数
function greet(name, callback) {
  const message = \`你好，\${name}！\`;
  callback(message);
}
greet("张三", msg => console.log(msg));`;

const asyncCode = `// setTimeout 回调
setTimeout(() => {
  console.log("1秒后执行");
}, 1000);

// 事件监听回调
button.addEventListener('click', function(event) {
  console.log("按钮被点击");
});`;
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
