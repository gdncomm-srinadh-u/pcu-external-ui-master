'use strict'
// Template version: 1.3.1
// see http://vuejs-templates.github.io/webpack for documentation.

import path from 'path'

export default {
  dev: {

    // Paths
    assetsSubDirectory: 'static',
    assetsPublicPath: '/module/product-external',
    proxyTable: {
      '/backend/master': {
        target: 'http://pcu-master-api.qa2-sg.cld/pcu-master-api',
        changeOrigin: true,
        pathRewrite: {
          '^/backend/master': ''
        }
      },
      '/backend/product-external': {
        target: 'http://pcu-external-api.qa2-sg.cld/pcu-external-api',
        changeOrigin: true,
        pathRewrite: {
          '^/backend/product-external': ''
        }
      },
      '/backend/product-internal': {
        target: 'http://pcu-internal-api.qa2-sg.cld/pcu-internal-api',
        changeOrigin: true,
        pathRewrite: {
          '^/backend/product-internal': ''
        }
      },
      '/backend/session': {
        target: 'http://partners-main-api.qa2-sg.cld/partners-main-api',
        changeOrigin: true,
        pathRewrite: {
          '^/backend/session': ''
        }
      },
      '/MTA': {
        target: 'https://merchant-qa2.gdn-app.com',
        changeOrigin: true
      },
      '/fbb-api' : {
        target: 'http://fbb-core.qa2-sg.cld/',
        changeOrigin: true,
        pathRewrite: {
          '^/fbb-api': '/api'
        }
      },
      '/backend/promo-api' : {
        target: 'http://promo-api.qa2-sg.cld/promo-api',
        changeOrigin: true,
        pathRewrite: {
          '^/backend/promo-api': ''
        }
      },
      '/backend/business-partner' : {
        target: 'http://business-partner.qa2-sg.cld/business-partner',
        changeOrigin: true,
        pathRewrite: {
          '^/backend/business-partner': ''
        }
      }
    },

    // Various Dev Server settings
    host: 'localhost', // can be overwritten by process.env.HOST
    port: 9010, // can be overwritten by process.env.PORT, if port is in use, a free one will be determined
    autoOpenBrowser: false,
    errorOverlay: true,
    notifyOnErrors: true,
    poll: false, // https://webpack.js.org/configuration/dev-server/#devserver-watchoptions-

    // Use Eslint Loader?
    // If true, your code will be linted during bundling and
    // linting errors and warnings will be shown in the console.
    useEslint: true,
    // If true, eslint errors and warnings will also be shown in the error overlay
    // in the browser.
    showEslintErrorsInOverlay: false,

    /**
     * Source Maps
     */

    // https://webpack.js.org/configuration/devtool/#development
    devtool: 'cheap-module-eval-source-map',

    // If you have problems debugging vue-files in devtools,
    // set this to false - it *may* help
    // https://vue-loader.vuejs.org/en/options.html#cachebusting
    cacheBusting: true,

    cssSourceMap: true
  },

  build: {
    // Template for index.html
    index: path.resolve(__dirname, '../dist/index.html'),

    // Paths
    assetsRoot: path.resolve(__dirname, '../dist'),
    assetsSubDirectory: 'static',
    assetsPublicPath: '/module/product-external/',

    /**
     * Source Maps
     */

    productionSourceMap: true,
    // https://webpack.js.org/configuration/devtool/#production
    devtool: '#source-map',

    // Gzip off by default as many popular static hosts such as
    // Surge or Netlify already gzip all static assets for you.
    // Before setting to `true`, make sure to:
    // npm install --save-dev compression-webpack-plugin
    productionGzip: false,
    productionGzipExtensions: ['js', 'css'],

    // Run the build command with an extra argument to
    // View the bundle analyzer report after build finishes:
    // `npm run build --report`
    // Set to `true` or `false` to always turn it on or off
    bundleAnalyzerReport: process.env.npm_config_report
  }
}
