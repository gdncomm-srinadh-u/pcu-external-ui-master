import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {flow2Store} from '@vue3/store/module/flow2-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {useUploadVideoStore} from '@vue3/store/module/upload-video-store'
import i18n from '@vue3/i18n'
import commonActions from '@vue3/utils/common-actions.js'
import commonService from '@vue3/utils/common-service.js'
import categoryData from '@vue3/app-constants/category-data'
import validationObj from '@vue3/app-constants/validation-object'
import distributionObj from '@vue3/app-constants/distribution-object'
import requestBodyObj from '@vue3/app-constants/add-product-request'

let contentChanged = false
let colorFamilyAttr = {}
const fields = ['name', 'brand', 'description', 'uniqueSellingPoint', 'category', 'productAttributes']

const init = function (pageName, requestHelperData) {
  if (pageName === 'flow1' || pageName === 'copyProduct' || pageName === 'flow2') {
    return setCreateRequest(pageName, requestHelperData)
  } else if (pageName === 'edit') {
    return setUpdateRequest(pageName, requestHelperData)
  } else {
    // nthing
  }
}

const formPreOrderObj = function () {
  const preOrderObj = {
    isPreOrder: validationObj.preOrderSection.isPreOrder,
    preOrderType: validationObj.preOrderSection.preOrderType,
    preOrderValue: validationObj.preOrderSection.preOrderType === 'DAYS' ||
      validationObj.preOrderSection.preOrderType === 'WEEK'
      ? validationObj.preOrderSection.value : null,
    preOrderDate: validationObj.preOrderSection.isPreOrder && validationObj.preOrderSection.preOrderType === 'DATE'
      ? commonActions.getDateByFormatWithoutTime(validationObj.preOrderSection.value, 'YYYY-MM-DD') : null
  }
  return preOrderObj
}

const getProductCategories = function () {
  let obj = JSON.parse(JSON.stringify(flow1Store().getSelectedCatObj))
  obj['catalog'] = JSON.parse(JSON.stringify(useCommonStore().catalogData))
  if (obj['categoryId']) {
    obj['id'] = obj['categoryId']
    delete obj['categoryId']
  }
  return obj
}

function getProductBusinessAttr (productAttr) {
  let attrData = JSON.parse(JSON.stringify(productAttr))
  attrData = attrData.filter((item) => {
    if (item) {
      return item.attribute.skuValue
    }
  })
  let attrInfo = []
  for (let i = 0; i < attrData.length; i++) {
    attrInfo.push({
      attributeId: attrData[i].attribute.id,
      value: attrData[i].productAttributeValues[0].value
    })
  }
  return attrInfo
}

function generateAttrObj (obj) {
  return {
    searchAble: obj.searchAble,
    skuValue: obj.skuValue,
    productAttributeName: obj.name,
    attributeCode: obj.attributeCode,
    attributeType: obj.attributeType,
    basicView: obj.basicView,
    description: obj.description,
    example: null,
    id: obj.id,
    mandatory: obj.mandatory,
    variantCreation: obj.variantCreation,
    name: obj.name,
    nameEnglish: obj.nameEnglish,
    predefinedAllowedAttributeValues: null
  }
}

function getBrandAttrData (brandData) {
  const obj = {}
  obj.attribute = generateAttrObj(categoryData.brandAttrObj[0])
  obj.id = null
  obj.ownByProductItem = false
  obj.productAttributeName = categoryData.brandAttrObj[0].name
  obj.productAttributeValues = [{
    allowedAttributeValue: null,
    descriptiveAttributeValue: null,
    descriptiveAttributeValueType: 'PREDEFINED',
    id: null,
    predefinedAllowedAttributeValue: {
      id: flow1Store().getSelectedBrandData.brandApprovalStatus === 'DRAFT' ? brandData.brandId : null,
      predefinedAllowedAttributeCode: flow1Store().getSelectedBrandData.brandApprovalStatus === 'DRAFT' ? brandData.predefinedAllowedAttributeCode : flow1Store().getSelectedBrandData.predefinedAllowedAttributeCode,
      value: flow1Store().getSelectedBrandData.value,
      sequence: flow1Store().getSelectedBrandData.sequence
    }
  }]
  return obj
}

const generateDefiningAttrData = function (obj, isDescriptiveVariant) {
  const productAttributes = JSON.parse(JSON.stringify(requestBodyObj.productAttributes))
  productAttributes.attribute = generateAttrObj(obj)
  productAttributes['productAttributeName'] = obj.name
  let selectedValues = JSON.parse(JSON.stringify(flow1Store().getSelectedAttrValues[obj.attributeCode].values))
  const selectedSizeTypeValue = flow1Store().getSelectedAttrValues[obj.attributeCode].selectedSizeTypeValue || null
  let allValue = JSON.parse(JSON.stringify(flow1Store().getAttrAllValues))
  if (!isDescriptiveVariant) {
    let filterResult = []
    for (let i = 0; i < selectedValues.length; i++) {
      let result = allValue[obj.attributeCode].filter((item) => {
        if (useCommonStore().getFeatureSwitchData.sizeChartPhase1 && obj.sizeAttribute) {
          return (item.value === selectedValues[i] && selectedSizeTypeValue === item.valueType)
        } else {
          return item.value === selectedValues[i]
        }
      })
      filterResult = [...filterResult, ...result]
    }
    for (let j = 0; j < filterResult.length; j++) {
      let newObj = {
        allowedAttributeValue: {
          id: filterResult[j].id,
          value: filterResult[j].value,
          valueType: filterResult[j].valueType,
          sequence: filterResult[j].sequence,
          allowedAttributeCode: filterResult[j].allowedAttributeCode
        },
        descriptiveAttributeValue: null,
        descriptiveAttributeValueType: 'NONE',
        id: null,
        name: obj.name,
        nameEnglish: obj.nameEnglish,
        predefinedAllowedAttributeValue: null,
        value: filterResult[j].value
      }
      productAttributes.productAttributeValues.push(newObj)
    }
  } else {
    for (let j = 0; j < selectedValues.length; j++) {
      const newObj = {
        allowedAttributeValue: null,
        descriptiveAttributeValue: selectedValues[j].trim(),
        descriptiveAttributeValueType: 'SINGLE',
        id: null,
        name: obj.name,
        nameEnglish: obj.nameEnglish,
        predefinedAllowedAttributeValue: null,
        value: selectedValues[j]
      }
      productAttributes.productAttributeValues.push(newObj)
    }
  }
  return productAttributes
}

