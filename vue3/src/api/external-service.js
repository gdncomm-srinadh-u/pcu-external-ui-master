import commonService from '@vue3/api/index'
import config from '@vue3/app-constants/api-paths.js'
import getApiParamsService from '@vue3/utils/get-api-params-service.js'

const externalService = {
  generateBarCode (callback, errorHandler) {
    commonService.getDataViaApi(config.api.path.barcode, callback, errorHandler)
  },
  getEstimatedPrice (callback, errorHandler, data) {
    commonService.postDataViaApi(config.api.path.get_estimated_price, data, callback, errorHandler)
  },
  getProductDetails (callback, errorHandler, productId) {
    let productid = encodeURIComponent(productId)
    commonService.getDataViaApi(config.api.path.product_details_info(productid), callback, errorHandler)
  },
  getShippingDetails (callback, errorHandler) {
    commonService.getDataViaApi(config.api.path.shipping_location_list, callback, errorHandler)
  },
  getAttributeValues (callback, errorHandler, attributeCode) {
    const params = {
      concatenateValueWithValueType: false
    }
    commonService.getDataViaApi(config.api.path.attribute_values(attributeCode), callback, errorHandler, params)
  },
  createExistigProduct (callback, errorHandler, data) {
    commonService.postDataViaApi(config.api.path.create_product, data, callback, errorHandler)
  },
  getUserDetails (callback, errorHandler) {
    commonService.getDataViaApi(config.api.path.session_details, callback, errorHandler, getApiParamsService.getCommonParams())
  },
  getMinPrice (callback, errorHandler) {
    commonService.getDataViaApi(config.api.path.get_min_price, callback, errorHandler)
  },
  getAllExternalTemplateDownloadPath (callback, errorHandler) {
    commonService.getDataViaApi(config.api.path.get_all_external_template_download_path, callback, errorHandler)
  },
  getFeatureSwitchData (callback, errorHandler) {
    commonService.getDataViaApi(config.api.path.get_feature_switch_data, callback, errorHandler)
  },
  getBusinessPartner (callback, errorHandler) {
    commonService.getDataViaApi(config.api.path.shipping_location_list, callback, errorHandler)
  },
  getCatalogData (callback, errorHandler) {
    commonService.getDataViaApi(config.api.path.master.catalog_type('MASTER_CATALOG'), callback, errorHandler)
  },
  getKeywordValidationList (callback, errorHandler) {
    commonService.getDataViaApi(config.api.path.master.get_keyword_validation_list, callback, errorHandler)
  },
  getProductScoringRules (categoryCode, callback, errorHandler) {
    commonService.getDataViaApi(config.api.path.get_scoring_rules, callback, errorHandler, {categoryCode})
  },
  getLogisticProducts (merchantDeliveryType, callback, errorHandler) {
    commonService.getDataViaApi(config.api.path.get_logistic_products, callback, errorHandler, {merchantDeliveryType})
  },
  getPickupPointDetails (requestBody, params, callback, errorHandler) {
    commonService.postDataWithParamsViaApi(config.api.path.pickup_point_details, params, requestBody, callback, errorHandler)
  },
  getInternalFeatureSwitchData (callback, errorHandler) {
    commonService.getDataViaApi(config.api.path.get_internal_feature_switch_data, callback, errorHandler)
  },
  getSellerPenaltyInfo (callback, errorHandler) {
    const commonParams = getApiParamsService.getCommonParams()
    commonService.getDataViaApi(config.api.path.get_seller_penalty_info, callback, errorHandler, commonParams)
  }
}

export default externalService
