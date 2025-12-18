import commonApi from '@vue3/api/index'
import config from '@vue3/app-constants/api-paths.js'

const addNewProductApi = {
  getCatalogSummaryBasedOnCatalogType (catalogType, callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.master.catalog_type(catalogType), callback, errorHandler)
  },
  getCategorySummaryByCategoryId (data, callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.master.category_summary(data) + `?filterType=${data.filterType}`, callback, errorHandler)
  },
  getTopCategorySuggestions (keyword, callback, errorHandler) {
    keyword = encodeURIComponent(keyword)
    commonApi.getDataViaApi(config.api.path.top_category_suggestions + `?keyword=${keyword}&size=5`, callback, errorHandler)
  },
  getProductsByNameAndId (data, callback, errorHandler) {
    data.productName = encodeURIComponent(data.productName)
    let queryParams = `?categoryId=${data.categoryId}&productName=${data.productName}&page=${data.page}&size=${data.size}`
    commonApi.getDataViaApi(config.api.path.products_by_id_and_name + queryParams, callback, errorHandler)
  },
  getCategoryDetailsById (id, callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.master.category_details(id), callback, errorHandler)
  },
  getAttributesByCode (code, callback, errorHandler) {
    const params = {
      concatenateValueWithValueType: false
    }
    commonApi.getDataViaApi(config.api.path.master.attribute_values(code), callback, errorHandler, params)
  },
  getShippingWieghtValue (categoryCode, data, callback, errorHandler) {
    let queryparams = `?length=${data['length']}&width=${data['width']}&height=${data['height']}&weight=${data['weight'] / 1000}`
    commonApi.getDataViaApi(config.api.path.get_shipping_details(categoryCode) + queryparams, callback, errorHandler)
  },
  getBrandSuggestions (data, callback, errorHandler) {
    data.value = encodeURIComponent(data.value)
    const queryParams = {
      page: data.page,
      size: data.size,
      isSearch: data.isSearch,
      value: data.value
    }
    commonApi.getDataViaApi(config.api.path.brand_suggestions, callback, errorHandler, queryParams)
  },
  generateProductCode (callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.generate_product_code, callback, errorHandler)
  },
  uploadImage (imageData, callback, errorHandler) {
    let formData = new FormData()
    formData.append('imageFileName', imageData.filename)
    formData.append('image', imageData.image)
    formData.append('productCode', imageData.productCode ? imageData.productCode : null)
    commonApi.postImageDataViaApi(config.api.path.image_upload, formData, callback, errorHandler)
  },
  createNewProdFlow1 (productData, callback, errorHandler) {
    commonApi.postDataViaApi(config.api.path.create_product_flow1, productData, callback, errorHandler)
  },
  getPredefinedAllowedAttribute (brandData, callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.master.predefined_attribute(brandData), callback, errorHandler)
  },
  getPriceMarginDetails (businessPartnerCode, categoryCode, callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.master.price_margin(businessPartnerCode, categoryCode), callback, errorHandler)
  },
  createNewBrandRequest (imageData, callback, errorHandler) {
    let formData = new FormData()
    formData.append('request', new Blob([ JSON.stringify(imageData.brandData) ], {
      type: 'application/json'
    }))
    formData.append('brandLogo', imageData.imageLogo)
    formData.append('profileBanner', imageData.profileBanner)
    commonApi.postImageDataViaApi(config.api.path.create_brand, formData, callback, errorHandler)
  },
  getBrandList (data, callback, errorHandler) {
    let requestParams = `?brandName=${encodeURIComponent(data.brandName)}&markForDelete=${data.markForDelete}&page=${data.page}&size=${data.size}`
    commonApi.getDataViaApi(config.api.path.brand_list + requestParams, callback, errorHandler)
  },
  getProductInfoBySku (data, callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.level3_product_details(data), callback, errorHandler)
  },
  getProductInfoByPid (data, callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.level2_product_details(data), callback, errorHandler)
  },
  getBrandAvailability (brand, callback, errorHandler) {
    let brandNameParams = `?brandName=${brand}`
    commonApi.getDataViaApi(config.api.path.brand_status + brandNameParams, callback, errorHandler)
  },
  addNewColour (data, callback, errorHandler) {
    let params = {
      'value': data.clrName,
      'sequence': 0
    }
    commonApi.postDataViaApi(config.api.path.add_new_clr(data.attrCode), params, callback, errorHandler)
  }
}

export default addNewProductApi
