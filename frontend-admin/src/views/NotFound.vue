<template>
  <div class="not-found">
    <div class="content">
      <h1>404</h1>
      <p>页面未找到</p>
      <router-link to="/" class="back-home">返回首页</router-link>
    </div>
  </div>
</template>

<style scoped>
.not-found {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  text-align: center;
}
.content h1 {
  font-size: 72px;
  color: #1a365d;
  margin: 0;
}
.content p {
  font-size: 18px;
  color: #718096;
  margin: 16px 0 32px;
}
.back-home {
  display: inline-block;
  padding: 12px 24px;
  background: #2b6cb0;
  color: #fff;
  border-radius: 8px;
  text-decoration: none;
  transition: background 0.2s;
}
.back-home:hover {
  background: #1a365d;
}
</style>
