import {flow1Store} from '@vue3/store/module/flow1-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import {flow2Store} from '@vue3/store/module/flow2-store'

import categoryData from '@vue3/app-constants/category-data'
import validationObj from '@vue3/app-constants/validation-object'
import catAttrService from '@vue3/utils/category-attribute-service'
import i18n from '@vue3/i18n'
import varientListObj from '@vue3/app-constants/variant-list-obj.js'
import commonActions from '@vue3/common-actions'
import calculateProductScoring from '@vue3/utils/product-scoring/calculate-product-score-service'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'

let productData
let callBackFun
let businessPartnerInfo
let revisionReason
let categoryAttributes
let isFlow2Product = false

function init (productSKU, callBack, reason, productCode) {
  revisionReason = reason
  useCommonStore().mutateTextLoader(true)
  flow1Store().mutateIsExistingProduct(true)
  flow1Store().mutateCategoryChangeFlag(false)
  callBackFun = callBack
  flow1Store().mutateCurrentStep(1)
  if (productCode) {
    isFlow2Product = true
    getExistingProductDataSuccess({body: {value: {productCode}}})
  } else {
    flow1Store().getExistingProductData({
      data: {
        'productSKU': productSKU,
        'isActive': flow1Store().getIsDuplicateProduct
      },
      success: getExistingProductDataSuccess
    })
  }
}

function getExistingProductDataSuccess (res) {
  businessPartnerInfo = res.body.value
  if (!flow1Store().getIsDuplicateProduct && !isFlow2Product) {
    getNeedRevisionReasons(res.body.value.productCode)
  }
  if (!isFlow2Product) {
    useCommonStore().mutateLogisticProducts(res.body.value.productLevel3Logistics)
  }
  getProductData(res.body.value.productCode)
}

function formScoringObject (attrData) {
  let productObj = {}
  productObj['productName'] = productData.name
  if (productData.brandApprovalStatus !== 'REJECTED') {
    productObj['brand'] = productData.brand
  } else {
    productObj['brand'] = ''
  }
  productObj['description'] = decodeURIComponent(escape(atob(productData.description)))
  productObj['category'] = revisionReason ? '' : productData.categories[0]
  productObj['usp'] = productData.uniqueSellingPoint
  productObj['url'] = productData.url
  if (!revisionReason) {
    productObj['recommendedAttr'] = attrData['recommendedAttr'] && attrData['recommendedAttr'].length
      ? attrData['recommendedAttr'] : []
    productObj['otherAttr'] = attrData['otherAttr'] && attrData['otherAttr'].length
      ? attrData['otherAttr'] : []
    let variantInfo = {
      variantImgs: {},
      totalVariants: productData.productItemResponses.length
    }
    for (let i = 0; i < productData.productItemResponses.length; i++) {
      let count = 0
      for (let j = 0; j < productData.productItemResponses[i].images.length; j++) {
        if (productData.productItemResponses[i].images[j].originalImage || (isFlow2Product && flow1Store().getVariantList[i])) {
          count++
        }
      }
      variantInfo.variantImgs[i] = flow1Store().getIsDuplicateProduct ? 0 : count
    }
    productObj['images'] = variantInfo
    productObj['variantAttr'] = getDefiningAttributeScore()
  }
  for (let key in productObj) {
    if (key === 'recommendedAttr' || key === 'otherAttr') {
      if (!productObj[key].length) {
        calculateProductScoring.generateProductScore(key, '', '')
      }
      productObj[key].forEach((item) => {
        calculateProductScoring.generateProductScore(key, item.value, item.id, item.name)
      })
    } else {
      calculateProductScoring.generateProductScore(key, productObj[key])
    }
  }
}

