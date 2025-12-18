import {flow1Store} from '@vue3/store/module/flow1-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import {useCommonStore} from '@vue3/store/module/common-store'

import validationObj from '@vue3/app-constants/validation-object'
import commonService from '@vue3/utils/common-service.js'
// import router from '@/router'
import productScoringRules from '@vue3/app-constants/product-scoring-rules'

function initilizeSession () {
  window.onbeforeunload = function (evt) {
    setDataInSession()
  }
}

function initializeMasterSearchSession () {
  window.onbeforeunload = function (evt) {
    setAddProductIdInSession()
  }
}
function setAddProductIdInSession () {
  sessionStorage.setItem('addProductId', useCommonStore().getAddProductId)
}
function setDataInSession () {
  flow1Store().mutateProductInfoAttrData([])
  flow1Store().mutateProductSpecificationAttrData([])
  flow1Store().mutateProductItemAttrData([])
  flow1Store().mutateAllAttrValues({})
  flow1Store().mutateAttrDataFlag(false)
  if (flow1Store().getCurrentStep === 4 && !flow1Store().getProductCreatedState) {
    sessionStorage.setItem('currentStep', 3)
  } else if (flow1Store().getProductCreatedState) {
    // router.push('/external/AddProductSearch')
    flow1Store().mutateIsProductCreatedSuccessfully(false)
  } else {
    sessionStorage.setItem('currentStep', flow1Store().getCurrentStep)
  }
  sessionStorage.setItem('colorFamily', JSON.stringify({...flow1Store().getSelectedColorFamily}))
  sessionStorage.setItem('descriptiveAttrValidation', JSON.stringify({...flow1Store().getColorValidationObj}))
  for (var i = 0; i < validationObj.productItems.length; i++) {
    validationObj.productItems[i].Images = []
  }
  sessionStorage.setItem('validationObj', JSON.stringify({...validationObj}))
  sessionStorage.setItem('definingMandatoryObj', JSON.stringify({...flow1Store().getDefiningAttributeValidationObj}))
  sessionStorage.setItem('createNewProduct', JSON.stringify({...flow1Store().getCreateNewProductObj}))
  sessionStorage.setItem('getReason', JSON.stringify(productListingStore().getNeedCorrectionReason))
  sessionStorage.setItem('isDuplicateProduct', flow1Store().getIsDuplicateProduct)
  sessionStorage.setItem('showWarningAlert', useCommonStore().getShowWarningAlert)
  sessionStorage.setItem('undoOption', JSON.stringify(flow1Store().getUndoOptionState))
  sessionStorage.setItem('originalProductName', JSON.stringify(flow1Store().getOriginalProductName))
  sessionStorage.setItem('categoryConfig', JSON.stringify(flow1Store().getCategoryConfig))
  sessionStorage.setItem('calculatedScoringRules', JSON.stringify(productScoringRules.productScoringConsideredRules))
  sessionStorage.setItem('totalScore', JSON.stringify(productScoringRules.totalProductScore))
  sessionStorage.setItem('createProductId', JSON.stringify(useCommonStore().getCreateProductId))
  sessionStorage.setItem('addProductId', JSON.stringify(useCommonStore().getAddProductId))
}

function getDataFromSession () {
  if (JSON.parse(sessionStorage.getItem('createNewProduct'))) {
    flow1Store().mutateCreateNewProduct(JSON.parse(sessionStorage.getItem('createNewProduct')))
  }
  if (JSON.parse(sessionStorage.getItem('colorFamily'))) {
    flow1Store().mutateSelectedColorFamily(JSON.parse(sessionStorage.getItem('colorFamily')))
  }
  if (JSON.parse(sessionStorage.getItem('descriptiveAttrValidation'))) {
    flow1Store().mutateColorValidationObj(JSON.parse(sessionStorage.getItem('descriptiveAttrValidation')))
  }
  if (JSON.parse(sessionStorage.getItem('definingMandatoryObj'))) {
    flow1Store().mutateDefiningValidationObj(JSON.parse(sessionStorage.getItem('definingMandatoryObj')))
  }
  if (JSON.parse(sessionStorage.getItem('getReason'))) {
    productListingStore().mutateNeedCorrectionReason(JSON.parse(sessionStorage.getItem('getReason')))
  }
  if (JSON.parse(sessionStorage.getItem('isDuplicateProduct')) !== null) {
    flow1Store().mutateIsDuplicateProduct(JSON.parse(sessionStorage.getItem('isDuplicateProduct')))
  }
  // if (JSON.parse(sessionStorage.getItem('showWarningAlert')) !== null) {
  //   store.commit('mutateShowWarningAlert', JSON.parse(sessionStorage.getItem('showWarningAlert')))
  // }
  if (JSON.parse(sessionStorage.getItem('undoOption')) !== null) {
    flow1Store().mutateUndoOption(JSON.parse(sessionStorage.getItem('undoOption')))
  }
  if (JSON.parse(sessionStorage.getItem('originalProductName')) !== null) {
    flow1Store().mutateOriginalProductName(JSON.parse(sessionStorage.getItem('originalProductName')))
  }
  if (JSON.parse(sessionStorage.getItem('categoryConfig')) !== null) {
    flow1Store().mutateCategoryWholesaleConfig(JSON.parse(sessionStorage.getItem('categoryConfig')))
  }
  if (JSON.parse(sessionStorage.getItem('calculatedScoringRules'))) {
    productScoringRules.productScoringConsideredRules = JSON.parse(sessionStorage.getItem('calculatedScoringRules'))
  }
  if (JSON.parse(sessionStorage.getItem('totalScore'))) {
    productScoringRules.totalProductScore = JSON.parse(sessionStorage.getItem('totalScore'))
  }
  if (JSON.parse(sessionStorage.getItem('addProductId'))) {
    useCommonStore().mutateAddProductId(JSON.parse(sessionStorage.getItem('addProductId')))
  }
  if (JSON.parse(sessionStorage.getItem('createProductId'))) {
    useCommonStore().mutateCreateProductId(JSON.parse(sessionStorage.getItem('createProductId')))
  }
  let validator = JSON.parse(sessionStorage.getItem('validationObj'))
  if (validator) {
    flow1Store().mutateProductInfoValidation(validator.productInfo)
    flow1Store().mutateProductSpecificationValidation(validator.productSpecification)
    validationObj.productInfo = JSON.parse(JSON.stringify(validator.productInfo))
    validationObj.productSpecification = JSON.parse(JSON.stringify(validator.productSpecification))
    validationObj.nonMandatoryFieldObj = JSON.parse(JSON.stringify(validator.nonMandatoryFieldObj))
    validationObj.shipping = JSON.parse(JSON.stringify(validator.shipping))
    validationObj.productDimension = JSON.parse(JSON.stringify(validator.productDimension))
    validationObj.productItems = JSON.parse(JSON.stringify(validator.productItems))
    validationObj.copyProductInfo = JSON.parse(JSON.stringify(validator.copyProductInfo))
  }
  if (flow1Store().getSubCatId !== ' ') {
    commonService.init(false)
  }
}

const exposedFunctions = {
  initilizeSession: initilizeSession,
  setDataInSession: setDataInSession,
  getDataFromSession: getDataFromSession,
  initializeMasterSearchSession
}

export default exposedFunctions
