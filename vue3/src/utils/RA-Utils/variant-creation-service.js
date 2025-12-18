import commonActions from '@vue3/utils/common-actions.js'
import validationObj from '@vue3/app-constants/validation-object'
import varientListObj from '@vue3/app-constants/variant-list-obj.js'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'

import {flow1Store} from '@vue3/store/module/flow1-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

const init = function () {
  let getProductItemAttributesList = JSON.parse(JSON.stringify(flow1Store().getProductItemAttributes))

  const seletedAttrValues = JSON.parse(JSON.stringify(flow1Store().getSelectedAttrValues))
  createColorValidationObj()
  let familyColorAttrCode = {}
  if (Object.keys(seletedAttrValues).length === 0 && seletedAttrValues.constructor === Object) {
    for (let i = 0; i < getProductItemAttributesList.length; i++) {
      if (getProductItemAttributesList[i].name === 'Family Colour') {
        familyColorAttrCode = getProductItemAttributesList[i].attributeCode
      } else {
        seletedAttrValues[getProductItemAttributesList[i].attributeCode] = {}
        seletedAttrValues[getProductItemAttributesList[i].attributeCode].values = []
        seletedAttrValues[getProductItemAttributesList[i].attributeCode].attrCode = getProductItemAttributesList[i].attributeCode
        seletedAttrValues[getProductItemAttributesList[i].attributeCode].name = getProductItemAttributesList[i].name
      }
    }
  } else {
    for (let i = 0; i < getProductItemAttributesList.length; i++) {
      if (getProductItemAttributesList[i].name === 'Family Colour') {
        familyColorAttrCode = getProductItemAttributesList[i].attributeCode
        break
      }
    }
  }
  flow1Store().mutateSelectedAttrValues(seletedAttrValues)
  flow1Store().mutateFamilyColorAttrCode(familyColorAttrCode)
  getProductItemAttributesList = getProductItemAttributesList.filter(attr => attr.name !== 'Family Colour')
  setDefiningAttribute(getProductItemAttributesList)
}

const createColorValidationObj = function () {
  if (flow1Store().getColorValidationObj && !Object.keys(flow1Store().getColorValidationObj).length) {
    const getProductItemAttributes = flow1Store().getProductItemAttributes
    const colorValidationObj = {}
    for (let i = 0; i < getProductItemAttributes.length; i++) {
      if (getProductItemAttributes[i].attributeType === 'DESCRIPTIVE_ATTRIBUTE') {
        colorValidationObj[getProductItemAttributes[i].attributeCode] = {
          isValid: true,
          value: '',
          name: getProductItemAttributes[i].attributeCode
        }
      }
    }
    flow1Store().mutateColorValidationObj(colorValidationObj)
  }
}

const setDefiningAttribute = function (getProductItemAttributesList) {
  const getDefiningAttributeValidationObj = JSON.parse(JSON.stringify(flow1Store().getDefiningAttributeValidationObj)) || {}
  const definingMandatoryObj = JSON.parse(JSON.stringify(flow1Store().getDefiningAttributeValidationObj)) || {}
  for (let i = 0; i < getProductItemAttributesList.length; i++) {
    if (getProductItemAttributesList[i].mandatory) {
      getProductItemAttributesList[i].selected = true
      let value = []
      if (getDefiningAttributeValidationObj &&
        getDefiningAttributeValidationObj[getProductItemAttributesList[i].attributeCode] &&
        getDefiningAttributeValidationObj[getProductItemAttributesList[i].attributeCode].value.length) {
        value = getDefiningAttributeValidationObj[getProductItemAttributesList[i].attributeCode].value
      }
      definingMandatoryObj[getProductItemAttributesList[i].attributeCode] = {
        value,
        isValid: true,
        name: getProductItemAttributesList[i].attributeCode
      }
    }
  }
  flow1Store().mutateDefiningValidationObj(definingMandatoryObj)
  setDefiningValidationObj()
}

const setDefiningValidationObj = function () {
  let getDefiningAttributeValidationObj = JSON.parse(JSON.stringify(flow1Store().getDefiningAttributeValidationObj)) || {}
  const getProductItemAttributesList = JSON.parse(JSON.stringify(flow1Store().getProductItemAttributes))
  const onlyVariantAttributes = getProductItemAttributesList.filter(attr =>
    attr.attributeType !== 'PREDEFINED_ATTRIBUTE'
  )
  if (productScoringRules.productScoringConsideredRules['VARIANT_CREATING_RULE']) {
    productScoringRules.productScoringConsideredRules['VARIANT_CREATING_RULE'].allAttr = onlyVariantAttributes
  }
  if (Object.keys(getDefiningAttributeValidationObj).length) {
    flow1Store().mutateDefiningValidationObj(getDefiningAttributeValidationObj)
  }
  createVariant()
}

