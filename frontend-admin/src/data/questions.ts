export type QuestionType = 'single' | 'multiple' | 'judge' | 'code-fill';
export type CodeMatchMode = 'exact' | 'contains';

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  topicPath: string;
  explanation: string;
}

export interface SingleChoiceQuestion extends BaseQuestion {
  type: 'single';
  question: string;
  options: string[];
  answer: number;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple';
  question: string;
  options: string[];
  answer: number[];
}

export interface JudgeQuestion extends BaseQuestion {
  type: 'judge';
  question: string;
  answer: boolean;
}

export interface CodeFillQuestion extends BaseQuestion {
  type: 'code-fill';
  question: string;
  codeTemplate: string;
  answer: string;
  matchMode?: CodeMatchMode;
}

export type Question = SingleChoiceQuestion | MultipleChoiceQuestion | JudgeQuestion | CodeFillQuestion;

export interface SectionQuiz {
  section: string;
  title: string;
  questions: Question[];
}

export const QUIZZES: Record<string, SectionQuiz> = {
  basics: {
    section: 'basics',
    title: '基础',
    questions: [
      {
        id: 'basics-1',
        type: 'single',
        question: '以下哪种变量声明方式在块级作用域中有效？',
        options: ['var', 'let', '两者都有效', '两者都无效'],
        answer: 1,
        topicPath: '/knowledge/basics/variables',
        explanation: 'let 声明的变量具有块级作用域，var 是函数作用域。'
      },
      {
        id: 'basics-2',
        type: 'judge',
        question: 'const 声明的对象属性是不可修改的。',
        answer: false,
        topicPath: '/knowledge/basics/variables',
        explanation: 'const 只保证变量引用不变，对象属性依然可以被修改。'
      },
      {
        id: 'basics-3',
        type: 'single',
        question: 'typeof null 的结果是什么？',
        options: ['"null"', '"undefined"', '"object"', '"number"'],
        answer: 2,
        topicPath: '/knowledge/basics/datatypes',
        explanation: '这是 JavaScript 的历史遗留 bug，typeof null 返回 "object"。'
      },
      {
        id: 'basics-4',
        type: 'multiple',
        question: '以下哪些是 JavaScript 的基本数据类型？（多选）',
        options: ['number', 'string', 'array', 'boolean', 'object', 'undefined'],
        answer: [0, 1, 3, 5],
        topicPath: '/knowledge/basics/datatypes',
        explanation: '基本类型包括 number、string、boolean、undefined、null、symbol、bigint。array 和 object 是引用类型。'
      },
      {
        id: 'basics-5',
        type: 'code-fill',
        question: '补全声明常量的语句：',
        codeTemplate: '__PI = 3.14159;',
        answer: 'const',
        matchMode: 'exact',
        topicPath: '/knowledge/basics/variables',
        explanation: 'const 用于声明常量，不可重新赋值。'
      },
      {
        id: 'basics-6',
        type: 'judge',
        question: '严格模式下，未声明变量会报错。',
        answer: true,
        topicPath: '/knowledge/basics/strictmode',
        explanation: '严格模式消除了隐式全局变量的问题。'
      },
      {
        id: 'basics-7',
        type: 'code-fill',
        question: '补全类型转换表达式：',
        codeTemplate: 'const num = ____("42");',
        answer: 'Number',
        matchMode: 'exact',
        topicPath: '/knowledge/basics/typeconversion',
        explanation: 'Number() 函数将字符串转为数字。'
      },
      {
        id: 'basics-8',
        type: 'single',
        question: 'NaN === NaN 的结果是？',
        options: ['true', 'false', 'undefined', '报错'],
        answer: 1,
        topicPath: '/knowledge/basics/operators',
        explanation: 'NaN 是唯一不等于自身的值，NaN === NaN 返回 false。'
      }
    ]
  },
  array: {
    section: 'array',
    title: '数组',
    questions: [
      {
        id: 'array-1',
        type: 'single',
        question: '[1, 2, 3].map(x => x * 2) 的结果是？',
        options: ['[1,2,3]', '[2,4,6]', '[1,4,9]', '报错'],
        answer: 1,
        topicPath: '/knowledge/array/mapfilter',
        explanation: 'map 对每个元素执行回调并返回新数组，每个元素乘以 2 得到 [2,4,6]。'
      },
      {
        id: 'array-2',
        type: 'judge',
        question: 'splice 方法会改变原数组。',
        answer: true,
        topicPath: '/knowledge/array/splice',
        explanation: 'splice 直接修改原数组，slice 则返回新数组。'
      },
      {
        id: 'array-3',
        type: 'multiple',
        question: '以下哪些方法会改变原数组？（多选）',
        options: ['push', 'map', 'splice', 'sort', 'concat'],
        answer: [0, 2, 3],
        topicPath: '/knowledge/array/splice',
        explanation: 'push、splice、sort 会修改原数组；map 和 concat 返回新数组。'
      },
      {
        id: 'array-4',
        type: 'single',
        question: '[3, 1, 2].sort((a,b) => a - b) 的结果是？',
        options: ['[3,1,2]', '[1,2,3]', '[3,2,1]', 'undefined'],
        answer: 1,
        topicPath: '/knowledge/array/sorting',
        explanation: '升序排序，结果为 [1,2,3]。'
      },
      {
        id: 'array-5',
        type: 'code-fill',
        question: '补全解构赋值：',
        codeTemplate: 'const [a, b] = [1, 2]; console.log(a); // ____',
        answer: '1',
        matchMode: 'exact',
        topicPath: '/knowledge/array/destructuring',
        explanation: '数组解构按位置赋值，a 取第一个元素 1。'
      },
      {
        id: 'array-6',
        type: 'single',
        question: '[1,2,3].reduce((a,b) => a+b, 0) 的结果是？',
        options: ['[1,2,3]', '6', '0', '"123"'],
        answer: 1,
        topicPath: '/knowledge/array/reduce',
        explanation: 'reduce 将数组累加求和，1+2+3=6。'
      },
      {
        id: 'array-7',
        type: 'code-fill',
        question: '补全过滤出偶数的代码：',
        codeTemplate: '[1,2,3,4].filter(x => x % 2 ____ 0)',
        answer: '===',
        matchMode: 'exact',
        topicPath: '/knowledge/array/mapfilter',
        explanation: 'x % 2 === 0 用来判断偶数。'
      }
    ]
  },
  functions: {
    section: 'functions',
    title: '函数',
    questions: [
      {
        id: 'func-1',
        type: 'single',
        question: '箭头函数与普通函数的主要区别是？',
        options: ['箭头函数更快', '箭头函数没有自己的 this', '箭头函数不能返回值', '没有区别'],
        answer: 1,
        topicPath: '/knowledge/functions/arrow',
        explanation: '箭头函数从词法作用域继承 this，没有自己的 this。'
      },
      {
        id: 'func-2',
        type: 'judge',
        question: '闭包可以访问外部函数的变量。',
        answer: true,
        topicPath: '/knowledge/functions/closures',
        explanation: '闭包使得内部函数可以访问外部函数作用域中的变量。'
      },
      {
        id: 'func-3',
        type: 'single',
        question: '高阶函数的定义是？',
        options: ['返回数字的函数', '接收或返回函数的函数', '异步函数', '递归函数'],
        answer: 1,
        topicPath: '/knowledge/functions/higherorder',
        explanation: '高阶函数接收函数作为参数或返回函数。'
      },
      {
        id: 'func-4',
        type: 'code-fill',
        question: '补全箭头函数：',
        codeTemplate: 'const add = (a, b) a + b;',
        answer: '=>',
        matchMode: 'contains',
        topicPath: '/knowledge/functions/arrow',
        explanation: '箭头函数使用 => 符号，简洁版可省略 return。'
      },
      {
        id: 'func-5',
        type: 'multiple',
        question: '以下关于递归正确的是？（多选）',
        options: ['必须有终止条件', '不能调用自身', '会占用调用栈', '可以无限循环'],
        answer: [0, 2],
        topicPath: '/knowledge/functions/recursion',
        explanation: '递归必须有终止条件，否则栈溢出。'
      },
      {
        id: 'func-6',
        type: 'code-fill',
        question: '补全闭包计数：',
        codeTemplate: 'const counter = () => { let n = 0; return () => ++n; };',
        answer: '=>',
        matchMode: 'contains',
        topicPath: '/knowledge/functions/closures',
        explanation: '箭头函数返回内部函数形成闭包。'
      }
    ]
  },
  objects: {
    section: 'objects',
    title: '对象',
    questions: [
      {
        id: 'obj-1',
        type: 'single',
        question: 'class 语法的底层实现是？',
        options: ['全新机制', '原型继承的语法糖', '函数继承', '对象字面量'],
        answer: 1,
        topicPath: '/knowledge/objects/classes',
        explanation: 'class 本质上是基于原型继承的语法糖。'
      },
      {
        id: 'obj-2',
        type: 'judge',
        question: 'JavaScript 所有对象都有 prototype 属性。',
        answer: false,
        topicPath: '/knowledge/objects/prototypes',
        explanation: '只有函数拥有 prototype 属性，对象有 __proto__。'
      },
      {
        id: 'obj-3',
        type: 'single',
        question: 'Object.prototype.hasOwnProperty 用来？',
        options: ['检查原型链属性', '检查自身属性', '添加属性', '删除属性'],
        answer: 1,
        topicPath: '/knowledge/objects/objectmethods',
        explanation: 'hasOwnProperty 只检查对象自身属性，不包括原型链。'
      },
      {
        id: 'obj-4',
        type: 'code-fill',
        question: '补全继承表达式：',
        codeTemplate: 'class Child ____ Parent { }',
        answer: 'extends',
        matchMode: 'exact',
        topicPath: '/knowledge/objects/inheritance',
        explanation: 'class 使用 extends 关键字实现继承。'
      },
      {
        id: 'obj-5',
        type: 'multiple',
        question: '以下哪些属于原型链上的属性？（多选）',
        options: ['instance.__proto__', 'instance.constructor', 'instance.hasOwnProperty', 'instance自身定义的属性'],
        answer: [0, 1, 2],
        topicPath: '/knowledge/objects/prototypes',
        explanation: '自身属性不属于原型链，__proto__、constructor、hasOwnProperty 都在原型链上。'
      },
      {
        id: 'obj-6',
        type: 'code-fill',
        question: '补全对象方法调用：',
        codeTemplate: 'obj.hasOwnProperty("name")',
        answer: '.',
        matchMode: 'contains',
        topicPath: '/knowledge/objects/objectmethods',
        explanation: '使用点号调用对象方法。'
      }
    ]
  },
  async: {
    section: 'async',
    title: '异步',
    questions: [
      {
        id: 'async-1',
        type: 'single',
        question: 'Promise 的三种状态是？',
        options: ['start, running, end', 'pending, fulfilled, rejected', 'new, old, done', 'waiting, success, fail'],
        answer: 1,
        topicPath: '/knowledge/async/promise',
        explanation: 'Promise 状态为 pending、fulfilled、rejected 三种。'
      },
      {
        id: 'async-2',
        type: 'judge',
        question: 'async 函数一定返回 Promise。',
        answer: true,
        topicPath: '/knowledge/async/asyncawait',
        explanation: 'async 函数总是返回 Promise，返回普通值也会被包裹为 Promise。'
      },
      {
        id: 'async-3',
        type: 'single',
        question: '事件循环中微任务和宏任务的执行顺序是？',
        options: ['先宏任务后微任务', '先微任务后宏任务', '同时执行', '随机'],
        answer: 1,
        topicPath: '/knowledge/async/eventloop',
        explanation: '每次宏任务后会清空所有微任务，再执行下一个宏任务。'
      },
      {
        id: 'async-4',
        type: 'code-fill',
        question: '补全 await 语法：',
        codeTemplate: 'const data = ____ fetch("/api");',
        answer: 'await',
        matchMode: 'exact',
        topicPath: '/knowledge/async/asyncawait',
        explanation: 'await 用于等待 Promise 解析。'
      },
      {
        id: 'async-5',
        type: 'multiple',
        question: '以下哪些属于宏任务？（多选）',
        options: ['setTimeout', 'Promise.then', 'setInterval', 'MutationObserver'],
        answer: [0, 2],
        topicPath: '/knowledge/async/eventloop',
        explanation: 'setTimeout/setInterval 是宏任务，Promise.then/MutationObserver 是微任务。'
      },
      {
        id: 'async-6',
        type: 'code-fill',
        question: '补全 Promise 方法：',
        codeTemplate: 'Promise.____([p1, p2])',
        answer: 'all',
        matchMode: 'exact',
        topicPath: '/knowledge/async/promise',
        explanation: 'Promise.all 等待多个 Promise 全部完成。'
      }
    ]
  },
  dom: {
    section: 'dom',
    title: 'DOM',
    questions: [
      {
        id: 'dom-1',
        type: 'single',
        question: 'document.querySelector("#id") 返回的是？',
        options: ['数组', '单个元素', 'NodeList', '字符串'],
        answer: 1,
        topicPath: '/knowledge/dom/selectors',
        explanation: 'querySelector 返回单个匹配元素，querySelectorAll 返回 NodeList。'
      },
      {
        id: 'dom-2',
        type: 'judge',
        question: 'addEventListener 的第三个参数 true 表示捕获阶段触发。',
        answer: true,
        topicPath: '/knowledge/dom/eventlisteners',
        explanation: 'true 表示在捕获阶段触发，false（默认）在冒泡阶段。'
      },
      {
        id: 'dom-3',
        type: 'single',
        question: 'parentNode 和 parentElement 的区别？',
        options: ['无区别', 'parentNode 可返回任意父节点，parentElement 只返回元素节点', 'parentElement 更慢', '只有 parentElement 存在'],
        answer: 1,
        topicPath: '/knowledge/dom/traversal',
        explanation: 'parentNode 可返回文档/文档片段等非元素父节点，parentElement 只返回元素节点。'
      },
      {
        id: 'dom-4',
        type: 'code-fill',
        question: '补全创建元素的代码：',
        codeTemplate: 'const div = document.____("div");',
        answer: 'createElement',
        matchMode: 'exact',
        topicPath: '/knowledge/dom/manipulation',
        explanation: 'document.createElement 创建新 DOM 元素。'
      },
      {
        id: 'dom-5',
        type: 'multiple',
        question: '以下哪些是原生事件绑定方式？（多选）',
        options: ['onclick 属性', 'addEventListener', 'jQuery.on', 'attachEvent'],
        answer: [0, 1, 3],
        topicPath: '/knowledge/dom/eventlisteners',
        explanation: 'onclick、addEventListener、attachEvent（IE）都是原生绑定方式。jQuery.on 不是原生的。'
      },
      {
        id: 'dom-6',
        type: 'code-fill',
        question: '补全选择器代码：',
        codeTemplate: 'const items = document.querySelectorAll(".item")',
        answer: 'querySelectorAll',
        matchMode: 'exact',
        topicPath: '/knowledge/dom/selectors',
        explanation: 'querySelectorAll 返回所有匹配元素的 NodeList。'
      }
    ]
  }
};
