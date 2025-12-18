import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {flow2Store} from '@vue3/store/module/flow2-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

import validationObject from '@vue3/app-constants/validation-object.js'
import commonAction from '@vue3/utils/common-actions'
import downloadImageService from '@vue3/utils/download-image.service'
import productConstants from '@vue3/app-constants/ra-product-constants'
import variantListObj from '@vue3/app-constants/variant-list-obj.js'
import categoryData from '@vue3/app-constants/category-data'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import calculateProductScoring from '@vue3/utils/product-scoring/calculate-product-score-service'
import distributionObject from '@vue3/app-constants/distribution-object'
import commonActions from '@vue3/utils/common-actions'

let productResponse = {}
let predefinedAttributesList = []
let priceStockRefreshCallBack
let selfData
let isNeedCorrection = false
let recommendedAttr
let otherAttr
let isVariantAttrVal
const variantObj =
  { Images: [],
    generatedItemName: '',
    gdnProductItemSku: '',
    pickupPoints: [],
    contentChanged: false,
    id: null,
    dangerousGoodsLevel: 0,
    attributesMap: {},
    // for detail api save we don't need attributes map
    markDefaultAddress: true,
    // need to update "markDefaultAddress" based on requirement , need to get confirmation from backend
    upcCode: {
      value: '',
      isValid: true,
      isReused: false,
      isExistsWithinSeller: false
    },
    sellerSku: {
      value: '',
      isValid: true,
      error: '',
      existingItemSku: null
    },
    productItemHashCode: '',
    productItemId: '',
    // need to ask this to backend team
    productType: null,
    checkIsVariantChanged: null,
    showWholesaleDiscountError: {
      show: false,
      closed: false
    }
  }
const getProductConfig = () => {
  const configurationDetails = [{
    merchantCode: useCommonStore().getBusinessPartner.businessPartnerCode,
    categoryCode: flow1Store().getSelectedCatCode
  }]
  flow1Store().getProductConfig({configuration: configurationDetails, success: getProductConfigSuccess, vm: selfData})
}

const getProductConfigSuccess = response => flow1Store().mutateProductConfig(response.body.content[0].reviewConfig)

const updateProductDetails = (response, needCorrection) => {
  useCommonStore().mutateTextLoader(false)
  isNeedCorrection = needCorrection
  productResponse = JSON.parse(JSON.stringify(response))
  updateProductInfo(response)
  updateStoreFlags(response)
  updateDimensions(response)
  if (commonAction.isRanchMarketEnabled()) {
    updateDistributionInfo(response)
  }
  validationObject.nonMandatoryFieldObj.productData.url.value = response.url
  let categoryId = ''
  if (flow1Store().getIsExistingProduct) {
    if (response.productCategoryResponses.length) {
      categoryId = response.productCategoryResponses[0].id
    }
  } else {
    categoryId = response.categoryId
  }
  if (!flow1Store().getIsDuplicateProduct) {
    getCategoryAttributes(categoryId)
  }
}
const updateDistributionInfo = (response) => {
  distributionObject.distributionData.distributionProductName.value = response.distributionInfoResponse?.productName || ''
  distributionObject.distributionData.distributionCategory.value = response.distributionInfoResponse?.categoryName || ''
}
const updateCategoryId = (response, item) => {
  if (response.productCategoryResponses.length) {
    validationObject.productInfo[item]['value'] = response.productCategoryResponses[0].id
  }
}
const getBrandCode = (isFlow2, response) => {
  try {
    if (isFlow2) {
      const brandResponseDetails = response.productAttributeResponses.filter(item => item.attribute.name === 'Brand')
      return brandResponseDetails[0].productAttributeValues[0].predefinedAllowedAttributeValue.predefinedAllowedAttributeCode
    } else {
      const brandResponseDetails = response.attributes.filter(item => item.attributeName === 'Brand')
      return brandResponseDetails[0].attributeCode
    }
  } catch (err) {
    console.log('product-detail-service don\'t have brand code', err)
  }
}
const updateCategoryDetails = (response, item) => {
  let brandCode = ''
  if (flow1Store().getIsExistingProduct) {
    brandCode = getBrandCode(true, response)
    updateBrandDateInStore(response, brandCode)
    updateCategoryId(response, item)
    const categoryInName = response.categories.join(' > ')
    let categoryEnName = ''
    if (response.categoriesEnglish.length) {
      categoryEnName = response.categoriesEnglish.join(' > ')
    }
    flow1Store().mutateSelectedCatName({'en': categoryEnName || categoryInName, 'id': categoryInName})
  } else {
    updateProductNameValidation(response)
    validationObject.productInfo[item]['value'] = response.categoryId
    flow1Store().mutateSelectedCatName({'en': response.categoryHierarchyEnglish, 'id': response.categoryHierarchy})
  }
}
const updateBrandDateInStore = (response, brandCode) => {
  const brandDetail = {
    value: response.brand,
    brandApprovalStatus: response.brandApprovalStatus,
    predefinedAllowedAttributeCode: brandCode
  }
  flow1Store().mutateSelectedBrandData(JSON.parse(JSON.stringify(brandDetail)))
}
const generateUsp = uspData => {
  let usp = uspData
  usp = usp.replace(/<br>/gm, '\r\n')
  // Replace br tag with empty string
  usp = usp.replace(/<ul>/gm, '\r\n').replace(/<li>/gm, '\r\n').replace(/<\/li>/gm, '').replace(/<\/ul>/gm, '')
  usp = usp.replace(/<ol>/gm, '\r\n').replace(/<li>/gm, '\r\n').replace(/<\/li>/gm, '').replace(/<\/ol>/gm, '')
  usp = usp.replace(/&nbsp;/ig, ' ')
  usp = usp.replace(/<.*?>|&\w+.;/ig, '').trim()
  // Replace all html tags for existing products
  usp = usp.replace(/[\r\n]+/gm, '\r\n• ')
  // Replace all extra new lines with single new line and a bullet appended to them
  usp = usp.replace(/•\s?•/ig, '• ')
  // Replace all extra bullets with single bullet
  if (usp && usp.charAt(0) !== '•') {
    // If no bullet present for existing products, add bullet in starting
    usp = `• ${usp}`
  }
  return usp
}
const updateProductInfo = response => {
  Object.keys(validationObject.productInfo).forEach(item => {
    if (item === 'productName') {
      validationObject.productInfo[item]['value'] = flow1Store().getIsExistingProduct ? response['name'] : response[item]
    } else {
      validationObject.productInfo[item]['value'] = response[item]
    }
    if (useCommonStore().getFeatureSwitchData.brandAndCategoryEditFromExternalEnabled && item === 'brand' && productDetailStore().getItemSkuInfo) {
      const brandCode = productDetailStore().getItemSkuInfo.brandCode || ''
      updateBrandDateInStore(response, brandCode)
    }
    if (item === 'category') {
      updateCategoryDetails(response, item)
    }
  })
  if (flow1Store().getIsExistingProduct) {
    validationObject.productData.description.value = commonAction.decodeDescription(response.description)
      ? decodeURIComponent(escape(atob(response.description))) : response.description
  } else {
    validationObject.productData.description.value = response.description
    validationObject.salesOption['b2cActivated'] = response.b2cActivated
    validationObject.salesOption['b2bActivated'] = response.b2bActivated
    validationObject.salesOption['instore'] = response.off2OnChannelActive
  }
  validationObject.sizeChartCode = response.sizeChartCode
  validationObject.sizeChartName = response.sizeChartName
  validationObject.sizeChartBusinessPartnerCode = response.sizeChartBusinessPartnerCode
  validationObject.nonMandatoryFieldObj.productData.usp.value = generateUsp(response.uniqueSellingPoint)
  Object.keys(validationObject.nonMandatoryFieldObj.productInfo).forEach(item => {
    validationObject.nonMandatoryFieldObj.productInfo[item]['value'] = response[item]
    // for fressmaple update will change for flow2
  })
  flow1Store().mutateProductName(validationObject.productInfo.productName.value)
  if (flow1Store().getIsExistingProduct) {
    updateCommonImages(response.images)
  } else if (flow1Store().getIsDuplicateProduct) {
    validationObject.commonImages.images = []
  } else {
    updateCommonImages(response.commonImages)
  }
}
const updateProductNameValidation = response => {
  if (flow1Store().getIsDuplicateProduct) {
    flow1Store().mutateOriginalProductName(response.productName)
    validationObject.copyProductInfo.productName.value = response.productName
    validationObject.copyProductInfo.productName.isValid = false
  }
}