function generatePredefinedAttrData (obj, key, isMendatoryAttr) {
  const productAttributes = JSON.parse(JSON.stringify(requestBodyObj.productAttributes))
  productAttributes.attribute = generateAttrObj(obj)
  productAttributes['productAttributeName'] = obj.name
  let value = isMendatoryAttr ? validationObj[key][obj.id].value
    : validationObj['nonMandatoryFieldObj'][key][obj.id] ? validationObj['nonMandatoryFieldObj'][key][obj.id].value : ''
  let allValue = JSON.parse(JSON.stringify(flow1Store().getAttrAllValues))
  let filterResult = allValue[obj.attributeCode]?.filter((item) => {
    return item.value === value
  })
  productAttributes['productAttributeValues'].push({
    name: obj.name,
    nameEnglish: obj.nameEnglish,
    allowedAttributeValue: null,
    descriptiveAttributeValueType: 'PREDEFINED',
    id: null,
    value: value,
    descriptiveAttributeValue: null,
    predefinedAllowedAttributeValue: {
      id: filterResult.length ? filterResult[0].id : null,
      value: value,
      predefinedAllowedAttributeCode: filterResult.length ? filterResult[0].predefinedAllowedAttributeCode : null,
      sequence: filterResult.length ? filterResult[0].sequence : null
    }
  })
  return productAttributes
}

function generateDescriptiveAttrData (obj, key, isMendatoryAttr) {
  const productAttributes = JSON.parse(JSON.stringify(requestBodyObj.productAttributes))
  productAttributes.attribute = generateAttrObj(obj)
  productAttributes['productAttributeName'] = obj.name
  productAttributes['productAttributeValues'].push({
    name: obj.name,
    nameEnglish: obj.nameEnglish,
    allowedAttributeValue: null,
    descriptiveAttributeValueType: 'SINGLE',
    id: null,
    predefinedAllowedAttributeValue: null
  })
  let value = isMendatoryAttr ? validationObj[key][obj.id].value
    : validationObj['nonMandatoryFieldObj'][key][obj.id] ? validationObj['nonMandatoryFieldObj'][key][obj.id].value : ''
  productAttributes['productAttributeValues'][0].value = value
  productAttributes['productAttributeValues'][0].descriptiveAttributeValue = value
  return productAttributes
}

function getProductAttr () {
  const result = []
  let attrData = JSON.parse(JSON.stringify(flow1Store().getProductSpecificationAttributes))
  attrData = [...attrData, ...JSON.parse(JSON.stringify(flow1Store().getProductItemAttributes))]
  for (let i = 0; i < attrData.length; i++) {
    if (attrData[i].name === 'Family Colour') {
      colorFamilyAttr = JSON.parse(JSON.stringify(attrData[i]))
      continue
    }
    let key = 'productSpecification'
    let isMendatoryAttr = (attrData[i].basicView || attrData[i].skuValue) && (attrData[i].mandatory)
    switch (attrData[i].attributeType) {
      case 'DEFINING_ATTRIBUTE': {
        const definingAttResult = generateDefiningAttrData(attrData[i])
        if (definingAttResult.productAttributeValues.length) {
          result.push(generateDefiningAttrData(attrData[i]))
        }
        break
      }
      case 'PREDEFINED_ATTRIBUTE':
        result.push(generatePredefinedAttrData(attrData[i], key, isMendatoryAttr))
        break
      case 'DESCRIPTIVE_ATTRIBUTE': {
        if (!attrData[i].variantCreation) {
          result.push(generateDescriptiveAttrData(attrData[i], key, isMendatoryAttr))
        } else {
          const descriptiveAttResult = generateDefiningAttrData(attrData[i], true)
          if (descriptiveAttResult.productAttributeValues.length) {
            result.push(generateDefiningAttrData(attrData[i], true))
          }
        }
        break
      }
    }
  }
  return result
}

