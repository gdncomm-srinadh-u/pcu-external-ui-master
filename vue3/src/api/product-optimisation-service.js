import commonApi from '@vue3/api/index'
import config from '@vue3/app-constants/api-paths.js'

export default {
  getProductOptimisationData (params, payload, successCB, errorCB) {
    commonApi.postDataWithParamsViaApi(config.api.path.product_optimisation.optimisation_list, params, payload, successCB, errorCB)
  },
  getOptimiseProductCount (successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.product_optimisation.optimisation_count, successCB, errorCB)
  },
  updateProductStatus (paylod, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.product_optimisation.update_status, paylod, successCB, errorCB)
  },
  getProductOptimiseSuggestions (params, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.product_optimisation.suggestions_list, successCB, errorCB, params)
  },
  updateSuggestionFeedbackData(payload, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.product_optimisation.suggestion_feedback, payload, successCB, errorCB)
  }
}