const imageListSortByMainImages = a => a.mainImages ? -1 : 1

const updateCommonImages = imagesList => {
  let commonImagesList = []
  if (flow1Store().getIsExistingProduct) {
    commonImagesList = imagesList.filter(item => item.commonImage)
  } else {
    commonImagesList = imagesList
  }
  commonImagesList.sort(imageListSortByMainImages)
  validationObject.commonImages.images = commonAction.deepCopyObjOrArray(commonImagesList)
  if (validationObject.commonImages.images.length) {
    validationObject.commonImages.images.map(async (item, index) => {
      if (!item.src) {
        try {
          const url = commonAction.getImgPath(item.locationPath, isNeedCorrection ? item.activeLocation : true)
          validationObject.commonImages.images[index].src = await downloadImageService.getImageDataUrl(url)
        } catch (error) {
          console.error('Error while downloading image ', error)
        }
      }
    })
  }
}
const updateStoreFlags = response => {
  // need to change this for flow2
  const {cncActivated, online, off2OnChannelActive, fbbActivated} = response
  productConstants.pickupPoints.cnc.value = cncActivated
  productConstants.pickupPoints.regular.value = online
  productConstants.pickupPoints.offlineToOnline.value = off2OnChannelActive
  productConstants.pickupPoints.fbb.value = fbbActivated
}

const updateDimensions = response => {
  // same for flow2
  Object.keys(validationObject.productDimension).forEach(item => {
    validationObject.productDimension[item].value = response[item]
  })
  validationObject.productDimension['weight'].value = validationObject.productDimension['weight'].value * 1000
  validationObject.shipping.productType.value = parseInt(response.productType, 10) || 1
  const {isPreOrder, preOrderType, preOrderValue, preOrderDate} = response.preOrder
  if (isPreOrder !== null) {
    validationObject.preOrderSection.isPreOrder = isPreOrder
    validationObject.preOrderSection.preOrderType = preOrderType || ''
    if (preOrderType === 'DAYS' || preOrderType === 'WEEK') {
      validationObject.preOrderSection.value = preOrderValue
    } else if (preOrderType === 'DATE') {
      validationObject.preOrderSection.value = commonAction.getDateByFormatWithoutTime(preOrderDate, 'YYYY-MM-DD')
    } else {
      // do nothing
    }
  }
}
const getAttributeValue = attributeData => {
  let value = ''
  if (attributeData.productAttributeValues.length) {
    if (attributeData.attribute.attributeType === 'DESCRIPTIVE_ATTRIBUTE') {
      value = attributeData.productAttributeValues[0].descriptiveAttributeValue
    } else if (attributeData.attribute.attributeType === 'PREDEFINED_ATTRIBUTE' &&
    attributeData.productAttributeValues[0].predefinedAllowedAttributeValue) {
      value = attributeData.productAttributeValues[0].predefinedAllowedAttributeValue.value
    } else {
      // do nothing
    }
  }
  return value
}
const updateProductSpecifications = response => {
  useCommonStore().mutateTextLoader(false)
  flow1Store().mutateSelectedCnCategoryDetail(response)
  if (response.wholesalePriceConfigEnabled !== undefined) {
    flow1Store().mutateIsWholesaleConfigEnabled(response.wholesalePriceConfigEnabled)
    if (response.wholesalePriceConfigEnabled) {
      flow1Store().getCategoryWholesaleConfig({
        successCB: commonAction.callOnSuccess,
        errorCB: commonAction.callOnFail
      })
    } else {
      flow1Store().mutateCategoryWholesaleConfig(null)
    }
  }
  const step3AttrData = response.categoryAttributes.filter(item =>
    (item.attributeType === 'DEFINING_ATTRIBUTE' || item.variantCreatingUI || item.variantCreation))
  flow1Store().mutateProductItemAttrData(JSON.parse(JSON.stringify(step3AttrData)))
  if (flow1Store().getIsExistingProduct || flow1Store().getIsDuplicateProduct) {
    formVariantAttributesForCreation(response.categoryAttributes)
  } else {
    formSelectedVariantAttrList()
  }
  categoryData.brandAttrObj = response.categoryAttributes.filter(item => (item.name === 'Brand' && item.attributeType === 'PREDEFINED_ATTRIBUTE'))
  getPredefinedAttributes(response)
  callScoringRulesAPI()
  const specificationAttr = []
  validationObject.nonMandatoryFieldObj['productSpecification'] = {}
  response.categoryAttributes.forEach(item => {
    if (isValidSpecificationAttr(item)) {
      specificationAttr.push(item)
      let findAttribute = []
      if (!flow1Store().getIsExistingProduct && !flow1Store().getIsDuplicateProduct) {
        findAttribute = productResponse.attributes.filter(attribute => attribute.attributeCode === item.attributeCode)
      } else {
        const findAttributeFromProduct = productResponse.productAttributeResponses.filter(data => data.attribute.attributeCode === item.attributeCode)
        if (findAttributeFromProduct.length) {
          const value = getAttributeValue(findAttributeFromProduct[0])
          findAttribute.push({values: [value]})
        }
      }
      updateSpecificationValidationObj(item, findAttribute)
    }
  })
  flow1Store().mutateProductSpecificationAttrData(specificationAttr)
}
const isValidSpecificationAttr = item => item.name !== 'Brand' && !item.variantCreation && !item.variantCreatingUI && item.attributeType !== 'DEFINING_ATTRIBUTE'
const updateSpecificationValidationObj = (item, findAttribute) => {
  let value = ''
  if (findAttribute.length) {
    value = findAttribute[0].values[0] || '-'
  }
  if (item.mandatory) {
    validationObject.productSpecification[item.id] = {
      value,
      name: item.id,
      isValid: true,
      validationFun: 'isEmpty'
    }
  } else {
    validationObject.nonMandatoryFieldObj['productSpecification'][item.id] = {
      value,
      name: item.id,
      isValid: true,
      validationFun: 'isEmpty'
    }
  }
}
const getPredefinedAttributesList = response => {
  predefinedAttributesList = response.categoryAttributes.filter(item => (item.attributeType === 'PREDEFINED_ATTRIBUTE' ||
    item.attributeType === 'DEFINING_ATTRIBUTE') && item.name !== 'Brand')
}
const getPredefinedAttributes = response => {
  getPredefinedAttributesList(response)
  if (predefinedAttributesList.length) {
    predefinedAttributesList.forEach(item => {
      if (item.name === 'Family Colour') {
        flow1Store().mutateFamilyColorAttrCode(item.attributeCode)
      }
      flow1Store().getAttrAllValue({attrCode: item.attributeCode, success: getAttrValuesSuccess})
    })
  }
}
const allAttrValues = {}
const getAttrValuesSuccess = response => {
  allAttrValues[response.body.content[0].attributeCode] = response.body.content
  if (Object.keys(allAttrValues).length === predefinedAttributesList.length) {
    flow1Store().mutateAllAttrValues(JSON.parse(JSON.stringify(allAttrValues)))
  }
}
const getCategoryAttributes = categoryId => {
  flow1Store().mutateSubCatId(categoryId)
  useCommonStore().mutateTextLoader(true)
  flow1Store().getCategoryAttr({success: updateProductSpecifications})
}
const formSelectedVariantAttrList = () => {
  // this is for PDP
  const selectedAttr = {}
  const mandatoryVariantAttr = {}
  const selectedValueTypes = {}
  productDetailStore().getItemSkuInfo?.attributes?.forEach(attr => {
    if (attr.attributeType === 'DEFINING_ATTRIBUTE' || (attr.attributeType === 'DESCRIPTIVE_ATTRIBUTE' && attr.variantCreation)) {
      if (!selectedAttr[attr.attributeCode]) {
        selectedAttr[attr.attributeCode] = {}
        selectedAttr[attr.attributeCode]['values'] = []
      }
      selectedAttr[attr.attributeCode].values.push(attr.values[0])
      selectedAttr[attr.attributeCode]['attrCode'] = attr.attributeCode
      selectedAttr[attr.attributeCode]['name'] = attr.attributeName
      if (attr.sizeAttribute) {
        if (!selectedValueTypes[attr.attributeCode]) {
          selectedValueTypes[attr.attributeCode] = []
        }
        selectedValueTypes[attr.attributeCode].push(attr.valueType)
        const attrValueTypes = selectedValueTypes[attr.attributeCode]
        const isAllValuesSameType = attrValueTypes.every(valueType => valueType === attrValueTypes[0])
        selectedAttr[attr.attributeCode]['selectedSizeTypeValue'] = isAllValuesSameType ? attrValueTypes[0] : null
        selectedAttr[attr.attributeCode]['allSelectedSizeTypeValue'] = selectedValueTypes[attr.attributeCode]
      }
      if (attr.mandatory) {
        if (!mandatoryVariantAttr[attr.attributeCode]) {
          mandatoryVariantAttr[attr.attributeCode] = {}
          mandatoryVariantAttr[attr.attributeCode]['value'] = []
        }
        mandatoryVariantAttr[attr.attributeCode].value.push(attr.values[0])
        mandatoryVariantAttr[attr.attributeCode]['isValid'] = true
        mandatoryVariantAttr[attr.attributeCode]['name'] = attr.attributeName
      }
    }
  })
  const getProductItemAttributesList = JSON.parse(JSON.stringify(flow1Store().getProductItemAttributes))
  for (let i = 0; i < getProductItemAttributesList.length; i++) {
    if (!selectedAttr[getProductItemAttributesList[i].attributeCode] && getProductItemAttributesList[i].name !== 'Family Colour') {
      selectedAttr[getProductItemAttributesList[i].attributeCode] = {}
      selectedAttr[getProductItemAttributesList[i].attributeCode].values = []
      selectedAttr[getProductItemAttributesList[i].attributeCode].attrCode = getProductItemAttributesList[i].attributeCode
      selectedAttr[getProductItemAttributesList[i].attributeCode].name = getProductItemAttributesList[i].name
    }
  }
  flow1Store().mutateSelectedAttrValues(selectedAttr)
  flow1Store().mutateDefiningValidationObj(mandatoryVariantAttr)
}