function checkIsContentChanged (obj) {
  contentChanged = false
  if (flow2Store().getOriginalProductData) {
    const originalData = flow2Store().getOriginalProductData
    for (let i = 0; i < fields.length; i++) {
      if (fields[i] === 'productAttributes') {
        for (let j = 0; j < obj[fields[i]].length; j++) {
          if (!obj[fields[i]][j].attribute.skuValue && obj[fields[i]][j].attribute.attributeType !== 'DEFINING_ATTRIBUTE' && !obj[fields[i]][j].attribute.variantCreation && !obj[fields[i]][j].attribute.variantCreatingUI && obj[fields[i]][j].attribute.name !== 'Brand') {
            let attr = originalData.productAttributeResponses.filter(item => {
              return item.attribute.attributeCode === obj[fields[i]][j].attribute.attributeCode
            })
            if ((attr.length && ((obj[fields[i]][j].attribute.attributeType === 'PREDEFINED_ATTRIBUTE' && attr[0].productAttributeValues[0].predefinedAllowedAttributeValue.value !== obj[fields[i]][j].productAttributeValues[0].predefinedAllowedAttributeValue.value) ||
              (obj[fields[i]][j].attribute.attributeType === 'DESCRIPTIVE_ATTRIBUTE' && attr[0].productAttributeValues[0].descriptiveAttributeValue !== obj[fields[i]][j].productAttributeValues[0].descriptiveAttributeValue))) || !attr.length) {
              // condition : if attribute is present in original attributes, then value should be same or else if attribute not present in original attributes
              contentChanged = true
              break
            }
          }
        }
      } else {
        if (fields[i] === 'category') {
          contentChanged = originalData.productCategoryResponses[0].categoryCode !== obj.productCategories[0].categoryCode
        } else if (fields[i] === 'description') {
          contentChanged = decodeURIComponent(escape(atob(originalData[fields[i]]))) !== decodeURIComponent(escape(atob(obj[fields[i]])))
        } else if (fields[i] === 'uniqueSellingPoint') {
          contentChanged = originalData[fields[i]] !== validationObj.nonMandatoryFieldObj.productData.usp.value
        } else {
          contentChanged = originalData[fields[i]] !== obj[fields[i]]
        }
      }
      if (contentChanged) {
        break
      }
    }
  }
}
const setDefaultDataForEditRequest = function () {
  let defaultUpdateReqObj = JSON.parse(JSON.stringify(productDetailStore().getItemSkuInfo))
  delete defaultUpdateReqObj.productScore
  delete defaultUpdateReqObj.productLevel3Logistics
  delete defaultUpdateReqObj.pickupPointCodes
  return defaultUpdateReqObj
}
const setEditCreateCommonRequest = function (pageName, requestHelperData) {
  let obj = {}
  obj['brand'] = validationObj.productInfo.brand.value
  obj['businessPartnerCode'] = useCommonStore().getBusinessPartner.businessPartnerCode
  let usp = validationObj.nonMandatoryFieldObj.productData.usp.value
  usp = usp.replace(/•\s+/ig, ' ').split('•').join('\r\n').trim()
  usp = usp.replace(/[\r\n]+/gm, '<br>•')
  if (usp.length) {
    usp = `• ${usp}`
  }
  obj['uniqueSellingPoint'] = usp.replace(/[\r\n]+/gm, '<br>')
  obj['url'] = validationObj.nonMandatoryFieldObj.productData.url.value
  if (validationObj.shipping.productType.value === 3) {
    validationObj.productDimension.height.value = 0
    validationObj.productDimension.length.value = 0
    validationObj.productDimension.width.value = 0
    validationObj.productDimension.weight.value = 0
  }
  obj['height'] = validationObj.productDimension.height.value
  obj['length'] = validationObj.productDimension.length.value
  obj['width'] = validationObj.productDimension.width.value
  obj['weight'] = commonActions.convertScientificNumberToNumber(validationObj.productDimension.weight.value / 1000)
  obj['shippingWeight'] = validationObj.productDimension.shippingWeight.value
  let catName = flow1Store().getSelectedCatName['id'].split('>')
  obj['categoryName'] = (catName[catName.length - 1]).trim()
  obj['preOrder'] = formPreOrderObj()
  obj['off2OnChannelActive'] = commonActions.isInstoreSwitchEnabled() ? validationObj.salesOption?.instore : requestHelperData.defaultShippingConfig.offlineToOnline.value
  obj['online'] = ((useCommonStore().getBusinessPartner.cncActivated && commonActions.checkMultiPickupEnabled()) || commonActions.isPureB2bSeller()) ? requestHelperData.defaultShippingConfig.regular.value : true
  obj['cncActivated'] = requestHelperData.defaultShippingConfig.cnc.value
  obj['fbb'] = requestHelperData.defaultShippingConfig.fbb.value
  obj['freeSample'] = requestHelperData.freeSample
  obj['b2cActivated'] = !commonActions.isInstoreSwitchEnabled() ? ((commonActions.isB2bSeller() && validationObj.salesOption) ? validationObj.salesOption.b2cActivated : null) : (validationObj.salesOption?.b2cActivated || false)
  obj['b2bActivated'] = validationObj.salesOption?.b2bActivated || false
  obj['bundleProduct'] = validationObj.bundleProduct
  if (commonActions.isDistributionPPSelected()) {
    obj['distributionInfoRequest'] = {}
    obj['distributionInfoRequest']['productName'] = distributionObj.distributionData.distributionProductName.value
    obj['distributionInfoRequest']['categoryName'] = distributionObj.distributionData.distributionCategory.value
  }
  return obj
}

