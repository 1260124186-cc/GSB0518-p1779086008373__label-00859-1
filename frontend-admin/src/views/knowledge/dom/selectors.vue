<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. 基本选择器</h3>
        <p>使用 <code>document</code> 对象的方法选择 DOM 元素。</p>
        <CodeBlock :code="basicCode" />

        <h3>2. querySelector 系列</h3>
        <p>使用 CSS 选择器语法选择元素，更加灵活。</p>
        <CodeBlock :code="querySelectorCode" />

        <h3>3. 选择器对比</h3>
        <p>不同选择器方法的特点和使用场景。</p>
        <CodeBlock :code="compareCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const basicCode = `// 通过 ID 选择（返回单个元素）
const header = document.getElementById('header');

// 通过类名选择（返回 HTMLCollection）
const items = document.getElementsByClassName('item');

// 通过标签名选择（返回 HTMLCollection）
const paragraphs = document.getElementsByTagName('p');

// 通过 name 属性选择
const inputs = document.getElementsByName('username');`;

const querySelectorCode = `// querySelector - 返回第一个匹配元素
const firstBtn = document.querySelector('button');
const nav = document.querySelector('#nav');
const active = document.querySelector('.active');

// 复杂选择器
const item = document.querySelector('ul.list > li:first-child');
const link = document.querySelector('a[href^="https"]');

// querySelectorAll - 返回所有匹配元素（NodeList）
const allBtns = document.querySelectorAll('button');
const allItems = document.querySelectorAll('.item');

// 遍历 NodeList
allBtns.forEach(btn => {
  console.log(btn.textContent);
});`;

const compareCode = `// getElementById - 最快，只能用 ID
document.getElementById('app');

// querySelector - 灵活，支持任意 CSS 选择器
document.querySelector('#app');  // 等效但稍慢

// getElementsByClassName - 返回实时集合
const live = document.getElementsByClassName('item');
// 添加新元素后，live 会自动更新

// querySelectorAll - 返回静态集合
const static_ = document.querySelectorAll('.item');
// 添加新元素后，static_ 不会更新

// 推荐使用
// - 简单 ID 选择：getElementById
// - 其他情况：querySelector / querySelectorAll`;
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