const generatePpData = ppData => {
  // for pdp variants
  const l5ConstantKeysObj = {}
  for (let i = 0; i < validationObject.productItems.length; i++) {
    const ppList = []
    const l4List = ppData.filter(l4Item => l4Item.itemSku === validationObject.productItems[i].gdnProductItemSku)
    l4List.forEach(pickupPoint => {
      let stockVal = 0
      l5ConstantKeysObj[`${validationObject.productItems[i].gdnProductItemSku}_${pickupPoint.pickupPointCode}`] = pickupPoint
      stockVal = pickupPoint.availableStockLevel2
      const b2BViewConfigs = pickupPoint.viewConfigs.find(config => config.channelId === 'B2B')
      const defaultViewConfigs = pickupPoint.viewConfigs.find(config => config.channelId === 'DEFAULT')
      const cncViewConfigs = pickupPoint.viewConfigs.find(config => config.channelId === 'CNC') || { display: false, buyable: false }
      const ppObj = {
        cncBuyable: cncViewConfigs.buyable,
        cncDisplay: cncViewConfigs.display,
        buyable: defaultViewConfigs && defaultViewConfigs.buyable,
        discount: Math.round(100 * ((pickupPoint.prices[0].price - pickupPoint.prices[0].salePrice) / pickupPoint.prices[0].price)),
        display: defaultViewConfigs && defaultViewConfigs.display,
        id: '',
        minimumStock: pickupPoint.minimumStockLevel2,
        insuredAmount: pickupPoint.insuredAmount,
        normalPrice: {
          value: pickupPoint.prices[0].price,
          en: 0,
          in: 0,
          isValid: true,
          error: ''
        },
        pickupPointId: pickupPoint.pickupPointCode,
        pickupPointName: pickupPoint.pickupPointName,
        priceEditDisabled: pickupPoint.priceEditDisabled,
        campaignCurrentPrice: pickupPoint.campaignCurrentPrice,
        campaignMinPrice: pickupPoint.campaignMinPrice,
        campaignMaxPrice: pickupPoint.campaignMaxPrice,
        itemCampaignMapped: pickupPoint.itemCampaignMapped,
        merchantPromoDiscountActivated: pickupPoint.merchantPromoDiscountActivated,
        merchantPromoDiscount: pickupPoint.merchantPromoDiscount,
        priceNeedRevision: pickupPoint.priceNeedRevision,
        itemCampaignActivated: pickupPoint.itemCampaignActivated,
        priceEditDisabledReason: pickupPoint.priceEditDisabledReason,
        lockPriceUpdate: pickupPoint.lockPriceUpdate,
        priceUpdateCriteria: pickupPoint.priceUpdateCriteria,
        price: pickupPoint.prices[0].price,
        salePrice: pickupPoint.prices[0].salePrice,
        sellingPrice: {
          value: pickupPoint.prices[0].salePrice,
          en: 0,
          in: 0,
          isValid: true,
          error: ''
        },
        b2bPrice: {
          value: pickupPoint.b2bFields && pickupPoint.b2bFields.basePrice,
          en: 0,
          in: 0,
          isValid: true,
          error: ''
        },
        b2bManaged: pickupPoint.b2bFields && pickupPoint.b2bFields.managed,
        b2bBuyable: b2BViewConfigs && b2BViewConfigs.buyable,
        b2bDisplay: b2BViewConfigs && b2BViewConfigs.display,
        stock: {value: stockVal, oldValue: stockVal, isValid: true},
        preOrderQuota: {
          initial: pickupPoint.initialPreOrderQuota,
          pending: pickupPoint.initialPreOrderQuota ? stockVal : 0,
          oldPending: pickupPoint.initialPreOrderQuota ? stockVal : 0,
          isValid: true
        },
        warehouseStock: pickupPoint.availableStockLevel1,
        webSyncStockOldVal: pickupPoint.webSyncStock,
        wholesaleObj: setWholesalePrice(pickupPoint.productItemWholesalePrices),
        webSyncStock: pickupPoint.webSyncStock,
        buyableSchedule: defaultViewConfigs.buyableSchedule,
        discoverableSchedule: defaultViewConfigs.discoverableSchedule,
        wholesalePriceActivated: pickupPoint.wholesalePriceActivated || false,
        promoTypes: pickupPoint.promoTypes,
        cncActivated: pickupPoint.pickupPointCncActive,
        delivery: pickupPoint.pickupPointDeliveryActive,
        fbbActivated: pickupPoint.fbbActivated,
        distribution: pickupPoint.distribution
      }
      ppList.push(JSON.parse(JSON.stringify(ppObj)))
    })
    validationObject.productItems[i].pickupPoints = JSON.parse(JSON.stringify(ppList))
    validationObject.productItems = JSON.parse(JSON.stringify(validationObject.productItems))
  }
  productConstants.itemPickuppointObj = JSON.parse(JSON.stringify(l5ConstantKeysObj))
  formSelectedVariantAttrList()
  flow1Store().mutateVariantList(validationObject.productItems)
}
const setWholesalePrice = wholesalePrice => {
  if (wholesalePrice) {
    return wholesalePrice.map(price => {
      price.discount = price.wholesaleDiscount
      return price
    })
  } else {
    return []
  }
}
const getCategoryDefiningAttr = categoryAttributes =>
  categoryAttributes.filter(item => item.attributeType === 'DEFINING_ATTRIBUTE' || (item.attributeType === 'DESCRIPTIVE_ATTRIBUTE' && item.variantCreation)) || []

