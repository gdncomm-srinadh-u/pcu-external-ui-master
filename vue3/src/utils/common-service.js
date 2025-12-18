import {flow1Store} from '@vue3/store/module/flow1-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import i18n from '@vue3/i18n'
import categoryData from '@vue3/app-constants/category-data'
import validationObj from '@vue3/app-constants/validation-object'
import commonActions from './common-actions'
import calculateProductScoring from '@vue3/utils/product-scoring/calculate-product-score-service'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'

let isCategoryAttr = ''
let allValueAttrLength
let responseCount = 0
const allValuesObj = {}
// let staticValidationObj
let previousAttributes
let callBackFun
let updateAttrValuesFun

const retainStep3Attributes = function (step3AttrData) {
  const selectedAttrValues = previousAttributes.selectedAttrValues
  if (step3AttrData.length) {
    const definingAttr = step3AttrData.filter(item =>
      (item.attributeType === 'DEFINING_ATTRIBUTE' || (item.attributeType === 'DESCRIPTIVE_ATTRIBUTE' && item.variantCreation)))
    const obj = {}
    for (let k = 0; k < definingAttr.length; k++) {
      obj[definingAttr[k].attributeCode] = {
        attrCode: definingAttr[k].attributeCode,
        values: [],
        name: definingAttr[k].name
      }
      if (selectedAttrValues.hasOwnProperty(definingAttr[k].attributeCode) && selectedAttrValues[definingAttr[k].attributeCode]['attrCode'] === definingAttr[k].attributeCode) {
        const values = selectedAttrValues[definingAttr[k].attributeCode].values
        for (let i = 0; i < values.length; i++) {
          obj[definingAttr[k].attributeCode].values.push(values[i])
        }
      }
      if (definingAttr[k].name === 'Warna' && obj[definingAttr[k].attributeCode].values.length) {
        flow1Store().mutateSelectedColorFamily(previousAttributes.selectedColorFamily)
      }
    }
    flow1Store().mutateSelectedAttrValues(obj)
  }
}

const generateObj = function (attrData) {
  const newValidaionObj = {}
  for (let attr = 0; attr < attrData.length; attr++) {
    const dummyObj = JSON.parse(JSON.stringify(validationObj.prototypeObj))
    dummyObj['name'] = attrData[attr].id
    newValidaionObj[attrData[attr].id] = dummyObj
  }
  return newValidaionObj
}

function retainAttributeValues (obj, validator) {
  const keys = Object.keys(obj)
  const validatorKeys = Object.keys(validator)
  for (let i = 0; i < keys.length; i++) {
    if (validatorKeys.includes(keys[i])) {
      validator[keys[i]].value = obj[keys[i]].value
    }
  }
}

const calculateAttributeScore = function () {
  let recommendedAttr = false
  let otherAttr = false
  const specificationAttr = flow1Store().getProductSpecificationAttributes
  for (let i = 0; i < specificationAttr.length; i++) {
    if (specificationAttr[i].basicView || specificationAttr[i].skuValue) {
      recommendedAttr = true
    } else if (!specificationAttr[i].basicView) {
      otherAttr = true
    } else {
      // no action
    }
    if (recommendedAttr && otherAttr) {
      break
    }
  }
  if (productScoringRules.productScoringConsideredRules['RECOMMENDED_ATTRIBUTE_RULE']) {
    productScoringRules.totalProductScore -= productScoringRules.productScoringConsideredRules['RECOMMENDED_ATTRIBUTE_RULE'].scoreValue
    productScoringRules.productScoringConsideredRules['RECOMMENDED_ATTRIBUTE_RULE'] = {
      fields: {'recommendedAttr': {}},
      functionName: 'calculateRecommendedAttrScoring',
      scoreValue: 0,
      attrCount: 0,
      allAttr: [],
      ignoreAttributeIds: []
    }
    if (!recommendedAttr) {
      calculateProductScoring.generateProductScore('recommendedAttr', '', '')
    }
  }
  if (productScoringRules.productScoringConsideredRules['REMAINING_ATTRIBUTE_RULE']) {
    productScoringRules.totalProductScore -= productScoringRules.productScoringConsideredRules['REMAINING_ATTRIBUTE_RULE'].scoreValue
    productScoringRules.productScoringConsideredRules['REMAINING_ATTRIBUTE_RULE'] = {
      fields: {'otherAttr': {}},
      functionName: 'calculateOtherAttrScoring',
      scoreValue: 0,
      attrCount: 0
    }
    if (!otherAttr) {
      calculateProductScoring.generateProductScore('otherAttr', '', '')
    }
  }
}

