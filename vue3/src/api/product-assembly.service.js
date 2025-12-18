import commonApi from '@vue3/api/index'
import config from '@vue3/app-constants/api-paths.js'
import getApiParamsService from '@vue3/utils/get-api-params-service.js'

export default {
  getProductAssemblyListing (requestBody, params, successCB, errorCB) {
    commonApi.postDataWithParamsViaApi(config.api.path.productAssembly.productAssemblyListing, params, requestBody, successCB, errorCB)
  },
  getCancelOrRetryRequest (requestBody, params, successCB, errorCB) {
    commonApi.postDataWithParamsViaApi(config.api.path.productAssembly.cancelOrRetryRequest, params, requestBody, successCB, errorCB)
  },
  getproductAssemblyHistory (params, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productAssembly.productAssemblyHistory, successCB, errorCB, params)
  },
  getItemRecipeDetailsByItemSku (params, requestBody, successCB, errorCB) {
    commonApi.postDataWithParamsViaApi(config.api.path.productAssembly.recipeDetailByItemSku, params, requestBody, successCB, errorCB)
  },
  getWarehouseLocationList (successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productAssembly.warehouseList, successCB, errorCB, getApiParamsService.getCommonParams())
  },
  getWarehouseStockByItemSku (params, payload, successCB, errorCB) {
    commonApi.postDataWithParamsViaApi(config.api.path.productAssembly.warehouseStockByItemSku, params, payload, successCB, errorCB)
  },
  createBundleRequest (requestType, payload, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.productAssembly.createBundle(requestType), payload, successCB, errorCB)
  },
  downloadExcelTemplate (requestType, successCB, errorCB) {
    commonApi.getDataWithParamsAndBlobViaApi(config.api.path.productAssembly.downloadTemplate(requestType), null, successCB, errorCB)
  },
  assemblyMassUploadExcel (reqBody, requestType, successCB, errorCB) {
    let formData = new FormData()
    formData.append('request', reqBody.data)
    commonApi.postImageDataWithParamsViaApi(config.api.path.productAssembly.assemblyMassUpload(requestType), formData, null, successCB, errorCB)
  },
  getItemCodeBasicDetail (itemCode, params, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productAssembly.getItemCodeBasicDetail(itemCode), successCB, errorCB, params)
  }
}