function formRecommendedAndOtherAttributesForScoring () {
  let filterAttributes = []
  for (let j in categoryAttributes) {
    let filteredAttr = productData.productAttributeResponses.filter((data) => {
      return categoryAttributes[j].id === data.attribute.id
    })
    let value = ''
    if (filteredAttr.length) {
      if ((filteredAttr[0].attribute.attributeType !== 'DEFINING_ATTRIBUTE' || (filteredAttr[0].attribute.attributeType === 'DESCRIPTIVE_ATTRIBUTE' && !filteredAttr[0].attribute.variantCreation) || !filteredAttr[0].attribute.variantCreatingUI) && filteredAttr[0].attribute.name !== 'Brand') {
        value = filteredAttr[0].attribute.attributeType === 'PREDEFINED_ATTRIBUTE'
          ? (filteredAttr[0].productAttributeValues[0] && filteredAttr[0].productAttributeValues[0].predefinedAllowedAttributeValue
            ? filteredAttr[0].productAttributeValues[0].predefinedAllowedAttributeValue.value : '') : filteredAttr[0].productAttributeValues[0].descriptiveAttributeValue
      }
    }
    categoryAttributes[j]['value'] = value || ''
    filterAttributes.push(categoryAttributes[j])
  }
  let recommendedAttributes = []
  let otherAttributes = []
  for (let i = 0; i < filterAttributes.length; i++) {
    if (((filterAttributes[i].attributeType !== 'DEFINING_ATTRIBUTE' && !filterAttributes[i].variantCreation) && !filterAttributes[i].variantCreatingUI) && filterAttributes[i].name !== 'Brand') {
      if (filterAttributes[i].basicView ||
        filterAttributes[i].skuValue) {
        recommendedAttributes.push({'value': filterAttributes[i].value, 'id': filterAttributes[i].id, 'name': filterAttributes[i].name})
      } else {
        otherAttributes.push({'value': filterAttributes[i].value, 'id': filterAttributes[i].id})
      }
    }
  }
  if (productScoringRules.productScoringConsideredRules && productScoringRules.productScoringConsideredRules['RECOMMENDED_ATTRIBUTE_RULE']) {
    productScoringRules.productScoringConsideredRules['RECOMMENDED_ATTRIBUTE_RULE'].attrCount = recommendedAttributes.length
    productScoringRules.productScoringConsideredRules['RECOMMENDED_ATTRIBUTE_RULE'].allAttr = recommendedAttributes
  }
  if (productScoringRules.productScoringConsideredRules && productScoringRules.productScoringConsideredRules['REMAINING_ATTRIBUTE_RULE']) {
    productScoringRules.productScoringConsideredRules['REMAINING_ATTRIBUTE_RULE'].attrCount = otherAttributes.length
    productScoringRules.productScoringConsideredRules['REMAINING_ATTRIBUTE_RULE'].allAttr = otherAttributes
  }
  return {'recommendedAttr': recommendedAttributes, 'otherAttr': otherAttributes}
}

function getDefiningAttributeScore () {
  const definingAttr = productData.productAttributeResponses.filter((item) => {
    return item.attribute.attributeType === 'DEFINING_ATTRIBUTE' || (item.attribute.attributeType === 'DESCRIPTIVE_ATTRIBUTE' && item.attribute.variantCreation)
  })
  let filterAttributes = []
  for (let j in categoryAttributes) {
    if (categoryAttributes[j].attributeType === 'DEFINING_ATTRIBUTE' || (categoryAttributes[j].attributeType === 'DESCRIPTIVE_ATTRIBUTE' && categoryAttributes[j].variantCreation)) {
      let filteredAttr = definingAttr.filter((data) => {
        return categoryAttributes[j].id === data.attribute.id
      })
      categoryAttributes[j].valueLength = filteredAttr.length ? filteredAttr[0].productAttributeValues.length : 0
      filterAttributes.push(categoryAttributes[j])
    }
  }
  if (productScoringRules.productScoringConsideredRules['VARIANT_CREATING_RULE']) {
    productScoringRules.productScoringConsideredRules['VARIANT_CREATING_RULE'].allAttr = filterAttributes
  }
  productScoringRules.isVariantAttrPresent = filterAttributes.length !== 0
  if (!filterAttributes.length) {
    return true
  } else {
    for (let i = 0; i < filterAttributes.length; i++) {
      if (filterAttributes[i].valueLength) {
        return true
      }
    }
    return false
  }
}

function getNeedRevisionReasons (productCode) {
  flow1Store().getNeedRevisionHistory({
    productCode,
    success: callOnReasonHistorySuccess
  })
}