const formVariantAttributesForCreation = categoryAttributes => {
  const varinatAttributes = getCategoryDefiningAttr(categoryAttributes)
  let definingAttributes = {}
  let definingMandatoryAttributes = {}
  if (varinatAttributes.length) {
    varinatAttributes.forEach(item => {
      definingAttributes[item.attributeCode] = {
        attrCode: item.attributeCode,
        values: [],
        name: item.name
      }
      if (item.mandatory) {
        definingMandatoryAttributes[item.attributeCode] = {
          isValid: false,
          value: [],
          name: item.attributeCode
        }
      }
    })
  }
  let definingAttr = []
  if (productResponse.productAttributeResponses) {
    definingAttr = getProductDefiningAttr()
  }
  if (definingAttr.length) {
    definingAttributes = addValuesToDefiningAttr(definingAttributes, definingAttr, 'values', 'attrCode')
    if (useCommonStore().getFeatureSwitchData.sizeChartPhase1
      && Object.values(definingAttributes).some(attr => {
        return attr.values.length
          && !attr.selectedSizeTypeValue
          && definingAttr.some(defAttr => defAttr.attribute.sizeAttribute && defAttr.attribute.attributeCode === attr.attrCode)
    })) {
      flow2Store().mutateSizeTypeNotSelectedError(true)
    }
    definingMandatoryAttributes = addValuesToDefiningAttr(definingMandatoryAttributes, definingAttr, 'value', 'name', true)
    flow1Store().mutateSelectedAttrValues(definingAttributes)
    flow1Store().mutateDefiningValidationObj(definingMandatoryAttributes)
    if (isColorAttrPresent(definingAttr)) {
      updateColorFamilyValues()
    } else {
      const productItems = productResponse.productItemResponses
      createVariantList(productItems)
    }
  } else {
    flow1Store().mutateSelectedAttrValues(definingAttributes)
    flow1Store().mutateDefiningValidationObj(definingMandatoryAttributes)
    const variantListCopy = JSON.parse(JSON.stringify(variantObj))
    variantListCopy['generatedItemName'] = productResponse.name || productResponse.productName
    const updatedVarinatList = []
    if (flow1Store().getIsDuplicateProduct) {
      updatedVarinatList.push(variantListCopy)
    } else if (flow1Store().getIsExistingProduct) {
      updatedVarinatList.push(generateListObjWithImagesEanUpc(variantListCopy, productResponse.productItemResponses[0]))
    } else {
      updatedVarinatList.push(variantListCopy)
    }
    validationObject.productItems = JSON.parse(JSON.stringify(updatedVarinatList))
    flow1Store().mutateVariantList(JSON.parse(JSON.stringify(updatedVarinatList)))
    const productItems = productResponse.productItemResponses
    createVariantList(productItems)
  }
}
const getProductDefiningAttr = () => productResponse.productAttributeResponses.filter(item =>
  item.attribute.attributeType === 'DEFINING_ATTRIBUTE' || (item.attribute.attributeType === 'DESCRIPTIVE_ATTRIBUTE' && item.attribute.variantCreation))
const updateColorFamilyValues = () => {
  const productItems = productResponse.productItemResponses
  let colorAttr = []
  let selectedColorFamily = []
  const colorFamilyObj = {}
  const colorValidationObj = {}
  const familyColorGroup = {}
  for (let i = 0; i < productItems.length; i++) {
    colorAttr = productItems[i].productItemAttributeValueResponses.filter(item => item.attribute.name === 'Warna' && (item.attribute.attributeType === 'DEFINING_ATTRIBUTE' ||
      (item.attribute.attributeType === 'DESCRIPTIVE_ATTRIBUTE' && item.attribute.variantCreation)))
    selectedColorFamily = productItems[i].productItemAttributeValueResponses.filter(item => item.attribute.name === 'Family Colour' && item.attribute.variantCreatingUI)
    if ((selectedColorFamily.length && colorAttr.length) || flow1Store().getCategoryData.categoryAttributes.find(attr => attr.attributeCode === 'FA-2000060')) {
      colorValidationObj[colorAttr[0].attribute.attributeCode] = {
        isValid: true,
        value: '-'
      }
      colorFamilyObj[colorAttr[0].value.trim()] = {
        name: colorAttr[0].value,
        value: selectedColorFamily[0]?.value || ''
      }
      const familyColor = selectedColorFamily[0]?.value || 'No family color'
      if (!familyColorGroup[familyColor]) {
        familyColorGroup[familyColor] = []
      }
      if (!familyColorGroup[familyColor].includes(colorAttr[0].value)) {
        familyColorGroup[familyColor].push(colorAttr[0].value)
      }
    }
  }
  flow1Store().mutateFamilyColorGroup({data: familyColorGroup})
  flow1Store().mutateColorValidationObj(colorValidationObj)
  flow1Store().mutateSelectedColorFamily(colorFamilyObj)
  flow1Store().mutateFamilyColorAttrCode(selectedColorFamily.length && selectedColorFamily[0].attribute ? selectedColorFamily[0].attribute.attributeCode : '')
  createVariantList(productItems)
}
const createVariantList = productItems => {
  // for flow2 and copy before pickupoints
  const updatedVariantList = []
  const selectedValueArr = []
  const keys = Object.keys(flow1Store().getSelectedAttrValues)
  for (let i = 0; i < keys.length; i++) {
    const productData = generateCartesianProductData(flow1Store().getSelectedAttrValues[keys[i]].name, flow1Store().getSelectedAttrValues[keys[i]])
    if (productData.length) {
      selectedValueArr.push(productData)
    }
  }
  const varientdata = cartesianProduct(selectedValueArr)
  const generatedVariantList = generateVarientList(varientdata)
  for (let i = 0; i < generatedVariantList.length; i++) {
    const result = productItems.find(item => compareName(item.generatedItemName, generatedVariantList[i].generatedItemName))
    if (flow1Store().getIsDuplicateProduct) {
      updatedVariantList.push(generatedVariantList[i])
    } else if (flow1Store().getIsExistingProduct) {
      updatedVariantList.push(generateListObjWithImagesEanUpc(generatedVariantList[i], result || {}))
    } else {
      // do nothing
    }
  }
  validationObject.productItems = JSON.parse(JSON.stringify(updatedVariantList))
  updatePPDataForFlow2AndCopy(productResponse)
  flow1Store().mutateVariantList(JSON.parse(JSON.stringify(updatedVariantList)))
}
const generateListObjWithImagesEanUpc = (obj, data) => {
  // for flow 2 product
  try {
    obj.Images = []
    if (data && data.images) {
      obj.Images = data.images.filter(image => !image.markForDelete)
    }
    obj.Images.forEach(image => {
      image.active = true
    })
    obj.upcCode.value = data ? data.upcCode || '' : ''
  } catch (err) {
    console.error('Error in get-existing-product.js generateListObjWithImagesEanUpc method', err)
  }
  return obj
}
const compareName = (name1, name2) => {
  name1 = name1.replace(/\s+/g, ' ').trim()
  name2 = name2.replace(/\s+/g, ' ').trim()
  const splitName1 = name1.split(' ')
  const splitResult = name2.split(' ')
  if (splitName1.length !== splitResult.length) {
    return false
  } else if (name1 === name2) {
    return true
  } else {
    for (let i = 0; i < splitResult.length; i++) {
      const index = splitName1.indexOf(splitResult[i])
      if (index > -1) {
        splitName1.splice(index, 1)
      }
    }
    return splitName1.length === 0
  }
}
const generateVarientList = data => {
  const variantList = []
  for (let i = 0; i < data.length; i++) {
    const dummyVaraintList = JSON.parse(JSON.stringify(variantObj))
    dummyVaraintList.generatedItemName = ''
    let variantName = productResponse.name || ''
    let oldVariantName = productResponse.name || ''
    const attrMapObj = {}
    const attrValueTypeMapObj = {}
    for (let j = 0; j < data[i].length; j++) {
      variantName = `${variantName} ${data[i][j].value.trim()}`
      oldVariantName = `${oldVariantName} ${data[i][j].value.trim()}`
      dummyVaraintList[data[i][j]['attrName']] = data[i][j].value.trim()
      attrMapObj[data[i][j].attrCode] = data[i][j].value
      const sizeAttr = flow1Store().getProductItemAttributes.filter(attr => attr.sizeAttribute && data[i][j].attrCode === attr.attributeCode)
      if (sizeAttr.length && data[i][j].valueType) {
        attrValueTypeMapObj[data[i][j].attrCode] = data[i][j].valueType
      }
    }
    dummyVaraintList.generatedItemName = variantName
    dummyVaraintList.oldVariantName = oldVariantName
    dummyVaraintList.attributesMap = attrMapObj
    dummyVaraintList.attributesValueTypeMap = attrValueTypeMapObj
    dummyVaraintList.productType = validationObject.shipping.productType.value
    dummyVaraintList.markDefaultAddress = validationObject.nonMandatoryFieldObj.shipping.selectedDefaultAddress.value
    variantList.push(JSON.parse(JSON.stringify(dummyVaraintList)))
  }
  return variantList
}
const cartesianProduct = arr => arr.reduce((a, b) => a.map(x => b.map(y => x.concat(y))).reduce((a, b) => a.concat(b), []), [[]])
const generateCartesianProductData = (attr, data) => {
  const newArr = []
  for (let i = 0; i < data.values.length; i++) {
    newArr.push({
      value: data.values[i],
      attrName: attr,
      attrCode: data['attrCode'],
      valueType: data['selectedSizeTypeValue']
    })
  }
  return newArr
}
const isColorAttrPresent = productDefiningAttr => {
  const colorArray = productDefiningAttr.filter(item => item.attribute.name === 'Warna')
  return colorArray.length
}
const addValuesToDefiningAttr = (definingAttributes, productDefAttr, key, compareKey, isMandatoryObj) => {
  const selectedSizeTypeValue = []
  Object.keys(definingAttributes).forEach(item => {
    const findProductAttr = productDefAttr.filter(defAttr => defAttr.attribute.attributeCode === definingAttributes[item][compareKey])
    if (findProductAttr.length) {
      findProductAttr[0].productAttributeValues.forEach(attrVal => {
        const valueOfDescriptiveAttr = findProductAttr[0].attribute.attributeType === 'DESCRIPTIVE_ATTRIBUTE' ? attrVal.descriptiveAttributeValue : ''
        definingAttributes[item][key].push(findProductAttr[0].attribute.attributeType === 'DEFINING_ATTRIBUTE' &&
        attrVal.allowedAttributeValue ? attrVal.allowedAttributeValue.value : valueOfDescriptiveAttr
        )
        if (isMandatoryObj) {
          definingAttributes[item].isValid = true
        }
        if (useCommonStore().getFeatureSwitchData.sizeChartPhase1 && findProductAttr[0].attribute?.sizeAttribute) {
          selectedSizeTypeValue.push(attrVal.allowedAttributeValue.valueType)
        }
      })
    }
    if (useCommonStore().getFeatureSwitchData.sizeChartPhase1 && selectedSizeTypeValue.length) {
      const isAllValuesSameType = selectedSizeTypeValue.every(valueType => valueType === selectedSizeTypeValue[0])
      definingAttributes[item]['selectedSizeTypeValue'] = isAllValuesSameType ? selectedSizeTypeValue[0] : null
    }
  })
  return definingAttributes
}