const setCreateProductInfoRequest = function (pageName, requestHelperData) {
  let obj = JSON.parse(JSON.stringify(requestBodyObj.addProduct))
  obj['name'] = validationObj.productInfo.productName.value.trim()
  obj['brandCode'] = flow1Store().getSelectedBrandData.predefinedAllowedAttributeCode
  obj['brandApprovalStatus'] = flow1Store().getSelectedBrandData.brandApprovalStatus === 'DRAFT'
    ? requestHelperData.brand.brandApprovalStatus : flow1Store().getSelectedBrandData.brandApprovalStatus
  obj['businessPartnerId'] = useCommonStore().getBusinessPartner.id
  obj['businessPartnerName'] = useCommonStore().getBusinessPartner.businessPartnerName
  obj['longDescription'] = btoa(unescape(encodeURIComponent(validationObj.productData.description.value)))
  obj['productCode'] = flow1Store().getProductCode
  obj['oldProductCode'] = flow1Store().getOldProductCode
  obj['imagesUpdated'] = pageName === 'flow2' ? requestHelperData.imagesUpdated : false
  obj['description'] = btoa(unescape(encodeURIComponent(validationObj.productData.description.value)))
  obj['commonImages'] = generateImagesData(JSON.parse(JSON.stringify(validationObj.commonImages.images)))
  return obj
}

const setEditProductInforequest = function (pageName, requestHelperData) {
  let obj = {}
  if (pageName === 'edit') {
    obj = JSON.parse(JSON.stringify(setDefaultDataForEditRequest()))
  }
  obj['productName'] = validationObj.productInfo.productName.value.trim()
  if (useCommonStore().getFeatureSwitchData.brandAndCategoryEditFromExternalEnabled) {
    obj['brandCode'] = flow1Store().getSelectedBrandData.predefinedAllowedAttributeCode
    obj['brandApprovalStatus'] = flow1Store().getSelectedBrandData.brandApprovalStatus === 'DRAFT'
      ? requestHelperData.brand.brandApprovalStatus : flow1Store().getSelectedBrandData.brandApprovalStatus
    const selectedCatObj = flow1Store().getSelectedCatObj
    const { categoryName, categoryNameEnglish, categoryCode, categoryId } = selectedCatObj?.categoryCode ? selectedCatObj : productDetailStore().getItemSkuInfo
    obj['categoryName'] = categoryName
    obj['categoryNameEnglish'] = categoryNameEnglish
    obj['categoryCode'] = categoryCode
    obj['categoryId'] = categoryId
    const isSameCategoryCode = categoryCode === productDetailStore().getItemSkuInfo.categoryCode
    obj['categoryHierarchy'] = isSameCategoryCode ? productDetailStore().getItemSkuInfo.categoryHierarchy : null
    obj['categoryHierarchyEnglish'] = isSameCategoryCode ? productDetailStore().getItemSkuInfo.categoryHierarchyEnglish : null
  }
  obj['description'] = validationObj.productData.description.value
  obj['productType'] = validationObj.shipping.productType.value
  obj['needCorrection'] = requestHelperData.isNeedRevision
  obj['off2OnChannelActive'] = commonActions.isInstoreSwitchEnabled() ? validationObj.salesOption?.instore : requestHelperData.defaultShippingConfig.offlineToOnline.value
  obj['online'] = ((useCommonStore().getBusinessPartner.cncActivated && commonActions.checkMultiPickupEnabled()) || commonActions.isPureB2bSeller()) ? requestHelperData.defaultShippingConfig.regular.value : true
  obj['cncActivated'] = requestHelperData.defaultShippingConfig.cnc.value
  obj['fbb'] = requestHelperData.defaultShippingConfig.fbb.value
  obj['commonImages'] = validationObj.commonImages.images
  return obj
}

const updateProductInfo = function (pageName, requestHelperData) {
  let infoRequest = setEditCreateCommonRequest(pageName, requestHelperData)
  if (pageName === 'edit') {
    let editInfoRequest = setEditProductInforequest(pageName, requestHelperData)
    Object.assign(editInfoRequest, infoRequest)
    return editInfoRequest
  } else {
    let createInfoRequset = setCreateProductInfoRequest(pageName, requestHelperData)
    Object.assign(createInfoRequset, infoRequest)
    return createInfoRequset
  }
}

const generateImagesData = function (data) {
  for (let i = 0; i < data.length; i++) {
    delete data[i].src
    delete data[i].file
    delete data[i].updateCount
    delete data[i].identifier
  }
  let imageData = []
  data.forEach((item, index) => {
    if (flow2Store().getOriginalProductData) {
      item['originalImage'] = true
    }
    if (item.originalImage) {
      imageData.push(item)
    }
  })
  imageData.forEach((image, index) => {
    image['sequence'] = index
  })
  return imageData
}

const generateColorFamilyData = function (name) {
  let obj = {}
  obj.attribute = generateAttrObj(colorFamilyAttr)
  if (flow1Store().getSelectedColorFamily[name] && flow1Store().getSelectedColorFamily[name].value === 'No family color') {
    flow1Store().getSelectedColorFamily[name].value = ''
  }
  obj.value = flow1Store().getSelectedColorFamily[name] && flow1Store().getSelectedColorFamily[name].value ? flow1Store().getSelectedColorFamily[name].value : ''
  return obj
}

const matchVariantAttributes = function (originalAttr, newAttr) {
  const newAttrKeys = Object.keys(newAttr)
  if (newAttrKeys.length !== originalAttr.length) {
    return false
  }
  for (let i = 0; i < newAttrKeys.length; i++) {
    let sameAttrArr = originalAttr.filter(attr => {
      return attr.attribute.attributeCode === newAttrKeys[i] && attr.value === newAttr[newAttrKeys[i]]
    })
    if (!sameAttrArr.length) {
      return false
    }
  }
  return true
}

