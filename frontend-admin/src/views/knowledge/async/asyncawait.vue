<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. async/await 基础</h3>
        <p><code>async/await</code> 是 Promise 的语法糖，让异步代码看起来像同步代码。</p>
        <CodeBlock :code="basicCode" />

        <h3>2. 错误处理</h3>
        <p>使用 <code>try/catch</code> 处理 async 函数中的错误。</p>
        <CodeBlock :code="errorCode" />

        <h3>3. 并行执行</h3>
        <p>合理使用 await 避免不必要的串行等待。</p>
        <CodeBlock :code="parallelCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const basicCode = `// async 函数返回 Promise
async function fetchUser() {
  return { name: "张三" };
}
fetchUser().then(user => console.log(user));

// await 等待 Promise 完成
async function getData() {
  const response = await fetch('/api/data');
  const data = await response.json();
  return data;
}

// 对比 Promise 写法
function getDataPromise() {
  return fetch('/api/data')
    .then(response => response.json());
}`;

const errorCode = `// try/catch 错误处理
async function fetchData() {
  try {
    const response = await fetch('/api/data');
    if (!response.ok) {
      throw new Error(\`HTTP 错误: \${response.status}\`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("获取数据失败:", error);
    throw error;  // 重新抛出或返回默认值
  } finally {
    console.log("请求完成");
  }
}

// 调用时也可以 catch
fetchData()
  .then(data => console.log(data))
  .catch(error => console.error(error));`;

const parallelCode = `// ❌ 串行执行（慢）
async function serial() {
  const user = await fetchUser();      // 等待 1 秒
  const posts = await fetchPosts();    // 再等待 1 秒
  return { user, posts };              // 总共 2 秒
}

// ✅ 并行执行（快）
async function parallel() {
  const [user, posts] = await Promise.all([
    fetchUser(),
    fetchPosts()
  ]);
  return { user, posts };              // 总共 1 秒
}

// 循环中的 await
async function processItems(items) {
  // 串行处理
  for (const item of items) {
    await processItem(item);
  }

  // 并行处理
  await Promise.all(items.map(item => processItem(item)));
}`;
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
