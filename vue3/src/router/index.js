import { createRouter, createWebHistory } from 'vue-router'
import Routes from './routes'

const router = createRouter({
  mode: 'history',
  history: createWebHistory(),
  routes: Routes
})

window.addModuleRouter && window.addModuleRouter(router)

router.afterEach((to) => {
  window.propagateToMain && window.propagateToMain(to.fullPath, to.meta)
})

export default router
