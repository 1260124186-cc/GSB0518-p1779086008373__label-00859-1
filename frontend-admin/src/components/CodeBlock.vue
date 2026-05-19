<template>
  <div class="code-block-wrapper">
    <div class="code-header">
      <span class="lang-badge">JavaScript</span>
      <el-button
        type="primary"
        link
        size="small"
        @click="handleCopy"
        class="copy-btn"
      >
        <el-icon><CopyDocument /></el-icon> 复制
      </el-button>
    </div>
    <pre class="code-content"><code>{{ code }}</code></pre>
  </div>
</template>

<script setup lang="ts">
import { copyToClipboard } from '../api/utils';

const props = defineProps<{
  code: string
}>();

const handleCopy = () => {
  copyToClipboard(props.code);
};
</script>

<style scoped>
.code-block-wrapper {
  background: linear-gradient(145deg, #1e1e1e 0%, #252526 100%);
  border-radius: 12px;
  overflow: hidden;
  margin: 20px 0;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.code-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  background: linear-gradient(135deg, #2d2d2d 0%, #333333 100%);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.lang-badge {
  color: #a0a0a0;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.code-content {
  margin: 0;
  padding: 20px;
  color: #d4d4d4;
  font-family: 'Fira Code', 'Consolas', monospace;
  font-size: 14px;
  overflow-x: auto;
  line-height: 1.6;
}

.copy-btn {
  color: #a0a0a0;
  transition: color 0.2s;
}
.copy-btn:hover {
  color: #409eff;
}
</style>
