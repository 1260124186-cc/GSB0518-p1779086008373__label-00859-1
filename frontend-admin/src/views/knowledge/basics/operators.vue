<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. 算术运算符</h3>
        <p>用于执行数学运算，包括加、减、乘、除、取余等。</p>
        <CodeBlock :code="arithmeticCode" />

        <h3>2. 比较运算符</h3>
        <p>用于比较两个值，返回布尔值。注意 <code>==</code> 和 <code>===</code> 的区别。</p>
        <CodeBlock :code="comparisonCode" />

        <h3>3. 逻辑运算符</h3>
        <p>用于组合多个条件，包括与、或、非运算。</p>
        <CodeBlock :code="logicalCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const arithmeticCode = `// 基本运算
let a = 10 + 5;   // 15（加法）
let b = 10 - 5;   // 5（减法）
let c = 10 * 5;   // 50（乘法）
let d = 10 / 5;   // 2（除法）
let e = 10 % 3;   // 1（取余）
let f = 2 ** 3;   // 8（幂运算）

// 自增自减
let count = 0;
count++;  // 1
count--;  // 0`;

const comparisonCode = `// 相等比较
5 == "5"    // true（值相等，类型转换）
5 === "5"   // false（严格相等，类型不同）
5 != "5"    // false
5 !== "5"   // true

// 大小比较
10 > 5      // true
10 >= 10    // true
5 < 10      // true
5 <= 5      // true`;

const logicalCode = `// 与运算（&&）- 全真为真
true && true    // true
true && false   // false

// 或运算（||）- 有真为真
true || false   // true
false || false  // false

// 非运算（!）- 取反
!true           // false
!false          // true

// 短路求值
const name = user && user.name;
const value = input || "默认值";`;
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
