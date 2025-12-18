import commonApi from '@vue3/api/index'
import config from '@vue3/app-constants/api-paths.js'

export default {
  getBulkProcessStatusList (params, bulkProcessType, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.bulkProduct.getBulkProcessStatusList(bulkProcessType), successCB, errorCB, params)
  },
  getSignedUrl (reqBody, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.bulkProduct.getSignedUrl, reqBody, successCB, errorCB)
  }
}