function callOnReasonHistorySuccess (response) {
  let reasons = response.body.content
  reasons.sort(function (a, b) {
    return new Date(b.updatedDate) - new Date(a.updatedDate)
  })
  let notes = reasons[0].correctionReason + '-' + reasons[0].additionalNotes
  productListingStore().mutateNeedCorrectionReason(notes)
}

function getProductData (productCode) {
  useCommonStore().mutateTextLoader(true)
  if (!flow1Store().getIsDuplicateProduct && !isFlow2Product) {
    flow1Store().mutateOldProductCode(productCode)
  }
  flow1Store().getProductData({
    'productCode': productCode,
    success: getProductDataSuccess
  })
}

function getProductDataSuccess (res) {
  if (flow1Store().getIsExistingProduct && !flow1Store().getIsDuplicateProduct && !isFlow2Product) {
    let response = getResponseForOriginalImages(res)
    productData = response.body.value
  } else {
    productData = res.body.value
  }
  if (productData.uniqueSellingPoint) {
    productData.uniqueSellingPoint = formUniqueSellingPoint(productData.uniqueSellingPoint)
  }
  if (isFlow2Product) {
    flow2Store().mutateOriginalProductData(JSON.parse(JSON.stringify(productData)))
  }
  flow1Store().mutateIsWholesaleConfigEnabled(productData.productCategoryResponses[0].wholesalePriceConfigEnabled)
  flow1Store().mutateSubCatId(' ')
  flow1Store().mutatePreOrderData(productData.preOrder)
  useCommonStore().getCatalogData({
    success: getCatalogDataSuccess
  })
}

function formUniqueSellingPoint (usp) {
  usp = usp.replace(/<br>/gm, '\r\n')
  usp = usp.replace(/<ul>/gm, '\r\n').replace(/<li>/gm, '\r\n').replace(/<\/li>/gm, '').replace(/<\/ul>/gm, '')
  usp = usp.replace(/<ol>/gm, '\r\n').replace(/<li>/gm, '\r\n').replace(/<\/li>/gm, '').replace(/<\/ol>/gm, '')
  usp = usp.replace(/&nbsp;/ig, ' ')
  usp = usp.replace(/<.*?>|&\w+.;/ig, '').trim()
  usp = usp.replace(/[\r\n]+/gm, '\r\n• ')
  usp = usp.replace(/•\s?•/ig, '• ')
  if (usp.charAt(0) !== '•') {
    usp = `• ${usp}`
  }
  return usp
}

function callScoringRuleApi () {
  commonActions.resetScoring()
  useCommonStore().getProductScoringRules({
    categoryCode: productData.productCategoryResponses[0].categoryCode,
    successCB: scoringRulesSuccess,
    vm: this
  })
}
function scoringRulesSuccess () {
  if (Object.keys(useCommonStore().getScoringRules.productScoreRules).length) {
    let scoringRules = JSON.parse(JSON.stringify(productScoringRules.globalProductScoringObj))
    for (let i in useCommonStore().getScoringRules.productScoreRules) {
      for (let j in scoringRules) {
        if (i === j) {
          productScoringRules.productScoringConsideredRules[i] = scoringRules[j]
        }
      }
    }
    getCategoryAttributes()
  }
}
function getCategoryAttributes () {
  flow1Store().getCategoryAttr({
    success: getCategoryAttrSuccess
  })
}
function getCategoryAttrSuccess (response) {
  useCommonStore().mutateTextLoader(false)
  categoryAttributes = response.categoryAttributes
  const attrData = formRecommendedAndOtherAttributesForScoring()
  if (Object.keys(attrData).length) {
    formScoringObject(attrData)
  }
}
function getResponseForOriginalImages (response) {
  if (response.body.value.images.length) {
    let productLevelImages = response.body.value.images
    let productOriginalImages = productLevelImages.filter(item => {
      return item.originalImage
    })
    response.body.value.images = productOriginalImages
  }
  if (response.body.value.productItemResponses.length) {
    let itemResponse = response.body.value.productItemResponses
    for (let i = 0; i < itemResponse.length; i++) {
      let itemOriginalImages = []
      if (itemResponse[i].images.length) {
        itemOriginalImages = itemResponse[i].images.filter(item => {
          return item.originalImage
        })
      }
      response.body.value.productItemResponses[i].images = itemOriginalImages
    }
  }
  return response
}