const updateProductSpecificationValidationObj = function (attrData) {
  if (attrData.length) {
    const mandatoryAttr = attrData.filter(item =>
      (item.basicView || item.skuValue) && item.mandatory)
    const nonMandatoryAttr = attrData.filter(item => !item.basicView || !item.mandatory)
    if (mandatoryAttr.length) {
      validationObj['productSpecification'] = generateObj(mandatoryAttr)
      if (previousAttributes && (flow1Store().getIsExistingProduct || flow1Store().getIsDuplicateProduct)) {
        retainAttributeValues(previousAttributes.productSpecification, validationObj['productSpecification'])
      }
    }
    if (nonMandatoryAttr.length) {
      validationObj.nonMandatoryFieldObj.productSpecification =
        generateObj(nonMandatoryAttr)
      if (previousAttributes && (flow1Store().getIsExistingProduct || flow1Store().getIsDuplicateProduct)) {
        retainAttributeValues(previousAttributes.nonMandatoryFieldObj, validationObj.nonMandatoryFieldObj.productSpecification)
      }
    }
  }
  if (flow1Store().getCategoryChangeFlag) {
    calculateAttributeScore()
  }
}

const getStep2AttrData = function (attrData) {
  return attrData.filter(item =>
    (item.attributeType !== 'DEFINING_ATTRIBUTE' &&
    !item.variantCreatingUI && item.name !== 'Brand' && !item.variantCreation))
}

const getStep3AttrData = function (attrData) {
  return attrData.filter(item =>
    (item.attributeType === 'DEFINING_ATTRIBUTE' || item.variantCreatingUI || item.variantCreation))
}

const getAllValuesAttrData = function (attrData) {
  return attrData.filter(item =>
    (item.attributeType === 'DEFINING_ATTRIBUTE' ||
    (item.attributeType === 'PREDEFINED_ATTRIBUTE' && item.name !== 'Brand')))
}

const generateStepsdata = function (attrData, data) {
  categoryData.brandAttrObj = attrData.filter(item => (item.name === 'Brand' && item.attributeType === 'PREDEFINED_ATTRIBUTE'))
  const step2AttrData = getStep2AttrData(attrData)
  const step3AttrData = getStep3AttrData(attrData)
  const allValuesAttrData = getAllValuesAttrData(attrData)
  productScoringRules.isVariantAttrPresent = step3AttrData.length !== 0
  allValueAttrLength = allValuesAttrData.length
  if (flow1Store().getSelectedCatCode) {
    flow1Store().mutateProductSpecificationAttrData(JSON.parse(JSON.stringify(step2AttrData)))
    flow1Store().mutateProductItemAttrData(JSON.parse(JSON.stringify(step3AttrData)))
    calculateVariantScoring(step3AttrData)
  }
  if (previousAttributes && (flow1Store().getIsExistingProduct || flow1Store().getIsDuplicateProduct)) {
    retainStep3Attributes(step3AttrData)
  }
  if (isCategoryAttr) {
    // updateProductInfoValidationObj()
    updateProductSpecificationValidationObj(step2AttrData)
    flow1Store().mutateProductInfoValidation(
      JSON.parse(JSON.stringify(validationObj['productInfo'])))
    flow1Store().mutateProductSpecificationValidation(
      JSON.parse(JSON.stringify(validationObj['productSpecification'])))
    flow1Store().mutateAttrDataFlag(true)
  } else {
    if (!allValuesAttrData.length) {
      flow1Store().mutateAttrDataFlag(true)
      flow1Store().mutateCurrentStep(JSON.parse(sessionStorage.getItem('currentStep')))
    }
  }
  if (allValuesAttrData.length) {
    getAttrValues(allValuesAttrData, data)
  } else {
    if (callBackFun) {
      updateAttrValuesFun && updateAttrValuesFun()
      callBackFun(data)
    }
    useCommonStore().mutateTextLoader(false)
  }
}
const calculateVariantScoring = function (step3AttrData) {
  if (!step3AttrData.length) {
    calculateProductScoring.generateProductScore('variantAttr', true)
  } else {
    calculateProductScoring.generateProductScore('variantAttr', false)
  }
}

