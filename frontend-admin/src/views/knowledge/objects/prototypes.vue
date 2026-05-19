<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. 原型基础</h3>
        <p>每个 JavaScript 对象都有一个原型，对象从原型继承属性和方法。</p>
        <CodeBlock :code="basicCode" />

        <h3>2. 原型链</h3>
        <p>当访问对象属性时，JavaScript 会沿着原型链向上查找。</p>
        <CodeBlock :code="chainCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const basicCode = `function Person(name) {
  this.name = name;
}

// 在原型上添加方法
Person.prototype.greet = function() {
  return \`你好，我是\${this.name}\`;
};

const person1 = new Person("张三");
console.log(person1.greet());  // "你好，我是张三"`;

const chainCode = `// 原型链示例
function Animal(name) {
  this.name = name;
}
Animal.prototype.eat = function() {
  return \`\${this.name}在吃东西\`;
};

function Dog(name) {
  Animal.call(this, name);
}
Dog.prototype = Object.create(Animal.prototype);

const dog = new Dog("旺财");
console.log(dog.eat());  // "旺财在吃东西"`;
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