// https://stackoverflow.com/questions/15125920/how-to-get-distinct-values-from-an-array-of-objects-in-javascript

const getKeyValueObj = item => [item['pickupPointCode'], {pickupPointName: item.pickupPointName, pickupPointId: item.pickupPointCode, fbbActivated: item.fbbActivated, cncActivated: item.pickupPointCncActive, delivery: item.pickupPointDeliveryActive, distribution: item.distribution}]

const getUniqueObj = ppData => ppData.map(getKeyValueObj)

const updateL4Data = l4Data => {
  for (let i = 0; i < l4Data.length; i++) {
    validationObject.productItems.push(commonUpadteData(l4Data[i], true))
  }
}

const updateUniqueL4DataAtTop = l4Data => {
  let uniqueItemCount = 0
  for (let i = 0; i < l4Data.length; i++) {
    if (!validationObject.productItems.find(item => item.itemSku === l4Data[i].itemSku) &&
      !productDetailStore().getCurrentPageItemSkuMap[l4Data[i].itemSku]) {
      validationObject.productItems.unshift(commonUpadteData(l4Data[i], true))
      uniqueItemCount++
    } else if (!isNeedCorrection && validationObject.productItems.find(item => item.itemSku === l4Data[i].itemSku)) {
      const index = validationObject.productItems.findIndex(item => item.itemSku === l4Data[i].itemSku)
      validationObject.productItems[index]['pickupPointCodes'] = l4Data[i].pickupPointCodes
      validationObject.productItems[index]['fbbPickupPointCodes'] = l4Data[i].fbbPickupPointCodes
      const totalPPs = new Set([...l4Data[i].pickupPointCodes, ...l4Data[i].fbbPickupPointCodes])
      if (totalPPs.size !== validationObject.productItems[index].pickupPoints.length) {
        // Added flag if partial pickup points are present in next page
        validationObject.productItems[index].isNextPageItem = true
      }
    }
  }
  return uniqueItemCount
}
const updateMatchedFbbL4DataAtTop = (l4Data, selectedFbbL4Data) => {
  // sku in selectedFbbL4Data should match l4Data sku
  let uniqueItemCount = 0
  for (let i = 0; i < l4Data.length; i++) {
    const isSkupresent = validationObject.productItems.find(item => item.itemSku === l4Data[i].itemSku)
    if (!isSkupresent) {
      const matchedFbbL4 = selectedFbbL4Data[l4Data[i].itemSku]
      if (matchedFbbL4) {
        validationObject.productItems.unshift(commonUpadteData(l4Data[i], true))
        uniqueItemCount++
      }
    } else {
      const index = validationObject.productItems.findIndex(item => item.itemSku === l4Data[i].itemSku)
      validationObject.productItems[index]['pickupPointCodes'] = l4Data[i].pickupPointCodes
      validationObject.productItems[index]['fbbPickupPointCodes'] = l4Data[i].fbbPickupPointCodes
    }
  }
  return uniqueItemCount
}
const commonUpadteData = (data, isL4Data) => {
  const mainImageDataForL4 = [{'mainImages': true,
    'sequence': 0,
    'locationPath': data.mainImageUrl,
    'markForDelete': false,
    'reviewType': null,
    'activeLocation': true,
    'commonImage': true
  }]
  const {itemSku, productSku, merchantSku, productCode, merchantCode, attributesMap} = data
  const skuCode = data.itemCode || data.skuCode
  const l4Images = !isL4Data ? data['images'] : mainImageDataForL4
  let attributesValueTypeMap = {}
  if (useCommonStore().getFeatureSwitchData.sizeChartPhase1) {
    attributesValueTypeMap = formAttributeValueTypeMap()
  }
  l4Images.sort(imageListSortByMainImages)
  return {
    itemSku,
    skuCode,
    productSku,
    sellerSku: {
      value: merchantSku,
      isValid: true,
      error: '',
      existingItemSku: null
    },
    productCode,
    merchantCode,
    itemName: isL4Data ? data.generatedItemName : data.itemName,
    oldVariantName: isL4Data ? data.generatedItemName : data.itemName,
    Images: l4Images,
    generatedItemName: isL4Data ? data.generatedItemName : data['itemName'],
    gdnProductItemSku: data['itemSku'],
    pickupPoints: isL4Data ? [JSON.parse(JSON.stringify(variantListObj.pickupPointObj))] : [],
    contentChanged: false,
    id: null,
    dangerousGoodsLevel: 0,
    attributesMap: attributesMap || {},
    attributesValueTypeMap: attributesValueTypeMap,
    markDefaultAddress: true,
    // need to update "markDefaultAddress" based on requirement , need to get confirmation from backend
    upcCode: {
      value: data.upcCode || '',
      isValid: true,
      isReused: false,
      isExistsWithinSeller: false
    },
    productItemHashCode: '',
    productItemId: '',
    // need to ask this to backend team
    productType: data.productType,
    pickupPointCodes: data.pickupPointCodes,
    fbbPickupPointCodes: data.fbbPickupPointCodes,
    checkIsVariantChanged: null,
    showWholesaleDiscountError: {
      show: false,
      closed: false
    }
  }
}
const formAttributeValueTypeMap = () => {
  const sizeAttributes = productDetailStore().getItemSkuInfo.attributes.filter(attr => attr.sizeAttribute)
  if (sizeAttributes.length) {
    let valueTypes = sizeAttributes.map(attr => attr.valueType)
    valueTypes = [...new Set(valueTypes)]
    return {[sizeAttributes[0].attributeCode]: valueTypes.length === 1 ? valueTypes[0] : null}
  }
  return {}
}