const checkIsVariantChanged = function (data) {
  if (flow2Store().getOriginalProductData) {
    const originalData = flow2Store().getOriginalProductData
    let matchVariantFlag = false
    let sourceItemCode = null
    for (let i = 0; i < originalData.productItemResponses.length; i++) {
      matchVariantFlag = contentChanged ? true : commonActions.compareName(originalData.productItemResponses[i].generatedItemName, data.generatedItemName)
      if (matchVariantFlag) {
        let attrMap = originalData.productItemResponses[i].productItemAttributeValueResponses.filter(attr => {
          return attr.attribute.variantCreation
        })
        matchVariantFlag = matchVariantAttributes(attrMap, data.attributesMap)
      }
      if (matchVariantFlag) {
        sourceItemCode = originalData.productItemResponses[i].skuCode
        break
      }
    }
    return {contentChanged: !matchVariantFlag, sourceItemCode}
  }
  return {contentChanged: false, sourceItemCode: null}
}

const checkIsWholesaleAdded = function (wholesale = []) {
  if (wholesale.length && wholesale[0].quantity !== '') {
    return true
  } else {
    return false
  }
}

const generateWholesaleData = function (data) {
  const wholesaleData = []
  for (let i = 0; i < data.length; i++) {
    if (data[i].quantity) {
      const obj = {
        quantity: parseInt(data[i].quantity, 10),
        wholesaleDiscount: parseFloat(data[i].discount)
      }
      wholesaleData.push(obj)
    }
  }
  return wholesaleData
}

function skipReviewCheck (requestBody) {
  let isSkipReview = false
  if (flow2Store().getOriginalProductData && !requestBody['imagesUpdated'] && !contentChanged) {
    for (let i = 0; i < requestBody.productItemRequests.length; i++) {
      if (requestBody.productItemRequests[i].contentChanged) {
        contentChanged = true
        break
      }
    }
    if (!contentChanged) {
      isSkipReview = true
    }
  }
  return isSkipReview
}

function getProductItems (pageName) {
  let variantData = JSON.parse(JSON.stringify(validationObj.productItems))
  for (let i = 0; i < variantData.length; i++) {
    let data = variantData[i].pickupPoints
    for (let j = 0; j < variantData[i].pickupPoints.length; j++) {
      data[j].price = commonService.getNumericPrice(data[j].normalPrice.value)
      data[j].salePrice = commonService.getNumericPrice(data[j].sellingPrice.value)
      data[j].stock = data[j].stock.value
      data[j].preOrderQuota = data[j].preOrderQuota.pending
      delete data[j].normalPrice
      delete data[j].sellingPrice
      if (useCommonStore().isMode('STORE') && !useCommonStore().isMultiMode) {
        data[j].display = data[j].buyable
        data[j].cncDisplay = data[j].cncBuyable
      }
      data[j].b2bFields = commonActions.isOnlyB2bSeller() ? {
        price: data[j].b2bPrice ? commonService.getNumericPrice(data[j].b2bPrice.value) : 0,
        buyable: data[j].b2bBuyable || false,
        display: data[j].b2bDisplay || false,
        managed: data[j].b2bManaged || false
      } : null
      if (checkIsWholesaleAdded(data[j].wholesaleObj)) {
        data[j]['productItemWholesalePriceRequests'] = generateWholesaleData(data[j].wholesaleObj)
      } else {
        data[j]['wholesalePriceActivated'] = false
      }
      delete data[j].wholesaleObj
      delete data[j].b2bPrice
      delete data[j].b2bBuyable
      delete data[j].b2bDisplay
      delete data[j].b2bManaged
      delete data[j].scheduleErrors
      delete data[j].dropdownStatusName
      if (pageName !== 'edit' || !useCommonStore().getFeatureSwitchData.enableSchedulesAtL5) {
        delete data[j].buyableSchedule
        delete data[j].discoverableSchedule
        delete data[j].scheduleRemoval
      }
    }
    variantData[i].merchantSku = variantData[i].sellerSku.value
    delete variantData[i].sellerSku
    variantData[i].productType = validationObj.shipping.productType.value
    variantData[i].upcCode = variantData[i].upcCode.value
    variantData[i].images = generateImagesData(variantData[i].Images)
    delete variantData[i].Images
    if (!variantData[i].generatedItemName) {
      delete variantData[i].generatedItemName
    }
    if (commonActions.isDistributionPPSelected()) {
      variantData[i]['distributionItemInfoRequest'] = distributionObj.distributionData.distributionItemMap[variantData[i].uniqueId].distributionItemInfoRequest
      variantData[i]['dimensionsAndUOMRequest'] = distributionObj.distributionData.distributionItemMap[variantData[i].uniqueId].dimensionsAndUOMRequest
    }
    if (variantData[i].Warna) {
      variantData[i].productItemAttributeValueRequests = []
      if (isFamilyColorAttributePresent()) {
        variantData[i].productItemAttributeValueRequests.push(generateColorFamilyData(variantData[i].Warna))
      }
    }
    if (flow1Store().getIsExistingProduct) {
      const variantChangeObj = checkIsVariantChanged(variantData[i])
      variantData[i].contentChanged = contentChanged || variantChangeObj.contentChanged
      variantData[i].sourceItemCode = variantChangeObj.sourceItemCode
      delete variantData[i].showWholesaleDiscountError
    }
    if (validationObj.bundleProduct && variantData[i].bundleRecipe) {
      variantData[i].bundleRecipe = variantData[i].bundleRecipe.map(recipe => {
        return {
          itemSku: recipe.itemSku,
          quantity: Number(recipe.quantity)
        }        
      })
    }
  }
  return variantData
}

