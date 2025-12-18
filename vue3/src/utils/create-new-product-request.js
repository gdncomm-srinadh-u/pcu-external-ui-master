import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {flow2Store} from '@vue3/store/module/flow2-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'

import validationObj from '@vue3/app-constants/validation-object'
import uploadImageService from '@vue3/utils/upload-image-service'
import requestBodyObj from '@vue3/app-constants/add-product-request'
import categoryData from '@vue3/app-constants/category-data'
import commonConstants from '@vue3/app-constants/common-constants.js'
import i18n from '@vue3/i18n'
import commonActions from '@vue3/utils/common-actions.js'
import router from '@vue3/router'
import formTrackerData from '@vue3/utils/form-trackers-data.js'

let productCode = flow1Store().getProductCode
let uploadImageCount = 0
let uniqueImagesLength = 0
let colorFamilyAttr = {}
let brandId = null
let maxSequenceCount = 0
let event = {}
const fields = ['name', 'brand', 'description', 'uniqueSellingPoint', 'category', 'productAttributes']
let contentChanged = false
let imagesUpdated = false
let isSkipReview = false

function init (e) {
  event = e
  getBrandId()
}

function resetEvent () {
  (event.target) && (event.target.disabled = false)
}

function getBrandId () {
  let data = {
    brandCode: flow1Store().getSelectedBrandData.predefinedAllowedAttributeCode,
    value: flow1Store().getSelectedBrandData.value,
    brandStatus: flow1Store().getSelectedBrandData.brandApprovalStatus
  }
  flow1Store().getBrandDetails({
    data: data,
    successCB: getBrandIdSuccess,
    failure: getBrandIdFailure
  })
}

function getBrandIdFailure (error) {
  if (error.body.errorMessage === 'Brand is Rejected') {
    useCommonStore().mutateTextLoader(false)
    const data = {
      type: 'error',
      title: i18n.global.messages.value[i18n.global.locale.value]['add-new-product']['failed-to-add-product'],
      text: i18n.global.messages.value[i18n.global.locale.value]['add-new-product']['brand-rejected'],
      confirmBtnText: i18n.global.messages.value[i18n.global.locale.value]['add-new-product']['back'],
      confirmAction: redirectToStep1
    }
    useCommonStore().mutateDialogBox({show: true, data})
  } else {
    commonActions.callOnFail(error)
  }
  resetEvent()
}

function redirectToStep1 () {
  let validationObj = JSON.parse(JSON.stringify(flow1Store().getValidationObj))
  validationObj.productInfo.brand.value = null
  validationObj.productInfo.brand.isValid = false
  flow1Store().mutateProductInfoValidation(validationObj.productInfo)
  flow1Store().mutateCurrentStep(1)
  commonActions.resetDialogBox()
}

function getBrandIdSuccess (response) {
  let res = response.body.content
  if (res.length) {
    for (let i = 0; i < res.length; i++) {
      if (flow1Store().getSelectedBrandData.brandApprovalStatus === 'DRAFT') {
        if (res[i].brandRequestCode === flow1Store().getSelectedBrandData.predefinedAllowedAttributeCode) {
          brandId = res[i].id
          flow1Store().getSelectedBrandData.brandApprovalStatus = res[i].brandApprovalStatus
          flow1Store().getSelectedBrandData.predefinedAllowedAttributeCode = res[i].predefinedAllowedAttributeCode
          break
        }
      }
    }
  }
  generateProductCode()
}

function generateProductCode () {
  flow1Store().getProductCode({
    success: generateProductCodeSuccees,
    failure: resetEvent
  })
}

function generateProductCodeSuccees (res) {
  flow1Store().mutateProductCode(res.body.value)
  productCode = res.body.value
  generateUniqueImageArr()
}

