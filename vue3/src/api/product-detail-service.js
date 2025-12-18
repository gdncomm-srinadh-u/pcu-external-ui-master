import commonApi from '@vue3/api/index'
import config from '@vue3/app-constants/api-paths.js'
import getApiParamsService from '@vue3/utils/get-api-params-service.js'
import {useCommonStore} from '@vue3/store/module/common-store'

const productDetailApi = {
  getL3SkuDetails (productSku, isNeedCorrection, successCB, errorCB) {
    let params = {...getApiParamsService.getCommonParams(), isNeedCorrection}
    const useCommonStores = useCommonStore()
    if (useCommonStores.featureSwitchData.sizeChartPhase1) {
      params = {...params, concatenateValueWithValueType: false}
    }
    commonApi.getDataViaApi(config.api.path.productDetail.skuDetailL3(productSku), successCB, errorCB, params)
  },
  getPredefinedAttributeValues (attributeCode, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productDetail.predefinedAttrValues(attributeCode), successCB, errorCB)
  },
  generateShippingWeightDim (category, successCB, errorCB) {
    const params = getApiParamsService.shippingWeightDimensionParams()
    commonApi.getDataViaApi(config.api.path.get_shipping_details(category), successCB, errorCB, params)
  },
  unSyncProduct (params, successCB, errorCB) {
    commonApi.putDataViaApi(config.api.path.productDetail.unSyncProduct(params.productSku, params.itemSku), {}, successCB, errorCB)
  },
  syncProduct (params, successCB, errorCB) {
    commonApi.putDataViaApi(config.api.path.productDetail.syncProduct(params.productSku, params.itemSku), {}, successCB, errorCB)
  },
  updateImageRequest (imageData, callback, errorHandler) {
    commonApi.postDataViaApi(config.api.path.productDetail.update_image, imageData, callback, errorHandler)
  },
  getProductVariants (params, body, successCB, errorCB) {
    let reqParams = getApiParamsService.getCommonParams()
    reqParams = {...reqParams, ...params}
    commonApi.postDataWithParamsViaApi(config.api.path.productDetail.get_product_variants, reqParams, body, successCB, errorCB)
  },
  updateProductVariants (requestBody, successCB, errorCB) {
    const reqParams = getApiParamsService.getCommonParams()
    commonApi.putDataWithParamsViaApi(config.api.path.productDetail.update_product_variants, successCB, errorCB, reqParams, requestBody)
  },
  getAllUpcCodeImages (params, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productDetail.upcCode_images, successCB, errorCB, params)
  },
  getPickupPointInfo (params, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productDetail.pickupPointInfo, successCB, errorCB, {...getApiParamsService.getCommonParams(), ...params})
  },
  updatePickupPointInfo (data, successCB, errorCB) {
    commonApi.putDataWithParamsViaApi(config.api.path.productDetail.updatePickupPointInfo, successCB, errorCB, {...getApiParamsService.getCommonParams(), ...data.params}, data.requestBody)
  },
  updateDimensionShipment (data, successCB, errorCB) {
    commonApi.putDataWithParamsViaApi(config.api.path.productDetail.updateDimensionShipment, successCB, errorCB, {...getApiParamsService.getCommonParams(), ...data.params}, data.requestBody)
  },
  isProductNameEditable (productSku, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productDetail.isProductNameEditable(productSku), successCB, errorCB)
  },
  editProductInfoDetails (data, successCB, errorCB) {
    commonApi.putDataViaApi(config.api.path.productDetail.editProductInfo(data.productSku), data.requestBody, successCB, errorCB)
  },
  getL5ProductHistory (params, body, successCB, errorCB) {
    commonApi.postDataWithParamsViaApi(config.api.path.productDetail.getL5ProductHistory, params, body, successCB, errorCB)
  },
  getVendorNotes (productCode, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productDetail.get_vendor_notes(productCode), successCB, errorCB)
  },
  updateVendorNotes (productCode, data, successCB, errorCB) {
    commonApi.putDataViaApi(config.api.path.productDetail.update_vendor_notes(productCode), data, successCB, errorCB)
  },
  submitToReview (data, successCB, errorCB) {
    commonApi.putDataViaApi(config.api.path.productDetail.need_revision_submit, data, successCB, errorCB)
  },
  getReservedStockData (itemSku, pickupPointCode, params, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productDetail.reservedStock(itemSku, pickupPointCode), successCB, errorCB, params)
  },
  getCogsValue (skuCode, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productDetail.cogsValue(skuCode), successCB, errorCB)
  },
  updatePriceStockVariantsInfo (data, successCB, errorCB) {
    commonApi.putDataViaApi(config.api.path.productDetail.update_price_stock_variants_info, data, successCB, errorCB)
  },
  getProductItemPickupPoint (params, body, successCB, errorCB) {
    const useCommonStores = useCommonStore()
    if (useCommonStores.featureSwitchData.sizeChartPhase1) {
      params = {...params, concatenateValueWithValueType: false}
    }
    commonApi.postDataWithParamsViaApi(config.api.path.productDetail.getProductItemPickupPoint(body.productSku), params, body, successCB, errorCB)
  },
  getItemBasicDetailsByProductSku (params, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productDetail.getItemBasicDetailsByProductSku, successCB, errorCB, params)
  },
  getL4ItemList (params, body, successCB, errorCB) {
    commonApi.postDataWithParamsViaApi(config.api.path.productDetail.getL4ItemList, params, body, successCB, errorCB)
  },
  updateProductDetails (reqBody, successCB, errorCB) {
    commonApi.putDataViaApi(config.api.path.productDetail.updateProductDetails(reqBody.productSku), reqBody, successCB, errorCB)
  },
  appealInProgressProduct (reqBody, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.productDetail.appealInProgressProduct, reqBody, successCB, errorCB)
  },
  validatePickupPointDeletion (reqBody, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.productDetail.validatePickupPointDeletion(reqBody.productSku), reqBody.unselectedPickupPointCodes, successCB, errorCB)
  },
  validateDeletionByItemCodes (itemCodes, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.productDetail.validate_deletion_by_item_codes, {itemCodes}, successCB, errorCB)
  },
  getUpcStatus (reqBody, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.productDetail.getUpcStatus, reqBody, successCB, errorCB)
  },
  getDistributionDetails (productCode, params, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.ranch_market.get_distribution_details(productCode), successCB, errorCB, params)
  },
  updateDistributionDetails (productCode, reqBody, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.ranch_market.get_distribution_details(productCode), reqBody, successCB, errorCB)
  }
}
export default productDetailApi
