<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. 原始类型</h3>
        <p>JavaScript 有 7 种原始数据类型：<code>string</code>、<code>number</code>、<code>boolean</code>、<code>null</code>、<code>undefined</code>、<code>symbol</code> 和 <code>bigint</code>。</p>
        <CodeBlock :code="primitiveCode" />

        <h3>2. 引用类型</h3>
        <p>对象、数组和函数都是引用类型，它们存储的是内存地址的引用。</p>
        <CodeBlock :code="referenceCode" />

        <h3>3. 类型检测</h3>
        <p>使用 <code>typeof</code> 操作符可以检测变量的类型。</p>
        <CodeBlock :code="typeofCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const primitiveCode = `// 字符串
const name = "JavaScript";

// 数字（整数和浮点数）
const age = 25;
const price = 99.99;

// 布尔值
const isActive = true;

// null 和 undefined
const empty = null;
let notDefined;

// Symbol（唯一标识符）
const id = Symbol('id');

// BigInt（大整数）
const bigNumber = 9007199254740991n;`;

const referenceCode = `// 对象
const person = {
  name: "张三",
  age: 30
};

// 数组
const colors = ["红", "绿", "蓝"];

// 函数
const greet = function(name) {
  return "你好，" + name;
};`;

const typeofCode = `typeof "Hello"     // "string"
typeof 42          // "number"
typeof true        // "boolean"
typeof undefined   // "undefined"
typeof null        // "object" (历史遗留问题)
typeof {}          // "object"
typeof []          // "object"
typeof function(){} // "function"`;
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