function getCatalogDataSuccess (data) {
  categoryData.catalogData = data[0]
  flow1Store().getSubcategoryData({
    success: getSubcategoryDataSuccess
  })
}

function getSubcategoryDataSuccess (data) {
  categoryData.subCategoryData = data
  updateStep1Data()
}

function getTopCategorySuccess (data) {
  for (let i = 0; i < data.length; i++) {
    data[i] = data[i].reverse()
  }
  categoryData.topCategoryData = data
  for (let j = 0; j < categoryData.topCategoryData.length; j++) {
    const lastIndex = categoryData.topCategoryData[j].length - 1
    if (flow1Store().getSelectedCatCode === categoryData.topCategoryData[j][lastIndex].categoryCode) {
      flow1Store().mutateSelectedTop5Cat('top-cat-' + j)
      break
    }
  }
}

function getTopCategorySuggestions (productName) {
  if (productName.length > 3) {
    flow1Store().getTopCatSuggestionsByPrdName({
      productName,
      successCB: callOnTopCatSuggestionSuccess
    })
  }
}

function callOnTopCatSuggestionSuccess (response) {
  flow1Store().mutateSelectedTop5Cat(null)
  categoryData.topCategoryData = response
}

function updateStep1Data () {
  if (flow1Store().getIsDuplicateProduct) {
    flow1Store().mutateOriginalProductName(productData.name)
    validationObj.copyProductInfo.productName.value = productData.name
    validationObj.copyProductInfo.productName.isValid = false
    getTopCategorySuggestions(productData.name)
  }
  validationObj.productInfo.productName.value = productData.name
  if (productData.brandApprovalStatus !== 'REJECTED') {
    validationObj.productInfo.brand.value = productData.brand
  } else {
    validationObj.productInfo.brand.value = null
    validationObj.productInfo.brand.isValid = false
  }
  if (!revisionReason) {
    validationObj.productInfo.category.value = productData.productCategoryResponses[0].id
  } else {
    validationObj.productInfo.category.value = ''
    validationObj.productInfo.category.isValid = false
  }
  validationObj.nonMandatoryFieldObj.productInfo.url.value = productData.url
  validationObj.productInfo.description.value = decodeURIComponent(escape(atob(productData.description)))
  validationObj.productInfo.description.isValid = !(validationObj.productInfo.description.value.length > useCommonStore().getFeatureSwitchData.maximumCharactersWithoutFormattingDescription)
  validationObj.nonMandatoryFieldObj.productInfo.usp.value = productData.uniqueSellingPoint
  flow1Store().mutateProductName(productData.name)
  let brandResponseDetails = productData.productAttributeResponses.filter(item => {
    return item.attribute.name === 'Brand'
  })
  let brandCode = brandResponseDetails[0].productAttributeValues[0].predefinedAllowedAttributeValue.predefinedAllowedAttributeCode
  let brandDetail = {
    value: productData.brand,
    brandApprovalStatus: productData.brandApprovalStatus,
    predefinedAllowedAttributeCode: brandCode
  }
  flow1Store().mutateSelectedBrandData(JSON.parse(JSON.stringify(brandDetail)))
  flow1Store().mutateProductInfoValidation(JSON.parse(JSON.stringify(validationObj.productInfo)))
  generateCategoryName()
}

