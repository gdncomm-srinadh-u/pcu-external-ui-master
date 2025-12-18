import commonApi from '@vue3/api/index'
import config from '@vue3/app-constants/api-paths.js'
import getApiParamsService from '@vue3/utils/get-api-params-service.js'
import commonAction from '@vue3/utils/common-actions.js'

const createNewProduct = {
  getSubcategoryData (callback, errorHandler, ignoreSubCatId) {
    let data = getApiParamsService.subCategoryParams()
    if (ignoreSubCatId) {
      data.parentId = ' '
    }
    const params = {
      filterType: data.filterType,
      ignoreB2bExclusive: !commonAction.isOnlyB2bSeller()
    }
    commonApi.getDataViaApi(config.api.path.master.category_summary(data), callback, errorHandler, params)
  },
  getTopCategory (callback, errorHandler) {
    let data = getApiParamsService.topCategoryParams()
    commonApi.getDataViaApi(config.api.path.top_category_suggestions + `?keyword=${data.keyword}&size=${data.size}`, callback, errorHandler)
  },
  getCategoryAttr (callback, errorHandler) {
    let catId = getApiParamsService.catAttrDataParams()
    commonApi.getDataViaApi(config.api.path.master.category_details(catId), callback, errorHandler)
  },
  getAttrAllValue (attrCode, callback, errorHandler) {
    const params = {
      concatenateValueWithValueType: false
    }
    commonApi.getDataViaApi(config.api.path.master.attribute_values(attrCode), callback, errorHandler, params)
  },
  getBrandsuggestions (params, callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.brand_suggestions , callback, errorHandler, params)
  },
  getBrandStatus (brandCode, callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.validateBrand, callback, errorHandler, {brandCode})
  },
  getAvailableBrandList (data, callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.brand_list + `?brandName=${data.brandName}&markForDelete=${data.markForDelete}&page=${data.page}&size=${data.size}`, callback, errorHandler)
  },
  getBrandAvailability (brandName, callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.brand_status + `?brandName=${brandName}`, callback, errorHandler)
  },
  createBrandRequest (callback, errorHandler) {
    let brandFormData = getApiParamsService.newBrandRequest()
    commonApi.postImageDataViaApi(config.api.path.create_brand, brandFormData.brandFormData, callback, errorHandler)
  },
  generateShippingWeight (categoryCode, params, callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.get_shipping_details(categoryCode), callback, errorHandler, params)
  },
  getRecommendedProductsInformationFromCategory (data, callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.products_by_id_and_name + `?categoryId=${data.categoryId}&productName=${data.productName}&page=0&size=5`, callback, errorHandler)
  },
  generateBarCode (callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.barcode, callback, errorHandler)
  },
  getCalculatorPriceMarginDetails (reqBody, callback, errorHandler) {
    commonApi.postDataViaApi(config.api.path.master.calculator_price_margin, reqBody, callback, errorHandler)
  },
  addNewColor (data, callback, errorHandler) {
    let params = {
      'value': data.clrName.trim(),
      'sequence': 0
    }
    commonApi.postDataViaApi(config.api.path.add_new_clr(data.attrCode), params, callback, errorHandler)
  },
  generateProductCode (callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.generate_product_code, callback, errorHandler)
  },
  uploadProductImages (imageData, callback, errorHandler) {
    let formData = new FormData()
    formData.append('imageFileName', imageData.filename)
    formData.append('image', imageData.image)
    formData.append('productCode', imageData.productCode ? imageData.productCode : null)
    formData.append('active', imageData.active)
    commonApi.postImageDataViaApi(config.api.path.image_upload, formData, callback, errorHandler)
  },
  getBrandId (data, callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.getBrandId, callback, errorHandler, data)
  },
  createNewProduct (productData, callback, errorHandler) {
    commonApi.postDataWithParamsViaApi(config.api.path.create_product_flow1, productData.params, productData.requestBody, callback, errorHandler)
  },
  getExistingProductData (data, callback, errorHandler) {
    const params = {
      'isActive': data.isActive
    }
    commonApi.getDataViaApi(config.api.path.level3_product_details(data.productSKU), callback, errorHandler, params)
  },
  getProductData (productCode, callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.level2_product_details(productCode), callback, errorHandler)
  },
  getNeedRevisionReasonHistory (productCode, callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.revision_history(productCode), callback, errorHandler)
  },
  getProductConfig (configuration, callback, errorHandler) {
    commonApi.postDataViaApi(config.api.path.get_product_config, configuration, callback, errorHandler)
  },
  getCategoryConfig (callback, errorHandler) {
    let commonParams = getApiParamsService.getCommonParams()
    let categoryParams = { categoryId: getApiParamsService.catAttrDataParams() }
    commonApi.getDataViaApi(config.api.path.master.category_config, callback, errorHandler, {...commonParams, ...categoryParams})
  },
  validateYoutubeUrl (youTubeUrl, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.validate_youtube_url, successCB, errorCB, {youTubeUrl})
  },
  getBrandDetails (data, callback, errorHandler) {
    let queryParam = {
      value: data.value
    }
    commonApi.getDataViaApi(config.api.path.getBrandDetails(data), callback, errorHandler, queryParam)
  },
  getTopCategorySuggestionsByPrdName (productName, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.master.top_category_suggestions_by_prdname, successCB, errorCB, {productName})
  },
  getCategoryTree (categoryCodes, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.master.getCategoryTree, {categoryCodes}, successCB, errorCB)
  },
  validateCategory (categoryId, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.master.validateCategory(categoryId), successCB, errorCB)
  },
  saveDefaultPickupSettings (reqBody, merchantCode, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.save_default_shipping(merchantCode), reqBody, successCB, errorCB)
  },
  getPickupPointsDetailsByCodes (requestBody, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.pickup_point_details_by_codes, requestBody, successCB, errorCB)
  },
  addProduct (params, requestBody, successCB, errorCB) {
    commonApi.postDataWithParamsViaApi(config.api.path.add_product, params, requestBody, successCB, errorCB)
  },
  checkSellerSkuExists (requestBody, successCB, errorCB) {
    const commonParams = getApiParamsService.getCommonParams()
    commonApi.postDataWithParamsViaApi(config.api.path.ranch_market.seller_sku_exists, commonParams, requestBody, successCB, errorCB)
  }
}

export default createNewProduct
