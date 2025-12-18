import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

import {useCommonStore} from '@vue3/store/module/common-store'

import productListService from '@vue3/api/product-listing-service'
import commonAction from '@vue3/utils/common-actions'
import commonService from '@vue3/utils/common-service.js'
import i18n from '@vue3/i18n'

const productList = {
  content: [],
  metadata: {
    page: 0,
    size: 50,
    totalItems: 0
  }
}

const suspiciousProductList = {
  content: [],
  metadata: {
    page: 0,
    size: 10,
    totalItems: 0
  }
}

const inActiveProductList = {
  content: [],
  metadata: {
    page: 0,
    size: 50,
    totalItems: 0
  }
}

const inProcessProductList = {
  content: [],
  metadata: {
    page: 0,
    size: 50,
    totalItems: 0
  }
}

const onboardingPriorityList = [{
  showOnboarding : true,
  onBoardingName : 'userPic',
  cookie: 'userPicTickerVisitedUser'
},{
  showOnboarding : true,
  onBoardingName : 'QrCode',
  cookie: 'QrCodeGenerationTutuorial'
}]


export const productListingStore = defineStore('productListingStore', () => {
  // State as individual refs
  const productListRef = ref({ ...productList })
  const inActiveProductListRef = ref({ ...inActiveProductList })
  const inProcessProductListRef = ref({ ...inProcessProductList })
  const suspiciousProductListRef = ref({ ...suspiciousProductList })
  const searchSuggestionsRef = ref([])
  const needCorrectionReasonRef = ref('')
  const isSyncStockAndProductPermissionRef = ref(null)
  const stockCountsRef = ref({})
  const categoryListForGenericTemplateRef = ref([])
  const primaryFilterCountsRef = ref({})
  const secondaryFilterCountsRef = ref({})
  const selectedListingTabRef = ref(0)
  const listingPageOnboardingRef = ref({
    listingPageOnboardingStep: 1,
    activeOnboardingStep: 1,
    totalOnboardingStep: onboardingPriorityList.length,
    onboardingPriorityList
  })

  // Getters as computed
  const getActiveProductList = computed(() => productListRef.value)
  const getInactiveProductList = computed(() => inActiveProductListRef.value)
  const getInprocessProductList = computed(() => inProcessProductListRef.value)
  const getNeedCorrectionReason = computed(() => needCorrectionReasonRef.value)
  const getIsSyncStockAndProductPermission = computed(() => isSyncStockAndProductPermissionRef.value)
  const getStockCountsData = computed(() => stockCountsRef.value)
  const getCategoryListForGenericTemplate = computed(() => categoryListForGenericTemplateRef.value)
  const getPrimaryFilterCounts = computed(() => primaryFilterCountsRef.value)
  const getSecondaryFilterCounts = computed(() => secondaryFilterCountsRef.value)
  const getSelectedListingTab = computed(() => selectedListingTabRef.value)
  const getListingPageOnboardingStep = computed(() => listingPageOnboardingRef.value.listingPageOnboardingStep)
  const getActiveOnboardingStep = computed(() => listingPageOnboardingRef.value.activeOnboardingStep)
  const getTotalOnboardingStep = computed(() => listingPageOnboardingRef.value.totalOnboardingStep)
  const getOnboardingPriorityList = computed(() => listingPageOnboardingRef.value.onboardingPriorityList)

  // Actions
  function mutateProductListing(data) {
    productListRef.value = data
  }

  function mutateProductListItem(data, index) {
    productListRef.value.content[index] = data
    productListRef.value.content = [...productListRef.value.content]
  }

  function mutateResetProductListing () {
    productListRef.value = { ...productList }
  }

  function mutateInactiveProductListing(data) {
    inActiveProductListRef.value = data
  }

  function mutateInProcessProductListing(data) {
    inProcessProductListRef.value = data
  }

  function mutateStockCounts(data) {
    stockCountsRef.value = data
  }

  function mutatePrimaryFilterCounts(data) {
    primaryFilterCountsRef.value = data
  }

  function mutateSecondaryFilterCounts(data) {
    secondaryFilterCountsRef.value = data
  }

  function mutateSyncStockAndProductPermission(data) {
    isSyncStockAndProductPermissionRef.value = data
  }

  function mutateResetInactiveProductListing() {
    inActiveProductListRef.value = { ...inActiveProductList }
  }

  function mutateResetInProcessProductListing() {
    inProcessProductListRef.value = { ...inProcessProductList }
  }

  function mutateNeedCorrectionReason(data) {
    needCorrectionReasonRef.value = data
  }

  function mutateCategoryListForGenericTemplate(data) {
    categoryListForGenericTemplateRef.value = data
  }

  function mutateSelectedListingTab(selectedTab) {
    selectedListingTabRef.value = selectedTab
  }

  function mutateOnboardingSteps(operation, stepKeyName, toCompareWith) {
    if (operation === 'increment') {
      if (listingPageOnboardingRef.value[stepKeyName] < toCompareWith) {
        listingPageOnboardingRef.value[stepKeyName] = listingPageOnboardingRef.value[stepKeyName] + 1
      }
    } else {
      if (listingPageOnboardingRef.value[stepKeyName] > toCompareWith) {
        listingPageOnboardingRef.value[stepKeyName] = listingPageOnboardingRef.value[stepKeyName] - 1
      }
    }
  }

  function decrementTotalOnbordings() {
    listingPageOnboardingRef.value.totalOnboardingStep = listingPageOnboardingRef.value.totalOnboardingStep - 1
  }

  function mutateOnboardingPriorityList(onboardingNum) {
    listingPageOnboardingRef.value.onboardingPriorityList[onboardingNum - 1].showOnboarding = false
    decrementTotalOnbordings()
  }

  function fetchActiveProducts({requestBody, params, searchSuccessCB, vm, successCB}) {
    mutateResetProductListing()
    params = {...params, onlyDefaultViewConfig: false}
    productListService.getActiveProductList({requestBody, params}, result => {
      useCommonStore().mutateTextLoader(false)
      productListRef.value = result.data
      searchSuccessCB?.()
      successCB?.()
    }, error => {
      commonAction.apiFailureDLSToaster(error, vm)
    })
  }

  function fetchSuspiciousProducts({params, vm}) {
    productListService.getSuspiciousProductList({params}, result => {
      useCommonStore().mutateTextLoader(false)
      suspiciousProductListRef.value = result.data
    }, error => {
      useCommonStore().mutateTextLoader(false)
      commonAction.apiFailureDLSToaster(error, vm)
    })
  }

  function submitEvidence({requestBody, successCB, vm}) {
    productListService.submitEvidence(
      {requestBody},
      () => {
        successCB && successCB()
      }, error => {
        useCommonStore().mutateTextLoader(false)
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  function uploadEvidenceFile ({params, successCB, vm, data}) {
    productListService.uploadEvidenceFile(params,
      response => {
        successCB && successCB (response.body.value, data)
      }, error => {
        useCommonStore().mutateTextLoader(false)
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  function getActiveNameSuggestions({ params, successCB, errorCB }) {
    productListService.getActiveNameSuggestion(
      { params },
      response => {
        successCB && successCB(response.body.content)
        commonAction.callOnSuccess()
      }, error => {
        errorCB && errorCB([])
        commonAction.callOnFail(error)
      }
    )
  }

  function getLogisticTemplate({ params, successCB }) {
    productListService.getLogisticTemplate(
      { params },
      response => {
        successCB && successCB(response)
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  function retryActivateProduct ({requestBody, successCB}) {
    productListService.retryActivateProduct(
      { requestBody },
      response => {
        successCB && successCB(response.body)
        commonAction.callOnSuccess()
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  function getStockCounts ({filter}) {
    productListService.getStockCounts(
      filter,
      response => {
        mutateStockCounts(response.body.value)
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  function getPrimaryFilterCount ({vm}) {
    productListService.getPrimaryFilterCounts(
      response => {
        mutatePrimaryFilterCounts({...response.body.value, callTimestamp: new Date().getTime()})
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  function getSecondaryFilterCount({type, vm}) {
    productListService.getSecondaryFilterCounts(
      type,
      response => {
        mutateSecondaryFilterCounts({...response.body.value, callTimestamp: new Date().getTime()})
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  function getSubcategoryDetails ({reqBody, success, vm}) {
    productListService.getSubcategoryData(
      reqBody,
      response => {
        success(response.body.content)
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      })
  }

  function fetchInActiveProducts({requestBody, params, searchSuccessCB, successCB}) {
    productListService.getInActiveProductList(
      {requestBody, params}, result => {
        useCommonStore().mutateTextLoader(false)
        inActiveProductListRef.value = result.data
        commonAction.callOnSuccess()
        successCB && successCB()
        searchSuccessCB && searchSuccessCB()
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  function fetchInProcessProducts({requestBody, params, searchSuccessCB, adjustNotifyMerchantPosition, successCB}) {
    productListService.getInProcessProductList(
      {requestBody, params}, result => {
        useCommonStore().mutateTextLoader(false)
        inProcessProductListRef.value = result.data
        commonAction.callOnSuccess()
        successCB && successCB()
        searchSuccessCB && searchSuccessCB()
        adjustNotifyMerchantPosition && (requestBody.categoryCodes.length || requestBody.searchKey) && adjustNotifyMerchantPosition()
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  function templateBulkUploadAll ({reqBody, param, successCB, errorCB, vm}) {
    productListService.bulkTemplateUploadAll(
      reqBody,
      param,
      () => {
        commonAction.showDLSToaster(vm, 'success', i18n.global.messages.value[i18n.global.locale.value]['product-listing']['bulk-upload-success'])
        successCB()
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
        errorCB()
      }
    )
  }

  function externalTemplateBulkUploadOtherMarketPlace ({reqBody, param, successCB, errorCB, vm}) {
    productListService.externalTemplateBulkUploadOtherMarketPlace(
      reqBody,
      param,
      () => {
        commonAction.showDLSToaster(vm, 'success', i18n.global.messages.value[i18n.global.locale.value]['product-listing']['bulk-upload-success'])
        successCB()
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
        errorCB()
      }
    )
  }

  function templateBulkDelete ({reqBody, success}) {
    productListService.bulkTemplateDelete(
      reqBody.file,
      () => {
        success(reqBody)
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  function templateBulkUpdate ({reqBody, params, successCB, vm}) {
    productListService.templateBulkUpdate(
      reqBody,
      params,
      () => {
        successCB && successCB()
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }
  function templateBulkMasterInfoUpdate ({requestBody, successCB, vm}) {
    productListService.templateBulkMasterInfoUpdate(
      requestBody,
      () => {
        successCB && successCB()
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  function templateBulkUpdateInstore ({reqBody, successCB, vm}) {
    productListService.templateBulkUpdateInstore(reqBody,
      () => {
        successCB && successCB()
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  function templateBulkUpdateVat ({reqBody, successCB, vm}) {
    productListService.templateBulkUpdateVat(reqBody,
      () => {
        successCB && successCB()
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  function templateBulkUpdateDelete ({reqBody, successCB, vm}) {
    productListService.bulkUpdateDelete(
      reqBody,
      () => {
        successCB && successCB()
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  function templateLogisticBulkUpdate ({reqBody, params, successCB, vm}) {
    productListService.templateLogisticBulkUpdate(
      reqBody,
      params,
      () => {
        successCB && successCB()
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  function archiveProducts({requestBody, params, successCB, errorCB}) {
    productListService.archiveProducts({requestBody, params}, () => {
      successCB && successCB()
    }, error => {
      errorCB && errorCB(error)
    })
  }

  function getPromoDetails({itemSku, successCB}) {
    productListService.getPromoDetails({itemSku}, response => {
      successCB(response.body)
    }, error => {
      commonAction.callOnFail(error)
    })
  }

  function updateProductItem({requestBody, params, index, successCB}) {
    productListService.updateProductItem({requestBody, params}, response => {
      // commit('mutateProductListItem', response.body.value, index)
      successCB && successCB.close && successCB.close()
      setTimeout(() => {
        commonAction.callOnSuccess()
        successCB && successCB.refresh && successCB.refresh()
      }, 5000)
    }, error => {
      commonAction.callOnFail(error)
    })
  }

  function updateProductTableData({requestBody, successCB}) {
    productListService.updateProductTableData({requestBody}, response => {
      commonAction.callOnSuccess()
      successCB && successCB.close && successCB.close()
      successCB && successCB.refresh && successCB.refresh()
      commonAction.showToaster('success', i18n.global.messages.value[i18n.global.locale.value]['product-listing']['update-this-page-success-message'])
    }, error => {
      commonAction.callOnFail(error)
    })
  }

  function getEstimatedPrice({requestBody, successCB}) {
    productListService.getEstimatedPrice({requestBody}, response => {
      successCB(response.body.content)
    }, error => {
      commonAction.callOnFail(error)
    })
  }

  function fetchProductHistory ({params, successCB}) {
    productListService.getProductHistory({params}, response => {
      successCB(response.body)
    }, error => {
      commonAction.callOnFail(error)
    })
  }

  function downloadSelectedProductsByProdSku({requestBody, params}) {
    productListService.downloadSelectedProductsByProdSku({requestBody, params}, response => {
      const blob = new Blob([response.body], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
      const link = document.createElement('a')
      link.href = window.URL.createObjectURL(blob)
      link.download = 'bulk-update-product-template.xlsx'
      link.click()
      commonAction.callOnSuccess()
    }, error => {
      commonAction.callOnFail(error)
    })
  }

  function downloadAllProducts ({apiDetails}) {
    const {requestBody, params, vm} = apiDetails
    productListService.downloadAllProducts({requestBody, params}, () => {
      commonAction.callOnSuccess()
      commonAction.showDLSToaster(vm, 'success', i18n.global.messages.value[i18n.global.locale.value]['product-listing']['bulk-download-success-message'])
    }, error => {
      commonAction.callOnFail(error)
    })
  }

  function downloadAllProductsWithBasicInfo ({apiDetails}) {
    const {requestBody, params, vm} = apiDetails
    productListService.downloadAllProductsWithBasicInfo({requestBody, params}, () => {
      commonAction.callOnSuccess()
      commonAction.showDLSToaster(vm, 'success', i18n.global.messages.value[i18n.global.locale.value]['product-listing']['bulk-download-success-message'])
    }, error => {
      commonAction.callOnFail(error)
    })
  }

  function templateBulkDeleteAll({requestBody}) {
    productListService.templateBulkDeleteAll({requestBody}, () => {
      commonAction.callOnSuccess()
    }, error => {
      commonAction.callOnFail(error)
    })
  }

  function templateDownload({params, successCB, failureCB, vm}) {
    productListService.templateDownload({params}, response => {
      successCB(response)
    }, error => {
      failureCB(error, vm)
    })
  }

  function getMailVisibilityStatus ({successCB}) {
    productListService.getMailVisibilityStatus(
      response => {
        successCB && successCB(response)
        commonAction.callOnSuccess()
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  function sentMailToMerchantCare({successCB}) {
    productListService.sentMail(
      response => {
        successCB && successCB(response.body)
        commonAction.callOnSuccess()
      }, error => {
        commonAction.showNewToaster('error', error.body.message)
      }
    )
  }

  function getStockDetails({params, successCB}) {
    productListService.getStockDetails({params}, response => {
      successCB(response.body.value)
    }, error => {
      commonAction.callOnFail(error)
    })
  }

  function getSyncStockAndProductPermission() {
    productListService.getSyncStockAndProductPermission(response => {
      mutateSyncStockAndProductPermission(response.body.value)
    }, error => {
      commonAction.callOnFail(error)
    })
  }

  function deleteInprocessData({requestBody, successCB}) {
    productListService.deleteInprocessData(
      {requestBody},
      response => {
        successCB && successCB(response)
      }, error => {
        commonAction.callOnFail(error)
      })
  }

  function getParentCategoriesBasedOnRole({requestBody, successCB}) {
    productListService.getParentCategoriesBasedOnRole(
      {requestBody},
      response => {
        successCB && successCB(response.body.content)
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  function getPromoDetailsByPromoType({requestBody, successCB, errorCB}) {
    productListService.getPromoDetailsByPromoType(
      {requestBody},
      response => {
        successCB && successCB(response.body.content)
      }, error => {
        errorCB && errorCB(error)
      }
    )
  }

  function templateBulkArchive({reqBody, successCB, errorCB}) {
    productListService.templateBulkArchive(
      reqBody,
      () => {
        successCB && successCB(i18n.global.messages.value[i18n.global.locale.value]['product-listing']['bulk-archive-success'])
      }, error => {
        errorCB && errorCB(error)
      }
    )
  }

  function getBulkPromoUpdate({bulkProcessCode, successCB}) {
    productListService.getBulkPromoUpdate(
      bulkProcessCode,
      response => {
        successCB && successCB(response.body.content)
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  function checkBulkProcessInQueue({params, successCB, vm}) {
    productListService.checkBulkProcessInQueue(
      { params },
      response => {
        useCommonStore().mutateTextLoader(false)
        successCB && successCB(response.body)
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  function checkLogisticBulkProcessInQueue({successCB, vm}) {
    productListService.checkLogisticBulkProcessInQueue(
      response => {
        successCB && successCB(response.body)
        commonAction.callOnSuccess()
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  function getCategoryListForGenericTemplates({params, successCB, vm}) {
    productListService.getCategoryListForGenericTemplate(
      {params}, response => {
        successCB && successCB(response.body.content)
        commonAction.callOnSuccess()
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  function genericTemplateDownload({successCB, failureCB, vm}) {
    productListService.genericTemplateDownload(
      response => {
        successCB && successCB(response.body)
      }, error => {
        failureCB(error, vm)
      }
    )
  }

  function checkPriceThreshold({requestBody, type, successCB}) {
    productListService.checkPriceThreshold(
      requestBody,
      response => {
        successCB && successCB(response.body, type)
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  function getWholeSaleConfigForBulkUpload({bulkProcessCode, successCB}) {
    productListService.getWholeSaleConfigForBulkUpload(bulkProcessCode,
      response => {
        successCB && successCB(response.body.value)
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  function getWholesalePromoStatus({reqBody, successCB}) {
    productListService.getWholesalePromoStatus(reqBody,
      response => {
        successCB && successCB(response.body.content)
      }, error => {
        commonAction.callOnFail(error)
      })
  }

  function getProductVariantDetails({productSku, index, params}) {
    productListService.getProductVariantDetails(productSku, params,
      response => {
        productListRef.value.content[index]['variants'] = response.body.content
        const productListData = productListRef.value
        mutateResetProductListing()
        mutateProductListing(productListData)
        const useCommonStores = useCommonStore()
        useCommonStores.mutateTextLoader(false)
      }, error => {
        commonAction.callOnFail(error)
      })
  }

  function saveUpdatedSkuDetails({requestBody, productSku, successCB, errorCB, callback}) {
    productListService.saveUpdatedSkuDetails(requestBody, productSku,
      () => {
        successCB && successCB(callback)
      }, error => {
        errorCB && errorCB(error)
      })
  }

  function downloadMultiPpTemplate({vm}) {
    productListService.downloadMultiPpTemplate(
      response => {
        const blob = new Blob([response.body], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
        const link = document.createElement('a')
        link.href = window.URL.createObjectURL(blob)
        link.download = 'multi-pickup-point-template.xlsx'
        link.click()
        const useCommonStores = useCommonStore()
        useCommonStores.mutateTextLoader(false)
        commonAction.showDLSToaster(vm, 'success', i18n.global.messages.value[i18n.global.locale.value]['ra_product']['dowload_success_toaster'])
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  function getConsignmentDetails ({itemSku, params, successCB, vm}) {
    productListService.getConsignmentDetails(itemSku, params,
      response => {
        const res = JSON.parse(JSON.stringify(response.body))
        if (res && res.content.length) {
          for (let i = 0; i < res.content.length; i++) {
            res.content[i] = {
              createdDate: res.content[i].createdDate,
              status: res.content[i].status,
              consignmentCode: res.content[i].consignmentCode
            }
          }
        }
        successCB(res)
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  function checkAppealEligiblility ({businessPartnerCode, successCB, vm}) {
    productListService.checkAppealEligiblility(businessPartnerCode,
      response => {
        successCB && successCB(response.body.value)
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  function setListingPageOnboardingStep(step) {
    if (step > 0 && step <= listingPageOnboardingRef.value.onboardingPriorityList.length + 1) {
      listingPageOnboardingRef.value.listingPageOnboardingStep = step
    }
  }

  return {
    // State
    productList: productListRef,
    inActiveProductList: inActiveProductListRef,
    inProcessProductList: inProcessProductListRef,
    suspiciousProductList: suspiciousProductListRef,
    searchSuggestions: searchSuggestionsRef,
    needCorrectionReason: needCorrectionReasonRef,
    isSyncStockAndProductPermission: isSyncStockAndProductPermissionRef,
    stockCounts: stockCountsRef,
    categoryListForGenericTemplate: categoryListForGenericTemplateRef,
    primaryFilterCounts: primaryFilterCountsRef,
    secondaryFilterCounts: secondaryFilterCountsRef,
    selectedListingTab: selectedListingTabRef,
    listingPageOnboarding: listingPageOnboardingRef,
    
    // Getters
    getActiveProductList,
    getInactiveProductList,
    getInprocessProductList,
    getNeedCorrectionReason,
    getIsSyncStockAndProductPermission,
    getStockCountsData,
    getCategoryListForGenericTemplate,
    getPrimaryFilterCounts,
    getSecondaryFilterCounts,
    getSelectedListingTab,
    getListingPageOnboardingStep,
    getActiveOnboardingStep,
    getTotalOnboardingStep,
    getOnboardingPriorityList,

    // Actions
    mutateProductListing,
    mutateProductListItem,
    mutateResetProductListing,
    mutateInactiveProductListing,
    mutateInProcessProductListing,
    mutateStockCounts,
    mutatePrimaryFilterCounts,
    mutateSecondaryFilterCounts,
    mutateSyncStockAndProductPermission,
    mutateResetInactiveProductListing,
    mutateResetInProcessProductListing,
    mutateNeedCorrectionReason,
    mutateCategoryListForGenericTemplate,
    mutateSelectedListingTab,
    mutateOnboardingSteps,
    decrementTotalOnbordings,
    mutateOnboardingPriorityList,
    fetchActiveProducts,
    fetchSuspiciousProducts,
    submitEvidence,
    uploadEvidenceFile,
    getActiveNameSuggestions,
    getLogisticTemplate,
    retryActivateProduct,
    getStockCounts,
    getPrimaryFilterCount,
    getSecondaryFilterCount,
    getSubcategoryDetails,
    fetchInActiveProducts,
    fetchInProcessProducts,
    templateBulkUploadAll,
    externalTemplateBulkUploadOtherMarketPlace,
    templateBulkDelete,
    templateBulkUpdate,
    templateBulkMasterInfoUpdate,
    templateBulkUpdateInstore,
    templateBulkUpdateVat,
    templateBulkUpdateDelete,
    templateLogisticBulkUpdate,
    archiveProducts,
    getPromoDetails,
    updateProductItem,
    updateProductTableData,
    getEstimatedPrice,
    fetchProductHistory,
    downloadSelectedProductsByProdSku,
    downloadAllProducts,
    downloadAllProductsWithBasicInfo,
    templateBulkDeleteAll,
    templateDownload,
    getMailVisibilityStatus,
    sentMailToMerchantCare,
    getStockDetails,
    getSyncStockAndProductPermission,
    deleteInprocessData,
    getParentCategoriesBasedOnRole,
    getPromoDetailsByPromoType,
    templateBulkArchive,
    getBulkPromoUpdate,
    checkBulkProcessInQueue,
    checkLogisticBulkProcessInQueue,
    getCategoryListForGenericTemplates,
    genericTemplateDownload,
    checkPriceThreshold,
    getWholeSaleConfigForBulkUpload,
    getWholesalePromoStatus,
    getProductVariantDetails,
    saveUpdatedSkuDetails,
    downloadMultiPpTemplate,
    getConsignmentDetails,
    checkAppealEligiblility,
    setListingPageOnboardingStep
  }
})