function generateCategoryName () {
  let result = {'categoriesEnglish': '', 'categories': ''}
  for (let key in result) {
    for (let i = 0; i < productData[key].length; i++) {
      (i !== productData[key].length - 1) ? result[key] = result[key] + productData[key][i] + ' > '
        : result[key] = result[key] + productData[key][i]
    }
  }
  let resultBasedOnLan = {'en': result['categoriesEnglish'], 'id': result['categories']}
  revisionReason ? flow1Store().mutateSelectedCatName('')
    : flow1Store().mutateSelectedCatName(resultBasedOnLan)
    flow1Store().mutateSelectedCatCode(!revisionReason ? productData.productCategoryResponses[0].categoryCode : '')
    flow1Store().mutateSubCatId(productData.productCategoryResponses[0].id)
    flow1Store().mutateSelectedCatObj(productData.productCategoryResponses[0])
  let attributes = JSON.parse(JSON.stringify(productData.productAttributeResponses))
  let attrData = {
    categoryAttributes: []
  }
  let familyColorAttr = productData.productItemResponses[0].productItemAttributeValueResponses.filter((item) => {
    return (item.attribute.name === 'Family Colour')
  })
  if (familyColorAttr.length) {
    attributes.push(familyColorAttr[0])
  }
  for (let i = 0; i < attributes.length; i++) {
    attrData.categoryAttributes.push(attributes[i].attribute)
  }
  if (flow1Store().getIsWholesaleConfigEnabled) {
    flow1Store().getCategoryWholesaleConfig({
      successCB: commonActions.callOnSuccess,
      errorCB: commonActions.callOnFail
    })
  }
  catAttrService.init(callBackFun, updateAttributesValue, true, attrData)
  if (isFlow2Product) {
    flow1Store().getTopCategory({
      success: getTopCategorySuccess
    })
  }
  callScoringRuleApi()
}

function updateAttributesValue () {
  updatePredefinedAttrValues()
  updateDescriptiveAttrValues()
  flow1Store().mutateProductInfoValidation(JSON.parse(JSON.stringify(validationObj.productInfo)))
  flow1Store().mutateProductSpecificationValidation(JSON.parse(JSON.stringify(validationObj.productSpecification)))
  if (!revisionReason) {
    updatePickupPointData()
    updateProductDimensions()
    generateVariantData()
  } else {
    flow1Store().mutateDocumentType('')
  }
}

function updatePredefinedAttrValues () {
  let predefinedAttr = productData.productAttributeResponses.filter((item) => {
    return (item.attribute.attributeType === 'PREDEFINED_ATTRIBUTE' && item.attribute.name !== 'Brand')
  })
  if (predefinedAttr.length) {
    for (let i = 0; i < predefinedAttr.length; i++) {
      const predefinedObj = predefinedAttr[i].productAttributeValues[0].predefinedAllowedAttributeValue
      const attrValueArr = flow1Store().getAttrAllValues[predefinedAttr[i].attribute.attributeCode] || []
      // checking if attribute value that we get in api is present in the dropdown values
      let isAttrValPresent = false
      if (predefinedObj) {
        for (let j = 0; j < attrValueArr.length; j++) {
          if (attrValueArr[j].value === predefinedObj.value) {
            isAttrValPresent = true
            break
          }
        }
      }
      let value = predefinedObj && attrValueArr.length && isAttrValPresent ? predefinedObj.value : ''
      updateValidationObj(predefinedAttr[i].attribute.id, value)
    }
  }
}

function updateDescriptiveAttrValues () {
  let descriptiveAttr = productData.productAttributeResponses.filter((item) => {
    return (item.attribute.attributeType === 'DESCRIPTIVE_ATTRIBUTE')
  })
  if (descriptiveAttr.length) {
    for (let i = 0; i < descriptiveAttr.length; i++) {
      let value = descriptiveAttr[i].productAttributeValues[0].descriptiveAttributeValue
      updateValidationObj(descriptiveAttr[i].attribute.id, value)
    }
  }
}

function updateValidationObj (key, value) {
  if (validationObj.productInfo[key]) {
    validationObj.productInfo[key].value = value
  } else if (validationObj.productSpecification[key]) {
    validationObj.productSpecification[key].value = value
  } else if (validationObj.nonMandatoryFieldObj.productSpecification[key]) {
    validationObj.nonMandatoryFieldObj.productSpecification[key].value = value
  } else if (validationObj.nonMandatoryFieldObj.productInfo[key]) {
    validationObj.nonMandatoryFieldObj.productInfo[key].value = value
  }
}

