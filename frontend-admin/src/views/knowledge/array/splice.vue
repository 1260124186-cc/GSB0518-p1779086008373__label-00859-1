<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. splice() 方法</h3>
        <p><code>splice()</code> 可以删除、替换或添加数组元素，会修改原数组。</p>
        <CodeBlock :code="spliceCode" />

        <h3>2. slice() 方法</h3>
        <p><code>slice()</code> 返回数组的一部分浅拷贝，不修改原数组。</p>
        <CodeBlock :code="sliceCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const spliceCode = `const arr = ['a', 'b', 'c', 'd', 'e'];

// 删除元素
arr.splice(2, 1);  // 从索引2删除1个
console.log(arr);  // ['a', 'b', 'd', 'e']

// 插入元素
arr.splice(2, 0, 'new');
console.log(arr);  // ['a', 'b', 'new', 'd', 'e']`;

const sliceCode = `const fruits = ['苹果', '香蕉', '橙子', '葡萄', '西瓜'];

// slice(起始索引, 结束索引)
const citrus = fruits.slice(1, 3);
console.log(citrus);  // ['香蕉', '橙子']

// 负数索引
const last2 = fruits.slice(-2);
console.log(last2);  // ['葡萄', '西瓜']`;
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