const checkIsNoFbbPresentInL4 = () => {
  for (let i = 0; i < validationObject.productItems.length; i++) {
    const fbbPP = validationObject.productItems[i].pickupPoints.find(item => item.fbbActivated)
    if (!fbbPP) {
      return true
    }
  }
  return false
}

const updatePPData = async (ppData) => {
  validationObject.productItems = []
  const uniqueL4s = [...new Set(ppData.map(item => item.itemSku))]
  // to get unique value objects from array
  for (const item in uniqueL4s) {
    const l4Data = ppData.filter(itemData => itemData.itemSku === uniqueL4s[item])
    validationObject.productItems.push(commonUpadteData(l4Data[0]))
  }
  await generatePpData(ppData)
  const uniquePPCodes = [...new Map(getUniqueObj(ppData)).values()]
  if (uniquePPCodes.length === 1 || isCncMerchant()) {
    if (useCommonStore().getFeatureSwitchData.mppForWhEnabled) {
      validationObject.pickupPointIds = uniquePPCodes
    } else {
      validationObject.pickupPointIds = uniquePPCodes.filter(item => !item.fbbActivated)
      if (commonAction.isFbbSeller()) {
        const fbbPickupPoints = uniquePPCodes.filter(item => item.fbbActivated)
        if (fbbPickupPoints.length > 1) {
          validationObject.fbbPickupPointIds = {
            isDifferentLocations: fbbPickupPoints.length > 1
          }
        } else if (fbbPickupPoints.length === 1 && checkIsNoFbbPresentInL4()) {
          validationObject.fbbPickupPointIds = {
            isDifferentLocations: true
          }
        } else {
          validationObject.fbbPickupPointIds = fbbPickupPoints[0] || {}
        }
      }
    }
  }
}

const isCncMerchant = () => {
  return (useCommonStore().getFeatureSwitchData.multiPickupPointEnabled && (useCommonStore().getBusinessPartner.company.cncActivated ||
    (useCommonStore().getBusinessPartner.multiDefaultAddressFlag && (useCommonStore().getBusinessPartner.company.merchantType === 'CM' || useCommonStore().getBusinessPartner.company.merchantType === 'CC')))) ||
    commonAction.isMppForWHEnabled()
}

const updateProductDetailsForCreate = (response, callBack, self, needCorrection) => {
  isNeedCorrection = needCorrection
  priceStockRefreshCallBack = callBack
  selfData = self
  if (flow1Store().getIsExistingProduct) {
    flow1Store().mutateSelectedCatObj(response.productCategoryResponses[0])
    productDetailStore().mutateItemSkuPromoDetail({promoLabels: [], activeFreeSamplePromo: false})
    updateProductDetails(response)
  } else if (flow1Store().getIsDuplicateProduct) {
    // call product code api and on response form product items
    productDetailStore().mutateItemSkuPromoDetail({promoLabels: [], activeFreeSamplePromo: false})
    useCommonStore().mutateTextLoader(true)
    flow1Store().getProductData({productCode: response.productCode, success: updateProductResponse, vm: self, callBack})
  } else {
    // do nothing
  }
}
const updateProductResponse = function (response) {
  useCommonStore().mutateTextLoader(false)
  const brandCode = getBrandCode(true, response.body.value)
  updateBrandDateInStore(response.body.value, brandCode)
  productResponse = response.body.value
  flow1Store().mutateSelectedCatObj(response.body.value.productCategoryResponses[0])
  getCategoryAttributes(response.body.value.productCategoryResponses[0].id)
}
const updatePPDataForFlow2AndCopy = function (response) {
  let pickupPointObj = []
  if (Object.keys(validationObject.fbbPickupPointIds).length) {
    pickupPointObj = [validationObject.fbbPickupPointIds]
  }
  pickupPointObj = pickupPointObj.concat(validationObject.pickupPointIds)
  if (!productConstants.pickupPoints.fbb.value && pickupPointObj.length) {
    pickupPointObj = pickupPointObj.filter(pp => !pp.fbbActivated)
  }
  const ppObj = {
    buyable: false,
    cncActive: false,
    discount: 0,
    display: false,
    id: '',
    minimumStock: 0,
    normalPrice: {
      value: 0,
      en: 0,
      in: 0,
      isValid: true,
      error: ''
    },
    pickupPointId: '',
    pickupPointName: '',
    price: 0,
    salePrice: 0,
    sellingPrice: {
      value: 0,
      en: 0,
      in: 0,
      isValid: true,
      error: ''
    },
    b2bPrice: {
      value: 0,
      en: 0,
      in: 0,
      isValid: true,
      error: ''
    },
    b2bManaged: false,
    b2bBuyable: false,
    b2bDisplay: false,
    stock: {value: 0, isValid: true},
    preOrderQuota: {
      initial: 0,
      pending: 0,
      oldPending: 0,
      isValid: true
    },
    wholesaleObj: [],
    wholesalePriceActivated: false,
    fbbActivated: false,
    distribution: false
  }
  validationObject.productItems.forEach(item => {
    const pickupPointList = []
    if (pickupPointObj.length) {
      pickupPointObj.forEach(pickupPoint => {
        if (!commonAction.isPPAccessFeatureAndMultiPickupEnabled() || commonAction.isL5Accessible(pickupPoint.pickupPointId)) {
          const pickupPointInfo = JSON.parse(JSON.stringify(ppObj))
          pickupPointInfo.pickupPointId = pickupPoint.pickupPointId
          pickupPointInfo.pickupPointName = pickupPoint.pickupPointName
          pickupPointInfo.fbbActivated = pickupPoint.fbbActivated
          pickupPointInfo.distribution = pickupPoint.distribution
          pickupPointList.push(JSON.parse(JSON.stringify(pickupPointInfo)))
        }
      })
    } else {
      pickupPointList.push(JSON.parse(JSON.stringify(ppObj)))
    }
    item.pickupPoints = pickupPointList
  })
  // flow2 after pickup points
  flow1Store().mutateVariantList(validationObject.productItems)
  if (response.productCategoryResponses && response.productCategoryResponses.length) {
    flow1Store().mutateSelectedCatCode(response.productCategoryResponses[0].categoryCode)
    getProductConfig()
  }
  priceStockRefreshCallBack && priceStockRefreshCallBack()
}
const checkBliBliPriceValidation = (vm, validator, index, pickupPointIndex, sellingPrice, originalSalePrice) => {
  const ppData = validator[index]['pickupPoints'][pickupPointIndex]
  const isPriceAllowedWithInRange = ppData.priceUpdateCriteria.includes('IN_RANGE')
  const isZeroPercentDiscount = ppData.priceUpdateCriteria.includes('ZERO_PERCENTAGE_DISCOUNT')
  const isMinSalePrice = sellingPrice < ppData.campaignMinPrice && !ppData.priceEditDisabled
  const isMaxSalePrice = sellingPrice > ppData.campaignMaxPrice && !ppData.priceEditDisabled
  const minPrice = commonAction.getConvertedPrice(ppData.campaignMinPrice)
  const maxPrice = commonAction.getConvertedPrice(ppData.campaignMaxPrice)
  if (checkPriceConditions(isMinSalePrice, isMaxSalePrice, sellingPrice, isPriceAllowedWithInRange, isZeroPercentDiscount, originalSalePrice)) {
    ppData['sellingPrice'].error = `${vm.$t('campaign_promo.blibli-price-error', {minPrice, maxPrice})}`
  }
}
const checkPriceConditions = function (isMinSalePrice, isMaxSalePrice, sellingPrice, isPriceAllowedWithInRange, isZeroPercentDiscount, originalSalePrice) {
  if (isPriceAllowedWithInRange && isZeroPercentDiscount) {
    return (isMinSalePrice || isMaxSalePrice) && sellingPrice !== originalSalePrice
  } else if (isPriceAllowedWithInRange) {
    return isMinSalePrice || isMaxSalePrice
  } else {
    return sellingPrice !== originalSalePrice
  }
}
const mutateValidatorItem = (validator, index, pickupPointIndex) => {
  if (index !== undefined && validator[index] && !validator[index]['itemUpdated']) {
    validator[index]['itemUpdated'] = true
  }
  if (pickupPointIndex !== undefined && validator[index] && !validator[index]['pickupPoints'][pickupPointIndex]['pickupPointUpdated']) {
    validator[index]['pickupPoints'][pickupPointIndex]['pickupPointUpdated'] = true
  }
}