function generateUniqueImageArr () {
  let variantList = validationObj.productItems
  let imagesArr = []
  let uniqueImageArr = []
  for (let i = 0; i < variantList.length; i++) {
    imagesArr = [...imagesArr, ...variantList[i].Images]
  }
  let seen = new Set()
  uniqueImageArr = imagesArr.filter((item) => {
    const duplicate = seen.has(item.identifier + item.updateCount + item.locationPath)
    seen.add(item.identifier + item.updateCount + item.locationPath)
    return !duplicate
  })
  if (flow1Store().getIsExistingProduct) {
    getMaxSequenceCount(uniqueImageArr)
  }
  uniqueImageArr = generateLocatinPathForImages(uniqueImageArr)
  updateLocatinpathInvariantList(uniqueImageArr)
  uniqueImagesLength = uniqueImageArr.length
  uploadImage(uniqueImageArr)
}

function getMaxSequenceCount (arr) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].locationPath && arr[i].locationPath.includes('full')) {
      let locationPath = arr[i].locationPath.split('full')
      locationPath = locationPath[locationPath.length - 1].split('.')
      if (parseInt(locationPath[0]) > maxSequenceCount) {
        maxSequenceCount = parseInt(locationPath[0])
      }
    }
  }
}

function generateLocatinPathForImages (arr) {
  for (let i = 0; i < arr.length; i++) {
    if (flow1Store().getIsExistingProduct) {
      if (!arr[i].locationPath) {
        const fileName = arr[i].name || arr[i].file.name || 'cropped-image'
        arr[i].file = uploadImageService.dataURItoBlob(arr[i].src, 'jpeg', fileName)
        arr[i].locationPath = generateImageName(maxSequenceCount, arr[i].file)
      }
    } else {
      const fileName = arr[i].name || arr[i].file.name || 'cropped-image'
      arr[i].file = uploadImageService.dataURItoBlob(arr[i].src, 'jpeg', fileName)
      if (!arr[i].locationPath) {
        arr[i].locationPath = generateImageName(maxSequenceCount, arr[i].file)
      }
    }
    maxSequenceCount = maxSequenceCount + 1
  }
  return arr
}

function updateLocatinpathInvariantList (arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < validationObj.productItems.length; j++) {
      for (let k = 0; k < validationObj.productItems[j].Images.length; k++) {
        if (validationObj.productItems[j].Images[k].identifier === arr[i].identifier &&
          validationObj.productItems[j].Images[k].updateCount === arr[i].updateCount) {
          if (!validationObj.productItems[j].Images[k].locationPath) {
            validationObj.productItems[j].Images[k].locationPath = arr[i].locationPath
          }
        }
      }
    }
  }
}

function generateImageName (i, file) {
  let hashKey = commonActions.createHash(Math.floor(Math.random() * new Date().getTime()))
  let fileName = `${validationObj.productInfo.brand.value.replace(/[^a-zA-Z0-9 ]/g, '-').replace(/\s/g, '_')}_${validationObj.productInfo.productName.value.replace(/[^a-zA-Z0-9 ]/g, '-').replace(/\s/g, '_')}_full${(i < 9 ? '0' + (i + 1) : (i + 1))}_${hashKey}.${file.type.match(/(jpg|png|gif|jpeg)$/i)[0]}`
  fileName = fileName.toLowerCase()
  return `${productCode}/${fileName}`
}

function uploadImage (arr) {
  uploadImageCount = 0
  imagesUpdated = false
  let result = arr.filter((item) => {
    return (item.file)
  })
  if (result.length) {
    uniqueImagesLength = result.length
    useCommonStore().mutateTextLoader(true)
    for (let i = 0; i < arr.length; i++) {
      if (arr[i].file) {
        imagesUpdated = true
        flow1Store().uploadProductImages({
          imageData: {
            filename: arr[i].locationPath,
            image: arr[i].file,
            productCode: productCode,
            active: false
          },
          success: uploadImageSuccess,
          failure: uploadImageFailure
        })
      }
    }
  } else {
    useCommonStore().mutateTextLoader(true)
    createProductData()
  }
}

function uploadImageSuccess (response) {
  ++uploadImageCount
  if (uploadImageCount === uniqueImagesLength) {
    uploadImageCount = 0
    createProductData()
  }
}

