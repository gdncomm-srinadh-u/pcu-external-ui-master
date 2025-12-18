import {createApp, h} from 'vue'
import {pinia} from '@vue3/store'
import App from '@vue3/App.vue'
import router from '@vue3/router'
import i18n from '@vue3/i18n'
import sanitize from '@vue3/sanitize'
import imagePath from '@vue3/app-constants/image-paths'
import '@api-mock'

import '@blibli/blue-dls-utils/dist/scss/_box-sizing-helper.scss'
import '@blibli/blue-font/dist/_blue-font-blibli.scss'

import '@/assets/css/sass/main.scss'

function startVue () {
  const app = createApp({
    render: () => h(App),
  })
  app.use(pinia)
  app.use(router)
  app.use(i18n)
  app.use(sanitize)
  app.config.globalProperties.$sanitize = sanitize.config.globalProperties.$sanitize
  app.config.globalProperties.$imgPath = imagePath
  app.config.errorHandler = err => console.error(err)
  app.mount('#module-product-external-vue3')
}

function initialCalls () {
  startVue()
}

export default {initialCalls}
