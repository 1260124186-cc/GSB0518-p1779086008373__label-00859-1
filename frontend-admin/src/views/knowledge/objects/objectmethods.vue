<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. Object.keys/values/entries</h3>
        <p>获取对象的键、值或键值对数组。</p>
        <CodeBlock :code="keysCode" />

        <h3>2. Object.assign 与展开运算符</h3>
        <p>用于合并对象或浅拷贝对象。</p>
        <CodeBlock :code="assignCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const keysCode = `const person = { name: '张三', age: 25, city: '北京' };

// 获取所有键
console.log(Object.keys(person));  // ['name', 'age', 'city']

// 获取所有值
console.log(Object.values(person));  // ['张三', 25, '北京']

// 获取键值对
console.log(Object.entries(person));
// [['name', '张三'], ['age', 25], ['city', '北京']]`;

const assignCode = `// Object.assign - 合并对象
const target = { a: 1 };
const result = Object.assign(target, { b: 2 }, { c: 3 });
console.log(result);  // { a: 1, b: 2, c: 3 }

// 展开运算符（推荐）
const merged = { ...{ a: 1 }, ...{ b: 2 } };
console.log(merged);  // { a: 1, b: 2 }`;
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
