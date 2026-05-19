<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. 什么是严格模式</h3>
        <p>严格模式是 ES5 引入的一种更严格的 JavaScript 解析和执行模式，可以帮助捕获常见错误。</p>
        <CodeBlock :code="introCode" />

        <h3>2. 严格模式的限制</h3>
        <p>严格模式禁止了一些不安全的操作和语法。</p>
        <CodeBlock :code="restrictionsCode" />

        <h3>3. 使用建议</h3>
        <p>现代 JavaScript 模块默认启用严格模式，推荐始终使用严格模式编写代码。</p>
        <CodeBlock :code="recommendCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const introCode = `// 在脚本开头启用严格模式
"use strict";

// 或在函数内启用
function myFunction() {
  "use strict";
  // 函数内使用严格模式
}

// ES6 模块自动启用严格模式
// import/export 语法的文件默认严格模式`;

const restrictionsCode = `"use strict";

// 1. 禁止使用未声明的变量
x = 10;  // 错误：x 未定义

// 2. 禁止删除变量或函数
let y = 1;
delete y;  // 错误

// 3. 禁止重复参数名
function sum(a, a) {}  // 错误

// 4. 禁止八进制字面量
let num = 010;  // 错误

// 5. this 在普通函数中为 undefined
function showThis() {
  console.log(this);  // undefined
}`;

const recommendCode = `// 推荐：使用 ES6 模块（自动严格模式）
// utils.js
export function helper() {
  // 自动严格模式
}

// 推荐：类中自动严格模式
class MyClass {
  method() {
    // 自动严格模式
  }
}

// 好处：
// - 更早发现错误
// - 更安全的代码
// - 为未来 JavaScript 版本做准备`;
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