function uploadImageFailure () {
  let variantList = validationObj.productItems
  let imagesArr = []
  let uniqueImageArr = []
  for (let i = 0; i < variantList.length; i++) {
    imagesArr = [...imagesArr, ...variantList[i].Images]
  }
  let seen = new Set()
  uniqueImageArr = imagesArr.filter((item) => {
    const duplicate = seen.has(item.identifier + item.updateCount + item.locationPath)
    seen.add(item.identifier + item.updateCount + item.locationPath)
    return !duplicate
  })
  for (let image in uniqueImageArr) {
    if (uniqueImageArr[image].hasOwnProperty('file')) {
      uniqueImageArr[image].locationPath = ''
    }
  }
  const data = {
    type: 'error',
    title: i18n.global.messages.value[i18n.global.locale.value]['add-new-product']['IMAGE_UPLOAD_FAILED'].TITLE,
    text: i18n.global.messages.value[i18n.global.locale.value]['add-new-product']['IMAGE_UPLOAD_FAILED'].TEXT,
    confirmBtnText: i18n.global.messages.value[i18n.global.locale.value]['add-new-product']['IMAGE_UPLOAD_FAILED'].BUTTON_TEXT,
    confirmAction: commonActions.resetDialogBox
  }
  useCommonStore().mutateDialogBox({show: true, data})
  useCommonStore().mutateTextLoader(false)
  resetEvent()
}

