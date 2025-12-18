import commonService from '@vue3/api/index'
import config from '@vue3/app-constants/api-paths.js'

const searchService = {
  getCategorySuggestions (requestParams, callback, errorHandler) {
    requestParams.keyword = encodeURIComponent(requestParams.keyword)
    commonService.getDataViaApi(config.api.path.category_suggestions + `?keyword=${requestParams.keyword}`, callback, errorHandler)
  },
  getProductByNameAndCategoryCodes (params, reqData, callback, errorHandler) {
    reqData.productName = encodeURIComponent(reqData.productName)
    commonService.postDataWithParamsViaApi(config.api.path.searched_product_list, params, reqData.categoryCodes, callback, errorHandler)
  }
}

export default searchService
