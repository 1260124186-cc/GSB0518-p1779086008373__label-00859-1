<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. 什么是高阶函数</h3>
        <p>高阶函数是接收函数作为参数或返回函数的函数。</p>
        <CodeBlock :code="basicCode" />

        <h3>2. 内置高阶函数</h3>
        <p>JavaScript 数组提供了许多内置的高阶函数。</p>
        <CodeBlock :code="builtinCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const basicCode = `// 函数作为参数
function execute(fn) {
  fn();
}
execute(() => console.log("执行了！"));

// 函数作为返回值
function createGreeter(greeting) {
  return function(name) {
    return \`\${greeting}, \${name}!\`;
  };
}
const sayHello = createGreeter("你好");
console.log(sayHello("张三"));  // "你好, 张三!"`;

const builtinCode = `const numbers = [1, 2, 3, 4, 5];

// map - 转换每个元素
const doubled = numbers.map(n => n * 2);

// filter - 筛选元素
const evens = numbers.filter(n => n % 2 === 0);

// reduce - 累积计算
const sum = numbers.reduce((acc, n) => acc + n, 0);`;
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
