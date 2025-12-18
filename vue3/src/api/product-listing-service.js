import commonApi from '@vue3/api/index'
import config from '@vue3/app-constants/api-paths.js'
import getApiParamsService from '@vue3/utils/get-api-params-service.js'
import commonAction from '@vue3/utils/common-actions'

const productListApi = {
  getActiveProductList ({requestBody, params}, successCB, errorCB) {
    commonApi.postDataWithParamsViaApi(config.api.path.productListing.getActiveProductList, params, requestBody, successCB, errorCB)
  },
  getInActiveProductList ({requestBody, params}, successCB, errorCB) {
    commonApi.postDataWithParamsViaApi(config.api.path.productListing.getInActiveProductList, params, requestBody, successCB, errorCB)
  },
  getInProcessProductList ({requestBody, params}, successCB, errorCB) {
    commonApi.postDataWithParamsViaApi(config.api.path.productListing.getInProcessProductList, params, requestBody, successCB, errorCB)
  },
  getSubcategoryData (reqBody, callback, errorHandler) {
    let params = {
      filterType: reqBody.filterType,
      ignoreB2bExclusive: !commonAction.isOnlyB2bSeller()
    }
    commonApi.getDataViaApi(config.api.path.master.category_summary(reqBody), callback, errorHandler, params)
  },
  bulkTemplateDelete (reqBody, callback, errorHandler) {
    let formData = new FormData()
    formData.append('fileName', reqBody?.name)
    commonApi.postImageDataViaApi(config.api.path.productListing.templateBulkDelete, formData, callback, errorHandler)
  },
  bulkTemplateUploadAll (reqBody, param, callback, errorHandler) {
    commonApi.postDataWithParamsViaApi(config.api.path.productListing.templateBulkUploadAll, param, reqBody, callback, errorHandler)
  },
  externalTemplateBulkUploadOtherMarketPlace (reqBody, param, callback, errorHandler) {
    commonApi.postDataWithParamsViaApi(config.api.path.productListing.externalTemplateBulkUploadOtherMarketPlace, param, reqBody, callback, errorHandler)
  },
  templateBulkUpdate (reqBody, params, callback, errorHandler) {
    let formData = new FormData()
    formData.append('privilegeMap', new Blob([ JSON.stringify(reqBody['params']) ], {
      type: 'application/json'
    }))
    formData.append('request', reqBody.data)
    commonApi.postImageDataWithParamsViaApi(config.api.path.productListing.templateBulkUpdate, formData, params, callback, errorHandler)
  },
  templateBulkMasterInfoUpdate (requestBody, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.productListing.templateBulkMasterInfoUpdate, requestBody, successCB, errorCB)
  },
  templateBulkUpdateInstore (reqBody, callback, errorHandler) {
    let formData = new FormData()
    formData.append('request', reqBody.data)
    formData.append('fileName', reqBody.name)
    commonApi.postImageDataWithParamsViaApi(config.api.path.productListing.templateBulkUpdateInstore, formData, getApiParamsService.getCommonParams(), callback, errorHandler)
  },
  templateBulkUpdateVat (reqBody, callback, errorHandler) {
    const formData = new FormData()
    formData.append('request', reqBody.data)
    formData.append('fileName', reqBody.name)
    commonApi.postImageDataWithParamsViaApi(config.api.path.productListing.templateBulkUpdateVat, formData, getApiParamsService.getCommonParams(), callback, errorHandler)
  },
  templateLogisticBulkUpdate (reqBody, params, callback, errorHandler) {
    let formData = new FormData()
    formData.append('request', reqBody.data)
    commonApi.postImageDataWithParamsViaApi(config.api.path.productListing.templateLogisticBulkUpdate, formData, params, callback, errorHandler)
  },
  downloadSelectedProductsByProdSku ({requestBody, params}, successCB, errorCB) {
    commonApi.postDataWithParamsAndBlobViaApi(config.api.path.productListing.downloadSelectedProductsByProdSku, params, requestBody, successCB, errorCB)
  },
  downloadAllProducts ({requestBody, params}, successCB, errorCB) {
    commonApi.postDataWithParamsViaApi(config.api.path.productListing.downloadAllProducts, params, requestBody, successCB, errorCB)
  },
  downloadAllProductsWithBasicInfo ({requestBody, params}, successCB, errorCB) {
    commonApi.postDataWithParamsViaApi(config.api.path.productListing.basicInfoDownloadAllProducts, params, requestBody, successCB, errorCB)
  },
  getActiveNameSuggestion ({ params }, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productListing.getActiveNameSuggestions, successCB, errorCB, params)
  },
  getLogisticTemplate ({ params }, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productListing.getLogisticTemplate, successCB, errorCB, params)
  },
  getStockCounts (type, successCB, errorCB) {
    const queryParams = {
      type
    }
    commonApi.getDataViaApi(config.api.path.productListing.getStockCounts, successCB, errorCB, queryParams)
  },
  getPrimaryFilterCounts (successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productListing.getPrimaryFilterCounts, successCB, errorCB, getApiParamsService.getCommonParams())
  },
  getSecondaryFilterCounts (type, successCB, errorCB) {
    const commonParams = getApiParamsService.getCommonParams()
    commonParams['type'] = type
    commonApi.getDataViaApi(config.api.path.productListing.getSecondaryFilterCounts, successCB, errorCB, commonParams)
  },
  archiveProducts ({requestBody, params}, successCB, errorCB) {
    commonApi.postDataWithParamsViaApi(config.api.path.productListing.archiveProducts, params, requestBody, successCB, errorCB)
  },
  getPromoDetails ({itemSku}, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productListing.getPromoDetails(itemSku), successCB, errorCB)
  },
  getEstimatedPrice ({requestBody}, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.productListing.getEstimatedPrice, requestBody, successCB, errorCB)
  },
  updateProductItem ({requestBody, params}, successCB, errorCB) {
    commonApi.postDataWithParamsViaApi(config.api.path.productListing.updateProductItem, params, requestBody, successCB, errorCB)
  },
  updateProductTableData ({requestBody}, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.productListing.updateProductTableData, requestBody, successCB, errorCB)
  },
  getProductHistory ({params}, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productListing.getHistoryOfProduct, successCB, errorCB, params)
  },
  retryActivateProduct ({requestBody}, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.productListing.retryActivateProduct, requestBody, successCB, errorCB)
  },
  templateBulkDeleteAll ({requestBody}, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.productListing.templateBulkDeleteAll, requestBody, successCB, errorCB)
  },
  templateDownload ({params}, successCB, errorCB) {
    commonApi.postDataWithParamsAndBlobViaApi(config.api.path.productListing.downloadTemplate, params, {}, successCB, errorCB)
  },
  getMailVisibilityStatus (successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productListing.getMailVisibilityStatus, successCB, errorCB)
  },
  sentMail (successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productListing.sentMail, successCB, errorCB)
  },
  getStockDetails ({params}, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productListing.getStockData, successCB, errorCB, params)
  },
  getSyncStockAndProductPermission (successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productListing.check_sync_stock_and_product_permission, successCB, errorCB)
  },
  deleteInprocessData ({requestBody}, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.productListing.deleteInprocessData, requestBody, successCB, errorCB)
  },
  getParentCategoriesBasedOnRole ({requestBody}, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.productListing.getParentCategoriesBasedOnRole, requestBody, successCB, errorCB)
  },
  getPromoDetailsByPromoType ({requestBody}, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.productListing.getPromoDetailsByPromoTypeV2, requestBody, successCB, errorCB)
  },
  templateBulkArchive (reqBody, callback, errorHandler) {
    let formData = new FormData()
    formData.append('request', reqBody.data)
    commonApi.postImageDataViaApi(config.api.path.productListing.templateBulkArchive, formData, callback, errorHandler)
  },
  getBulkPromoUpdate (bulkProcessCode, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productListing.bulkPromoUpdate(bulkProcessCode), successCB, errorCB)
  },
  checkBulkProcessInQueue ({ params }, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productListing.checkBulkFileInQueue, successCB, errorCB, params)
  },
  checkLogisticBulkProcessInQueue (successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productListing.checkLogisticBulkFileInQueue, successCB, errorCB)
  },
  getCategoryListForGenericTemplate ({params}, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productListing.getCategoryListForGenericTemplate, successCB, errorCB, params)
  },
  genericTemplateDownload (successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.generic_template_download, successCB, errorCB)
  },
  checkPriceThreshold (requestBody, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.productListing.checkPriceThreshold, requestBody, successCB, errorCB)
  },
  getWholeSaleConfigForBulkUpload (bulkProcessCode, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productListing.getWholeSaleConfigForBulkUpload(bulkProcessCode), successCB, errorCB)
  },
  getWholesalePromoStatus (reqBody, successCB, errorCB) {
    commonApi.postDataViaApi(config.api.path.productListing.getWholesalePromoStatus, reqBody, successCB, errorCB)
  },
  getProductVariantDetails (productSku, params, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productListing.getVariantDetails(productSku), successCB, errorCB, params)
  },
  saveUpdatedSkuDetails (requestBody, productSku, successCB, errorCB) {
    commonApi.putDataViaApi(config.api.path.productListing.listingUpdate(productSku), requestBody, successCB, errorCB)
  },
  bulkUpdateDelete (reqBody, successCB, errorCB) {
    const formData = new FormData()
    formData.append('file', reqBody.data)
    commonApi.postImageDataWithParamsViaApi(config.api.path.productListing.bulkUpdateDelete, formData, null, successCB, errorCB)
  },
  downloadMultiPpTemplate (successCB, errorCB) {
    commonApi.postDataWithParamsAndBlobViaApi(config.api.path.productListing.downloadMultiPp, null, null, successCB, errorCB)
  },
  getConsignmentDetails (itemSku, params, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productListing.consignmentDetails(itemSku), successCB, errorCB, params)
  },
  checkAppealEligiblility (businessPartnerCode, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.productListing.checkAppealEligiblility(businessPartnerCode), successCB, errorCB, getApiParamsService.getCommonParams())
  },
  getSuspiciousProductList(data, successCB, errorCB) {
    commonApi.getDataViaApi(config.api.path.suspiciousProduct.suspiciousProductListing, successCB, errorCB, data.params)
  },
  submitEvidence (data, successCB, errorCB) {
    commonApi.postDataWithParamsViaApi(config.api.path.suspiciousProduct.submitEvidence, {requestId: new Date().getTime()}, data.requestBody, successCB, errorCB)
  },
  uploadEvidenceFile(params, successCB, errorCB) {
    let formData = new FormData()
    formData.append('request', params.multipartFile)
    const {keyword, processFileType} = params
    commonApi.postImageDataWithParamsViaApi(config.api.path.suspiciousProduct.uploadEvidence, formData, {keyword, processFileType}, successCB, errorCB)
  }
}
export default productListApi