const getCategoryTreeByCategoryCode = function (categoryCodes) {
  flow1Store().getCategoryTreeByCategoryCode({
    categoryCodes,
    successCB: updateTreeHeading
  })
}

const updateTreeHeading = function (response) {
  const treeHeading = {'id': '', 'en': ''}
  let validTree = JSON.parse(JSON.stringify(response[0].categories))
  validTree = validTree.reverse()
  for (let i = 0; i < validTree.length; i++) {
    if (i < validTree.length - 1) {
      treeHeading['id'] = `${treeHeading['id']} ${validTree[i].categoryName} >`
      if (validTree[i].categoryNameEnglish) {
        treeHeading['en'] = `${treeHeading['en']} ${validTree[i].categoryNameEnglish} >`
      } else {
        treeHeading['en'] = `${treeHeading['en']} ${validTree[i].categoryName} >`
      }
    } else {
      treeHeading['id'] = `${treeHeading['id']} ${validTree[i].categoryName}`
      if (validTree[i].categoryNameEnglish) {
        treeHeading['en'] = `${treeHeading['en']} ${validTree[i].categoryNameEnglish}`
      } else {
        treeHeading['en'] = `${treeHeading['en']} ${validTree[i].categoryName}`
      }
      flow1Store().mutateSubCatId(validTree[i].categoryId)
      flow1Store().mutateSelectedCatCode(validTree[i].categoryCode)
      flow1Store().mutateSelectedCatObj(validTree[i])
    }
  }
  flow1Store().mutateSelectedCatName(treeHeading)
}

const getCategoryAttrSuccess = function (data) {
  getCategoryTreeByCategoryCode([data.categoryCode])
  const attrData = data.categoryAttributes
  generateStepsdata(attrData, data)
  flow1Store().mutateDocumentType(data.documentType)
  if (data.wholesalePriceConfigEnabled !== undefined) {
    flow1Store().mutateIsWholesaleConfigEnabled(data.wholesalePriceConfigEnabled)
    if (data.wholesalePriceConfigEnabled) {
      flow1Store().getCategoryWholesaleConfig({
        successCB: commonActions.callOnSuccess,
        errorCB: commonActions.callOnFail
      })
    } else {
      flow1Store().mutateCategoryWholesaleConfig(null)
    }
  }
}

const init = function (boolValue, validationObject, callBack, updateAttrValues, needRevisionFlag, attrData, previousAttrObj) {
  callBackFun = callBack
  updateAttrValuesFun = updateAttrValues
  // staticValidationObj = validationObject
  previousAttributes = previousAttrObj
  isCategoryAttr = boolValue
  // Check if categoryData is already in store and matches current selected category to avoid duplicate API call
  const currentCategoryData = flow1Store().getCategoryData
  const selectedCatCode = flow1Store().getSelectedCatCode
  if (currentCategoryData && currentCategoryData.categoryCode === selectedCatCode) {
    // Category data already exists for this category, reuse it
    getCategoryAttrSuccess(currentCategoryData)
  } else {
    flow1Store().getCategoryAttr({
      success: getCategoryAttrSuccess
    })
  }
}

