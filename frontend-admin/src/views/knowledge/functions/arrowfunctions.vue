<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. 箭头函数语法</h3>
        <p>箭头函数是 ES6 引入的更简洁的函数写法。</p>
        <CodeBlock :code="syntaxCode" />

        <h3>2. this 绑定</h3>
        <p>箭头函数没有自己的 <code>this</code>，它会捕获外层作用域的 <code>this</code>。</p>
        <CodeBlock :code="thisCode" />

        <h3>3. 使用场景</h3>
        <p>箭头函数适合用于回调函数，但不适合作为对象方法或构造函数。</p>
        <CodeBlock :code="usageCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const syntaxCode = `// 基本语法
const add = (a, b) => a + b;

// 单参数可省略括号
const double = x => x * 2;

// 无参数需要括号
const greet = () => "你好！";

// 多行需要花括号和 return
const sum = (a, b) => {
  const result = a + b;
  return result;
};

// 返回对象需要括号
const createUser = name => ({ name, id: Date.now() });`;

const thisCode = `// 普通函数的 this
const obj1 = {
  name: '张三',
  greet: function() {
    setTimeout(function() {
      console.log(this.name);  // undefined（this 指向 window）
    }, 100);
  }
};

// 箭头函数的 this
const obj2 = {
  name: '李四',
  greet: function() {
    setTimeout(() => {
      console.log(this.name);  // 李四（继承外层 this）
    }, 100);
  }
};`;

const usageCode = `// ✅ 适合：数组方法回调
const numbers = [1, 2, 3];
const doubled = numbers.map(n => n * 2);

// ✅ 适合：Promise 链
fetch('/api/data')
  .then(res => res.json())
  .then(data => console.log(data));

// ❌ 不适合：对象方法
const person = {
  name: '王五',
  greet: () => {
    console.log(this.name);  // undefined
  }
};

// ❌ 不适合：构造函数
const Person = (name) => {
  this.name = name;  // 错误
};`;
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
