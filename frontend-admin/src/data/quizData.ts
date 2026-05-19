import type { QuizSection } from '../types/quiz'

export const quizSections: QuizSection[] = [
  {
    sectionKey: 'basics',
    sectionTitle: '基础',
    passingScore: 60,
    questions: [
      {
        id: 1,
        type: 'single',
        content: '以下哪个关键字用于声明一个不可重新赋值的变量？',
        options: [
          { label: 'var', value: 'A' },
          { label: 'let', value: 'B' },
          { label: 'const', value: 'C' },
          { label: 'function', value: 'D' }
        ],
        answer: 'C',
        explanation: 'const 声明的变量必须在声明时初始化，并且不能重新赋值。',
        knowledgePath: '/knowledge/basics/variables',
        score: 20
      },
      {
        id: 2,
        type: 'multiple',
        content: '以下哪些是 JavaScript 的基本数据类型？',
        options: [
          { label: 'String', value: 'A' },
          { label: 'Object', value: 'B' },
          { label: 'Boolean', value: 'C' },
          { label: 'Symbol', value: 'D' }
        ],
        answer: ['A', 'C', 'D'],
        explanation: 'JavaScript 的基本数据类型包括：String、Number、Boolean、Undefined、Null、Symbol 和 BigInt。Object 是引用类型。',
        knowledgePath: '/knowledge/basics/datatypes',
        score: 20
      },
      {
        id: 3,
        type: 'judge',
        content: '在严格模式下，未声明的变量会自动成为全局变量。',
        options: [
          { label: '正确', value: 'true' },
          { label: '错误', value: 'false' }
        ],
        answer: 'false',
        explanation: '在严格模式下，给未声明的变量赋值会抛出 ReferenceError，而不会创建全局变量。',
        knowledgePath: '/knowledge/basics/strictmode',
        score: 20
      },
      {
        id: 4,
        type: 'single',
        content: '"5" + 3 的结果是什么？',
        options: [
          { label: '8', value: 'A' },
          { label: '"53"', value: 'B' },
          { label: 'NaN', value: 'C' },
          { label: '报错', value: 'D' }
        ],
        answer: 'B',
        explanation: '当字符串与数字使用 + 运算符时，数字会被转换为字符串进行拼接。',
        knowledgePath: '/knowledge/basics/typeconversion',
        score: 20
      },
      {
        id: 5,
        type: 'code-fill',
        content: '使用严格模式的声明语句是：',
        answer: "'use strict'",
        matchMode: 'includes',
        explanation: '在脚本或函数的顶部使用 "use strict" 或 \'use strict\' 来启用严格模式。',
        knowledgePath: '/knowledge/basics/strictmode',
        score: 20
      }
    ]
  },
  {
    sectionKey: 'array',
    sectionTitle: '数组',
    passingScore: 60,
    questions: [
      {
        id: 1,
        type: 'single',
        content: 'Array.prototype.map() 方法返回什么？',
        options: [
          { label: 'undefined', value: 'A' },
          { label: '一个新数组', value: 'B' },
          { label: '原数组', value: 'C' },
          { label: '单个值', value: 'D' }
        ],
        answer: 'B',
        explanation: 'map() 方法创建一个新数组，其结果是该数组中的每个元素都调用一次提供的函数后的返回值。',
        knowledgePath: '/knowledge/array/mapfilter',
        score: 20
      },
      {
        id: 2,
        type: 'multiple',
        content: '以下哪些方法会修改原数组？',
        options: [
          { label: 'push()', value: 'A' },
          { label: 'map()', value: 'B' },
          { label: 'splice()', value: 'C' },
          { label: 'filter()', value: 'D' }
        ],
        answer: ['A', 'C'],
        explanation: 'push() 和 splice() 会修改原数组，而 map() 和 filter() 返回新数组，不修改原数组。',
        knowledgePath: '/knowledge/array/splice',
        score: 20
      },
      {
        id: 3,
        type: 'judge',
        content: 'Array.prototype.reduce() 只能用来求和。',
        options: [
          { label: '正确', value: 'true' },
          { label: '错误', value: 'false' }
        ],
        answer: 'false',
        explanation: 'reduce() 是一个非常灵活的方法，可以用来求和、求积、数组扁平化、对象分组等多种操作。',
        knowledgePath: '/knowledge/array/reduce',
        score: 20
      },
      {
        id: 4,
        type: 'code-fill',
        content: '对数组 arr 进行升序排序的方法是：arr.______()',
        answer: 'sort((a, b) => a - b)',
        matchMode: 'includes',
        explanation: '默认的 sort() 方法按字符串排序，对于数字需要传入比较函数 (a, b) => a - b 来进行升序排序。',
        knowledgePath: '/knowledge/array/sorting',
        score: 20
      },
      {
        id: 5,
        type: 'single',
        content: '解构赋值 [a, , b] = [1, 2, 3] 中，b 的值是？',
        options: [
          { label: '1', value: 'A' },
          { label: '2', value: 'B' },
          { label: '3', value: 'C' },
          { label: 'undefined', value: 'D' }
        ],
        answer: 'C',
        explanation: '解构赋值中可以使用空位跳过某些元素，这里跳过了第二个元素，b 得到第三个元素的值 3。',
        knowledgePath: '/knowledge/array/destructuring',
        score: 20
      }
    ]
  },
  {
    sectionKey: 'functions',
    sectionTitle: '函数',
    passingScore: 60,
    questions: [
      {
        id: 1,
        type: 'single',
        content: '箭头函数与普通函数的主要区别是什么？',
        options: [
          { label: '语法更简洁', value: 'A' },
          { label: '没有自己的 this', value: 'B' },
          { label: '不能作为构造函数', value: 'C' },
          { label: '以上都是', value: 'D' }
        ],
        answer: 'D',
        explanation: '箭头函数语法更简洁，没有自己的 this、arguments、super 或 new.target，也不能用作构造函数。',
        knowledgePath: '/knowledge/functions/arrow',
        score: 25
      },
      {
        id: 2,
        type: 'judge',
        content: '闭包可以访问外部函数的变量，即使外部函数已经执行完毕。',
        options: [
          { label: '正确', value: 'true' },
          { label: '错误', value: 'false' }
        ],
        answer: 'true',
        explanation: '闭包会保留对外部词法环境的引用，因此即使外部函数执行完毕，内部函数仍然可以访问外部函数的变量。',
        knowledgePath: '/knowledge/functions/closures',
        score: 25
      },
      {
        id: 3,
        type: 'multiple',
        content: '以下哪些是高阶函数？',
        options: [
          { label: '接受函数作为参数的函数', value: 'A' },
          { label: '返回函数的函数', value: 'B' },
          { label: '只能操作数字的函数', value: 'C' },
          { label: '使用递归的函数', value: 'D' }
        ],
        answer: ['A', 'B'],
        explanation: '高阶函数是指接受函数作为参数或返回函数的函数。',
        knowledgePath: '/knowledge/functions/higherorder',
        score: 25
      },
      {
        id: 4,
        type: 'code-fill',
        content: '递归函数必须有______条件，否则会导致无限递归。',
        answer: '终止',
        matchMode: 'includes',
        explanation: '递归函数必须有终止条件（基线条件），当满足该条件时停止递归，否则会导致栈溢出。',
        knowledgePath: '/knowledge/functions/recursion',
        score: 25
      }
    ]
  },
  {
    sectionKey: 'objects',
    sectionTitle: '对象',
    passingScore: 60,
    questions: [
      {
        id: 1,
        type: 'single',
        content: '在 JavaScript 中，每个对象都有一个 [[Prototype]]，它指向什么？',
        options: [
          { label: '父类', value: 'A' },
          { label: '原型对象', value: 'B' },
          { label: '构造函数', value: 'C' },
          { label: 'null', value: 'D' }
        ],
        answer: 'B',
        explanation: '每个对象都有一个内部属性 [[Prototype]]，它指向该对象的原型对象，构成原型链。',
        knowledgePath: '/knowledge/objects/prototypes',
        score: 25
      },
      {
        id: 2,
        type: 'judge',
        content: 'ES6 的 class 是基于原型继承的语法糖。',
        options: [
          { label: '正确', value: 'true' },
          { label: '错误', value: 'false' }
        ],
        answer: 'true',
        explanation: 'ES6 的 class 本质上是基于原型的继承的语法糖，底层仍然使用原型链机制。',
        knowledgePath: '/knowledge/objects/classes',
        score: 25
      },
      {
        id: 3,
        type: 'multiple',
        content: '以下哪些方法可以用来遍历对象的属性？',
        options: [
          { label: 'for...in', value: 'A' },
          { label: 'Object.keys()', value: 'B' },
          { label: 'Object.values()', value: 'C' },
          { label: 'Array.prototype.map()', value: 'D' }
        ],
        answer: ['A', 'B', 'C'],
        explanation: 'for...in、Object.keys()、Object.values()、Object.entries() 都可以用来遍历对象属性。',
        knowledgePath: '/knowledge/objects/methods',
        score: 25
      },
      {
        id: 4,
        type: 'code-fill',
        content: '使用 class 关键字定义类的构造函数的方法名是：',
        answer: 'constructor',
        matchMode: 'exact',
        explanation: '在 class 中，constructor 是一个特殊的方法，用于创建和初始化对象。',
        knowledgePath: '/knowledge/objects/classes',
        score: 25
      }
    ]
  },
  {
    sectionKey: 'async',
    sectionTitle: '异步',
    passingScore: 60,
    questions: [
      {
        id: 1,
        type: 'single',
        content: 'Promise 的三种状态不包括以下哪个？',
        options: [
          { label: 'pending', value: 'A' },
          { label: 'fulfilled', value: 'B' },
          { label: 'rejected', value: 'C' },
          { label: 'cancelled', value: 'D' }
        ],
        answer: 'D',
        explanation: 'Promise 有三种状态：pending（进行中）、fulfilled（已成功）、rejected（已失败），没有 cancelled 状态。',
        knowledgePath: '/knowledge/async/promise',
        score: 20
      },
      {
        id: 2,
        type: 'multiple',
        content: '以下关于 async/await 的描述，正确的是？',
        options: [
          { label: 'async 函数返回 Promise', value: 'A' },
          { label: 'await 只能在 async 函数内使用', value: 'B' },
          { label: 'await 会阻塞后续代码执行', value: 'C' },
          { label: 'async/await 是基于 Promise 的', value: 'D' }
        ],
        answer: ['A', 'B', 'D'],
        explanation: 'async 函数返回 Promise，await 只能在 async 函数内使用，async/await 是基于 Promise 的语法糖。await 不会阻塞整个线程，只是暂停当前 async 函数的执行。',
        knowledgePath: '/knowledge/async/asyncawait',
        score: 20
      },
      {
        id: 3,
        type: 'judge',
        content: '在事件循环中，微任务（microtask）的优先级高于宏任务（macrotask）。',
        options: [
          { label: '正确', value: 'true' },
          { label: '错误', value: 'false' }
        ],
        answer: 'true',
        explanation: '事件循环中，每次执行完一个宏任务后，会清空所有微任务队列，然后再执行下一个宏任务。',
        knowledgePath: '/knowledge/async/eventloop',
        score: 20
      },
      {
        id: 4,
        type: 'single',
        content: '以下哪个不是解决回调地狱的方法？',
        options: [
          { label: 'Promise', value: 'A' },
          { label: 'async/await', value: 'B' },
          { label: '嵌套更多回调', value: 'C' },
          { label: '使用流程控制库', value: 'D' }
        ],
        answer: 'C',
        explanation: '嵌套更多回调只会加剧回调地狱问题，Promise、async/await 和流程控制库都是解决回调地狱的方法。',
        knowledgePath: '/knowledge/async/callbacks',
        score: 20
      },
      {
        id: 5,
        type: 'code-fill',
        content: '使用 Promise 包装一个 setTimeout 的代码：\nnew ______((resolve) => {\n  setTimeout(resolve, 1000)\n})',
        answer: 'Promise',
        matchMode: 'exact',
        explanation: 'Promise 构造函数接受一个执行器函数，该函数包含 resolve 和 reject 参数。',
        knowledgePath: '/knowledge/async/promise',
        score: 20
      }
    ]
  },
  {
    sectionKey: 'dom',
    sectionTitle: 'DOM',
    passingScore: 60,
    questions: [
      {
        id: 1,
        type: 'single',
        content: '以下哪个方法返回的是静态 NodeList？',
        options: [
          { label: 'querySelectorAll()', value: 'A' },
          { label: 'getElementsByTagName()', value: 'B' },
          { label: 'getElementsByClassName()', value: 'C' },
          { label: 'children', value: 'D' }
        ],
        answer: 'A',
        explanation: 'querySelectorAll() 返回静态 NodeList，而 getElementsByTagName、getElementsByClassName 和 children 返回的是实时集合。',
        knowledgePath: '/knowledge/dom/selectors',
        score: 25
      },
      {
        id: 2,
        type: 'multiple',
        content: '以下哪些方法可以添加新的 DOM 元素？',
        options: [
          { label: 'appendChild()', value: 'A' },
          { label: 'insertBefore()', value: 'B' },
          { label: 'removeChild()', value: 'C' },
          { label: 'innerHTML', value: 'D' }
        ],
        answer: ['A', 'B', 'D'],
        explanation: 'appendChild()、insertBefore() 用于插入节点，设置 innerHTML 也可以添加元素。removeChild() 是删除元素。',
        knowledgePath: '/knowledge/dom/manipulation',
        score: 25
      },
      {
        id: 3,
        type: 'judge',
        content: '事件冒泡是从最外层元素向内层元素传播的。',
        options: [
          { label: '正确', value: 'true' },
          { label: '错误', value: 'false' }
        ],
        answer: 'false',
        explanation: '事件冒泡是从目标元素向外层元素传播（向上冒泡），而事件捕获是从外层向内层传播。',
        knowledgePath: '/knowledge/dom/eventlisteners',
        score: 25
      },
      {
        id: 4,
        type: 'code-fill',
        content: '获取 id 为 "app" 的元素的方法是：document.______("app")',
        answer: 'getElementById',
        matchMode: 'exact',
        explanation: 'getElementById() 方法返回匹配指定 ID 的元素。',
        knowledgePath: '/knowledge/dom/selectors',
        score: 25
      }
    ]
  }
]

export function getQuizBySectionKey(sectionKey: string): QuizSection | undefined {
  return quizSections.find(section => section.sectionKey === sectionKey)
}
