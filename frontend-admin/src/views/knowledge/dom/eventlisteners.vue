<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. 添加事件监听</h3>
        <p>使用 <code>addEventListener</code> 为元素绑定事件处理函数。</p>
        <CodeBlock :code="addCode" />

        <h3>2. 事件对象</h3>
        <p>事件处理函数接收一个事件对象，包含事件的详细信息。</p>
        <CodeBlock :code="eventObjCode" />

        <h3>3. 事件委托</h3>
        <p>利用事件冒泡，在父元素上统一处理子元素的事件。</p>
        <CodeBlock :code="delegationCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const addCode = `// 添加事件监听
const btn = document.querySelector('button');

btn.addEventListener('click', function(event) {
  console.log('按钮被点击');
});

// 使用箭头函数
btn.addEventListener('click', (e) => {
  console.log('点击位置:', e.clientX, e.clientY);
});

// 移除事件监听（需要使用命名函数）
function handleClick() {
  console.log('点击');
}
btn.addEventListener('click', handleClick);
btn.removeEventListener('click', handleClick);

// 只执行一次
btn.addEventListener('click', () => {
  console.log('只执行一次');
}, { once: true });`;

const eventObjCode = `element.addEventListener('click', (event) => {
  // 事件类型
  console.log(event.type);  // 'click'

  // 目标元素
  console.log(event.target);        // 实际触发事件的元素
  console.log(event.currentTarget); // 绑定事件的元素

  // 鼠标位置
  console.log(event.clientX, event.clientY);  // 相对视口
  console.log(event.pageX, event.pageY);      // 相对页面

  // 阻止默认行为
  event.preventDefault();

  // 阻止事件冒泡
  event.stopPropagation();
});

// 键盘事件
input.addEventListener('keydown', (e) => {
  console.log(e.key);      // 按键值 'Enter'
  console.log(e.keyCode);  // 键码 13（已废弃）
  console.log(e.ctrlKey);  // 是否按住 Ctrl
});`;

const delegationCode = `// ❌ 为每个子元素绑定事件
document.querySelectorAll('li').forEach(li => {
  li.addEventListener('click', handleClick);
});

// ✅ 事件委托 - 在父元素上绑定
const list = document.querySelector('ul');

list.addEventListener('click', (e) => {
  // 检查是否点击了 li 元素
  if (e.target.tagName === 'LI') {
    console.log('点击了:', e.target.textContent);
  }

  // 或使用 closest 查找最近的匹配元素
  const item = e.target.closest('li');
  if (item) {
    console.log('点击了列表项');
  }
});

// 优点：
// 1. 减少事件监听器数量
// 2. 动态添加的子元素自动生效
// 3. 内存占用更少`;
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
