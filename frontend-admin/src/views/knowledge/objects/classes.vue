<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. 类的基本语法</h3>
        <p>ES6 引入了 <code>class</code> 关键字，提供更清晰的面向对象语法。</p>
        <CodeBlock :code="basicCode" />

        <h3>2. 静态成员</h3>
        <p>静态属性和方法属于类本身，而不是实例。</p>
        <CodeBlock :code="staticCode" />

        <h3>3. 私有成员</h3>
        <p>使用 <code>#</code> 前缀定义私有字段和方法。</p>
        <CodeBlock :code="privateCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const basicCode = `class Person {
  // 构造函数
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  // 实例方法
  greet() {
    return \`你好，我是\${this.name}\`;
  }

  // getter
  get info() {
    return \`\${this.name}, \${this.age}岁\`;
  }

  // setter
  set info(value) {
    [this.name, this.age] = value.split(',');
  }
}

const person = new Person("张三", 25);
console.log(person.greet());  // "你好，我是张三"
console.log(person.info);     // "张三, 25岁"`;

const staticCode = `class MathUtils {
  // 静态属性
  static PI = 3.14159;

  // 静态方法
  static add(a, b) {
    return a + b;
  }

  static multiply(a, b) {
    return a * b;
  }
}

// 直接通过类名调用
console.log(MathUtils.PI);           // 3.14159
console.log(MathUtils.add(2, 3));    // 5

// 不能通过实例调用
const math = new MathUtils();
// math.add(2, 3);  // 错误`;

const privateCode = `class BankAccount {
  // 私有字段
  #balance = 0;

  constructor(initial) {
    this.#balance = initial;
  }

  // 私有方法
  #validate(amount) {
    return amount > 0 && amount <= this.#balance;
  }

  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
    }
  }

  withdraw(amount) {
    if (this.#validate(amount)) {
      this.#balance -= amount;
      return true;
    }
    return false;
  }

  getBalance() {
    return this.#balance;
  }
}

const account = new BankAccount(1000);
account.deposit(500);
console.log(account.getBalance());  // 1500
// console.log(account.#balance);   // 错误：私有字段`;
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
