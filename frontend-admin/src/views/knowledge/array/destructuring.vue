<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. 数组解构</h3>
        <p>解构赋值可以从数组中提取值，按位置赋给变量。</p>
        <CodeBlock :code="arrayCode" />

        <h3>2. 对象解构</h3>
        <p>从对象中提取属性值，按属性名赋给变量。</p>
        <CodeBlock :code="objectCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const arrayCode = `// 基本数组解构
const [a, b, c] = [1, 2, 3];
console.log(a, b, c);  // 1 2 3

// 交换变量
let x = 1, y = 2;
[x, y] = [y, x];
console.log(x, y);  // 2 1`;

const objectCode = `// 基本对象解构
const person = { name: '张三', age: 25 };
const { name, age } = person;
console.log(name, age);  // 张三 25

// 重命名
const { name: userName } = person;
console.log(userName);  // 张三`;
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
