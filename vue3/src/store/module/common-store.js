import { defineStore } from 'pinia'
import { ref, reactive, computed } from 'vue'
import externalService from '@vue3/api/external-service'
import addNewProductApi from '@vue3/api/add-new-product-api'
import commonActions from '@vue3/utils/common-actions.js'

export const useCommonStore = defineStore('useCommonStore', () => {
  // State
  const isSectionLoading = ref(false)
  const isTextLoader = ref(false)
  const textLoaderCount = ref(0)
  const userDetails = ref({})
  const accessibilities = ref(null)
  const isUserFlag = ref(false)
  const pagesNames = ref('search-prd')
  const pageNumber = ref('1')
  const languageKey = ref(null)
  const showWarningAlert = ref(true)
  const session = ref(null)
  const minimumPrice = ref(0)
  const trackerUserId = ref('')
  const createProductId = ref('')
  const addProductId = ref('')
  const merchantCode = ref('')
  const trackerUniqueId = ref('')
  const businessPartner = ref({ pickupPoints: [], company: {} })
  const masterCatalogData = ref({})
  const productScoringRules = ref({})
  const logisticProducts = ref([])
  const keywordValidationList = ref([])
  const sellerPenaltyInfo = ref({})
  
  const sweetAlerts = reactive({
    show: false,
    type: null,
    title: null,
    text: null,
    showCancelBtn: false,
    cancelBtnText: null,
    cancelBtnFn: null,
    confirmBtnText: null,
    confirmBtnFn: null,
    showLink: false,
    linkText: null,
    linkFn: null,
    closeAlertBtn: false,
    closeAlertBtnFn: null,
    checkboxText: null
  })

  const toaster = reactive({
    show: false,
    type: null,
    text: null
  })

  const newToaster = reactive({
    show: false,
    type: null,
    text: null
  })

  const dialogBox = reactive({ 
    data: {},
    show: false 
  })

  const templateDownloadPathMap = ref({})
  const featureSwitchData = ref({})
  const internalFeatureSwitchData = ref({})
  const showPreorderQuota = ref(false)

  const allPickupPoints = ref({
    content: [],
    metadata: {}
  })

  const pickupPoints = ref({
    content: [],
    metadata: {}
  })

  const fbbPickupPoints = ref({
    content: [],
    metadata: {}
  })

  // Actions
  const mutateTextLoader = (boolVal) => {
    if (boolVal) {
      textLoaderCount.value++
    } else {
      textLoaderCount.value = textLoaderCount.value > 0 ? textLoaderCount.value - 1 : 0
    }
    isTextLoader.value = !!textLoaderCount.value
  }

  const mutateBusinessPartner = (data) => {
    businessPartner.value = data
  }

  const mutateSectionLoader = (boolVal) => {
    isSectionLoading.value = boolVal
  }

  const mutateUserDetails = (details) => {
    userDetails.value = details
  }

  const mutateUserAccessibilities = (access) => {
    accessibilities.value = access
  }

  const mutateIsUserFlag = (boolVal) => {
    isUserFlag.value = boolVal
  }

  const mutateSweetAlert = (swalObj) => {
    sweetAlerts.show = swalObj.show
    sweetAlerts.type = swalObj.type
    sweetAlerts.title = swalObj.title
    sweetAlerts.text = swalObj.text
    sweetAlerts.showCancelBtn = swalObj.showCancelBtn
    sweetAlerts.cancelBtnText = swalObj.cancelBtnText
    sweetAlerts.cancelBtnFn = swalObj.cancelBtnFn
    sweetAlerts.confirmBtnText = swalObj.confirmBtnText
    sweetAlerts.confirmBtnFn = swalObj.confirmBtnFn
    sweetAlerts.showLink = swalObj.showLink
    sweetAlerts.linkText = swalObj.linkText
    sweetAlerts.linkFn = swalObj.linkFn
    sweetAlerts.closeAlertBtn = swalObj.closeAlertBtn
    sweetAlerts.closeAlertBtnFn = swalObj.closeAlertBtnFn
    sweetAlerts.checkboxText = swalObj.checkboxText
  }

  const mutateToaster = (toastObj) => {
    toaster.show = toastObj.show
    toaster.type = toastObj.type
    toaster.text = toastObj.text
  }

  const mutateNewToaster = (toastObj) => {
    newToaster.show = toastObj.show
    newToaster.type = toastObj.type
    newToaster.text = toastObj.text
  }

  const mutatePageName = (value) => {
    pagesNames.value = value
  }

  const mutatePageNumber = (intValue) => {
    pageNumber.value = intValue
  }

  const mutateLanguageKey = (value) => {
    languageKey.value = value
  }

  const mutateShowWarningAlert = (boolVal) => {
    showWarningAlert.value = boolVal
  }

  const mutateSession = (sessionData) => {
    session.value = sessionData
  }

  const mutateMinPrice = (value) => {
    minimumPrice.value = value
  }

  const mutateTrackerUserId = (value) => {
    trackerUserId.value = value
  }

  const mutateDialogBox = (dialogData) => {
    dialogBox.data = { ...dialogData.data }
    dialogBox.show = dialogData.show
  }

  const mutateTemplateDownloadPathMap = (downloadTemplatePathMap) => {
    templateDownloadPathMap.value = downloadTemplatePathMap
  }

  const mutateFeatureSwitchData = (data) => {
    featureSwitchData.value = data
  }

  const mutateCreateProductId = (id) => {
    createProductId.value = id
  }

  const mutateAddProductId = (id) => {
    addProductId.value = id
  }

  const mutateMerchantCode = (code) => {
    merchantCode.value = code
  }

  const mutateTrackerUniqueId = (id) => {
    trackerUniqueId.value = id
  }

  const mutateCatalogData = (data) => {
    masterCatalogData.value = data
  }

  const mutateProductScoringRules = (obj) => {
    productScoringRules.value = obj
  }

  const mutateLogisticProducts = (value) => {
    logisticProducts.value = value
  }

  const mutateKeywordValidationList = (value) => {
    keywordValidationList.value = value
  }

  const mutateAllPickupPoints = (value) => {
    allPickupPoints.value = value
  }

  const mutatePickupPointList = (value) => {
    pickupPoints.value = value
  }

  const mutateFbbPickupPointsList = (value) => {
    fbbPickupPoints.value = value
  }

  const mutateShowPreorderQuota = (value) => {
    showPreorderQuota.value = value
  }

  const toggleSectionLoader = (boolVal) => {
    isSectionLoading.value = boolVal
  }

  const setSweetALertVal = (swalObj) => {
    mutateSweetAlert(swalObj)
  }

  const setToasterVal = (toastObj) => {
    mutateToaster(toastObj)
  }

  const getUsersDetails = ({ success, failure }) => {
    externalService.getUserDetails(
      response => {
        if (response.body.success) {
          userDetails.value = response.body.value
          isUserFlag.value = true
          // setting accessibilities as map
          const accessibilitiesData = response.body.value.accessibilities
          const accessibilityMap = new Map()
          if (accessibilitiesData) {
            for (let i = 0; i < accessibilitiesData.length; i++) {
              accessibilityMap.set(accessibilitiesData[i].code, accessibilitiesData[i].privilege)
            }
            accessibilities.value = accessibilityMap
          }
        } else {
          userDetails.value = {}
        }
        success && success(response.body.value)
      },
      error => {
        failure && failure(error)
      }
    )
  }

  const getAttributesByCode = ({ attributeCode, success, failure }) => {
    addNewProductApi.getAttributesByCode(
      attributeCode,
      response => {
        success(response)
      }, error => {
        failure(error)
      }
    )
  }

  const getMinimumPrices = ({ vm }) => {
    return new Promise((resolve, reject) => {
      externalService.getMinPrice(response => {
        minimumPrice.value = response.body.value
        resolve(response.body.value)
      }, error => {
        commonActions.apiFailureDLSToaster(error, vm)
        reject(error)
      })
    })
  }

  const getAllExternalTemplateDownloadPath = () => {
    return new Promise((resolve, reject) => {
      externalService.getAllExternalTemplateDownloadPath(response => {
        templateDownloadPathMap.value = response.body.value.internalTemplateDownloadFilePathMap
        resolve()
      }, error => {
        commonActions.callOnFail(error)
        reject()
      })
    })
  }

  const getFeatureSwitchInfo = () => {
    return new Promise((resolve, reject) => {
      externalService.getFeatureSwitchData(
        response => {
          try {
            const featureSwitchResult = response.body.value.productSystemParameterSwitchValues
            if (!featureSwitchResult.restrictedKeyword) {
              featureSwitchResult.restrictedKeyword = ''
            }
            featureSwitchData.value = featureSwitchResult
            resolve()
          } catch (error) {
            reject(error)
          }
        }, 
        error => {
          commonActions.callOnFail(error)
          reject(error)
        }
      )
    })
  }

  const getInternalFeatureSwitchInfo = () => {
    return new Promise((resolve, reject) => {
      externalService.getInternalFeatureSwitchData(response => {
        internalFeatureSwitchData.value = response.body.value?.productSystemParameterSwitchValues
        resolve()
      }, error => {
        commonActions.callOnFail(error)
        reject()
      })
    })
  }

  const getBusinessPartners = ({ vm, successCB }) => {
    return new Promise((resolve, reject) => {
      externalService.getBusinessPartner(
        response => {
          if (response.body.success) {
            businessPartner.value = response.body.value
            resolve(response.body.success)
            successCB && successCB()
          }
        }, error => {
          commonActions.apiFailureDLSToaster(error, vm)
          reject(error)
        }
      )
    })
  }

  const getCatalogData = ({ success, vm }) => {
    return new Promise((resolve, reject) => {
      externalService.getCatalogData(
        response => {
          mutateCatalogData(response.body.content[0])
          success && success(response.body.content)
          resolve(response.body.content)
        }, error => {
          commonActions.apiFailureDLSToaster(error, vm)
          reject(error)
        }
      )
    })
  }

  const getProductScoringRules = ({ categoryCode, successCB, vm }) => {
    return new Promise((resolve, reject) => {
      externalService.getProductScoringRules(categoryCode,
        response => {
          productScoringRules.value = response.body.value
          successCB()
          resolve(response.body.value)
        }, error => {
          commonActions.apiFailureDLSToaster(error, vm)
          reject(error)
        }
      )
    })
  }

  const getLogisticsProducts = ({merchantDeliveryType, successCB, errorCB, vm}) => {
    externalService.getLogisticProducts(merchantDeliveryType,
      response => {
        logisticProducts.value = response.body.content
        successCB && successCB(response.body.content)
      }, error => {
        commonActions.apiFailureDLSToaster(error, vm)
        errorCB && errorCB()
      }
    )
  }

  const getKeywordValidationList = ({vm}) => {
    return new Promise((resolve, reject) => {
      externalService.getKeywordValidationList(
        response => {
          keywordValidationList.value = response.body.content
          resolve()
        }, error => {
          commonActions.apiFailureDLSToaster(error, vm)
          reject()
        }
      )
    })
  }

  const getPickupPointDetails = ({requestBody, params, successCB, errorCB, vm, isFbb, apiCallType, isAppend}) => {
    externalService.getPickupPointDetails(requestBody, params,
      response => {
        if (apiCallType !== 'dropDownCall') {
          if (requestBody.fbbActivated) {
            fbbPickupPoints.value = response.body
          } else {
            pickupPoints.value = response.body
          }
        } else {
          let pickupPointList = {}
          if (requestBody.fbbActivated && isAppend) {
            pickupPointList = {
              content: [...fbbPickupPoints.value.content, ...response.body.content],
              metadata: response.body.metadata
            }
          } else {
            pickupPointList = {
              content: response.body.content,
              metadata: response.body.metadata
            }
          }
          if (requestBody.fbbActivated) {
            fbbPickupPoints.value = pickupPointList
          } else {
            pickupPoints.value = pickupPointList
          }
        }
        successCB && successCB(response.body, apiCallType, isFbb)
      }, error => {
        errorCB && errorCB(error)
        commonActions.apiFailureDLSToaster(error, vm)
      }
    )
  }

  const getAllPickupPointDetails = ({requestBody, params, vm}) => {
    externalService.getPickupPointDetails(requestBody, params,
      response => {
        mutateAllPickupPoints(response.body)
      }, error => {
        commonActions.apiFailureDLSToaster(error, vm)
      }
    )
  }
  const getSellerPenaltyInfo = ({vm}) => {
    return new Promise((resolve, reject) => {
      externalService.getSellerPenaltyInfo(
        response => {
          sellerPenaltyInfo.value = response.body.value
          resolve()
        }, error => {
          commonActions.apiFailureDLSToaster(error, vm)
          reject()
        }
      )
    })
  }

  // Getters using computed
  const getSectionLoaderState = computed(() => isSectionLoading.value)
  const getUserFlag = computed(() => isUserFlag.value)
  const getMinimumPrice = computed(() => minimumPrice.value)
  const showTextLoader = computed(() => isTextLoader.value)
  const getCreateProductId = computed(() => createProductId.value)
  const getTrackerUniqueId = computed(() => trackerUniqueId.value)
  const getBusinessPartner = computed(() => businessPartner.value)
  const catalogData = computed(() => masterCatalogData.value)
  
  const isMode = computed(() => (modeType) => 
    userDetails.value.mode && userDetails.value.mode.type === modeType
  )
  
  const isMultiMode = computed(() => 
    userDetails.value.modes && userDetails.value.modes.length > 1
  )

  // Additional Getters using computed
  const sweetAlert = computed(() => sweetAlerts)
  const getToaster = computed(() => toaster)
  const getNewToaster = computed(() => newToaster)
  const getUserDetails = computed(() => userDetails.value)
  const getUserAccessibilities = computed(() => accessibilities.value)
  const pagesName = computed(() => pagesNames.value)
  const getPageNumber = computed(() => pageNumber.value)
  const getLanguageKey = computed(() => languageKey.value)
  const getShowWarningAlert = computed(() => showWarningAlert.value)
  const getSession = computed(() => session.value)
  const getClientMemberId = computed(() => trackerUserId.value)
  const getDialogBoxData = computed(() => dialogBox)
  const getTemplateDownloadPathMap = computed(() => templateDownloadPathMap.value)
  const getFeatureSwitchData = computed(() => featureSwitchData.value)
  const getInternalFeatureSwitchData = computed(() => internalFeatureSwitchData.value)
  const getAddProductId = computed(() => addProductId.value)
  const getMerchantCode = computed(() => merchantCode.value)
  const getScoringRules = computed(() => productScoringRules.value)
  const getLogisticProducts = computed(() => logisticProducts.value)
  const getKeywordValidationsList = computed(() => keywordValidationList.value)
  const getAllPickupPoints = computed(() => allPickupPoints.value)
  const getPickupPointList = computed(() => pickupPoints.value)
  const getFbbPickupPointList = computed(() => fbbPickupPoints.value)
  const getSellerPenaltyData = computed(() => sellerPenaltyInfo.value)
  const getShowPreorderQuota = computed(() => showPreorderQuota.value)

  return {
    // State
    isSectionLoading,
    isTextLoader,
    sweetAlerts,
    toaster,
    newToaster,
    userDetails,
    accessibilities,
    isUserFlag,
    pagesNames,
    pageNumber,
    languageKey,
    showWarningAlert,
    session,
    minimumPrice,
    trackerUserId,
    createProductId,
    addProductId,
    merchantCode,
    trackerUniqueId,
    businessPartner,
    masterCatalogData,
    productScoringRules,
    logisticProducts,
    keywordValidationList,
    allPickupPoints,
    pickupPoints,
    fbbPickupPoints,
    dialogBox,
    templateDownloadPathMap,
    featureSwitchData,
    internalFeatureSwitchData,
    sellerPenaltyInfo,

    // Actions
    mutateTextLoader,
    mutateBusinessPartner,
    mutateSectionLoader,
    mutateUserDetails,
    mutateUserAccessibilities,
    mutateIsUserFlag,
    mutateSweetAlert,
    mutateToaster,
    mutateNewToaster,
    mutatePageName,
    mutatePageNumber,
    mutateLanguageKey,
    mutateShowWarningAlert,
    mutateSession,
    mutateMinPrice,
    mutateTrackerUserId,
    mutateDialogBox,
    mutateTemplateDownloadPathMap,
    mutateFeatureSwitchData,
    mutateCreateProductId,
    mutateAddProductId,
    mutateMerchantCode,
    mutateTrackerUniqueId,
    mutateCatalogData,
    mutateProductScoringRules,
    mutateLogisticProducts,
    mutateKeywordValidationList,
    mutateAllPickupPoints,
    mutatePickupPointList,
    mutateFbbPickupPointsList,
    mutateShowPreorderQuota,
    toggleSectionLoader,
    setSweetALertVal,
    setToasterVal,
    getUsersDetails,
    getAttributesByCode,
    getMinimumPrices,
    getAllExternalTemplateDownloadPath,
    getFeatureSwitchInfo,
    getInternalFeatureSwitchInfo,
    getBusinessPartners,
    getCatalogData,
    getProductScoringRules,
    getLogisticsProducts,
    getKeywordValidationList,
    getPickupPointDetails,
    getAllPickupPointDetails,
    getSellerPenaltyInfo,

    // Getters
    getSectionLoaderState,
    getUserFlag,
    getMinimumPrice,
    showTextLoader,
    getCreateProductId,
    getTrackerUniqueId,
    getBusinessPartner,
    catalogData,
    isMode,
    isMultiMode,

    // Additional Getters
    sweetAlert,
    getToaster,
    getNewToaster,
    getUserDetails,
    getUserAccessibilities,
    pagesName,
    getPageNumber,
    getLanguageKey,
    getShowWarningAlert,
    getSession,
    getClientMemberId,
    getDialogBoxData,
    getTemplateDownloadPathMap,
    getFeatureSwitchData,
    getInternalFeatureSwitchData,
    getAddProductId,
    getMerchantCode,
    getScoringRules,
    getLogisticProducts,
    getKeywordValidationsList,
    getAllPickupPoints,
    getPickupPointList,
    getFbbPickupPointList,
    getSellerPenaltyData,
    getShowPreorderQuota
  }
})