const isFamilyColorAttributePresent = () => {
  return flow1Store().getCategoryData.categoryAttributes.find(attr => attr.name === 'Family Colour')
}

const getPickupPointReqestObj = (pickupPoint) => {
  let deltaStockValue = null
  let deltaPreOrderQuotaValue = 0
  const {pickupPointId, minimumStock, webSyncStock, stock, preOrderQuota, display, buyable, cncDisplay, cncBuyable, normalPrice, sellingPrice,
    fbbActivated, wholesalePriceActivated, wholesaleObj, b2bPrice, b2bBuyable, b2bDisplay,
    b2bManaged, webSyncStockOldVal, buyableSchedule, discoverableSchedule, scheduleRemoval, scheduleUpdated, pickupPointNotUpdated} = pickupPoint
  if (!webSyncStock && webSyncStockOldVal) {
    deltaStockValue = stock.value
  } else {
    deltaStockValue = stock.value - (stock.oldValue || 0)
  }
  deltaPreOrderQuotaValue = preOrderQuota.pending - (preOrderQuota.oldPending || 0)
  let isWholesalePriceActivated = wholesalePriceActivated
  let productItemWholesalePriceRequests = null
  if (checkIsWholesaleAdded(wholesaleObj)) {
    productItemWholesalePriceRequests = generateWholesaleData(wholesaleObj)
    productItemWholesalePriceRequests.map(wholesale => {
      return {quantity: commonService.getNumericPrice(wholesale.quantity), wholesaleDiscount: commonService.getNumericPrice(wholesale.discount)}
    })
  } else {
    isWholesalePriceActivated = null
  }
  const b2bFields = {
    price: commonService.getNumericPrice(b2bPrice ? b2bPrice.value : 0),
    buyable: b2bBuyable || false,
    display: b2bDisplay || false,
    managed: b2bManaged || false
  }
  let buyableScheduleVal = buyableSchedule
  if (buyableScheduleVal) {
    buyableScheduleVal = Object.values(buyableScheduleVal).filter(v => v).length === 0 ? null : buyableScheduleVal
  }
  let discoverableScheduleVal = discoverableSchedule
  if (discoverableScheduleVal) {
    discoverableScheduleVal = Object.values(discoverableScheduleVal).filter(v => v).length === 0 ? null : discoverableScheduleVal
  }
  return {
    pickupPointNotUpdated,
    pickupPointId,
    minimumStock,
    display,
    buyable,
    cncDisplay,
    cncBuyable,
    productItemWholesalePriceRequests,
    scheduleRemoval: useCommonStore().getFeatureSwitchData.enableSchedulesAtL5 ? scheduleRemoval : undefined,
    buyableSchedule: useCommonStore().getFeatureSwitchData.enableSchedulesAtL5 ? buyableScheduleVal : undefined,
    discoverableSchedule: useCommonStore().getFeatureSwitchData.enableSchedulesAtL5 ?
      (useCommonStore().isMode('STORE') && !useCommonStore().isMultiMode && scheduleUpdated ? buyableScheduleVal : discoverableScheduleVal) : undefined,
    fbbActive: fbbActivated,
    wholesalePriceActivated: isWholesalePriceActivated,
    synchronizeStock: webSyncStock,
    stock: parseInt(deltaStockValue, 10),
    initialPreOrderQuota: parseInt(deltaPreOrderQuotaValue, 10),
    price: commonService.getNumericPrice(normalPrice.value),
    salePrice: commonService.getNumericPrice(sellingPrice.value),
    b2bFields: commonActions.isOnlyB2bSeller() ? b2bFields : null
  }
}

const getPickupPointsObj = function (pickupPoints, isNewlyAddedVariant) {
  let updatedPickupPoints = pickupPoints
  if (!isNewlyAddedVariant) {
    updatedPickupPoints = pickupPoints.filter(pickupPoint => pickupPoint.pickupPointUpdated && !pickupPoint.newlyAdded && !pickupPoint.deleted)
    if (!updatedPickupPoints.length) {
      const firstNonDeletedPickupPoint = pickupPoints.find(pickupPoint => !pickupPoint.newlyAdded && !pickupPoint.deleted)
      updatedPickupPoints = firstNonDeletedPickupPoint ? [{...firstNonDeletedPickupPoint, pickupPointNotUpdated: true}] : []
    }
  }
  updatedPickupPoints = updatedPickupPoints.map(item => {
    return getPickupPointReqestObj(item)
  })
  return updatedPickupPoints
}

const getFamilyColorValue = function (name) {
  if (flow1Store().getSelectedColorFamily[name] && flow1Store().getSelectedColorFamily[name].value === 'No family color') {
    flow1Store().getSelectedColorFamily[name].value = ''
  }
  return (flow1Store().getSelectedColorFamily[name] && flow1Store().getSelectedColorFamily[name].value) || ''
}