const getAttrValuesSuccess = function (response, catData) {
  const key = response.url.split('/')[5]
  allValuesObj[key] = response.body.content
  responseCount++
  if (responseCount === allValueAttrLength) {
    useCommonStore().mutateTextLoader(false)
    flow1Store().mutateAllAttrValues(JSON.parse(JSON.stringify(allValuesObj)))
    updateAttrValuesFun && updateAttrValuesFun()
    callBackFun && callBackFun(catData)
    if (!isCategoryAttr) {
      flow1Store().mutateAttrDataFlag(true)
      flow1Store().mutateCurrentStep(JSON.parse(sessionStorage.getItem('currentStep')))
    }
    responseCount = 0
  }
}

const getAttrValues = function (data, categoryData) {
  for (let i = 0; i < data.length; i++) {
    if (data[i].name === 'Family Colour') {
      flow1Store().mutateFamilyColorAttrCode(data[i].attributeCode)
    }
    flow1Store().getAttrAllValue({
      attrCode: data[i].attributeCode,
      catData: categoryData,
      success: getAttrValuesSuccess
    })
  }
}

const getPrice = function (value) {
  if (i18n.global.locale.value === 'id') {
    return (parseInt(value, 10)).toLocaleString(['ban', 'id'])
  } else {
    return (parseInt(value, 10)).toLocaleString()
  }
}

const getNumericPrice = function (val = 0) {
  let value = val
  if (!value) {
    return 0
  }
  value = value + ''
  if (value.includes('.') || value.includes(',')) {
    value = value.replace(/[,/.]/g, '')
  }
  return parseInt(value, 10)
}

const filterVariantsByText = function (item) {
  const generatedItemName = (item.generatedItemName || '').toLowerCase()
  return generatedItemName.includes((this.searchText || '').toLowerCase())
}

const setValuesInCookie = function (cookieName, expiryDays, cookieValue, userId) {
  const d = new Date()
  d.setTime(d.getTime() + (expiryDays * 1000))
  const expires = `expires=${d.toUTCString()}`
  if (userId) {
    cookieValue.push(userId)
    document.cookie = `${cookieName}=${JSON.stringify(cookieValue)};${expires};path=/`
  } else {
    document.cookie = `${cookieName}=${cookieValue};${expires};path=/`
  }
}

const checkUserIdInCookieExists = function (cookieName, userId) {
  const name = `${cookieName}=`
  const decodedCookie = decodeURIComponent(document.cookie)
  const ca = decodedCookie.split(';')
  try {
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i]
      while (c.charAt(0) === ' ') {
        c = c.substring(1)
      }
      if (c.indexOf(name) === 0) {
        const userArr = JSON.parse(c.substring(name.length, c.length))
        return userArr.indexOf(userId) >= 0 ? {isUserExist: true, userArr} : {isUserExist: false, userArr}
      }
    }
  } catch (e) {
    console.error('Error while checking cookies in browser: ', e)
  }
  return {isUserExist: false, userArr: []}
}
const showSizeAttributeError = function (selectedAttrValues) {
  const sizeAttribute = flow1Store().getCategoryData?.categoryAttributes?.filter(item => item.sizeAttribute) || []
  if (sizeAttribute.length && flow1Store().getSelectedSizeChartCode) {
    for (let i = 0; i < sizeAttribute.length; i++) {
      if (selectedAttrValues[sizeAttribute[i].attributeCode] && !selectedAttrValues[sizeAttribute[i].attributeCode].values.length) {
        return true
      }
    }
  }
  flow1Store().mutateIsSizeAttributeError(false)
  return false
}

const checkOtherMarketPlaceOnboardingExistsInCookie = function () {
  if (useCommonStore().getUserDetails && useCommonStore().getUserDetails.userId) {
    const cookieCheck = checkUserIdInCookieExists('otherMarketplaceOnboardingVisitedUser', useCommonStore().getUserDetails.userId)
    return cookieCheck
  }
  return {isUserExist: false, userArr: []}
}

const commonService = {
  init,
  getPrice,
  getNumericPrice,
  checkUserIdInCookieExists,
  filterVariantsByText,
  setValuesInCookie,
  updateProductSpecificationValidationObj,
  showSizeAttributeError,
  checkOtherMarketPlaceOnboardingExistsInCookie
}

export default commonService
