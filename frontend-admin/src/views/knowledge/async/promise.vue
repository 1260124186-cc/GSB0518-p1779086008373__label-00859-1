<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. Promise 基础</h3>
        <p>Promise 是处理异步操作的对象，有三种状态：pending、fulfilled、rejected。</p>
        <CodeBlock :code="basicCode" />

        <h3>2. Promise 链式调用</h3>
        <p>使用 <code>then()</code> 和 <code>catch()</code> 处理异步结果。</p>
        <CodeBlock :code="chainCode" />

        <h3>3. Promise 静态方法</h3>
        <p>Promise.all、Promise.race 等方法处理多个 Promise。</p>
        <CodeBlock :code="staticCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const basicCode = `// 创建 Promise
const promise = new Promise((resolve, reject) => {
  // 异步操作
  setTimeout(() => {
    const success = true;
    if (success) {
      resolve("操作成功！");
    } else {
      reject("操作失败！");
    }
  }, 1000);
});

// 使用 Promise
promise
  .then(result => console.log(result))
  .catch(error => console.error(error));`;

const chainCode = `// 链式调用
fetch('/api/user')
  .then(response => response.json())
  .then(user => {
    console.log(user);
    return fetch(\`/api/posts/\${user.id}\`);
  })
  .then(response => response.json())
  .then(posts => console.log(posts))
  .catch(error => console.error("请求失败:", error))
  .finally(() => console.log("请求完成"));

// 返回值传递
Promise.resolve(1)
  .then(x => x + 1)  // 2
  .then(x => x * 2)  // 4
  .then(x => console.log(x));  // 4`;

const staticCode = `// Promise.all - 全部完成
const p1 = Promise.resolve(1);
const p2 = Promise.resolve(2);
const p3 = Promise.resolve(3);

Promise.all([p1, p2, p3])
  .then(values => console.log(values));  // [1, 2, 3]

// Promise.race - 最快完成
Promise.race([
  new Promise(r => setTimeout(() => r("慢"), 200)),
  new Promise(r => setTimeout(() => r("快"), 100))
]).then(result => console.log(result));  // "快"

// Promise.allSettled - 全部结束（不管成功失败）
Promise.allSettled([
  Promise.resolve("成功"),
  Promise.reject("失败")
]).then(results => console.log(results));

// Promise.any - 任一成功
Promise.any([
  Promise.reject("错误1"),
  Promise.resolve("成功"),
  Promise.reject("错误2")
]).then(result => console.log(result));  // "成功"`;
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