const getModifiedItemsForPriceStock = function (requestHelperData) {
  const productItems = []
  for (let i = 0; i < validationObj.productItems.length; i++) {
    validationObj.productItems[i].merchantSku = validationObj.productItems[i].sellerSku.value
    if (validationObj.productItems[i]['itemUpdated']) {
      const modifiedItemPickupPoints = getPickupPointsObj(validationObj.productItems[i]['pickupPoints'], validationObj.productItems[i].newlyAddedItem)
      const upcCode = validationObj.productItems[i].upcCode.value
      const freeSample = requestHelperData.freeSample
      if (validationObj.productItems[i].Warna) {
        validationObj.productItems[i].attributesMap[colorFamilyAttr.attributeCode] = getFamilyColorValue(validationObj.productItems[i].Warna)
      }
      productItems.push({...validationObj.productItems[i], upcCode, freeSample, modifiedItemPickupPoints})
    }
  }
  return productItems
}

const getNewlyAddedAndDeletedPickupPoints = function () {
  let addPickupPoints = []
  let deletePickupPoints = []
  for (let i = 0; i < validationObj.productItems.length; i++) {
    for (let j = 0; j < validationObj.productItems[i].pickupPoints.length; j++) {
      if (validationObj.productItems[i].pickupPoints[j].newlyAdded && validationObj.productItems[i].itemSku) {
        const pickupPointReqObj = getPickupPointReqestObj(validationObj.productItems[i].pickupPoints[j])
        addPickupPoints.push({
          itemSku: validationObj.productItems[i].itemSku,
          productSku: validationObj.productItems[i].productSku,
          sellerSku: validationObj.productItems[i].sellerSku.value,
          ...pickupPointReqObj
        })
      } else if (validationObj.productItems[i].pickupPoints[j].deleted && validationObj.productItems[i].itemSku) {
        deletePickupPoints.push({
          itemSku: validationObj.productItems[i].itemSku,
          pickupPointId: validationObj.productItems[i].pickupPoints[j].pickupPointId
        })
      } else {
        // nothing to do here
      }
    }
  }
  return {addPickupPoints, deletePickupPoints}
}

const setPriceStockRequestForEdit = function (requestHelperData) {
  let productItems = getModifiedItemsForPriceStock(requestHelperData)
  const {addPickupPoints, deletePickupPoints} = getNewlyAddedAndDeletedPickupPoints()
  const {version, synchronize, productEditable, productSku, productCode, specificationDetail} = productDetailStore().getItemSkuInfo
  if (!productItems.length) {
    const {generatedItemName, gdnProductItemSku, sellerSku, merchantCode, itemName, itemSku, skuCode} = validationObj.productItems[0]
    productItems = [{
      productSku,
      productCode,
      merchantCode,
      itemName,
      generatedItemName,
      gdnProductItemSku,
      itemSku,
      skuCode,
      merchantSku: sellerSku.value
    }]
  }
  const l3version = requestHelperData.l3version ? requestHelperData.l3version : version
  const reqBody = {
    version: l3version + 1, // increase version while making API call
    needCorrection: requestHelperData.isNeedRevision,
    productItems,
    synchronize,
    productEditable,
    addPickupPoints,
    deletePickupPoints,
    productSku,
    productCode,
    specificationDetail
  }
  for (let i = 0; i < reqBody.productItems.length; i++) {
    reqBody.productItems[i]['images'] = reqBody.productItems[i].Images
    delete reqBody.productItems[i].Images
    delete reqBody.productItems[i].pickupPoints
  }
  return reqBody
}

const getSelectedValueByAttributeId = function (updatedAttributes, attributeId, catAttrData) {
  return updatedAttributes[attributeId].value
}
const checkAttributeIsVariantCreating = function (attribute) {
  return attribute.attributeType === 'DEFINING_ATTRIBUTE' ||
    (attribute.attributeType === 'DESCRIPTIVE_ATTRIBUTE' && attribute.variantCreation)
}

const setAttributesForEditRequest = function () {
  let attributes = []
  let categoryAttrs = JSON.parse(JSON.stringify(flow1Store().getCategoryData.categoryAttributes))
  for (let i = 0; i < categoryAttrs.length; i++) {
    if (categoryAttrs[i].name !== 'Brand' && categoryAttrs[i].name !== 'Family Colour') {
      if (!checkAttributeIsVariantCreating(categoryAttrs[i]) && !categoryAttrs[i].variantCreatingUI) {
        if (categoryAttrs[i].mandatory) {
          categoryAttrs[i]['values'] = [getSelectedValueByAttributeId(validationObj.productSpecification, categoryAttrs[i].id, categoryAttrs[i])]
        } else {
          categoryAttrs[i]['values'] = [getSelectedValueByAttributeId(validationObj.nonMandatoryFieldObj.productSpecification, categoryAttrs[i].id, categoryAttrs[i])]
        }
        categoryAttrs[i]['attributeName'] = categoryAttrs[i].name
        attributes.push(categoryAttrs[i])
      } else {
        const selectedAttributeValuesMap = flow1Store().getSelectedAttrValues
        const attrValueObj = selectedAttributeValuesMap[categoryAttrs[i].attributeCode]
        if (attrValueObj && attrValueObj.attrCode === categoryAttrs[i].attributeCode) {
          const {attributeCode, attributeType, name: attributeName, basicView, id, mandatory, skuValue, variantCreation} = categoryAttrs[i]
          for (let j = 0; j < attrValueObj.values.length; j++) {
            attributes.push({
              attributeCode,
              attributeName,
              attributeType,
              basicView,
              id,
              mandatory,
              skuValue,
              variantCreation,
              values: [attrValueObj.values[j]],
              valueType: attrValueObj.selectedSizeTypeValue || setValueTypeFromResponseIfNotSelctedByUser(attributeCode, attrValueObj.values[j])
            })
          }
        }
      }
    } else if (categoryAttrs[i].name === 'Brand') {
      categoryAttrs[i]['values'] = [validationObj.productInfo.brand.value]
      categoryAttrs[i]['attributeName'] = categoryAttrs[i].name
      attributes.push(categoryAttrs[i])
    } else if (categoryAttrs[i].name === 'Family Colour') {
      colorFamilyAttr = JSON.parse(JSON.stringify(categoryAttrs[i]))
    } else {
      // do nthing
    }
  }
  return attributes
}