const updateScoringConsideredRules = function () {
  const scoringRules = JSON.parse(JSON.stringify(productScoringRules.globalProductScoringObj))
  Object.keys(useCommonStore().getScoringRules.productScoreRules).forEach(key => {
    for (const j in scoringRules) {
      if (key === j) {
        productScoringRules.productScoringConsideredRules[key] = scoringRules[j]
      }
    }
  })
}

const getAttributeValues = function (filteredAttributes) {
  const attributes = productDetailStore().getItemSkuInfo.attributes
  for (let i = 0; i < filteredAttributes.length; i++) {
    const attr = attributes.filter(att => att.attributeCode === filteredAttributes[i]['attributeCode'])
    filteredAttributes[i]['value'] = attr.length ? attr[0].values[0] : ''
  }
  return filteredAttributes
}

const checkIsNonDefiningNonBrandAttributes = function (attr) {
  return (((attr['attributeType'] !== 'DEFINING_ATTRIBUTE' && !attr['variantCreation']) && !attr['variantCreatingUI']) && attr['name'] !== 'Brand')
}

const checkIsDefiningAttribute = function (attr) {
  return attr['attributeType'] === 'DEFINING_ATTRIBUTE' || (attr['attributeType'] === 'DESCRIPTIVE_ATTRIBUTE' && attr['variantCreation'])
}

const calculateAttrScoring = function (recommendedAttr, otherAttr) {
  if (productScoringRules.productScoringConsideredRules && productScoringRules.productScoringConsideredRules['RECOMMENDED_ATTRIBUTE_RULE']) {
    productScoringRules.productScoringConsideredRules['RECOMMENDED_ATTRIBUTE_RULE'].attrCount = recommendedAttr.length
    productScoringRules.productScoringConsideredRules['RECOMMENDED_ATTRIBUTE_RULE'].allAttr = recommendedAttr
  }
  if (productScoringRules.productScoringConsideredRules && productScoringRules.productScoringConsideredRules['REMAINING_ATTRIBUTE_RULE']) {
    productScoringRules.productScoringConsideredRules['REMAINING_ATTRIBUTE_RULE'].attrCount = otherAttr.length
    productScoringRules.productScoringConsideredRules['REMAINING_ATTRIBUTE_RULE'].allAttr = otherAttr
  }
  if (!recommendedAttr.length) {
    calculateProductScoring.generateProductScore('recommendedAttr', '', '')
  } else {
    for (let i = 0; i < recommendedAttr.length; i++) {
      calculateProductScoring.generateProductScore('recommendedAttr', recommendedAttr[i].value, recommendedAttr[i].id, recommendedAttr[i].name)
    }
  }
  if (!otherAttr.length) {
    calculateProductScoring.generateProductScore('otherAttr', '', '')
  } else {
    for (let i = 0; i < otherAttr.length; i++) {
      calculateProductScoring.generateProductScore('otherAttr', otherAttr[i].value, otherAttr[i].id, otherAttr[i].name)
    }
  }
}

const checkIsSkuOrBasicAttr = function (attr) {
  return (attr.skuValue || attr.basicView)
}

const filterRecommendedAndOtherAttr = function (attr) {
  if (checkIsNonDefiningNonBrandAttributes(attr)) {
    if (checkIsSkuOrBasicAttr(attr)) {
      recommendedAttr.push({name: attr.name, id: attr.id, value: attr.value})
    } else {
      otherAttr.push({name: attr.name, id: attr.id, value: attr.value})
    }
  } else if (checkIsDefiningAttribute(attr)) {
    productScoringRules.isVariantAttrPresent = true
    if (attr.value) {
      isVariantAttrVal = true
    }
  } else {
    // do nothing
  }
}

const scoringRulesSuccess = function () {
  useCommonStore().mutateTextLoader(false)
  if (useCommonStore().getScoringRules.productScoreRules && Object.keys(useCommonStore().getScoringRules.productScoreRules).length) {
    productScoringRules.totalProductScore = 0
    updateScoringConsideredRules()
    if (!flow1Store().getIsExistingProduct) {
      let filteredAttributes = JSON.parse(JSON.stringify(flow1Store().getCategoryData.categoryAttributes || []))
      filteredAttributes = getAttributeValues(filteredAttributes)
      recommendedAttr = []
      otherAttr = []
      isVariantAttrVal = false
      productScoringRules.isVariantAttrPresent = false
      for (let i = 0; i < filteredAttributes.length; i++) {
        filterRecommendedAndOtherAttr(filteredAttributes[i])
      }
      const scoringData = {
        productName: productDetailStore().getItemSkuInfo.productName,
        brand: productDetailStore().getItemSkuInfo.brand,
        category: productDetailStore().getItemSkuInfo.categoryName,
        description: decodeDescription(productDetailStore().getItemSkuInfo.description),
        usp: productDetailStore().getItemSkuInfo.uniqueSellingPoint,
        url: productDetailStore().getItemSkuInfo.url,
        variantAttr: isVariantAttrVal,
        recommendedAttr,
        otherAttr
      }
      if (flow1Store().getIsDuplicateProduct || isNeedCorrection) {
        if (productDetailStore().getL5Variants && productDetailStore().getL5Variants.content.length > 1) {
          scoringData['multiVariantImages'] = productDetailStore().getL5Variants.content
        } else if (productDetailStore().getL5Variants && productDetailStore().getL5Variants.content.length === 1) {
          scoringData['singleVariantImages'] = productDetailStore().getL5Variants.content
        } else {
          // No action
        }
      }
      if (isNeedCorrection) {
        scoringData['commonImages'] = productDetailStore().getItemSkuInfo.commonImages
      }
      calculateAttrScoring(recommendedAttr, otherAttr)
      calculateAttrImageScoreNeedRev(isVariantAttrVal)
      calcuateScoreWithAvailableProductData(scoringData)
      calculateInitialScoreForPdpAndCopy()
    } else {
      // flow2 scoring logic
      calculateFlow2Scoring()
    }
  }
}

const calcuateScoreWithAvailableProductData = function (productData) {
  for (const key in productData) {
    if (key !== 'recommendedAttr' && key !== 'otherAttr') {
      calculateProductScoring.generateProductScore(key, productData[key])
    }
  }
}

const getRequiredAttrData = function () {
  const categoryAttributes = JSON.parse(JSON.stringify(flow1Store().getCategoryData.categoryAttributes))
  const productAttributes = JSON.parse(JSON.stringify(flow2Store().getOriginalProductData.productAttributeResponses))
  for (let i = 0; i < categoryAttributes.length; i++) {
    categoryAttributes[i]['value'] = ''
    for (let j = 0; j < productAttributes.length; j++) {
      if (categoryAttributes[i].id === productAttributes[j].attribute.id) {
        if (productAttributes[j].attribute.attributeType === 'PREDEFINED_ATTRIBUTE' && productAttributes[j].productAttributeValues[0].predefinedAllowedAttributeValue) {
          categoryAttributes[i].value = productAttributes[j].productAttributeValues[0].predefinedAllowedAttributeValue.value
        } else if (productAttributes[j].attribute.attributeType === 'DESCRIPTIVE_ATTRIBUTE' && !productAttributes[j].attribute.variantCreation) {
          categoryAttributes[i].value = productAttributes[j].productAttributeValues[0].descriptiveAttributeValue
        } else if (checkProductAttrDefining(productAttributes[j])) {
          categoryAttributes[i].value = productAttributes[j].productAttributeValues.length
        } else {
          // no action
        }
      }
    }
  }
  return categoryAttributes
}

