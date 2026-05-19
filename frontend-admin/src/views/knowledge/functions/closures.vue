<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. 什么是闭包</h3>
        <p>闭包是指函数能够访问其词法作用域中的变量，即使函数在其作用域外执行。</p>
        <CodeBlock :code="basicCode" />

        <h3>2. 闭包的应用</h3>
        <p>闭包常用于数据封装、工厂函数和模块模式。</p>
        <CodeBlock :code="usageCode" />

        <h3>3. 注意事项</h3>
        <p>闭包会保持对外部变量的引用，需要注意内存管理。</p>
        <CodeBlock :code="cautionCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const basicCode = `// 闭包示例
function outer() {
  const message = "你好";  // 外部变量

  function inner() {
    console.log(message);  // 访问外部变量
  }

  return inner;
}

const fn = outer();
fn();  // "你好" - inner 仍能访问 message

// 计数器示例
function createCounter() {
  let count = 0;
  return function() {
    return ++count;
  };
}

const counter = createCounter();
console.log(counter());  // 1
console.log(counter());  // 2`;

const usageCode = `// 数据封装（私有变量）
function createWallet(initial) {
  let balance = initial;  // 私有变量

  return {
    deposit(amount) { balance += amount; },
    withdraw(amount) { balance -= amount; },
    getBalance() { return balance; }
  };
}

const wallet = createWallet(100);
wallet.deposit(50);
console.log(wallet.getBalance());  // 150
// console.log(wallet.balance);  // undefined（无法直接访问）

// 工厂函数
function multiply(factor) {
  return num => num * factor;
}

const double = multiply(2);
const triple = multiply(3);
console.log(double(5));  // 10
console.log(triple(5));  // 15`;

const cautionCode = `// 循环中的闭包陷阱
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// 输出: 3, 3, 3（var 没有块级作用域）

// 解决方案1：使用 let
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// 输出: 0, 1, 2

// 解决方案2：使用 IIFE
for (var i = 0; i < 3; i++) {
  ((j) => {
    setTimeout(() => console.log(j), 100);
  })(i);
}
// 输出: 0, 1, 2`;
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
