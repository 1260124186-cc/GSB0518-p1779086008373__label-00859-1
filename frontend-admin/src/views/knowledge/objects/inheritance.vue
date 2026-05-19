<template>
  <div class="knowledge-page">
    <div class="content-container">
      <el-card class="content-card">
        <h3>1. 类继承</h3>
        <p>使用 <code>extends</code> 关键字实现类的继承。</p>
        <CodeBlock :code="extendsCode" />

        <h3>2. super 关键字</h3>
        <p><code>super</code> 用于调用父类的构造函数和方法。</p>
        <CodeBlock :code="superCode" />

        <h3>3. 方法重写</h3>
        <p>子类可以重写父类的方法，实现多态。</p>
        <CodeBlock :code="overrideCode" />
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import CodeBlock from '../../../components/CodeBlock.vue';

const extendsCode = `// 父类
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    return \`\${this.name}发出声音\`;
  }
}

// 子类继承父类
class Dog extends Animal {
  constructor(name, breed) {
    super(name);  // 调用父类构造函数
    this.breed = breed;
  }

  // 子类特有方法
  fetch() {
    return \`\${this.name}在捡球\`;
  }
}

const dog = new Dog("旺财", "柴犬");
console.log(dog.speak());  // "旺财发出声音"
console.log(dog.fetch());  // "旺财在捡球"`;

const superCode = `class Vehicle {
  constructor(brand) {
    this.brand = brand;
  }

  start() {
    return \`\${this.brand}启动了\`;
  }
}

class Car extends Vehicle {
  constructor(brand, model) {
    // 必须先调用 super()
    super(brand);
    this.model = model;
  }

  start() {
    // 调用父类方法
    const parentResult = super.start();
    return \`\${parentResult}，型号：\${this.model}\`;
  }
}

const car = new Car("丰田", "卡罗拉");
console.log(car.start());
// "丰田启动了，型号：卡罗拉"`;

const overrideCode = `class Shape {
  area() {
    return 0;
  }

  describe() {
    return \`面积：\${this.area()}\`;
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }

  // 重写父类方法
  area() {
    return this.width * this.height;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  area() {
    return Math.PI * this.radius ** 2;
  }
}

const rect = new Rectangle(10, 5);
const circle = new Circle(7);

console.log(rect.describe());    // "面积：50"
console.log(circle.describe());  // "面积：153.93..."`;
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
