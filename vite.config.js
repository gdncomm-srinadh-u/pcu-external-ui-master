import vue2 from '@blibli/vite-plugin-vue2'
import vue3 from '@blibli/migration-vite-plugin-vue'
import legacy from '@vitejs/plugin-legacy'
import dynamicImport from 'vite-plugin-dynamic-import'
import istanbul from 'vite-plugin-istanbul'
import path from 'path'
import { configDefaults, defineConfig } from 'vitest/config'
import { viteExternalsPlugin } from 'vite-plugin-externals'
import { visualizer } from 'rollup-plugin-visualizer'
import config from './config'

const HOST = process.env.HOST
const PORT = process.env.PORT && Number(process.env.PORT)
const isTest = process.env.NODE_ENV === 'testing'
const isMock = process.env.NODE_ENV === 'mock'
const isDev = process.env.NODE_ENV === 'development'
const isProd = process.env.NODE_ENV === 'production'

let viteExternalsPluginObject
if (!isTest && (isDev || isMock)) {
  viteExternalsPluginObject = {
    'vue': '__global_libs.Common.CommonLibraries.Vue3',
    '@global-libs/Web/WebUtils/WebUtilsPlugin': 'window.__global_libs.Web.WebUtils.WebUtilsPlugin',
    '@global-libs/Web/WebUtils/WebUtils': 'window.__global_libs.Web.WebUtils.WebUtils',
  }
} else if (!isTest && isProd) {
  viteExternalsPluginObject = {
    '@global-libs/Web/WebUtils/WebUtilsPlugin': 'window.__global_libs.Web.WebUtils.WebUtilsPlugin',
    '@global-libs/Web/WebUtils/WebUtils': 'window.__global_libs.Web.WebUtils.WebUtils',
  }
} else if (isTest) {
  viteExternalsPluginObject = {
    '@global-libs/Web/WebUtils/WebUtils': 'window.__global_libs.Web.WebUtils.WebUtils',
  }
}

const external = [
  // list external dependencies, exactly the way it is written in the import statement.
  // eg. 'jquery'
  'vue2',
  'vue3',
]

export default defineConfig({
  base: '/module/product-external',
  plugins: [
    vue2({
      exclude: [
        'vue3/**/**.vue'
      ]
    }),
    vue3({
      include: [
        'vue3/**/**.vue'
      ]
    }),
    legacy({
      targets: ['chrome 39'],
      additionalLegacyPolyfills: ['regenerator-runtime/runtime'],
    }),
    viteExternalsPlugin(viteExternalsPluginObject, { useWindow: false }),
    dynamicImport(),
    istanbul(),
    visualizer({
      gzipSize: true,
      brotliSize: true,
    })
  ],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
@import '@/assets/css/sass/base/color';
@import '@/assets/css/sass/base/typography';
@import '@/assets/css/sass/helpers/variables';
        `
      }
    }
  },
  resolve: {
    extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue'],
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@vue3": path.resolve(__dirname, "vue3/src"),
      "@api-mock": isMock ? path.resolve('vue3/src/api-mock') : path.resolve('vue3/src/empty')
    },
  },
  server: {
    host: HOST || config.dev.host,
    port: PORT || config.dev.port,
    disableHostCheck: true,
    hmr: {
      host: HOST || config.dev.host,
      protocol: 'ws',
      clientPort: PORT || config.dev.port,
      path: '_ws_hmr',
    },
    headers: {
      'Cross-Origin-Embedder-Policy': 'require-corp',
      'Cross-Origin-Opener-Policy': 'same-origin',
    }
  },
  optimizeDeps: {
    include: [],
    exclude: ['@ffmpeg/ffmpeg', '@ffmpeg/util']
  },
  build: {
    assetsDir: 'static',
    sourcemap: true,
    modulePreload: false,
    cssCodeSplit: false,
    polyfillDynamicImport: false, // If you don't need dynamic import polyfills
    commonjsOptions: {
      transformMixedEsModules: true,
    },
    rollupOptions: {
      output: {
        chunkFileNames: 'static/js/[name].[hash].js',
        entryFileNames: 'static/[name].js',
        assetFileNames: ({ name }) => {
          if (/\.(gif|jpe?g|png|svg)$/.test(name ?? '')) {
            return 'static/img/[name].[hash][extname]'
          }
          if (/\.css$/.test(name ?? '')) {
            return 'static/css/[name].[hash][extname]'
          }
          if (/\.(ttf|eot|woff2?)$/.test(name ?? '')) {
            return 'static/fonts/[name]-[hash][extname]'
          }
          // default value
          // ref: https://rollupjs.org/guide/en/#outputassetfilenames
          return 'static/[name].[hash][extname]'
        },
      },
      external
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    clearMocks: true,
    cache: false,
    include: ['vue3/test/specs/**'],
    setupFiles: 'vitest.setup.js',
    coverage: {
      all: true,
      enabled: true,
      provider: 'istanbul',
      reporter: ['lcov', 'text', 'json', 'html'],
      reportsDirectory: './vue3/test/coverage',
      reportOnFailure: 'true',
      include: [
        // List of files included from coverage
        'vue3/src/store/**/*.js',
        'vue3/src/utils/**/*.js',
        'vue3/src/components/**/*.js',
        'vue3/src/pages/**/*.js'
      ],
      exclude: [
        ...configDefaults.exclude,
        '**/node_modules/**',
        'vue3/src/main.js',
        'vue3/src/router/index.js',
        'vue3/src/router/routes/index.js',
        'vue3/src/router/routes/external/index.js',
        'vue3/src/api/**',
        'vue3/src/api-mock/**',
        'vue3/src/directives/*',
        'vue3/src/sanitize/*',
        'vue3/src/App.vue',
        'vue3/src/pages/Unauthorized.vue',
        'vue3/src/pages/MobileUnauthorized.vue',
        'vue3/src/utils/GTMTrackerService.js',
        'vue3/src/utils/session-storage-service.js',
        'vue3/src/utils/create-new-product-request.js',
        'vue3/src/utils/get-existing-product-data.js',
        'vue3/src/utils/upload-image-service.js',
        'vue3/src/components/flow1/js/upload-image-popup.js',
        'vue3/src/utils/update-existing-product.js',
        'vue3/src/utils/fbb/**',
        'vue3/src/utils/download-image.service.js',
        'vue3/src/components/fbb/IconFbb/icon-fbb.js',
        'vue3/src/pages/js/add-product-search.js',
        'vue3/src/utils/RA-Utils/create-update-product-request.js',
        'vue3/src/pages/RA-Product/**',
        'vue3/src/components/RA-Product/js/multi-pickup-popup.js',
        'vue3/src/app-constants/**',
        'vue3/src/utils/RA-Utils/product-details-service.js',
        'vue3/src/app-constants/brand-authorisation-constants.js',
        'vue3/src/app-constants/image-types.js',
        'vue3/src/app-constants/video-constants.js',
        'vue3/src/app-constants/product-listing-constants.js',
        'vue3/src/app-constants/distribution-object.js',
        'vue3/src/app-constants/bulk-other-market-place.constants.js'
      ],
    }
  }
})