function updatePickupPointData () {
  let selectedPickupPoint
  if (!isFlow2Product) {
    validationObj.shipping.productType.value = productData.productType || businessPartnerInfo.items[0].productType
    selectedPickupPoint = useCommonStore().getBusinessPartner.pickupPoints.filter((item) => {
      return (businessPartnerInfo.items[0].pickupPointCode === item.code)
    })
  } else {
    if (productData.shippingWeight) {
      validationObj.shipping.productType.value = productData.productType
    } else {
      validationObj.shipping.productType.value = 3
    }
    selectedPickupPoint = useCommonStore().getBusinessPartner.pickupPoints.filter((item) => {
      return (item.defaultAddress)
    })
  }
  if (selectedPickupPoint.length) {
    validationObj.shipping.shippingAddress.value = selectedPickupPoint[0].name
    validationObj.nonMandatoryFieldObj.shipping.defaultAddress.value = selectedPickupPoint[0].defaultAddress
    validationObj.nonMandatoryFieldObj.shipping.selectedDefaultAddress.value = selectedPickupPoint[0].defaultAddress
  }
}

function updateProductDimensions () {
  validationObj.productDimension.width.value = productData.width
  validationObj.productDimension.weight.value = productData.weight * 1000
  validationObj.productDimension.length.value = productData.length
  validationObj.productDimension.height.value = productData.height
  validationObj.productDimension.shippingWeight.value = productData.shippingWeight
}

function generateVariantData () {
  let attr = flow1Store().getProductItemAttributes.filter((item) => {
    return (item.attributeType === 'DEFINING_ATTRIBUTE' || (item.attributeType === 'DESCRIPTIVE_ATTRIBUTE' && item.variantCreation))
  })
  let obj = {}
  let definingMandatoryObj = {}
  for (let k = 0; k < attr.length; k++) {
    obj[attr[k].attributeCode] = {
      attrCode: attr[k].attributeCode,
      values: [],
      name: ''
    }
    if (attr[k].mandatory) {
      definingMandatoryObj[attr[k].attributeCode] = {
        isValid: false,
        value: [],
        name: attr[k].attributeCode
      }
    }
  }
  let definingAttr = productData.productAttributeResponses.filter((item) => {
    return (item.attribute.attributeType === 'DEFINING_ATTRIBUTE' || (item.attribute.attributeType === 'DESCRIPTIVE_ATTRIBUTE' && item.attribute.variantCreation))
  })
  if (definingAttr.length) {
    for (let i = 0; i < definingAttr.length; i++) {
      for (let j = 0; j < definingAttr[i].productAttributeValues.length; j++) {
        if (obj[definingAttr[i].attribute.attributeCode] && definingAttr[i].attribute.attributeCode === obj[definingAttr[i].attribute.attributeCode].attrCode) {
          obj[definingAttr[i].attribute.attributeCode].values.push(definingAttr[i].attribute.attributeType === 'DEFINING_ATTRIBUTE' ? definingAttr[i].productAttributeValues[j].allowedAttributeValue.value : definingAttr[i].productAttributeValues[j].descriptiveAttributeValue)
        }
      }
      if (definingMandatoryObj[definingAttr[i].attribute.attributeCode]) {
        definingMandatoryObj[definingAttr[i].attribute.attributeCode] = {
          isValid: true,
          value: definingAttr[i].productAttributeValues,
          name: definingAttr[i].attribute.attributeCode
        }
      }
    }
    flow1Store().mutateSelectedAttrValues(obj)
    flow1Store().mutateDefiningValidationObj(definingMandatoryObj)

    if (isColorAttrPresent(definingAttr)) {
      updateColorFamilyValues()
    } else {
      let productItems = productData.productItemResponses
      createVariantList(productItems)
    }
  } else {
    let variantListCopy = JSON.parse(JSON.stringify(varientListObj.data))
    variantListCopy['generatedItemName'] = productData.name
    let updatedVarinatList = []
    if (flow1Store().getIsDuplicateProduct) {
      updatedVarinatList.push(variantListCopy)
    } else if (isFlow2Product) {
      updatedVarinatList.push(generateListObjWithImagesEanUpc(variantListCopy, productData.productItemResponses[0]))
    } else {
      updatedVarinatList.push(generateListObj(variantListCopy, productData.productItemResponses[0], businessPartnerInfo.items))
    }
    if (isFlow2Product) {
      const selectedPickupPoint = useCommonStore().getBusinessPartner.pickupPoints.filter((item) => {
        return (item.defaultAddress)
      })
      updatedVarinatList[0]['pickupPointCode'] = selectedPickupPoint.length ? selectedPickupPoint[0].code : ''
    } else {
      updatedVarinatList[0]['pickupPointCode'] = businessPartnerInfo.items[0].pickupPointCode
    }
    validationObj.productItems = JSON.parse(JSON.stringify(updatedVarinatList))
    flow1Store().mutateVariantList(JSON.parse(JSON.stringify(updatedVarinatList)))
  }
  if (flow1Store().getIsDuplicateProduct && flow1Store().getUndoOptionState.clicked) {
    flow1Store().mutateUndoOption({show: false, clicked: false})
  }
}