function createProductData () {
  let requestBody = JSON.parse(JSON.stringify(requestBodyObj))
  requestBody = updateProductInfo(requestBody.addProduct)
  requestBody['productCategories'].push(getProductCategories())
  const attributes = getProductAttr() || []
  let result = []
  attributes.forEach((item) => {
    if (item) {
      result.push(item)
    }
  })
  requestBody['productAttributes'] = result
  checkIsContentChanged(requestBody)
  requestBody['productItemRequests'] = getProductItems()
  requestBody['productAttributes'].push(getBrandAttrData())
  requestBody['productBusinessPartnerAttributes'] = getProductBusinessAttr(requestBody['productAttributes'])
  requestBody['productItemLogisticsWebRequests'] = validationObj.nonMandatoryFieldObj.shipping.productItemLogistics
  requestBody['freeSample'] = validationObj['nonMandatoryFieldObj'].productInfo.freeSample.value
  const params = {
    flowType: flow2Store().getOriginalProductData ? 'flow2' : 'flow1'
  }
  skipReviewCheck(requestBody)
  flow1Store().createNewProducts({
    productData: {requestBody, params},
    success: productCreationSuccess,
    failure: productCreationFailure
  })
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
          contentChanged = originalData[fields[i]] !== validationObj.nonMandatoryFieldObj.productInfo.usp.value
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

function updateProductInfo (obj) {
  obj['name'] = validationObj.productInfo.productName.value.trim()
  obj['brand'] = validationObj.productInfo.brand.value
  obj['brandCode'] = flow1Store().getSelectedBrandData.predefinedAllowedAttributeCode
  obj['brandApprovalStatus'] = flow1Store().getSelectedBrandData.brandApprovalStatus
  obj['businessPartnerCode'] = useCommonStore().getBusinessPartner.businessPartnerCode
  obj['businessPartnerId'] = useCommonStore().getBusinessPartner.id
  obj['businessPartnerName'] = useCommonStore().getBusinessPartner.businessPartnerName
  obj['description'] = btoa(unescape(encodeURIComponent(validationObj.productInfo.description.value)))
  obj['longDescription'] = btoa(unescape(encodeURIComponent(validationObj.productInfo.description.value)))
  let usp = validationObj.nonMandatoryFieldObj.productInfo.usp.value
  usp = usp.replace(/•\s+/ig, ' ').split('•').join('\r\n').trim()
  usp = usp.replace(/[\r\n]+/gm, '<br>•')
  if (usp.length) {
    usp = `• ${usp}`
  }
  obj['uniqueSellingPoint'] = usp.replace(/[\r\n]+/gm, '<br>')
  obj['url'] = validationObj.nonMandatoryFieldObj.productInfo.url.value
  obj['height'] = parseInt(validationObj.productDimension.height.value)
  obj['length'] = parseInt(validationObj.productDimension.length.value)
  obj['width'] = parseInt(validationObj.productDimension.width.value)
  obj['weight'] = parseInt(validationObj.productDimension.weight.value) / 1000
  obj['shippingWeight'] = parseFloat(validationObj.productDimension.shippingWeight.value)
  obj['productCode'] = flow1Store().getProductCode
  obj['oldProductCode'] = flow1Store().getOldProductCode
  let catName = flow1Store().getSelectedCatName[i18n.global.locale.value].split('>')
  obj['categoryName'] = (catName[catName.length - 1]).trim()
  obj['imagesUpdated'] = flow2Store().getOriginalProductData ? imagesUpdated || flow2Store().getUpdatedImagesFlag : false
  obj['preOrder'] = formPreOrderObj()
  return obj
}

function formPreOrderObj () {
  const preOrderObj = {
    isPreOrder: validationObj.preOrderSection.isPreOrder,
    preOrderType: validationObj.preOrderSection.preOrderType,
    preOrderValue: validationObj.preOrderSection.preOrderType === 'DAYS' ||
      validationObj.preOrderSection.preOrderType === 'WEEK'
      ? validationObj.preOrderSection.value : null,
    preOrderDate: validationObj.preOrderSection.preOrderType === 'DATE'
      ? commonActions.getDateByFormatWithoutTime(validationObj.preOrderSection.value, 'YYYY-MM-DD') : null
  }
  return preOrderObj
}

function getProductCategories () {
  let obj = JSON.parse(JSON.stringify(flow1Store().getSelectedCatObj))
  obj['catalog'] = {...categoryData.catalogData}
  if (obj['categoryId']) {
    obj['id'] = obj['categoryId']
    delete obj['categoryId']
  }
  return obj
}

function getProductAttr () {
  let result = []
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

function getProductItems () {
  let data = JSON.parse(JSON.stringify(validationObj.productItems))
  let selectedPickupPoint = validationObj.shipping.shippingAddress.value
  let pickupPointCode = useCommonStore().getAllPickupPoints.content.filter((item) => {
    return item.name === selectedPickupPoint
  })
  for (let i = 0; i < data.length; i++) {
    data[i].price = parseInt(data[i].normalPrice.value.replace(/[,/.]/g, ''))
    data[i].salePrice = parseInt(data[i].sellingPrice.value.replace(/[,/.]/g, ''))
    data[i].markDefaultAddress = validationObj.nonMandatoryFieldObj.shipping.selectedDefaultAddress.value
    data[i].pickupPointId = pickupPointCode[0].code
    data[i].productType = validationObj.shipping.productType.value
    data[i].upcCode = data[i].upcCode.value
    data[i].stock = data[i].stock.value
    delete data[i].normalPrice
    delete data[i].sellingPrice
    data[i].images = generateImagesData(data[i].Images)
    delete data[i].Images
    if (!data[i].generatedItemName) {
      delete data[i].generatedItemName
    }
    if (data[i].Warna) {
      data[i].productItemAttributeValueRequests = []
      data[i].productItemAttributeValueRequests.push(generateColorFamilyData(data[i].Warna))
    }
    if (useCommonStore().isMode('STORE') && !useCommonStore().isMultiMode) {
      data[i].display = data[i].buyable
    }
    const variantChangeObj = checkIsVariantChanged(data[i])
    data[i].contentChanged = contentChanged || variantChangeObj.contentChanged
    data[i].sourceItemCode = variantChangeObj.sourceItemCode
    data[i].wholesalePriceActivated = checkIsWholesaleAdded(data[i].wholesaleObj)
    if (data[i].wholesalePriceActivated) {
      data[i].productItemWholesalePriceRequests = generateWholesaleData(data[i].wholesaleObj)
    }
    delete data[i].wholesaleObj
  }
  return data
}

function checkIsWholesaleAdded (wholesale) {
  if (wholesale.length && wholesale[0].quantity !== '') {
    return true
  } else {
    return null
  }
}

function generateWholesaleData (data) {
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

function checkIsVariantChanged (data) {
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

function matchVariantAttributes (originalAttr, newAttr) {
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

function getBrandAttrData () {
  let obj = {}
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
      id: brandId,
      predefinedAllowedAttributeCode: flow1Store().getSelectedBrandData.predefinedAllowedAttributeCode,
      value: flow1Store().getSelectedBrandData.value,
      sequence: flow1Store().getSelectedBrandData.sequence
    }
  }]
  return obj
}

function generateDefiningAttrData (obj, isDescriptiveVariant) {
  let dummyObj = JSON.parse(JSON.stringify(requestBodyObj.productAttributes))
  dummyObj.attribute = generateAttrObj(obj)
  dummyObj['productAttributeName'] = obj.name
  let selectedValues = JSON.parse(JSON.stringify(flow1Store().getSelectedAttrValues[obj.attributeCode].values))
  let allValue = JSON.parse(JSON.stringify(flow1Store().getAttrAllValues))
  if (!isDescriptiveVariant) {
    let filterResult = []
    for (let i = 0; i < selectedValues.length; i++) {
      let result = allValue[obj.attributeCode].filter((item) => {
        return item.value === selectedValues[i]
      })
      filterResult = [...filterResult, ...result]
    }
    for (let j = 0; j < filterResult.length; j++) {
      let newObj = {
        allowedAttributeValue: {
          id: filterResult[j].id,
          value: filterResult[j].value,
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
      dummyObj.productAttributeValues.push(newObj)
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
      dummyObj.productAttributeValues.push(newObj)
    }
  }
  return dummyObj
}

function generatePredefinedAttrData (obj, key, isMendatoryAttr) {
  let dummyObj = JSON.parse(JSON.stringify(requestBodyObj.productAttributes))
  dummyObj.attribute = generateAttrObj(obj)
  dummyObj['productAttributeName'] = obj.name
  let value = isMendatoryAttr ? validationObj[key][obj.id].value
    : validationObj['nonMandatoryFieldObj'][key][obj.id] ? validationObj['nonMandatoryFieldObj'][key][obj.id].value : ''
  let allValue = JSON.parse(JSON.stringify(flow1Store().getAttrAllValues))
  let filterResult = allValue[obj.attributeCode].filter((item) => {
    return item.value === value
  })
  dummyObj['productAttributeValues'].push({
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
  return dummyObj
}

function generateDescriptiveAttrData (obj, key, isMendatoryAttr) {
  let dummyObj = JSON.parse(JSON.stringify(requestBodyObj.productAttributes))
  dummyObj.attribute = generateAttrObj(obj)
  dummyObj['productAttributeName'] = obj.name
  dummyObj['productAttributeValues'].push({
    name: obj.name,
    nameEnglish: obj.nameEnglish,
    allowedAttributeValue: null,
    descriptiveAttributeValueType: 'SINGLE',
    id: null,
    predefinedAllowedAttributeValue: null
  })
  let value = isMendatoryAttr ? validationObj[key][obj.id].value
    : validationObj['nonMandatoryFieldObj'][key][obj.id] ? validationObj['nonMandatoryFieldObj'][key][obj.id].value : ''
  dummyObj['productAttributeValues'][0].value = value
  dummyObj['productAttributeValues'][0].descriptiveAttributeValue = value
  return dummyObj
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

function generateImagesData (data) {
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

function generateColorFamilyData (name) {
  let obj = {}
  obj.attribute = generateAttrObj(colorFamilyAttr)
  obj.value = flow1Store().getSelectedColorFamily[name] && flow1Store().getSelectedColorFamily[name].value ? flow1Store().getSelectedColorFamily[name].value : ''
  return obj
}

function skipReviewCheck (requestBody) {
  isSkipReview = false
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
}

function productCreationSuccess (response) {
  formTrackerData.flow1('f1-submit-success', 'submit', 'submit-success', null, [{id: '', 'cd_4': useCommonStore().getCreateProductId}])
  useCommonStore().mutateTextLoader(false)
  const localObj = i18n.global.messages.value[i18n.global.locale.value]['add-new-product']
  const isPostLiveProd = (flow1Store().getProductConfigState === 'Post-live')
  let successText = ''
  let title = localObj[isPostLiveProd ? 'product-live' : 'product-in-review']
  let confirmBtnText = localObj[isPostLiveProd ? 'product-live-btn' : 'product-review-btn']
  if (response.body.value) {
    if (!response.body.value.logisticsSaveSuccess && useCommonStore().getFeatureSwitchData.skuExclusionFeatureSwitch) {
      successText = isPostLiveProd ? `${localObj['product-live-detail-logistic-failed']}` : `${validationObj.productInfo.productName.value} ${localObj['product-in-review-detail-logistic-failed']}`
    } else {
      successText = isPostLiveProd ? `${localObj['product-live-detail']}` : `${validationObj.productInfo.productName.value} ${localObj['product-in-review-detail']}`
    }
  }
  if (isSkipReview) {
    const flow2LocalObj = i18n.global.messages.value[i18n.global.locale.value]['add-existing-product']['product-data']
    title = flow2LocalObj['sweetalert-success-title']
    successText = `"${validationObj.productInfo.productName.value}" ${flow2LocalObj['sweetalert-success-text']}`
    confirmBtnText = flow2LocalObj['sweetalert-success-button']
  }
  const data = {
    show: true,
    type: 'success',
    title: title,
    text: successText,
    confirmBtnText: confirmBtnText,
    confirmAction: performActionOnSuccess,
    cancelBtnText: localObj['add-another-product']
  }
  useCommonStore().mutateDialogBox({show: true, data})
  resetEvent()
  sessionStorage.clear()
}

function performActionOnSuccess (data) {
  commonActions.resetDialogBox()
  if (data.type === 'confirm') {
    redirectToProductReviewPage()
  } else {
    redirectToAddSearchPage()
  }
}

function productCreationFailure (error) {
  formTrackerData.flow1('f1-submit-fail', 'submit', 'submit-fail', null, [{id: '', 'cd_4': useCommonStore().getCreateProductId}])
  useCommonStore().mutateTextLoader(false)
  const data = {
    type: 'error',
    title: i18n.global.messages.value[i18n.global.locale.value]['add-new-product']['fail'],
    text: error.body.errorMessage,
    confirmBtnText: i18n.global.messages.value[i18n.global.locale.value]['add-new-product']['retry-btn'],
    cancelBtnText: i18n.global.messages.value[i18n.global.locale.value]['add-new-product']['back'],
    confirmAction: performActionOnFailure
  }
  useCommonStore().mutateDialogBox({show: true, data})
  resetEvent()
}

function performActionOnFailure (data) {
  commonActions.resetDialogBox()
  if (data.type === 'confirm') {
    createProductData()
  }
}

function redirectToProductReviewPage () {
  sessionStorage.clear()
  commonActions.resetSweetAlert()
  productListingStore().mutateNeedCorrectionReason('')
  useCommonStore().mutateTextLoader(true)
  const pageUrl = isSkipReview || flow1Store().getProductConfigState === 'Post-live'
    ? commonConstants.url.preview_product_live : commonConstants.url.preview_product
  resetVariables()
  commonActions.redirectToPage(pageUrl)
}

function redirectToAddSearchPage () {
  commonActions.resetScoring()
  commonActions.resetSweetAlert()
  resetVariables()
  commonActions.generateNavigationTracker('add-another-product-from-product-submit-success-popup', 'add-another-product-from-product-submit')
  router.push({name: 'AddProductSearch', params: {isInternalNavigation: true}})
}

function resetVariables () {
  productCode = null
  uploadImageCount = 0
  uniqueImagesLength = 0
  colorFamilyAttr = {}
  brandId = null
  maxSequenceCount = 0
  contentChanged = false
  imagesUpdated = false
  isSkipReview = false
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

export default {
  'init': init
}