const setValueTypeFromResponseIfNotSelctedByUser = function (attributeCode, attrValue) {
  const skuDetailsResponse = JSON.parse(JSON.stringify(productDetailStore().getItemSkuInfo))
  const matchedAttr = skuDetailsResponse.attributes.find(attr => attr.attributeCode === attributeCode && attr.values[0] === attrValue)
  if (matchedAttr) {
    return matchedAttr.valueType
  }
  return null
}

const getProductBundleRecipes = function () {
  let bundleRecipes = validationObj.bundleRecipe || []
  bundleRecipes = bundleRecipes.filter(bundle => bundle.itemUpdated).map(bundle => {
    return {
      itemSku: bundle.itemSku,
      bundleRecipe: bundle.bundleRecipe.map(recipe => {return {quantity: Number(recipe.quantity), itemSku: recipe.itemSku}})
    }
  })
  return bundleRecipes
}

const setCreateRequest = function (pageName, requestHelperData) {
  let requestBody = {}
  requestBody = JSON.parse(JSON.stringify(updateProductInfo(pageName, requestHelperData)))
  requestBody['productCategories'].push(getProductCategories())
  requestBody['productAttributes'] = getProductAttr()
  checkIsContentChanged(requestBody)
  requestBody['productAttributes'].push(getBrandAttrData(requestHelperData.brand))
  requestBody['productBusinessPartnerAttributes'] = getProductBusinessAttr(requestBody['productAttributes'])
  requestBody['productItemRequests'] = getProductItems(pageName)
  requestBody['productItemLogisticsWebRequests'] = validationObj.nonMandatoryFieldObj.shipping.productItemLogistics
  requestBody['sizeChartCode'] = validationObj.sizeChartCode
  requestBody['sizeChartName'] = validationObj.sizeChartName
  requestBody['videoAddEditRequest'] = getVideoAddEditRequest()
  let skipReviewState = skipReviewCheck(requestBody)
  return {requestBody, skipReviewState}
}
const getVideoAddEditRequest = function () {
  if (Object.keys(useUploadVideoStore().getSignedUrlInfo).length) {
    const videoAddEditRequest = useUploadVideoStore().getSignedUrlInfo
    return {
      videoUrl: videoAddEditRequest.videoUploadUrl,
      coverImagePath: videoAddEditRequest.imageUploadUrl,
      videoName: videoAddEditRequest.videoName,
      videoId: videoAddEditRequest.videoId
    }
  }
  return null
}

const setUpdateRequest = function (pageName, requestHelperData) {
  let updateRequestBody = {}
  updateRequestBody = JSON.parse(JSON.stringify(updateProductInfo(pageName, requestHelperData)))
  updateRequestBody['attributes'] = setAttributesForEditRequest()
  const productItemsReq = setPriceStockRequestForEdit(requestHelperData)
  Object.assign(updateRequestBody, productItemsReq)
  updateRequestBody['logistics'] = validationObj.nonMandatoryFieldObj.shipping.productItemLogistics
  updateRequestBody['productBundleRecipe'] = getProductBundleRecipes()
  updateRequestBody['sizeChartCode'] = validationObj.sizeChartCode
  updateRequestBody['sizeChartName'] = validationObj.sizeChartName
  updateRequestBody['sizeChartChanged'] = validationObj.sizeChartChanged
  updateRequestBody['videoAddEditRequest'] = getVideoAddEditRequest()
  delete updateRequestBody['distributionInfoResponse']
  if (commonActions.isDistributionPPSelected()) {
    updateRequestBody['distributionInfoRequest'] = {
      productName: distributionObj.distributionData.distributionProductName?.value,
      categoryName: distributionObj.distributionData.distributionCategory?.value
    }
    updateRequestBody['distributionAndUOMRequest'] = generateUomRequest()
  }
  if (!updateRequestBody['videoAddEditRequest']) {
    updateRequestBody.videoUrl = null
    updateRequestBody.coverImagePath = null
  }
  return updateRequestBody
}
const generateUomRequest = function () {
  const resultArray = Object.values(distributionObj.distributionData.distributionItemMap).map(item => {
    // Destructuring the object to delete the extra keys
    const { isDimensionsAndUOMRequestExist, itemName, ...rest } = item
    return rest
  })
  return resultArray
}

const requestCreationService = {
  init,
  getPickupPointReqestObj,
  checkIsWholesaleAdded,
  generateWholesaleData,
  setPriceStockRequestForEdit
}
export default requestCreationService
