import commonApi from '@vue3/api/index'
import config from '@vue3/app-constants/api-paths.js'

export default {
  getBrandAuthorisationList (requestBody, params, successCB, errorCB) {
    commonApi.postDataWithParamsViaApi(config.api.path.brand_authorisation.brand_authorisation_list, params, requestBody, successCB, errorCB)
  },
  checkBrandAuthAlreadyRequested (brandCode, sellerCode, edited, successCB, errorCB) {
    const params = {
      storeId: 10001,
      requestId: '-',
      edited
    }
    commonApi.getDataViaApi(config.api.path.brand_authorisation.check_valid_auth_request(brandCode, sellerCode), successCB, errorCB, params)
  },
  uploadBrandAuthFile (requestBody, params, successCB, errorCB) {
    const formData = new FormData()
    formData.append('multipartFile', requestBody)
    commonApi.postDataWithParamsViaApi(config.api.path.brand_authorisation.upload_files, params, formData, successCB, errorCB)
  },
  submitBrandAuth (requestBody, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.brand_authorisation.submit_brand_auth, requestBody, successCB, errorCB)
  },
  getBrandAuthDetail (params, callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.brand_authorisation.brand_detail, callback, errorHandler, {status: params.status, id: params.id})
  },
  updateBrandAuthDetails (requestBody, callback, errorHandler) {
    commonApi.postDataViaApi(config.api.path.brand_authorisation.update_brand_auth, requestBody, callback, errorHandler)
  },
  checkBrandAuthCreateEligibility (callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.brand_authorisation.check_brand_auth_create_eligibilty, callback, errorHandler)
  }
}
