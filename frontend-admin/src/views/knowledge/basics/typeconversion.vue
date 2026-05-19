<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. 显式类型转换</h3>
        <p>使用内置函数主动将值转换为其他类型。</p>
        <CodeBlock :code="explicitCode" />

        <h3>2. 隐式类型转换</h3>
        <p>JavaScript 在运算时会自动进行类型转换，这可能导致意外结果。</p>
        <CodeBlock :code="implicitCode" />

        <h3>3. 真值与假值</h3>
        <p>在布尔上下文中，某些值会被转换为 <code>false</code>（假值），其他为 <code>true</code>（真值）。</p>
        <CodeBlock :code="truthyCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const explicitCode = `// 转换为字符串
String(123)        // "123"
(123).toString()   // "123"

// 转换为数字
Number("123")      // 123
parseInt("123px")  // 123
parseFloat("3.14") // 3.14
+"42"              // 42（一元加号）

// 转换为布尔值
Boolean(1)         // true
Boolean(0)         // false
!!""               // false（双重否定）`;

const implicitCode = `// 字符串拼接
"5" + 3           // "53"（数字转字符串）
"5" - 3           // 2（字符串转数字）

// 比较运算
"10" > 9          // true（字符串转数字）
"10" > "9"        // false（字符串比较）

// 相等比较
null == undefined // true
"0" == false      // true
"0" === false     // false`;

const truthyCode = `// 假值（Falsy）
false
0
-0
""（空字符串）
null
undefined
NaN

// 真值（Truthy）- 除假值外的所有值
"0"        // true（非空字符串）
[]         // true（空数组）
{}         // true（空对象）
function(){} // true

// 实际应用
if (username) {
  console.log("用户名存在");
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
