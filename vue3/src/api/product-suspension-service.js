import commonApi from '@vue3/api/index'
import config from '@vue3/app-constants/api-paths.js'

export default {
  getProductSuspensionList (params, payload, successCB, errorCB) {
    commonApi.postDataWithParamsViaApi(config.api.path.productSuspension.getProductSuspensionList, params, payload, successCB, errorCB)
  },
  getProductSuspensionHistory (params, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productSuspension.getProductSuspensionHistory, successCB, errorCB, params)
  }
}