function isColorAttrPresent (data) {
  let isColorPresent = data.filter((item) => {
    return (item.attribute.name === 'Warna')
  })
  return isColorPresent.length
}

function updateColorFamilyValues () {
  let productItems = productData.productItemResponses
  let colorFamilyObj = {}
  let colorAttr
  let selectedColorFamily
  for (let i = 0; i < productItems.length; i++) {
    colorAttr = productItems[i].productItemAttributeValueResponses.filter((item) => {
      return (item.attribute.name === 'Warna')
    })
    selectedColorFamily = productItems[i].productItemAttributeValueResponses.filter((item) => {
      return (item.attribute.name === 'Family Colour')
    })
    if (selectedColorFamily.length) {
      colorFamilyObj[colorAttr[0].value.trim()] = {
        name: colorAttr[0].value,
        value: selectedColorFamily && selectedColorFamily.length ? selectedColorFamily[0].value : ''
      }
      flow1Store().mutateSelectedColorFamily(colorFamilyObj)
      flow1Store().mutateFamilyColorAttrCode(selectedColorFamily[0].attribute.attributeCode)
    }
  }
  createVariantList(productItems)
}

function createVariantList (data) {
  let updatedVariantList = []
  let selectedValueArr = []
  let keys = Object.keys(flow1Store().getSelectedAttrValues)
  for (let i = 0; i < keys.length; i++) {
    const productData = generateCartesianProductData(flow1Store().getSelectedAttrValues[keys[i]].name, flow1Store().getSelectedAttrValues[keys[i]])
    if (productData.length) {
      selectedValueArr.push(productData)
    }
  }
  let varientdata = cartesianProduct(selectedValueArr)
  let generatedVariantList = generateVarientList(varientdata)
  let i
  for (i = 0; i < generatedVariantList.length; i++) {
    let result = data.filter((item) => {
      return (compareName(item.generatedItemName, generatedVariantList[i].generatedItemName))
    })
    if (flow1Store().getIsDuplicateProduct) {
      updatedVariantList.push(generatedVariantList[i])
    } else if (isFlow2Product) {
      updatedVariantList.push(generateListObjWithImagesEanUpc(generatedVariantList[i], result[0]))
    } else {
      let priceData = result.length ? businessPartnerInfo.items.filter((item) => {
        return (item.productLevel1ItemId === result[0].id)
      }) : []
      if (priceData.length) {
        updatedVariantList.push(generateListObj(generatedVariantList[i], result[0], priceData))
      }
    }
  }
  validationObj.productItems = JSON.parse(JSON.stringify(updatedVariantList))
  flow1Store().mutateVariantList(JSON.parse(JSON.stringify(updatedVariantList)))
}

function compareName (name1, name2) {
  name1 = name1.replace(/\s+/g, ' ').trim()
  name2 = name2.replace(/\s+/g, ' ').trim()
  const splitName1 = name1.split(' ')
  const splitResult = name2.split(' ')
  if (splitName1.length !== splitResult.length) {
    return false
  } else if (name1 === name2) {
    return true
  }
  for (let i = 0; i < splitResult.length; i++) {
    const index = splitName1.indexOf(splitResult[i])
    if (index > -1) {
      splitName1.splice(index, 1)
    }
  }
  return splitName1.length === 0
}