const createVariant = function () {
  if (!Object.keys(flow1Store().getDefiningAttributeValidationObj).length || validateVariant()) {
    const selectedValueArr = []
    const keys = Object.keys(flow1Store().getSelectedAttrValues)
    for (let i = 0; i < keys.length; i++) {
      selectedValueArr.push(
        generateCartesianProductData(flow1Store().getSelectedAttrValues[keys[i]].name, flow1Store().getSelectedAttrValues[keys[i]])
      )
    }
    const varientdata = commonActions.cartesianProduct(selectedValueArr)
    generateVarientList(varientdata)
  } else {
    flow1Store().mutateVariantList([])
  }
}

const validateVariant = function () {
  const keys = Object.keys(flow1Store().getSelectedAttrValues)
  for (let i = 0; i < keys.length; i++) {
    if (!flow1Store().getSelectedAttrValues[keys[i]].values.length && flow1Store().getDefiningAttributeValidationObj[flow1Store().getSelectedAttrValues[keys[i]]['attrCode']]) {
      return false
    }
  }
  return true
}

const generateCartesianProductData = function (attr, data) {
  const newArr = []
  for (let i = 0; i < data.values.length; i++) {
    newArr.push({
      value: data.values[i],
      attrName: attr,
      attrCode: data['attrCode']
    })
  }
  if (newArr.length === 0) {
    return [{
      value: '',
      attrName: attr,
      attrCode: data['attrCode']
    }]
  } else {
    return newArr
  }
}

const generateVarientList = function (data) {
  const variantList = JSON.parse(JSON.stringify(flow1Store().getVariantList))
  for (let i = 0; i < data.length; i++) {
    const dummyVaraintList = JSON.parse(JSON.stringify(varientListObj.data))
    const pickupPointObj = getDefaultPickupPointList()
    let variantName = validationObj.productInfo.productName.value
    const attrMapObj = {}
    for (let j = 0; j < data[i].length; j++) {
      variantName = `${variantName} ${data[i][j].value.trim()}`
      dummyVaraintList[data[i][j]['attrName']] = data[i][j].value.trim()
      if (data[i][j].value) {
        attrMapObj[data[i][j].attrCode] = data[i][j].value
      }
    }
    dummyVaraintList.generatedItemName = variantName
    dummyVaraintList.itemName = variantName
    dummyVaraintList.attributesMap = attrMapObj
    dummyVaraintList.productType = validationObj.shipping.productType.value
    dummyVaraintList.pickupPoints = pickupPointObj
    if (flow1Store().getIsDuplicateProduct && productDetailStore().getItemSkuInfo.bundleProduct) {
      const itemListByProductSku = productDetailStore().getItemBasicDetailsByProductSkus
      for (let w = 0; w < itemListByProductSku.length; w++) {
        const attrValuesFromApi = Object.values(itemListByProductSku[w].variantCreationAttributeMap)
        const attrValuesFromDummyVariantList = Object.values(dummyVaraintList.attributesMap)
        if (compareArrays(attrValuesFromApi, attrValuesFromDummyVariantList)) {
          dummyVaraintList['bundleRecipe'] = itemListByProductSku[w].bundleRecipe
          break
        }
      }
    }
    variantList.push(JSON.parse(JSON.stringify(dummyVaraintList)))
  }
  updateValidationObj(variantList)
}

const compareArrays = (array1, array2) => {
  // eg: array1 = [1, 2, 3]; arrya2 = [2, 1, 3]
  for (let i = 0; i < array1.length; i++) {
    if (!array2.includes(array1[i])) {
      return false
    }
  }
  return true
}

const getDefaultPickupPointList = function () {
  const pickupPoints = []
  const selectedPickupPoints = validationObj.pickupPointIds || []
  if (selectedPickupPoints.length) {
    for (let j = 0; j < selectedPickupPoints.length; j++) {
      const pickupPointObj = JSON.parse(JSON.stringify(varientListObj.pickupPointObj))
      pickupPoints.push({
        ...pickupPointObj,
        pickupPointName: selectedPickupPoints[j].pickupPointName,
        pickupPointId: selectedPickupPoints[j].pickupPointId,
        newlyAdded: selectedPickupPoints[j].newlyAdded,
        deleted: selectedPickupPoints[j].deleted,
        distribution: selectedPickupPoints[j].distribution
      })
    }
  } else {
    const pickupPointObj = JSON.parse(JSON.stringify(varientListObj.pickupPointObj))
    pickupPoints.push(pickupPointObj)
  }
  return pickupPoints
}

const updateValidationObj = function (variantList) {
  for (let i = 0; i < variantList.length; i++) {
    for (let j = 0; j < validationObj.productItems.length; j++) {
      if (commonActions.compareName(variantList[i].generatedItemName, validationObj.productItems[j].generatedItemName)) {
        variantList[i] = JSON.parse(JSON.stringify(validationObj.productItems[j]))
        break
      }
    }
  }
  validationObj.productItems = JSON.parse(JSON.stringify(variantList))
  flow1Store().mutateVariantList(variantList)
}

export default {
  init
}
