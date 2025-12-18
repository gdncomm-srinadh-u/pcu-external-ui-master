import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

import flow1ApiService from '@vue3/api/flow1-api-service'
import commonAction from '@vue3/utils/common-actions'
import {qrCodeStore} from '@vue3/store/module/qrcode-store.js'
import {useCommonStore} from '@vue3/store/module/common-store'

export const flow1Store = defineStore('flow1Store', () => {
  // State
  const createNewProduct = ref({
    currentStep: 1,
    productName: '',
    selectedBrandData: {},
    subCatId: ' ',
    selectedCatCode: null,
    productInfoAttributes: [],
    productSpecificationAttributes: [],
    productItemAttributes: [],
    allAttrValues: {},
    attrDataFlag: false,
    basicViewFlag: false,
    categoryChangeFlag: false,
    addBrandPopUpFlags: {
      showAddBrandComponent: false,
      showBrandListComponent: false
    },
    availableBrandsList: {
      content: [],
      metadata: {
        page: 0,
        size: 10,
        totalItems: 0
      }
    },
    selectedTop5Cat: null,
    productDetailsOfSelectedTopCategory: null,
    selectedCatName: {},
    variantList: [],
    seletedAttrValues: {},
    sellingPriceValue: 0,
    pasteHereFlag: false,
    familyColorAttrCode: null,
    selectedColorFamily: {},
    productCode: '',
    selectedCatObj: {},
    isInvalidBrand: true,
    isExistingProduct: false,
    oldProductCode: null,
    noWareantyFlag: false,
    switchableMode: null,
    copyOrNeedRevisionPrdSku: '',
    preOrderData: {},
    topCatSuggestions: []
  })

  const familyColorGroupMap = ref({})
  const validationObj = ref({
    productInfo: {},
    productSpecification: {},
    productItems: {}
  })
  const colorObj = ref(null)
  const isProductCreatedSuccessfully = ref(false)
  const productConfig = ref('')
  const isDuplicateProduct = ref(false)
  const undoOption = ref({
    show: false,
    clicked: false
  })
  const originalProductName = ref(null)
  const categoryConfig = ref(null)
  const wholesaleError = ref([])
  const isOpenWholesaleSection = ref(false)
  const isWholesaleConfigEnabled = ref(false)
  const showImageError = ref(false)
  const definingObj = ref(null)
  const categoryData = ref({
    categoryAttributes: null,
    shippingResponses: []
  })
  const imgUrl = ref('')
  const documentType = ref('')
  const selectedCnCategoryDetail = ref({})
  const selectedSizeChartCode = ref('')
  const isSizeChartError = ref(false)
  const isSizeAttributeError = ref(false)

  // Actions
  const mutateIsSizeChartError = (boolVal) => {
    isSizeChartError.value = boolVal
  }

  const mutateIsSizeAttributeError = (boolVal) => {
    isSizeAttributeError.value = boolVal
  }
  const mutateCurrentStep = (currentStep) => {
    createNewProduct.value.currentStep = currentStep
  }

  const mutateSelectedSizeChartCode = (code) => {
    selectedSizeChartCode.value = code
  }

  const mutateProductName = (name) => {
    createNewProduct.value.productName = name
  }

  const mutateSubCatId = (id) => {
    createNewProduct.value.subCatId = id
  }

  const mutateProductInfoAttrData = (data) => {
    createNewProduct.value.productInfoAttributes = JSON.parse(JSON.stringify(data))
  }

  const mutateProductSpecificationAttrData = (data) => {
    createNewProduct.value.productSpecificationAttributes = JSON.parse(JSON.stringify(data))
  }

  const mutateProductItemAttrData = (data) => {
    createNewProduct.value.productItemAttributes = JSON.parse(JSON.stringify(data))
  }

  const mutateAllAttrValues = (data) => {
    createNewProduct.value.allAttrValues = JSON.parse(JSON.stringify(data))
  }

  const mutateAddBrandComponentFlags = (data) => {
    createNewProduct.value.addBrandPopUpFlags = data
  }

  const mutateAvailableBrandList = (data) => {
    createNewProduct.value.availableBrandsList = data
  }

  const mutateAttrDataFlag = (boolVal) => {
    createNewProduct.value.attrDataFlag = boolVal
  }

  const mutateValidationObj = (obj) => {
    validationObj.value = JSON.parse(JSON.stringify(obj))
  }

  const mutateProductInfoValidation = (obj) => {
    validationObj.value.productInfo = JSON.parse(JSON.stringify(obj))
  }

  const mutateProductSpecificationValidation = (obj) => {
    validationObj.value.productSpecification = JSON.parse(JSON.stringify(obj))
  }

  const mutateProductItemsValidation = (obj) => {
    validationObj.value.productItems = JSON.parse(JSON.stringify(obj))
  }

  const mutateBasicViewFlag = (boolVal) => {
    createNewProduct.value.basicViewFlag = boolVal
  }

  const mutateSelectedTop5Cat = (cat) => {
    createNewProduct.value.selectedTop5Cat = cat
  }

  const mutateSelectedCatName = (name) => {
    createNewProduct.value.selectedCatName = JSON.parse(JSON.stringify(name))
  }

  const mutateCreateNewProduct = (obj) => {
    createNewProduct.value = JSON.parse(JSON.stringify(obj))
  }

  const mutateSelectedCatCode = (code) => {
    createNewProduct.value.selectedCatCode = code
  }

  const mutateProductDetailsTopCategories = (data) => {
    createNewProduct.value.productDetailsOfSelectedTopCategory = data
  }

  const mutateVariantList = (list) => {
    createNewProduct.value.variantList = JSON.parse(JSON.stringify(list))
  }

  const mutateSelectedAttrValues = (obj) => {
    createNewProduct.value.seletedAttrValues = JSON.parse(JSON.stringify(obj))
  }

  const mutateSellingPrice = (value) => {
    createNewProduct.value.sellingPriceValue = value
  }

  const mutatePasteHereFlag = (value) => {
    createNewProduct.value.pasteHereFlag = value
  }

  const mutateFamilyColorAttrCode = (code) => {
    createNewProduct.value.familyColorAttrCode = code
  }

  const mutateSelectedColorFamily = (obj) => {
    createNewProduct.value.selectedColorFamily = JSON.parse(JSON.stringify(obj))
  }

  const mutateFamilyColorGroup = ({ data }) => {
    familyColorGroupMap.value = data
  }

  const mutateColorValidationObj = (obj) => {
    colorObj.value = JSON.parse(JSON.stringify(obj))
  }

  const mutateProductCode = (productCode) => {
    createNewProduct.value.productCode = productCode
  }

  const mutateSelectedBrandData = (data) => {
    createNewProduct.value.selectedBrandData = data
  }

  const mutateSelectedCatObj = (obj) => {
    createNewProduct.value.selectedCatObj = JSON.parse(JSON.stringify(obj))
  }

  const mutateInvalidBrandStatus = (boolVal) => {
    createNewProduct.value.isInvalidBrand = boolVal
  }

  const mutateIsExistingProduct = (boolVal) => {
    createNewProduct.value.isExistingProduct = boolVal
  }

  const mutateOldProductCode = (code) => {
    createNewProduct.value.oldProductCode = code
  }

  const mutateCategoryChangeFlag = (boolVal) => {
    createNewProduct.value.categoryChangeFlag = boolVal
  }

  const mutateNoWarrantyFlag = (boolVal) => {
    createNewProduct.value.noWareantyFlag = boolVal
  }

  const mutateSwitchableMode = (value) => {
    createNewProduct.value.switchableMode = value
  }

  const mutateIsProductCreatedSuccessfully = (boolVal) => {
    isProductCreatedSuccessfully.value = boolVal
  }

  const mutateProductConfig = (config) => {
    productConfig.value = config
  }

  const mutateIsDuplicateProduct = (boolVal) => {
    isDuplicateProduct.value = boolVal
  }

  const mutateUndoOption = (undoObj) => {
    undoOption.value = undoObj
  }

  const mutateOriginalProductName = (name) => {
    originalProductName.value = name
  }

  const mutateCategoryWholesaleConfig = (config) => {
    categoryConfig.value = config
  }

  const mutateWholesaleErrorArr = (error) => {
    wholesaleError.value[error.index] = error.boolVal
  }

  const mutateOpenWholesaleSection = (boolVal) => {
    isOpenWholesaleSection.value = boolVal
  }

  const mutateIsWholesaleConfigEnabled = (boolVal) => {
    isWholesaleConfigEnabled.value = boolVal
  }

  const mutateCopyNeedRevSku = (value) => {
    createNewProduct.value.copyOrNeedRevisionPrdSku = value
  }

  const mutateShowImageError = (boolVal) => {
    showImageError.value = boolVal
  }

  const mutateDefiningValidationObj = (obj) => {
    definingObj.value = JSON.parse(JSON.stringify(obj))
  }

  const mutateCategoryData = (data) => {
    categoryData.value = data
  }

  const mutateSizeChartCatImg = (imageUrl) => {
    imgUrl.value = imageUrl
  }

  const mutateDocumentType = (document) => {
    documentType.value = document
  }

  const mutatePreOrderData = (data) => {
    createNewProduct.value.preOrderData = data
  }

  const mutateTopCatSuggestions = (data) => {
    createNewProduct.value.topCatSuggestions = data
  }

  const mutateSelectedCnCategoryDetail = (subCatdata) => {
    selectedCnCategoryDetail.value = subCatdata
  }

  const getSubcategoryData = ({ success, ignoreSubCatId }) => {
    flow1ApiService.getSubcategoryData(
      response => {
        qrCodeStore().mutateCategoryTreeData(response.body.content)
        success(response.body.content)
      }, error => {
        commonAction.callOnFail(error)
      },
      ignoreSubCatId
    )
  }

  const getTopCategory = ({ success }) => {
    flow1ApiService.getTopCategory(
      response => {
        success(response.body.content)
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  const getCategoryAttr = ({ data, success }) => {
    flow1ApiService.getCategoryAttr(
      response => {
        mutateCategoryData(response.body.value)
        const sizeChartImgUrl = `${commonAction.getStaticImgURL()}/${response.body.value.categoryAttributes.find(item => item.sizeAttribute)?.attributeImageUrl}`
        mutateSizeChartCatImg(sizeChartImgUrl)
        success(response.body.value, data)
      },
      error => {
        commonAction.callOnFail(error)
      }
    )
  }

  const getAttrAllValue = ({ attrCode, catData, success }) => {
    flow1ApiService.getAttrAllValue(
      attrCode,
      response => {
        success(response, catData)
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  const getBrandSuggestions = ({ params, success }) => {
    flow1ApiService.getBrandsuggestions(params,
      response => {
        success(response.body)
      }
    )
  }

  const getAvailableBrandListData = ({ data, success, vm }) => {
    flow1ApiService.getAvailableBrandList(
      data,
      response => {
        success(response.body)
      }, error => {
        commonAction.showDLSToaster(vm, 'error', error.body?.errorMessage)
      }
    )
  }

  const getBrandAvailablity = ({ brand, success }) => {
    flow1ApiService.getBrandAvailability(
      brand,
      response => {
        success(response)
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  const createBrandRequest = ({ success }) => {
    flow1ApiService.createBrandRequest(
      response => {
        success(response)
      }
    )
  }

  const generateShippingWeight = ({ categoryCode, params, success }) => {
    flow1ApiService.generateShippingWeight(
      categoryCode,
      params,
      response => {
        success(response.body.value)
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  const getRecommendedProductsInformationFromCategory = ({ data, success }) => {
    flow1ApiService.getRecommendedProductsInformationFromCategory(
      data,
      response => {
        mutateProductDetailsTopCategories(response.body)
        success(response)
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  const getBarCode = ({ success }) => {
    flow1ApiService.generateBarCode(
      response => {
        success(response)
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  const getCalculatorPriceMarginDetails = ({ reqBody, success, vm }) => {
    flow1ApiService.getCalculatorPriceMarginDetails(
      reqBody,
      response => {
        if (response.body.success) {
          success(response)
        }
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  const addNewColor = ({ data, success }) => {
    flow1ApiService.addNewColor(
      data,
      response => {
        success(response)
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  const getProductCodes = ({ success }) => {
    flow1ApiService.generateProductCode(
      response => {
        mutateProductCode(response.body.value)
        success(response.body.value)
      },
      error => {
        mutateProductCode(null)
        commonAction.callOnFail(error)
      }
    )
  }

  const uploadProductImages = ({ imageData, success, failure, uniqueImagesLength }) => {
    return new Promise((resolve, reject) => {
      flow1ApiService.uploadProductImages(
        imageData,
        () => {
          success(uniqueImagesLength)
          resolve(uniqueImagesLength)
        }, error => {
          failure(error)
          reject(error)
        }
      )
    })
  }

  const getBrandId = ({ data, success, failure }) => {
    flow1ApiService.getBrandId(
      data,
      response => {
        success(response)
      }, error => {
        failure(error)
      }
    )
  }

  const createNewProducts = ({ productData, success, failure }) => {
    flow1ApiService.createNewProduct(
      productData,
      response => {
        mutateIsProductCreatedSuccessfully(true)
        success(response)
      }, error => {
        failure(error)
      }
    )
  }

  const getExistingProductData = ({ data, success }) => {
    flow1ApiService.getExistingProductData(
      data,
      response => {
        success(response)
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  const getProductData = ({ productCode, success, vm, callBack }) => {
    flow1ApiService.getProductData(
      productCode,
      response => {
        success(response, callBack)
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  const getNeedRevisionHistory = ({ productCode, success }) => {
    flow1ApiService.getNeedRevisionReasonHistory(
      productCode,
      response => {
        success(response)
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  const getProductConfig = ({ configuration, success, vm }) => {
    flow1ApiService.getProductConfig(configuration,
      response => {
        if (response.body.success) {
          success(response)
        }
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  const getCategoryWholesaleConfig = ({ successCB, errorCB }) => {
    flow1ApiService.getCategoryConfig(
      response => {
        mutateCategoryWholesaleConfig(response.body.value)
        successCB && successCB()
      }, error => {
        errorCB && errorCB(error)
      }
    )
  }

  const validateYoutubeUrl = ({ youTubeUrl, successCB }) => {
    flow1ApiService.validateYoutubeUrl(
      youTubeUrl,
      response => {
        successCB(response.body.value)
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  const getBrandDetails = ({ data, successCB, failure }) => {
    flow1ApiService.getBrandDetails(data,
      response => {
        successCB(response)
      }, error => {
        failure(error)
      }
    )
  }

  const getTopCatSuggestionsByPrdName = ({ productName, successCB }) => {
    flow1ApiService.getTopCategorySuggestionsByPrdName(productName,
      response => {
        mutateTopCatSuggestions(response.body.content)
        successCB && successCB(response.body.content)
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  const getCategoryTreeByCategoryCode = ({ categoryCodes, successCB }) => {
    flow1ApiService.getCategoryTree(categoryCodes,
      response => {
        successCB && successCB(response.body.content)
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  const validateCategory = ({ data, categoryId, successCB }) => {
    flow1ApiService.validateCategory(categoryId,
      response => {
        successCB && successCB(response, data)
      }, error => {
        commonAction.callOnFail(error)
      }
    )
  }

  const validateBrand = ({ brandCode, successCB, vm }) => {
    flow1ApiService.getBrandStatus(brandCode,
      response => {
        successCB && successCB(response.body, brandCode)
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  const saveDefaultPickupSettings = ({ reqBody, merchantCode, vm }) => {
    flow1ApiService.saveDefaultPickupSettings(
      reqBody, merchantCode,
      () => {
        useCommonStore().mutateTextLoader(false)
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  const getPickupPointDetailsByCodes = ({ requestBody, successCB, errorCB, vm }) => {
    flow1ApiService.getPickupPointsDetailsByCodes(
      requestBody,
      response => {
        successCB(response.body.content)
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
        errorCB && errorCB()
      }
    )
  }

  const addProduct = ({ params, reqBody, successCB, errorCB }) => {
    flow1ApiService.addProduct(
      params, reqBody,
      response => {
        successCB(response)
      }, error => {
        errorCB(error)
      }
    )
  }
  const checkSellerSkuExists = ({ requestBody, successCB, index, vm }) => {
    flow1ApiService.checkSellerSkuExists(requestBody,
      response => {
        successCB(response?.body?.value?.existingOmniChannelSkusAndProductDetailsMap || {}, index)
      }, error => {
        commonAction.apiFailureDLSToaster(error, vm)
      }
    )
  }

  // Getters as computed properties
  const getCurrentStep = computed(() => createNewProduct.value.currentStep)
  const getProductName = computed(() => createNewProduct.value.productName)
  const getSubCatId = computed(() => createNewProduct.value.subCatId)
  const getProductInfoAttributes = computed(() => createNewProduct.value.productInfoAttributes)
  const getProductSpecificationAttributes = computed(() => createNewProduct.value.productSpecificationAttributes)
  const getProductItemAttributes = computed(() => createNewProduct.value.productItemAttributes)
  const getAttrAllValues = computed(() => createNewProduct.value.allAttrValues)
  const getBrandComponentFlags = computed(() => createNewProduct.value.addBrandPopUpFlags)
  const getAvailableBrandList = computed(() => createNewProduct.value.availableBrandsList)
  const getAttrDataFlag = computed(() => createNewProduct.value.attrDataFlag)
  const getValidationObj = computed(() => validationObj.value)
  const getBasicViewFlag = computed(() => createNewProduct.value.basicViewFlag)
  const getSelectedTop5Cat = computed(() => createNewProduct.value.selectedTop5Cat)
  const getSelectedCatName = computed(() => createNewProduct.value.selectedCatName)
  const getCreateNewProductObj = computed(() => createNewProduct.value)
  const getSelectedCatCode = computed(() => createNewProduct.value.selectedCatCode)
  const getProductInfoOfSelectedTopCategory = computed(() => createNewProduct.value.productDetailsOfSelectedTopCategory)
  const getVariantList = computed(() => createNewProduct.value.variantList)
  const getSelectedAttrValues = computed(() => createNewProduct.value.seletedAttrValues)
  const getSellingPriceFromCalculator = computed(() => createNewProduct.value.sellingPriceValue)
  const getPasteHereFlagForCalculator = computed(() => createNewProduct.value.pasteHereFlag)
  const getFamilyColorAttrCode = computed(() => createNewProduct.value.familyColorAttrCode)
  const getSelectedColorFamily = computed(() => createNewProduct.value.selectedColorFamily)
  const getFamilyColorGroupMap = computed(() => familyColorGroupMap.value)
  const getProductCode = computed(() => createNewProduct.value.productCode)
  const getSelectedBrandData = computed(() => createNewProduct.value.selectedBrandData)
  const getSelectedCatObj = computed(() => createNewProduct.value.selectedCatObj)
  const getInvalidBrandStatus = computed(() => createNewProduct.value.isInvalidBrand)
  const getIsExistingProduct = computed(() => createNewProduct.value.isExistingProduct)
  const getOldProductCode = computed(() => createNewProduct.value.oldProductCode)
  const getCategoryChangeFlag = computed(() => createNewProduct.value.categoryChangeFlag)
  const getNoWarrantyFlag = computed(() => createNewProduct.value.noWareantyFlag)
  const getSwitchableMode = computed(() => createNewProduct.value.switchableMode)
  const getProductCreatedState = computed(() => isProductCreatedSuccessfully.value)
  const getProductConfigState = computed(() => productConfig.value)
  const getIsDuplicateProduct = computed(() => isDuplicateProduct.value)
  const getUndoOptionState = computed(() => undoOption.value)
  const getOriginalProductName = computed(() => originalProductName.value)
  const getColorValidationObj = computed(() => colorObj.value)
  const getCategoryConfig = computed(() => categoryConfig.value)
  const getWholesaleErrorArr = computed(() => wholesaleError.value)
  const getIsOpenWholesaleSection = computed(() => isOpenWholesaleSection.value)
  const getIsWholesaleConfigEnabled = computed(() => isWholesaleConfigEnabled.value)
  const getCopyOrNeedRevisionPrdSku = computed(() => createNewProduct.value.copyOrNeedRevisionPrdSku)
  const getShowImageError = computed(() => showImageError.value)
  const getDefiningAttributeValidationObj = computed(() => definingObj.value)
  const getCategoryData = computed(() => categoryData.value)
  const getSizeChartCatImg = computed(() => imgUrl.value)
  const getDocumentType = computed(() => documentType.value)
  const getPreOrderData = computed(() => createNewProduct.value.preOrderData)
  const getTopCatSuggestions = computed(() => createNewProduct.value.topCatSuggestions)
  const getSelectedCnCategoryDetail = computed(() => selectedCnCategoryDetail.value)
  const getSelectedSizeChartCode = computed(() => selectedSizeChartCode.value)
  const getIsSizeChartError = computed(() => isSizeChartError.value)
  const getIsSizeAttributeError = computed(() => isSizeAttributeError.value)

  return {
    // State
    createNewProduct,
    familyColorGroupMap,
    validationObj,
    colorObj,
    isProductCreatedSuccessfully,
    productConfig,
    isDuplicateProduct,
    undoOption,
    originalProductName,
    categoryConfig,
    wholesaleError,
    isOpenWholesaleSection,
    isWholesaleConfigEnabled,
    showImageError,
    definingObj,
    categoryData,
    imgUrl,
    documentType,
    selectedCnCategoryDetail,
    isSizeChartError,
    isSizeAttributeError,
    // Actions
    mutateIsSizeChartError,
    mutateIsSizeAttributeError,
    mutateSelectedSizeChartCode,
    mutateCurrentStep,
    mutateProductName,
    mutateSubCatId,
    mutateProductInfoAttrData,
    mutateProductSpecificationAttrData,
    mutateProductItemAttrData,
    mutateAllAttrValues,
    mutateAddBrandComponentFlags,
    mutateAvailableBrandList,
    mutateAttrDataFlag,
    mutateValidationObj,
    mutateProductInfoValidation,
    mutateProductSpecificationValidation,
    mutateProductItemsValidation,
    mutateBasicViewFlag,
    mutateSelectedTop5Cat,
    mutateSelectedCatName,
    mutateCreateNewProduct,
    mutateSelectedCatCode,
    mutateProductDetailsTopCategories,
    mutateVariantList,
    mutateSelectedAttrValues,
    mutateSellingPrice,
    mutatePasteHereFlag,
    mutateFamilyColorAttrCode,
    mutateSelectedColorFamily,
    mutateFamilyColorGroup,
    mutateColorValidationObj,
    mutateProductCode,
    mutateSelectedBrandData,
    mutateSelectedCatObj,
    mutateInvalidBrandStatus,
    mutateIsExistingProduct,
    mutateOldProductCode,
    mutateCategoryChangeFlag,
    mutateNoWarrantyFlag,
    mutateSwitchableMode,
    mutateIsProductCreatedSuccessfully,
    mutateProductConfig,
    mutateIsDuplicateProduct,
    mutateUndoOption,
    mutateOriginalProductName,
    mutateCategoryWholesaleConfig,
    mutateWholesaleErrorArr,
    mutateOpenWholesaleSection,
    mutateIsWholesaleConfigEnabled,
    mutateCopyNeedRevSku,
    mutateShowImageError,
    mutateDefiningValidationObj,
    mutateCategoryData,
    mutateSizeChartCatImg,
    mutateDocumentType,
    mutatePreOrderData,
    mutateTopCatSuggestions,
    mutateSelectedCnCategoryDetail,
    getSubcategoryData,
    getTopCategory,
    getCategoryAttr,
    getAttrAllValue,
    getBrandSuggestions,
    getAvailableBrandListData,
    getBrandAvailablity,
    createBrandRequest,
    generateShippingWeight,
    getRecommendedProductsInformationFromCategory,
    getBarCode,
    getCalculatorPriceMarginDetails,
    addNewColor,
    getProductCodes,
    uploadProductImages,
    getBrandId,
    createNewProducts,
    getExistingProductData,
    getProductData,
    getNeedRevisionHistory,
    getProductConfig,
    getCategoryWholesaleConfig,
    validateYoutubeUrl,
    getBrandDetails,
    getTopCatSuggestionsByPrdName,
    getCategoryTreeByCategoryCode,
    validateCategory,
    validateBrand,
    saveDefaultPickupSettings,
    getPickupPointDetailsByCodes,
    addProduct,
    checkSellerSkuExists,
    // Getters as computed properties
    getCurrentStep,
    getProductName,
    getSubCatId,
    getProductInfoAttributes,
    getProductSpecificationAttributes,
    getProductItemAttributes,
    getAttrAllValues,
    getBrandComponentFlags,
    getAvailableBrandList,
    getAttrDataFlag,
    getValidationObj,
    getBasicViewFlag,
    getSelectedTop5Cat,
    getSelectedCatName,
    getCreateNewProductObj,
    getSelectedCatCode,
    getProductInfoOfSelectedTopCategory,
    getVariantList,
    getSelectedAttrValues,
    getSellingPriceFromCalculator,
    getPasteHereFlagForCalculator,
    getFamilyColorAttrCode,
    getSelectedColorFamily,
    getFamilyColorGroupMap,
    getProductCode,
    getSelectedBrandData,
    getSelectedCatObj,
    getInvalidBrandStatus,
    getIsExistingProduct,
    getOldProductCode,
    getCategoryChangeFlag,
    getNoWarrantyFlag,
    getSwitchableMode,
    getProductCreatedState,
    getProductConfigState,
    getIsDuplicateProduct,
    getUndoOptionState,
    getOriginalProductName,
    getColorValidationObj,
    getCategoryConfig,
    getWholesaleErrorArr,
    getIsOpenWholesaleSection,
    getIsWholesaleConfigEnabled,
    getCopyOrNeedRevisionPrdSku,
    getShowImageError,
    getDefiningAttributeValidationObj,
    getCategoryData,
    getSizeChartCatImg,
    getDocumentType,
    getPreOrderData,
    getTopCatSuggestions,
    getSelectedCnCategoryDetail,
    getSelectedSizeChartCode,
    getIsSizeChartError,
    getIsSizeAttributeError
  }
})
