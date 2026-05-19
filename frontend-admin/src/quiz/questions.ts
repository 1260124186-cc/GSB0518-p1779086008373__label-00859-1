import type { SectionQuiz } from './types'

const quizzes: SectionQuiz[] = [
  {
    sectionKey: 'basics',
    sectionTitle: '基础',
    questions: [
      {
        id: 'basics-1',
        type: 'single',
        question: '以下哪个关键字声明的变量不能重新赋值？',
        options: ['var', 'let', 'const', 'function'],
        answer: 'const',
        explanation: 'const 声明的变量是常量，一旦赋值就不能重新赋值。let 和 var 声明的变量可以重新赋值。',
        knowledgePath: '/knowledge/basics/variables',
        knowledgeLabel: '变量 (let/const)',
        points: 10
      },
      {
        id: 'basics-2',
        type: 'multiple',
        question: '以下哪些是 JavaScript 的原始类型？（多选）',
        options: ['string', 'number', 'object', 'boolean', 'undefined', 'array'],
        answer: ['string', 'number', 'boolean', 'undefined'],
        explanation: 'JavaScript 的原始类型包括 string、number、boolean、undefined、null、symbol 和 bigint。object 和 array 属于引用类型。',
        knowledgePath: '/knowledge/basics/datatypes',
        knowledgeLabel: '数据类型',
        points: 10
      },
      {
        id: 'basics-3',
        type: 'judge',
        question: '== 运算符在比较时会进行类型转换，而 === 不会。',
        options: ['正确', '错误'],
        answer: '正确',
        explanation: '== 是宽松相等运算符，会在比较前进行类型转换；=== 是严格相等运算符，不会进行类型转换，要求类型和值都相同。',
        knowledgePath: '/knowledge/basics/operators',
        knowledgeLabel: '运算符',
        points: 10
      },
      {
        id: 'basics-4',
        type: 'code-fill',
        question: '请写出将字符串 "123" 转换为数字的表达式（使用 Number 构造函数）：',
        answer: 'Number("123")',
        codeMatchMode: 'contains',
        explanation: 'Number("123") 将字符串 "123" 转换为数字 123。也可以使用 parseInt("123") 或 +"123"。',
        knowledgePath: '/knowledge/basics/typeconversion',
        knowledgeLabel: '类型转换',
        points: 10
      },
      {
        id: 'basics-5',
        type: 'single',
        question: '"use strict" 的作用是什么？',
        options: ['启用严格模式，禁止某些不安全操作', '声明变量', '定义函数', '导入模块'],
        answer: '启用严格模式，禁止某些不安全操作',
        explanation: '"use strict" 启用严格模式，会禁止一些不安全的操作，如隐式全局变量、删除不可删除的属性等，帮助编写更安全的代码。',
        knowledgePath: '/knowledge/basics/strictmode',
        knowledgeLabel: '严格模式',
        points: 10
      },
      {
        id: 'basics-6',
        type: 'judge',
        question: 'let 声明的变量存在变量提升（hoisting）。',
        options: ['正确', '错误'],
        answer: '正确',
        explanation: 'let 声明的变量确实存在变量提升，但在声明之前处于"暂时性死区"（TDZ），访问会报 ReferenceError。这和 var 的提升不同，var 提升后值为 undefined。',
        knowledgePath: '/knowledge/basics/variables',
        knowledgeLabel: '变量 (let/const)',
        points: 10
      }
    ]
  },
  {
    sectionKey: 'array',
    sectionTitle: '数组',
    questions: [
      {
        id: 'array-1',
        type: 'single',
        question: '[3, 1, 2].sort() 的结果是？',
        options: ['[1, 2, 3]', '[3, 1, 2]', '[3, 2, 1]', '抛出错误'],
        answer: '[1, 2, 3]',
        explanation: '不带比较函数的 sort() 会将元素转为字符串再排序。对于单数字，字符串排序和数字排序结果一致。',
        knowledgePath: '/knowledge/array/sorting',
        knowledgeLabel: '排序',
        points: 10
      },
      {
        id: 'array-2',
        type: 'multiple',
        question: '以下哪些数组方法不会修改原数组？（多选）',
        options: ['map', 'filter', 'splice', 'slice', 'push', 'reduce'],
        answer: ['map', 'filter', 'slice', 'reduce'],
        explanation: 'map、filter、slice、reduce 都返回新数组或新值，不修改原数组。splice 和 push 会修改原数组。',
        knowledgePath: '/knowledge/array/mapfilter',
        knowledgeLabel: 'Map & Filter',
        points: 10
      },
      {
        id: 'array-3',
        type: 'code-fill',
        question: '使用 reduce 方法对数组 [1,2,3] 求和，请补全：[1,2,3].reduce((acc, cur) => ______, 0)',
        answer: 'acc + cur',
        codeMatchMode: 'contains',
        explanation: 'reduce 的回调函数接收累加器 acc 和当前值 cur，求和即为 acc + cur，初始值为 0。',
        knowledgePath: '/knowledge/array/reduce',
        knowledgeLabel: 'Reduce',
        points: 10
      },
      {
        id: 'array-4',
        type: 'judge',
        question: 'splice() 方法始终会修改原数组。',
        options: ['正确', '错误'],
        answer: '正确',
        explanation: 'splice() 是一个修改原数组的方法，它会直接在原数组上进行删除、插入或替换操作，并返回被删除的元素。',
        knowledgePath: '/knowledge/array/splice',
        knowledgeLabel: '截取与拼接',
        points: 10
      },
      {
        id: 'array-5',
        type: 'single',
        question: 'const [a, , c] = [1, 2, 3] 执行后，c 的值是？',
        options: ['2', '3', 'undefined', '报错'],
        answer: '3',
        explanation: '解构赋值中可以用逗号跳过某个位置。这里跳过了第二个元素 2，所以 c 对应第三个元素 3。',
        knowledgePath: '/knowledge/array/destructuring',
        knowledgeLabel: '解构赋值',
        points: 10
      }
    ]
  },
  {
    sectionKey: 'functions',
    sectionTitle: '函数',
    questions: [
      {
        id: 'functions-1',
        type: 'single',
        question: '箭头函数与普通函数的关键区别是什么？',
        options: ['箭头函数没有自己的 this', '箭头函数不能有参数', '箭头函数运行更快', '箭头函数不能返回值'],
        answer: '箭头函数没有自己的 this',
        explanation: '箭头函数不会创建自己的 this 上下文，它会捕获定义时所在作用域的 this 值，这在回调中非常实用。',
        knowledgePath: '/knowledge/functions/arrow',
        knowledgeLabel: '箭头函数',
        points: 10
      },
      {
        id: 'functions-2',
        type: 'judge',
        question: '闭包是指函数能够访问其外部作用域中的变量，即使外部函数已经执行完毕。',
        options: ['正确', '错误'],
        answer: '正确',
        explanation: '闭包的本质就是函数与其词法环境的组合。即使外部函数执行完毕，内部函数仍能访问外部函数的变量，因为这些变量被闭包引用而不会被垃圾回收。',
        knowledgePath: '/knowledge/functions/closures',
        knowledgeLabel: '闭包',
        points: 10
      },
      {
        id: 'functions-3',
        type: 'multiple',
        question: '以下哪些是高阶函数的特点？（多选）',
        options: ['接收函数作为参数', '返回一个函数', '必须是箭头函数', '必须使用 this'],
        answer: ['接收函数作为参数', '返回一个函数'],
        explanation: '高阶函数的定义是：接收函数作为参数，或者返回一个函数的函数。与是否是箭头函数或是否使用 this 无关。',
        knowledgePath: '/knowledge/functions/higherorder',
        knowledgeLabel: '高阶函数',
        points: 10
      },
      {
        id: 'functions-4',
        type: 'code-fill',
        question: '写出递归求阶乘的返回语句：if (n <= 1) return 1; return ______;',
        answer: 'n * factorial(n - 1)',
        codeMatchMode: 'contains',
        explanation: '阶乘的递归定义：n! = n × (n-1)!，所以返回 n * factorial(n - 1)。基准条件是 n <= 1 时返回 1。',
        knowledgePath: '/knowledge/functions/recursion',
        knowledgeLabel: '递归',
        points: 10
      },
      {
        id: 'functions-5',
        type: 'single',
        question: '以下代码输出什么？\nconst f = () => arguments;',
        options: ['返回传入的参数对象', '抛出 ReferenceError', '返回 undefined', '返回空对象'],
        answer: '抛出 ReferenceError',
        explanation: '箭头函数没有自己的 arguments 对象。在箭头函数中使用 arguments 会沿作用域链向上查找，如果外层也没有，则抛出 ReferenceError。',
        knowledgePath: '/knowledge/functions/arrow',
        knowledgeLabel: '箭头函数',
        points: 10
      }
    ]
  },
  {
    sectionKey: 'objects',
    sectionTitle: '对象',
    questions: [
      {
        id: 'objects-1',
        type: 'single',
        question: 'JavaScript 中每个对象都有一个 __proto__ 属性，它指向什么？',
        options: ['自身', '构造函数的 prototype', 'null', '全局对象'],
        answer: '构造函数的 prototype',
        explanation: '__proto__ 是对象的原型引用，指向创建该对象的构造函数的 prototype 属性。这是原型链查找的基础。',
        knowledgePath: '/knowledge/objects/prototypes',
        knowledgeLabel: '原型',
        points: 10
      },
      {
        id: 'objects-2',
        type: 'judge',
        question: 'ES6 的 class 本质上是语法糖，底层仍然是基于原型的继承机制。',
        options: ['正确', '错误'],
        answer: '正确',
        explanation: 'ES6 的 class 只是更优雅的语法，JavaScript 的继承机制本质上仍然是基于原型的，class 并没有引入新的继承模型。',
        knowledgePath: '/knowledge/objects/classes',
        knowledgeLabel: '类',
        points: 10
      },
      {
        id: 'objects-3',
        type: 'single',
        question: '子类继承父类时，必须在 constructor 中调用 super()，否则会怎样？',
        options: ['返回 undefined', '抛出 ReferenceError', '自动调用父类构造函数', '没有任何影响'],
        answer: '抛出 ReferenceError',
        explanation: '在子类的 constructor 中必须先调用 super() 才能使用 this，否则会抛出 ReferenceError: Must call super constructor in derived class before accessing \'this\'。',
        knowledgePath: '/knowledge/objects/inheritance',
        knowledgeLabel: '继承',
        points: 10
      },
      {
        id: 'objects-4',
        type: 'code-fill',
        question: '使用 Object.keys() 获取 obj 的所有键名：const keys = ______;',
        answer: 'Object.keys(obj)',
        codeMatchMode: 'exact',
        explanation: 'Object.keys(obj) 返回一个由对象自身可枚举属性组成的数组。与之对应的还有 Object.values() 和 Object.entries()。',
        knowledgePath: '/knowledge/objects/methods',
        knowledgeLabel: 'Object 方法',
        points: 10
      },
      {
        id: 'objects-5',
        type: 'multiple',
        question: '以下哪些属于 Object 的静态方法？（多选）',
        options: ['Object.keys', 'Object.create', 'Object.prototype.toString', 'Object.assign', 'Object.freeze'],
        answer: ['Object.keys', 'Object.create', 'Object.assign', 'Object.freeze'],
        explanation: 'Object.keys、Object.create、Object.assign、Object.freeze 都是 Object 的静态方法。Object.prototype.toString 是原型方法，不是静态方法。',
        knowledgePath: '/knowledge/objects/methods',
        knowledgeLabel: 'Object 方法',
        points: 10
      }
    ]
  },
  {
    sectionKey: 'async',
    sectionTitle: '异步',
    questions: [
      {
        id: 'async-1',
        type: 'single',
        question: '回调地狱（Callback Hell）的主要原因是什么？',
        options: ['回调函数嵌套过深', '回调函数执行太慢', '回调函数参数太多', '回调函数无法传参'],
        answer: '回调函数嵌套过深',
        explanation: '回调地狱是指多层异步操作需要嵌套回调函数，导致代码缩进过深、难以阅读和维护。Promise 和 async/await 可以解决这个问题。',
        knowledgePath: '/knowledge/async/callbacks',
        knowledgeLabel: '回调函数',
        points: 10
      },
      {
        id: 'async-2',
        type: 'multiple',
        question: '以下哪些是 Promise 的状态？（多选）',
        options: ['pending', 'fulfilled', 'rejected', 'resolved', 'cancelled'],
        answer: ['pending', 'fulfilled', 'rejected'],
        explanation: 'Promise 有三种状态：pending（进行中）、fulfilled（已成功）、rejected（已失败）。resolved 不是独立状态，cancelled 不存在于 Promise 规范中。',
        knowledgePath: '/knowledge/async/promise',
        knowledgeLabel: 'Promise',
        points: 10
      },
      {
        id: 'async-3',
        type: 'judge',
        question: 'async 函数始终返回一个 Promise 对象。',
        options: ['正确', '错误'],
        answer: '正确',
        explanation: 'async 函数总是返回一个 Promise。即使函数体内返回的是一个普通值，也会被自动包装为 Promise.resolve(value)。',
        knowledgePath: '/knowledge/async/asyncawait',
        knowledgeLabel: 'Async/Await',
        points: 10
      },
      {
        id: 'async-4',
        type: 'code-fill',
        question: '使用 async/wait 获取 Promise 结果：const data = ______ myPromise;',
        answer: 'await',
        codeMatchMode: 'exact',
        explanation: 'await 用于等待 Promise 的解决，返回解决后的值。await 只能在 async 函数内部使用。',
        knowledgePath: '/knowledge/async/asyncawait',
        knowledgeLabel: 'Async/Await',
        points: 10
      },
      {
        id: 'async-5',
        type: 'single',
        question: '在事件循环中，微任务（microtask）什么时候执行？',
        options: ['在当前宏任务结束后立即执行', '在所有宏任务结束后执行', '在下一轮事件循环执行', '与宏任务交替执行'],
        answer: '在当前宏任务结束后立即执行',
        explanation: '微任务（如 Promise.then 回调）会在当前宏任务执行完毕后立即执行，优先于下一个宏任务。这就是事件循环的执行机制。',
        knowledgePath: '/knowledge/async/eventloop',
        knowledgeLabel: '事件循环',
        points: 10
      }
    ]
  },
  {
    sectionKey: 'dom',
    sectionTitle: 'DOM',
    questions: [
      {
        id: 'dom-1',
        type: 'single',
        question: 'document.querySelector() 返回的是什么？',
        options: ['匹配的第一个元素', '匹配的所有元素集合', 'null', '元素数组'],
        answer: '匹配的第一个元素',
        explanation: 'querySelector() 返回匹配 CSS 选择器的第一个元素，如果没有匹配则返回 null。querySelectorAll() 则返回所有匹配元素的 NodeList。',
        knowledgePath: '/knowledge/dom/selectors',
        knowledgeLabel: '选择器',
        points: 10
      },
      {
        id: 'dom-2',
        type: 'multiple',
        question: '以下哪些是 DOM 事件监听的正确方式？（多选）',
        options: ['addEventListener', 'onclick 属性', 'on- 属性', 'attachEvent'],
        answer: ['addEventListener', 'onclick 属性'],
        explanation: 'addEventListener 是标准的 DOM 事件监听方式。onclick 属性也可以但只能绑定一个处理函数。attachEvent 是 IE 旧方法，已废弃。',
        knowledgePath: '/knowledge/dom/eventlisteners',
        knowledgeLabel: '事件监听',
        points: 10
      },
      {
        id: 'dom-3',
        type: 'judge',
        question: 'parentNode 和 parentElement 在所有情况下返回的结果完全相同。',
        options: ['正确', '错误'],
        answer: '错误',
        explanation: 'parentElement 返回父元素节点，parentNode 返回父节点。在大多数情况下结果相同，但 document.documentElement.parentNode 是 document，而 document.documentElement.parentElement 是 null。',
        knowledgePath: '/knowledge/dom/traversal',
        knowledgeLabel: '遍历',
        points: 10
      },
      {
        id: 'dom-4',
        type: 'code-fill',
        question: '创建一个新的 div 元素：const div = ______;',
        answer: "document.createElement('div')",
        codeMatchMode: 'contains',
        explanation: "document.createElement('div') 创建一个新的 div 元素节点。创建后还需要 appendChild 或 insertBefore 将其添加到 DOM 中。",
        knowledgePath: '/knowledge/dom/manipulation',
        knowledgeLabel: '操作',
        points: 10
      },
      {
        id: 'dom-5',
        type: 'single',
        question: '以下哪个方法可以删除一个 DOM 元素？',
        options: ['element.remove()', 'element.delete()', 'element.destroy()', 'element.clear()'],
        answer: 'element.remove()',
        explanation: 'element.remove() 方法将元素从 DOM 树中删除。这是最简洁的方式，也可以用 parentNode.removeChild(element)。',
        knowledgePath: '/knowledge/dom/manipulation',
        knowledgeLabel: '操作',
        points: 10
      }
    ]
  }
]

export default quizzes

export function getQuizBySection(sectionKey: string): SectionQuiz | undefined {
  return quizzes.find(q => q.sectionKey === sectionKey)
}
