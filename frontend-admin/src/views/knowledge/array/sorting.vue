<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. 基本排序（字符串）</h3>
        <p>默认情况下，<code>sort()</code> 方法将值作为字符串进行排序。</p>
        <CodeBlock :code="stringSortCode" />

        <h3>2. 数字排序</h3>
        <p>要正确排序数字，必须提供比较函数。</p>
        <CodeBlock :code="numberSortCode" />

        <h3>3. 对象排序</h3>
        <p>实际应用中经常需要按特定属性对对象数组进行排序。</p>
        <CodeBlock :code="objectSortCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const stringSortCode = `const fruits = ["Banana", "Orange", "Apple", "Mango"];
fruits.sort();
console.log(fruits);
// ["Apple", "Banana", "Mango", "Orange"]`;

const numberSortCode = `const points = [40, 100, 1, 5, 25, 10];

// 升序
points.sort((a, b) => a - b);
console.log(points); // [1, 5, 10, 25, 40, 100]

// 降序
points.sort((a, b) => b - a);`;

const objectSortCode = `const users = [
  { name: 'Edward', age: 21 },
  { name: 'Sharpe', age: 37 },
  { name: 'And', age: 45 }
];

// 按年龄排序
users.sort((a, b) => a.age - b.age);`;
</script>

<style scoped>
.knowledge-page {
  width: 100%;
}

.content-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 24px;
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
