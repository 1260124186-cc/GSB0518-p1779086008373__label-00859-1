<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. map() 方法</h3>
        <p><code>map()</code> 创建一个新数组，其结果是对原数组每个元素调用函数后的返回值。</p>
        <CodeBlock :code="mapCode" />

        <h3>2. filter() 方法</h3>
        <p><code>filter()</code> 创建一个新数组，包含所有通过测试函数的元素。</p>
        <CodeBlock :code="filterCode" />

        <h3>3. 链式调用</h3>
        <p>可以将 <code>map()</code> 和 <code>filter()</code> 链式组合使用。</p>
        <CodeBlock :code="chainCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const mapCode = `const numbers = [1, 2, 3, 4, 5];

// 每个元素乘以 2
const doubled = numbers.map(num => num * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

// 提取对象属性
const users = [
  { name: '张三', age: 25 },
  { name: '李四', age: 30 }
];
const names = users.map(user => user.name);
console.log(names); // ['张三', '李四']`;

const filterCode = `const numbers = [1, 2, 3, 4, 5, 6];

// 筛选偶数
const evens = numbers.filter(num => num % 2 === 0);
console.log(evens); // [2, 4, 6]

// 筛选对象
const products = [
  { name: '手机', price: 5000 },
  { name: '耳机', price: 200 },
  { name: '电脑', price: 8000 }
];
const expensive = products.filter(p => p.price > 1000);
// [{ name: '手机', price: 5000 }, { name: '电脑', price: 8000 }]`;

const chainCode = `const users = [
  { name: '张三', age: 17, active: true },
  { name: '李四', age: 25, active: false },
  { name: '王五', age: 30, active: true }
];

// 获取所有活跃成年用户的名字
const activeAdultNames = users
  .filter(user => user.age >= 18)
  .filter(user => user.active)
  .map(user => user.name);

console.log(activeAdultNames); // ['王五']`;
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