function generateListObjWithImagesEanUpc (obj, data) {
  // for flow 2 product
  try {
    obj.Images = []
    if (data && data.images) {
      obj.Images = data.images.filter(image => {
        return !image.markForDelete
      })
    }
    obj.Images.forEach(image => {
      image.active = true
    })
    obj.upcCode.value = data ? data.upcCode : ''
  } catch (err) {
    console.error('Error in get-existing-product.js generateListObjWithImagesEanUpc method', err)
  }
  return obj
}

function generateListObj (obj, data, result) {
  try {
    obj.upcCode.value = data.upcCode
    obj.sellerSku = {
      value: !commonActions.isRanchMarketEnabled() ? result[0].merchantSku : '',
      isValid: true,
      existingItemSku: null,
      error: ''
    }
    obj.stock.value = parseInt(result[0].stock)
    obj.productType = result[0].productType
    obj.minimumStock = result[0].minimumStock
    obj.display = result[0].display
    obj.buyable = result[0].buyable
    obj.normalPrice.value = (i18n.global.locale.value === 'en') ?  (parseInt(result[0].price)).toLocaleString()
      : (parseInt(result[0].price)).toLocaleString(['ban', 'id'])
    obj.discount = Math.ceil(100 * ((result[0].price - result[0].salePrice) / result[0].price))
    obj.sellingPrice.value = (i18n.global.locale.value === 'en') ?  (parseInt(result[0].salePrice)).toLocaleString()
      : (parseInt(result[0].salePrice)).toLocaleString(['ban', 'id'])
    obj.Images = data.images
    if (result[0].productItemWholesalePriceResponses.length) {
      obj.wholesaleObj = generateWholesaleData(result[0].productItemWholesalePriceResponses)
    }
  } catch (err) {
    console.error('Error in get-existing-product.js generateListObj method', err)
  }
  return obj
}

function generateWholesaleData (wholesaleData) {
  let wholesaleObj = []
  for (let i = 0; i < wholesaleData.length; i++) {
    wholesaleObj.push(JSON.parse(JSON.stringify(validationObj.wholesalePrototypeObj)))
    wholesaleObj[i].quantity = wholesaleData[i].quantity
    wholesaleObj[i].discount = wholesaleData[i].wholesaleDiscount
  }
  return wholesaleObj
}

function generateCartesianProductData (attr, data) {
  let newArr = []
  for (let i = 0; i < data.values.length; i++) {
    newArr.push({
      value: data.values[i],
      attrName: attr,
      attrCode: data['attrCode']
    })
  }
  return newArr
}

function cartesianProduct (arr) {
  return arr.reduce(function (a, b) {
    return a.map(function (x) {
      return b.map(function (y) {
        return x.concat(y)
      })
    }).reduce(function (a, b) { return a.concat(b) }, [])
  }, [[]])
}

function generateVarientList (data) {
  let variantList = []
  for (let i = 0; i < data.length; i++) {
    let dummyVaraintList = JSON.parse(JSON.stringify(varientListObj.data))
    let variantName = flow1Store().getProductName
    let attrMapObj = {}
    for (let j = 0; j < data[i].length; j++) {
      variantName = variantName + ' ' + data[i][j].value.trim()
      dummyVaraintList[data[i][j]['attrName']] = data[i][j].value.trim()
      attrMapObj[data[i][j].attrCode] = data[i][j].value
    }
    dummyVaraintList.generatedItemName = variantName
    dummyVaraintList.attributesMap = attrMapObj
    let selectedPickupPoint = validationObj.shipping.shippingAddress.value
    let pickupPointCode = useCommonStore().getBusinessPartner.pickupPoints.filter((item) => {
      return item.name === selectedPickupPoint
    })
    dummyVaraintList.pickupPointId = pickupPointCode.length ? pickupPointCode[0].code : ''
    dummyVaraintList.productType = validationObj.shipping.productType.value
    dummyVaraintList.markDefaultAddress = validationObj.nonMandatoryFieldObj.shipping.selectedDefaultAddress.value
    variantList.push(JSON.parse(JSON.stringify(dummyVaraintList)))
  }
  return variantList
}

export default {
  'init': init,
  formUniqueSellingPoint
}