const checkProductAttrDefining = function (productAttributes) {
  return (productAttributes.attribute.attributeType === 'DEFINING_ATTRIBUTE') || (productAttributes.attribute.attributeType === 'DESCRIPTIVE_ATTRIBUTE' &&
    productAttributes.attribute.variantCreation)
}

const calculateFlow2Scoring = function () {
  const validAttributes = getRequiredAttrData()
  recommendedAttr = []
  otherAttr = []
  for (let i = 0; i < validAttributes.length; i++) {
    filterRecommendedAndOtherAttr(validAttributes[i])
  }
  const scoringData = {
    productName: flow2Store().getOriginalProductData.name,
    brand: flow2Store().getOriginalProductData.brand,
    category: flow2Store().getOriginalProductData.productCategoryResponses[0].name,
    description: decodeDescription(flow2Store().getOriginalProductData.description),
    usp: flow2Store().getOriginalProductData.uniqueSellingPoint,
    url: flow2Store().getOriginalProductData.url,
    commonImages: flow2Store().getOriginalProductData.images.filter(img => img.commonImage),
    variantAttr: calculateVariantAttrFlow2Score(),
    recommendedAttr,
    otherAttr
  }
  if (flow2Store().getOriginalProductData.productItemResponses.length > 1) {
    scoringData['multiVariantImages'] = flow2Store().getOriginalProductData.productItemResponses
  } else {
    scoringData['singleVariantImages'] = flow2Store().getOriginalProductData.productItemResponses
  }
  calculateAttrScoring(recommendedAttr, otherAttr)
  calcuateScoreWithAvailableProductData(scoringData)
}

const calculateVariantAttrFlow2Score = function () {
  const categoryAttributes = JSON.parse(JSON.stringify(flow1Store().getCategoryData.categoryAttributes))
  const productAttributes = JSON.parse(JSON.stringify(flow2Store().getOriginalProductData.productAttributeResponses))
  const definingCatAttr = categoryAttributes.filter(attr => checkIsDefiningAttribute(attr))
  const definingProdAttr = productAttributes.filter(attr => checkIsDefiningAttribute(attr.attribute))
  if (definingCatAttr.length !== definingProdAttr.length) {
    return false
  } else {
    const matchedAttributes = []
    for (let i = 0; i < definingCatAttr.length; i++) {
      const matchedAttr = definingProdAttr.find(attr => attr.attribute.attributeCode === definingCatAttr[i].attributeCode)
      if (matchedAttr) {
        matchedAttributes.push(matchedAttr)
      }
    }
    return checkMatchedAttrValueExists(matchedAttributes, definingCatAttr)
  }
}

const checkMatchedAttrValueExists = function (matchedAttributes, definingCatAttr) {
  if (matchedAttributes.length === definingCatAttr.length) {
    for (let j = 0; j < matchedAttributes.length; j++) {
      for (let k = 0; k < matchedAttributes[j].productAttributeValues.length; k++) {
        if (matchedAttributes[j].productAttributeValues[k].allowedAttributeValue.value) {
          return true
        }
      }
    }
  }
  return false
}

const decodeDescription = function (value) {
  if (value) {
    return commonAction.decodeDescription(value) ? atob(value) : value
  }
  return value
}

const calculateAttrImageScoreNeedRev = function (isVariantAttrVal) {
  if (isNeedCorrection) {
    calcualteImageAndEanScore()
    calculateProductScoring.generateProductScore('variantAttr', productScoringRules.isVariantAttrPresent ? isVariantAttrVal : true)
  }
}

const calcualteImageAndEanScore = function () {
  const l5Variants = JSON.parse(JSON.stringify(productDetailStore().getL5Variants))
  const totalVariants = l5Variants && l5Variants.metadata ? l5Variants.metadata.totalItems : 0
  if (l5Variants && l5Variants.content && l5Variants.content.length) {
    if (totalVariants > 1) {
      calculateProductScoring.generateProductScore('multiVariantImages', l5Variants.content)
    } else {
      calculateProductScoring.generateProductScore('singleVariantImages', l5Variants.content)
    }
  }
  calculateEanScoring(l5Variants)
}
const calculateEanScoring = function (l5Variants) {
  // upc score for first 50 variants
  let validEanUpcCount = 0
  const upcCodes = []
  let duplicateUpcCodes = 0
  for (let i = 0; i < l5Variants.content.length; i++) {
    if (l5Variants.content[i]['upcCode']) {
      // to calculate duplicate upc codes
      upcCodes.includes(l5Variants.content[i]['upcCode']) ? duplicateUpcCodes++ : upcCodes.push(l5Variants.content[i]['upcCode'])
    }
    if (l5Variants.content[i]['upcCode'] && commonActions.getEanUpcAllowedCharactersLimit().includes(l5Variants.content[i]['upcCode'].length)) {
      validEanUpcCount++
    }
  }
  validEanUpcCount = validEanUpcCount - duplicateUpcCodes
  calculateProductScoring.generateProductScore('eanupc', {'validUpcCounter': validEanUpcCount, 'totalVariants': l5Variants.length})
}

const calculateInitialScoreForPdpAndCopy = function () {
  if (!isNeedCorrection) {
    let totalScore = 0
    for (const key in productDetailStore().getItemSkuInfo.productScore) {
      if (key !== 'TOTAL_SCORE' && productScoringRules.productScoringConsideredRules[key]) {
        productScoringRules.productScoringConsideredRules[key]['scoreValue'] = productDetailStore().getItemSkuInfo.productScore[key]
        totalScore += productDetailStore().getItemSkuInfo.productScore[key]
      }
      if (flow1Store().getIsDuplicateProduct && key === 'IMAGE_RULE') {
        productScoringRules.productScoringConsideredRules[key]['scoreValue'] = productDetailStore().getItemSkuInfo.productScore[key]
        totalScore -= productDetailStore().getItemSkuInfo.productScore[key]
      }
    }
    if (flow1Store().getIsDuplicateProduct) {
      totalScore += productScoringRules.productScoringConsideredRules['SINGLE_VARIANT_IMAGE_RULE']['scoreValue']
      totalScore += productScoringRules.productScoringConsideredRules['MULTI_VARIANT_IMAGE_RULE']['scoreValue']
      totalScore += productScoringRules.productScoringConsideredRules['COMMON_IMAGE_RULE']['scoreValue']
    }
    productScoringRules.totalProductScore = totalScore
  } else {
    productScoringRules.productScoringConsideredRules = JSON.parse(JSON.stringify(productScoringRules.productScoringConsideredRules))
  }
}

const callScoringRulesAPI = function () {
  useCommonStore().getProductScoringRules({categoryCode: productDetailStore().getItemSkuInfo.categoryCode, successCB: scoringRulesSuccess, failure: commonAction.callOnFail})
}
const checkCampaignOrFlashsaleProduct = function (item) {
  const isCampaignProduct = item.priceUpdateCriteria && item.priceUpdateCriteria.length > 0
  const isCampaignOrFlashsale = isCampaignProduct && (item.priceUpdateCriteria.includes('IN_RANGE') || item.priceUpdateCriteria.includes('ZERO_PERCENTAGE_DISCOUNT'))
  return isCampaignOrFlashsale
}
export default {
  updateProductDetails,
  updatePPData,
  updateProductDetailsForCreate,
  getAttributeValue,
  getRequiredAttrData,
  calculateFlow2Scoring,
  formVariantAttributesForCreation,
  calculateVariantAttrFlow2Score,
  calcualteImageAndEanScore,
  updateProductResponse,
  updatePPDataForFlow2AndCopy,
  addValuesToDefiningAttr,
  generateCartesianProductData,
  cartesianProduct,
  generateVarientList,
  compareName,
  generateListObjWithImagesEanUpc,
  createVariantList,
  checkBliBliPriceValidation,
  mutateValidatorItem,
  updateL4Data,
  updateUniqueL4DataAtTop,
  getBrandCode,
  updateCategoryDetails,
  updateProductSpecifications,
  scoringRulesSuccess,
  calculateInitialScoreForPdpAndCopy,
  checkCampaignOrFlashsaleProduct,
  isCncMerchant,
  updateMatchedFbbL4DataAtTop
}
