import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import Home from '../views/Home.vue'

const routes: Array<RouteRecordRaw> = [
  { path: '/', name: 'Home', component: Home },
  // 基础 (5个)
  { path: '/knowledge/basics/variables', name: 'Variables', component: () => import('../views/knowledge/basics/variables.vue') },
  { path: '/knowledge/basics/datatypes', name: 'DataTypes', component: () => import('../views/knowledge/basics/datatypes.vue') },
  { path: '/knowledge/basics/operators', name: 'Operators', component: () => import('../views/knowledge/basics/operators.vue') },
  { path: '/knowledge/basics/typeconversion', name: 'TypeConversion', component: () => import('../views/knowledge/basics/typeconversion.vue') },
  { path: '/knowledge/basics/strictmode', name: 'StrictMode', component: () => import('../views/knowledge/basics/strictmode.vue') },
  // 数组 (5个)
  { path: '/knowledge/array/sorting', name: 'ArraySorting', component: () => import('../views/knowledge/array/sorting.vue') },
  { path: '/knowledge/array/mapfilter', name: 'MapFilter', component: () => import('../views/knowledge/array/mapfilter.vue') },
  { path: '/knowledge/array/reduce', name: 'Reduce', component: () => import('../views/knowledge/array/reduce.vue') },
  { path: '/knowledge/array/splice', name: 'Splice', component: () => import('../views/knowledge/array/splice.vue') },
  { path: '/knowledge/array/destructuring', name: 'Destructuring', component: () => import('../views/knowledge/array/destructuring.vue') },
  // 函数 (4个)
  { path: '/knowledge/functions/arrow', name: 'ArrowFunctions', component: () => import('../views/knowledge/functions/arrowfunctions.vue') },
  { path: '/knowledge/functions/closures', name: 'Closures', component: () => import('../views/knowledge/functions/closures.vue') },
  { path: '/knowledge/functions/higherorder', name: 'HigherOrder', component: () => import('../views/knowledge/functions/higherorder.vue') },
  { path: '/knowledge/functions/recursion', name: 'Recursion', component: () => import('../views/knowledge/functions/recursion.vue') },
  // 对象 (4个)
  { path: '/knowledge/objects/prototypes', name: 'Prototypes', component: () => import('../views/knowledge/objects/prototypes.vue') },
  { path: '/knowledge/objects/classes', name: 'Classes', component: () => import('../views/knowledge/objects/classes.vue') },
  { path: '/knowledge/objects/inheritance', name: 'Inheritance', component: () => import('../views/knowledge/objects/inheritance.vue') },
  { path: '/knowledge/objects/methods', name: 'ObjectMethods', component: () => import('../views/knowledge/objects/objectmethods.vue') },
  // 异步 (4个)
  { path: '/knowledge/async/callbacks', name: 'Callbacks', component: () => import('../views/knowledge/async/callbacks.vue') },
  { path: '/knowledge/async/promise', name: 'Promise', component: () => import('../views/knowledge/async/promise.vue') },
  { path: '/knowledge/async/asyncawait', name: 'AsyncAwait', component: () => import('../views/knowledge/async/asyncawait.vue') },
  { path: '/knowledge/async/eventloop', name: 'EventLoop', component: () => import('../views/knowledge/async/eventloop.vue') },
  // DOM (4个)
  { path: '/knowledge/dom/selectors', name: 'Selectors', component: () => import('../views/knowledge/dom/selectors.vue') },
  { path: '/knowledge/dom/eventlisteners', name: 'EventListeners', component: () => import('../views/knowledge/dom/eventlisteners.vue') },
  { path: '/knowledge/dom/traversal', name: 'Traversal', component: () => import('../views/knowledge/dom/traversal.vue') },
  { path: '/knowledge/dom/manipulation', name: 'Manipulation', component: () => import('../views/knowledge/dom/manipulation.vue') },
  // 测验
  { path: '/quiz/:sectionKey', name: 'Quiz', component: () => import('../views/QuizPage.vue') },
  // 404 页面
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: () => import('../views/NotFound.vue') }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.onError((error) => {
  console.error('路由错误:', error)
  router.push('/')
})

export default router
