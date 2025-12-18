import validationObj from '@vue3/app-constants/validation-object'
import distributionObj from '@vue3/app-constants/distribution-object'
import validationService from '@vue3/utils/validation-service'
import commonConstants from '@vue3/app-constants/common-constants.js'
import scrollToErrorService from '@vue3/utils/scroll-to-error-section-service'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {flow2Store} from '@vue3/store/module/flow2-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import commonService from '@vue3/utils/common-service.js'
import commonActions from '@vue3/utils/common-actions.js'
import { getOriginScreen, refreshDataLayer, pushToDataLayer } from '@vue3/utils/tracker.js'

let errorSection = ''
let errorList = [] // this is for tracker purpose
const triggerValidations = async function (callback, pickupPointValidationState, pageName, isNeedCorrection, route, vm) {
  const isValidSellerForSizeAttributeError = pageName !== 'edit' || (pageName === 'edit' && useCommonStore().getBusinessPartner?.company?.inventoryFulfillment !== 'BL')
  errorSection = ''
  errorList = []
  await productInfoValidations(vm)
  if (flow1Store().getSelectedCatCode) {
    await photoAndVideoValidations(pageName, vm)
    await productDetailsValidations(vm, isValidSellerForSizeAttributeError)
    await specificationSectionValidation(vm)
    await storeFulfillmentValidation(pickupPointValidationState, pageName, vm)
    await bundleRecipeValidation(pageName, vm)
    await priceStockSectionValidations(0, validationObj.productItems.length, 'submit', callback, pageName, isNeedCorrection, vm, isValidSellerForSizeAttributeError)
    if (commonActions.isDistributionPPSelected()) {
      await distributionSectionValidation()
    }
    await dimensionSectionValidations(pageName, vm)
    await checkValidationStatus()
    if (!errorSection) {
      return {isNoErrorPresent: true}
    }
  }
  pushErrorsToTracker(route)
  return {isNoErrorPresent: false, errorSection}
}

const pushErrorsToTracker = function (route) {
  const originScreen = getOriginScreen(route)
  if (originScreen && errorList.length) {
      refreshDataLayer()
      for (let i = 0; i < errorList.length; i++) {
        pushToDataLayer({
          event: 'track_error',
          params: {
            component: "errors",
            origin_screen: originScreen,
            error_message_ui: `CATAGORY_CODE: ${flow1Store().getSelectedCatCode}`,
            error_code: errorList[i].fieldName,
            error_message: errorList[i].errorMessage,
            error_type: useCommonStore().getTrackerUniqueId
          }
        })
      }
  }
}

const setProductInfoErrorSections = function (validationResult, copyProdValidation) {
  const productInfoAttributes = ['productNameField', 'brandField', 'categoryField']
  const copyConditions = (flow1Store().getIsDuplicateProduct && copyProdValidation.formValidationState)
  if (!(validationResult.formValidationState && flow1Store().getInvalidBrandStatus &&
    (copyConditions || (!flow1Store().getIsDuplicateProduct))) || !validationResult.validatedData.productName.isValid) {
    if (!flow1Store().getInvalidBrandStatus) {
      errorSection = 'brandField'
    } else if (!validationResult.formValidationState) {
      errorSection =
        scrollToErrorService.getErrorSectionByName(validationResult.validationFailedFields, productInfoAttributes)
    } else if ((flow1Store().getIsDuplicateProduct && !copyProdValidation.formValidationState) || !validationResult.validatedData.productName.isValid) {
      errorSection = 'productNameField'
    } else {
      // nthing here
    }
  }
}

const productInfoValidations = function (vm) {
  let validationResult =
  validationService.validateFormData(validationObj.productInfo)
  let copyProdValidation = {}
  if (flow1Store().getIsDuplicateProduct) {
    copyProdValidation = validationService.validateFormData(validationObj.copyProductInfo)
  }
  if (!validationObj.productInfo.brand.isSelected && validationObj.productInfo.brand.value.length >= 1) {
    flow1Store().mutateInvalidBrandStatus(false)
    checkAndSetErrorList(vm, 'brand_name', 'error-messages.invalid-brand')
  } else if (!validationObj.productInfo.brand.isValid) {
    checkAndSetErrorList(vm, 'brand_name', 'error-messages.must-be-filled')
  }
  const isRestrictedKeyWordPresent = validateRestrictedKeywords(validationObj.productInfo.productName.value)
  if (validationObj.productInfo.productName.isValid && isRestrictedKeyWordPresent) {
    validationObj.productInfo.productName.isValid = false
  }
  setProductInfoErrorSections(validationResult, copyProdValidation)
  setTrackerErrorForProductInfo(vm)
}

const setTrackerErrorForProductInfo = function (vm) {
  let productNameError = ''
  if (!validationObj.productInfo.productName?.value && !validationObj.productInfo.productName?.isValid) {
    productNameError = 'error-messages.must-be-filled'
  } else if (!validationObj.copyProductInfo?.productName?.isValid && flow1Store().getIsDuplicateProduct) {
    productNameError = 'error-messages.copy-prod-error'
  } else if (!validationObj.productInfo.productName?.isValid) {
    productNameError = 'error-messages.restricted-keyword-error'
  }
  if (productNameError) {
    checkAndSetErrorList(vm, 'product_name', productNameError)
  }
  if (!validationObj.productInfo.category?.isValid) {
    checkAndSetErrorList(vm, 'category', 'error-messages.must-be-selected')
  }
}

const validateRestrictedKeywords = function (valueOfField, fieldName) {
  let value = valueOfField
  if ((fieldName === 'description' || fieldName === 'usp') && value) {
    value = value.replace(/<\/?[^>]+(>|$)/g, '')
    value = value.replace(/&nbsp;/g, ' ')
  }
  value = value.trim()
  const regex = commonActions.getRegexForRestrictedKeywords()
  const result = [...new Set(value.match(regex))]
  return !!(result.length === 1 && result[0] === '' ? [] : result).length
}

const photoAndVideoValidations = function (pageName, vm) {
  let commonImageValidation = true
  if (!(pageName === 'edit' && !productDetailStore().getItemSkuInfo.productEditable) && !validationObj.commonImages.images.length) {
    validationObj.commonImages.isValid = false
    commonImageValidation = false
  }
  const urlObj = {
    url: validationObj.nonMandatoryFieldObj.productData['url']
  }
  const urlValidation = validationService.validateFormData(urlObj)
  if (!errorSection) {
    if (!commonImageValidation) {
      errorSection = 'commonImageSection'
    } else if (!urlValidation.formValidationState) {
      errorSection = 'urlField'
    } else {
      // nthing here
    }
  }
  if (!validationObj.commonImages?.isValid) {
    checkAndSetErrorList(vm, 'common_photo', 'ra_product.min_1_photo_msg')
  }
  if (!validationObj.nonMandatoryFieldObj.productData?.url?.isValid) {
    checkAndSetErrorList(vm, "youtube_url", "error-messages.invalid-url");
  }
}

const isInstoreProduct = function () {
  return commonActions.isInstoreSwitchEnabled() && (validationObj.salesOption.instore && !validationObj.salesOption.b2cActivated)
}

const checkValuesExistingForSizeAttribute = function () {
  const sizeAttribute = flow1Store().getCategoryData?.categoryAttributes?.filter(item => item.sizeAttribute) || []
  if (sizeAttribute.length) {
    return sizeAttribute.some(item => flow1Store().getSelectedAttrValues[item.attributeCode]?.values?.length)
  }
  return false
}

const productDetailsValidations = function (vm, isValidSellerForSizeAttributeError) {
  const uspLength = validationObj.nonMandatoryFieldObj.productData['usp'].value
    .replace(/[^\x20-\x7E]+/g, ' ')
    .replace(/\r\n|\n|\r/gm, ' ')
    .replace(/ +/ig, ' ')
    .trim().length
  let uspValidation = uspLength <= commonConstants.uspLength
  let descriptionValidation = true
  let sizeChartValidation = true
  if (!isInstoreProduct()) {
    descriptionValidation = !!validationObj.productData['description'].charCount
  }
  if (validateRestrictedKeywords(validationObj.productData['description'].value, 'description')) {
    descriptionValidation = false
  }
  if (validateRestrictedKeywords(validationObj.nonMandatoryFieldObj.productData['usp'].value, 'usp')) {
    uspValidation = false
  }
  if (descriptionValidation && (validationObj.productData['description'].charCount > useCommonStore().getFeatureSwitchData.maximumCharactersWithoutFormattingDescription)) {
    descriptionValidation = false
  }
  validationObj.productData.description.isValid = descriptionValidation
  validationObj.nonMandatoryFieldObj.productData.usp.isValid = uspValidation
  const isValuesExistingForSizeAttribute = checkValuesExistingForSizeAttribute()
  if (isValidSellerForSizeAttributeError && !validationObj.sizeChartCode && isValuesExistingForSizeAttribute) {
    sizeChartValidation = false
    flow1Store().mutateIsSizeChartError(true)
  }
  if (!errorSection) {
    if (!descriptionValidation) {
      errorSection = 'descriptionField'
      if (isInstoreProduct()) {
        errorSection = 'product-details'
      }
    } else if (!uspValidation) {
      errorSection = 'uspField'
      if (isInstoreProduct()) {
        errorSection = 'product-details'
      }
    } else if (!sizeChartValidation) {
      errorSection = 'size-chart-section'
    } else {
      // nthing here
    }
  }
  if (!descriptionValidation) {
    let descriptionError = ''
    if (validationObj.productData['description'].charCount > useCommonStore().getFeatureSwitchData.maximumCharactersWithoutFormattingDescription) {
      descriptionError = 'add-new-product.max-desc-characters'
    } else if (validateRestrictedKeywords(validationObj.productData['description'].value, 'description')) {
      descriptionError = 'error-messages.restricted-keyword-error'
    } else {
      descriptionError = 'error-messages.must-be-filled'
    }
    checkAndSetErrorList(vm, 'product_description', descriptionError)
  }
  if (!uspValidation) {
    let uspError = 'error-messages.restricted-keyword-error'
    if (uspLength > commonConstants.uspLength) {
      uspError = 'add-new-product.max-charachters'
    }
    checkAndSetErrorList(vm, 'key_features', uspError)
  }
}

const specificationSectionValidation = function (vm) {
  const productSpecificationValidaton =
  validationService.validateFormData(validationObj.productSpecification)
  const validatedData = JSON.parse(JSON.stringify(productSpecificationValidaton.validatedData))
  flow1Store().mutateProductSpecificationValidation(validatedData)
  if (!productSpecificationValidaton.formValidationState && !errorSection) {
    errorSection = scrollToErrorService
      .getErrorSectionById(productSpecificationValidaton.validationFailedFields, flow1Store().getProductSpecificationAttributes)
  }
  if (!productSpecificationValidaton.formValidationState) {
    for (let keys in validatedData) {
      if (!validatedData[keys].isValid) {
        checkAndSetErrorList(vm, `specifications-${validatedData[keys].labelEnglish}`, 'error-messages.must-be-filled')
      }
    }
  }
  return productSpecificationValidaton.formValidationState
}

const findPickupPointIdIsPresent = function (pickUpPoints, variant, pageName) {
  let isPPNotPresent = pickUpPoints.find(pickUpPoint => !pickUpPoint.pickupPointId) || pickUpPoints.every(pickUpPoint => pickUpPoint.deleted)
  if (pageName === 'edit' && (variant.pickupPointCodes?.length || variant.fbbPickupPointCodes?.length)) {
    const allPPCodes = new Set([...(variant.pickupPointCodes || []), ...(variant.fbbPickupPointCodes || [])])
    const deletedPP = pickUpPoints.filter(pickUpPoint => pickUpPoint.deleted)
    isPPNotPresent = allPPCodes.length === deletedPP.length
  }
  return isPPNotPresent
}

const storeFulfillmentValidation = function (pickupPointValidationState, pageName, vm) {
  if (pickupPointValidationState) {
    const variants = validationObj.productItems
    for (let i = 0; i < variants.length; i++) {
      if (((variants[i].pickupPoints && !variants[i].pickupPoints.length && !variants[i].isNextPageItem) || (!variants[i].isNextPageItem && findPickupPointIdIsPresent(variants[i].pickupPoints, variants[i], pageName))) &&
        (!Object.keys(validationObj.fbbPickupPointIds).length || validationObj.fbbPickupPointIds.isDifferentLocations)) {
        validationObj.pickupPointsValidationState.isValid = false
        if (!errorSection) {
          errorSection = 'store-fulfillment'
        }
        if (errorSection === 'store-fulfillment') {
          return errorSection
        }
        break
      }
    }
  } else {
    validationObj.pickupPointsValidationState.isValid = false
    if (!errorSection) {
      errorSection = 'store-fulfillment'
    }
  }
  if (!validationObj.pickupPointsValidationState.isValid) {
    checkAndSetErrorList(vm, 'pickup_point', 'ra_product.error_pickup_point_ticker')
  }
}

const getErrorPageNumber = function (l4Index, l4PPlength, currentPPindex) {
  const totalL5s = validationObj.productItems.length * validationObj.pickupPointIds.length
  const totalPages = totalL5s / commonConstants.l5PageSize
  const currL5Index = (l4PPlength * l4Index) - (l4PPlength - currentPPindex)
  return Math.ceil((totalPages * currL5Index) / totalL5s)
}

const setTabPageObj = function (tab, variantIndex, ppIndex, pickupPointItemslen, section) {
  return {
    currentTab: tab,
    currentPage: getErrorPageNumber(variantIndex, pickupPointItemslen, ppIndex),
    section
  }
}

const setL5PriceAndStockErrData = function (pickupPointItems, l4Index, l5Index, pageName, isNeedCorrection) {
  let tabPageObj = null
  let priceStockErrors = null
  if (pickupPointItems[l5Index].normalPrice.error) {
    tabPageObj = setTabPageObj(2, l4Index + 1, l5Index + 1, pickupPointItems.length, 'NormalPrice')
  } else if (pickupPointItems[l5Index].sellingPrice.error) {
    tabPageObj = setTabPageObj(2, l4Index + 1, l5Index + 1, pickupPointItems.length, 'SellingPrice')
  } else if (!pickupPointItems[l5Index].stock.isValid) {
    tabPageObj = setTabPageObj(1, l4Index + 1, l5Index + 1, pickupPointItems.length, 'Stock')
  } else if (commonActions.isOnlyB2bSeller() && pickupPointItems[l5Index].b2bPrice.error && !(useCommonStore().getFeatureSwitchData.enableSchedulesAtL5 && pageName === 'edit' && !isNeedCorrection)) {
    tabPageObj = setTabPageObj(3, l4Index + 1, l5Index + 1, pickupPointItems.length, 'b2bPrice')
  } else if (commonActions.isOnlyB2bSeller() && pickupPointItems[l5Index].b2bPrice.error && (useCommonStore().getFeatureSwitchData.enableSchedulesAtL5 && pageName === 'edit' && !isNeedCorrection)) {
    tabPageObj = setTabPageObj(4, l4Index + 1, l5Index + 1, pickupPointItems.length, 'b2bPrice')
  } else if ((useCommonStore().getFeatureSwitchData.enableSchedulesAtL5 && pageName === 'edit' && !isNeedCorrection) && Object.keys(pickupPointItems[l5Index].scheduleErrors || {}).length) {
    tabPageObj = setTabPageObj(3, l4Index + 1, l5Index + 1, pickupPointItems.length, 'schedule')
  } else {
    // Nothing
  }
  if (tabPageObj) {
    priceStockErrors = `price-stock`
    // priceStockErrors = `variant_pickuppoint_${l4Index}_${l5Index}`
  }
  return {tabPageObj, priceStockErrors}
}

const updatePriceValidationObj = function (startIndex, endIndex, pageName, vm) {
  const variantObj = validationObj.productItems
  const indexPos = {}
  for (let i = startIndex; i < endIndex; i++) {
    if (!variantObj[i].sellerSku.isValid) {
      if (!variantObj[i].sellerSku.value) {
        variantObj[i].sellerSku.error = 'error-messages.must-be-filled'
      } else {
        variantObj[i].sellerSku.error = 'ranch_market.seller_sku_error'
      }
    }
    for (let j = 0; j < variantObj[i].pickupPoints.length; j++) {
      if (!variantObj[i].pickupPoints[j].deleted) {
        if (commonService.getNumericPrice(variantObj[i].pickupPoints[j].normalPrice.value.toString()) < useCommonStore().getMinimumPrice) {
          variantObj[i].pickupPoints[j].normalPrice.error = 'wholesale-section.min-price-error'
        }
        if (commonService.getNumericPrice(variantObj[i].pickupPoints[j].sellingPrice.value.toString()) < useCommonStore().getMinimumPrice) {
          variantObj[i].pickupPoints[j].sellingPrice.error = 'wholesale-section.min-price-error'
        }
        if (commonActions.isOnlyB2bSeller() && (commonService.getNumericPrice(variantObj[i].pickupPoints[j].b2bPrice.value?.toString()) < useCommonStore().getMinimumPrice)) {
          variantObj[i].pickupPoints[j].b2bPrice.error = 'wholesale-section.min-price-error'
        }
        if (useCommonStore().getFeatureSwitchData.enableSchedulesAtL5 && pageName === 'edit') {
          checkScheduleData(i, j)
        }
        if (variantObj[i].pickupPoints[j].normalPrice?.error) {
          checkAndSetErrorList(vm, 'normal_price', variantObj[i].pickupPoints[j].normalPrice.error)
        }
        if (variantObj[i].pickupPoints[j].sellingPrice?.error) {
          checkAndSetErrorList(vm, 'selling_price', variantObj[i].pickupPoints[j].sellingPrice.error)
        }
        if (variantObj[i].pickupPoints[j].b2bPrice?.error) {
          checkAndSetErrorList(vm, 'b2b_price', variantObj[i].pickupPoints[j].b2bPrice.error)
        }
      }
    }
    checkEanUpc(indexPos, i, vm)
  }
}

const checkAndSetErrorList = function (vm, fieldName, errorMessage) {
  const currentLocale = vm.$i18n?.locale || 'id'
  if (vm.$i18n) {
    vm.$i18n.locale = 'id'
  }
  if (!errorList.some(a => a.fieldName === fieldName)) {
    errorList.push({ fieldName, errorMessage: vm.$t(errorMessage) })
  }
  if (vm.$i18n && currentLocale !== undefined) {
    vm.$i18n.locale = currentLocale
  }
}

const parseDate = function(dateString, time, locale) {
  if (!dateString) {
    return new Date()
  }
  const monthNames = {
    'en-US': ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    'id-ID': ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
  }

  const parts = dateString.split(' ')
  const month = monthNames[locale].indexOf(parts[1]) + 1
  let newTime = time
  if (newTime.includes('.')) {
    newTime = newTime.replace('.', ':')
  }
  return new Date(`${parts[2]} ${month} ${parts[0]} ${newTime}`)
}

const checkScheduleData = function(variantIndex, ppIndex) {
  const ppData = validationObj.productItems[variantIndex].pickupPoints[ppIndex]
  ppData.scheduleErrors = {}
  const buyableValues = Object.values((({startDate,endDate,startTime,endTime}) => ({startDate,endDate,startTime,endTime}))(ppData.buyableSchedule || {}))
  if (buyableValues.filter(v => v).length>0 && buyableValues.length !== buyableValues.filter(v => v).length) {
    if (!ppData.buyableSchedule.startDate) {
      ppData.scheduleErrors.buyableStartDate = 'product-detail.empty-error'
    }
    if (!ppData.buyableSchedule.endDate) {
      ppData.scheduleErrors.buyableEndDate = 'product-detail.empty-error'
    }
    if (!ppData.buyableSchedule.startTime) {
      ppData.scheduleErrors.buyableStartTime = 'product-detail.empty-error'
    }
    if (!ppData.buyableSchedule.endTime) {
      ppData.scheduleErrors.buyableEndTime = 'product-detail.empty-error'
    }
  } else if (buyableValues.filter(v => v).length>0) {
    const bs = parseDate(ppData.buyableSchedule.startDate, ppData.buyableSchedule.startTime, 'id-ID')
    const be = parseDate(ppData.buyableSchedule.endDate, ppData.buyableSchedule.endTime, 'id-ID')
    ppData.buyableSchedule.startDateTime = new Date(bs).getTime()
    ppData.buyableSchedule.endDateTime = new Date(be).getTime()
    if (ppData.buyableSchedule.startDateTime >= ppData.buyableSchedule.endDateTime) {
      ppData.scheduleErrors.buyableEndDate = 'product-detail.schedule-error'
      ppData.scheduleErrors.buyableEndTime = 'product-detail.schedule-error'
    }
  }
  const discoverableValues = Object.values((({startDate,endDate,startTime,endTime}) => ({startDate,endDate,startTime,endTime}))(ppData.discoverableSchedule || {}))
  if (discoverableValues.filter(v => v).length>0 && discoverableValues.length !== discoverableValues.filter(v => v).length) {
    if (!ppData.discoverableSchedule.startDate) {
      ppData.scheduleErrors.discoverableStartDate = 'product-detail.empty-error'
    }
    if (!ppData.discoverableSchedule.endDate) {
      ppData.scheduleErrors.discoverableEndDate = 'product-detail.empty-error'
    }
    if (!ppData.discoverableSchedule.startTime) {
      ppData.scheduleErrors.discoverableStartTime = 'product-detail.empty-error'
    }
    if (!ppData.discoverableSchedule.endTime) {
      ppData.scheduleErrors.discoverableEndTime = 'product-detail.empty-error'
    }
  } else if (discoverableValues.filter(v => v).length>0) {
    const ds = parseDate(ppData.discoverableSchedule.startDate, ppData.discoverableSchedule.startTime, 'id-ID')
    const de = parseDate(ppData.discoverableSchedule.endDate, ppData.discoverableSchedule.endTime, 'id-ID')
    ppData.discoverableSchedule.startDateTime = new Date(ds).getTime()
    ppData.discoverableSchedule.endDateTime = new Date(de).getTime()
    if (ppData.discoverableSchedule.startDateTime >= ppData.discoverableSchedule.endDateTime) {
      ppData.scheduleErrors.discoverableEndDate = 'product-detail.schedule-error'
      ppData.scheduleErrors.discoverableEndTime = 'product-detail.schedule-error'
    }
  }
}

const checkEanUpc = function (indexPos, i, vm) {
  const upcCodeObj = validationObj.productItems[i].upcCode
  const valueLengthArray = commonActions.getEanUpcAllowedCharactersLimit()
   const eanUpcCode = 'EAN/UPC code'
  if (valueLengthArray.includes(upcCodeObj.value.length) && /^(\s*|\d+)$/.test(upcCodeObj.value)) {
    upcCodeObj.isValid = true
    if (upcCodeObj.value.length === 0) {
      upcCodeObj.isReused = false
    } else {
      if (upcCodeObj.value in indexPos) {
        checkAndSetErrorList(vm, eanUpcCode, 'add-new-product.reused')
        upcCodeObj.isReused = true
      } else {
        indexPos[upcCodeObj.value] = i
        upcCodeObj.isReused = false
      }
    }
  } else {
    checkAndSetErrorList(vm, eanUpcCode, 'add-new-product.criteria')
    upcCodeObj.isValid = false
    upcCodeObj.isReused = false
  }
}

const setPriceStockErrors = function (callType) {
  if (callType === 'section') {
    return ''
  } else {
    return errorSection
  }
}

const getPageChangeOrSubmitErrorData = function (callType, priceStockErrors, tabPageObj, variantCallBack) {
  if (callType === 'section') {
    return tabPageObj
  } else {
    variantCallBack(tabPageObj)
    errorSection = priceStockErrors
    return null
  }
}

const getVariantEndIndex = function (variantObj, endIndex) {
  return (endIndex > variantObj.length) ? variantObj.length : endIndex
}

const bundleRecipeValidation = function (pageName, vm) {
  if (validationObj.bundleProduct) {
    if (pageName === 'edit') {
      const bundles = validationObj.bundleRecipe || []
      validationObj.bundleRecipeError = !bundles.some(bundle => bundle.bundleRecipe?.length)
      if (validationObj.bundleRecipeError && !validationObj.productItems.every(item => item.newlyAddedItem)) {
        setBundleRecipeError()
      }
      for (let i = 0; i < bundles.length; i++) {
        const recipes = bundles[i].bundleRecipe
        if (bundles[i].editRecipeError) {
          setBundleRecipeError()
        }
        for (let j = 0; j < recipes.length; j++) {
          if (isNaN(recipes[j].quantity) || recipes[j].quantity == 0) {
            setBundleRecipeError()
            recipes[j]['quantityErrorPresent'] = true
          }
        }
      }
    } else {
      const variantObj = validationObj.productItems
      validationObj.bundleRecipeError = !variantObj.some(variant => variant.bundleRecipe?.length)
      if (validationObj.bundleRecipeError) {
        setBundleRecipeError('bundle_product.add_bundle_error', vm)
      }
      for (let i = 0; i < variantObj.length; i++) {
        const recipes = variantObj[i].bundleRecipe || []
        for (let j = 0; j < recipes.length; j++) {
          if (isNaN(recipes[j].quantity) || recipes[j].quantity == 0) {
            setBundleRecipeError('product_assembly.minimum_quota_error', vm)
            recipes[j]['quantityErrorPresent'] = true
          }
        }
      }
    }
  }
}

const setBundleRecipeError = function (errorMessage, vm) {
  if (errorMessage) {
    checkAndSetErrorList(vm, 'bundle_receipe', errorMessage)
  }
  if (!errorSection) {
    errorSection = 'bundle-recipe-section'
  }
}

const priceStockSectionValidations = function (startIndex, endIndex, callType, variantCallBack, pageName, isNeedCorrection, vm, isValidSellerForSizeAttributeError) {
  const variantObj = validationObj.productItems
  const sizeAttributeError = commonService.showSizeAttributeError(flow1Store().getSelectedAttrValues)
  if (isValidSellerForSizeAttributeError && sizeAttributeError) {
    errorSection = 'price-stock'
    flow1Store().mutateIsSizeAttributeError(true)
    return
  }
  if (commonActions.isRanchMarketEnabled()) {
    variantObj.forEach((variant, index) => {
      if (index >= startIndex && index < endIndex && !variant.sellerSku.value && (pageName !== 'edit' || (pageName === 'edit' && variant.newlyAddedItem))) {
        variant.sellerSku.isValid = false
        variant.sellerSku.error = 'error-messages.must-be-filled'
      }
    })
  }
  if ((!variantObj.length && !errorSection) || flow2Store().getSizeTypeNotSelectedError) {
    errorSection = 'price-stock'
    return
  }
  let tabPageObj = null
  let priceStockErrors = setPriceStockErrors(callType)
  const endVariantIndex = getVariantEndIndex(variantObj, endIndex)
  updatePriceValidationObj(startIndex, endVariantIndex, pageName, vm)

  for (let i = startIndex; i < endVariantIndex; i++) {
    if (priceStockErrors) {
      break
    }
    let errData = null
    tabPageObj = null
    const pickupPointItems = variantObj[i].pickupPoints
    for (let j = 0; j < pickupPointItems.length; j++) {
      if (!priceStockErrors) {
        errData = setL5PriceAndStockErrData(pickupPointItems, i, j, pageName, isNeedCorrection)
        tabPageObj = errData.tabPageObj
        priceStockErrors = errData.priceStockErrors
      } else {
        break
      }
    }
    if (!priceStockErrors && (!(variantObj[i].upcCode.isValid) || (variantObj[i].upcCode.isReused))) {
      if (commonActions.isOnlyB2bSeller() && !(useCommonStore().getFeatureSwitchData.enableSchedulesAtL5 && pageName === 'edit' && !isNeedCorrection)) {
        tabPageObj = setTabPageObj(4, i + 1, 1, pickupPointItems.length, 'Ean-Upc')
      } else if (commonActions.isOnlyB2bSeller() && (useCommonStore().getFeatureSwitchData.enableSchedulesAtL5 && pageName === 'edit' && !isNeedCorrection)) {
        tabPageObj = setTabPageObj(5, i + 1, 1, pickupPointItems.length, 'Ean-Upc')
      } else if (!(useCommonStore().getFeatureSwitchData.enableSchedulesAtL5 && pageName === 'edit' && !isNeedCorrection)) {
        tabPageObj = setTabPageObj(3, i + 1, 1, pickupPointItems.length, 'Ean-Upc')
      } else if ((useCommonStore().getFeatureSwitchData.enableSchedulesAtL5 && pageName === 'edit' && !isNeedCorrection)) {
        tabPageObj = setTabPageObj(4, i + 1, 1, pickupPointItems.length, 'Ean-Upc')
      }
      priceStockErrors = `variant_${i}`
    }
    if (!priceStockErrors && variantObj.some(variant => !variant.sellerSku.isValid)) {
      tabPageObj = setTabPageObj(1, i + 1, 1, pickupPointItems.length, 'SellerSku')
      priceStockErrors = `variant_${i}`
    }
    const wholesaleValidator = flow1Store().getWholesaleErrorArr.includes(true)
    if (!priceStockErrors && wholesaleValidator) {
      flow1Store().mutateOpenWholesaleSection(true)
      const errIndex = flow1Store().getWholesaleErrorArr.indexOf(true)
      tabPageObj = setTabPageObj(2, i + 1, 1, pickupPointItems.length, 'Wholesale')
      priceStockErrors = `wholesale-section-${errIndex}`
    }
  }
  return getPageChangeOrSubmitErrorData(callType, priceStockErrors, tabPageObj, variantCallBack)
}

const distributionSectionValidation = function () {
  if (!distributionObj.distributionData.distributionProductName.value) {
    distributionObj.distributionData.distributionProductName.isValid = false
  }
  if (!distributionObj.distributionData.distributionCategory.value) {
    distributionObj.distributionData.distributionCategory.isValid = false
  }
  for (let key in distributionObj.distributionData.distributionItemMap) {
    if (!distributionObj.distributionData.distributionItemMap[key].dimensionsAndUOMRequest.length) {
      distributionObj.distributionData.distributionItemMap[key].isDimensionsAndUOMRequestExist = false
    }
  }
  const minOneUomPerRow = Object.values(distributionObj.distributionData.distributionItemMap).some(item => !item.isDimensionsAndUOMRequestExist)
  if (!distributionObj.distributionData.distributionCategory.isValid || !distributionObj.distributionData.distributionProductName.isValid || minOneUomPerRow) {
    errorSection = 'distribution-section'
  }
  return errorSection
}

const dimensionSectionValidations = function (pageName, vm) {
  const shippingValidation = validationService.validateFormData(validationObj.shipping)
  let preOrderValidation = preOrderValidations()
  let productDimension = {
    formValidationState: true
  }
  if (!validationObj.shipping.productType.value) {
    validationObj.shipping.productType.isValid = false
  }

  if (commonActions.isSellerBopisIneligible() && pageName === 'edit' && validationObj.shipping.productType.value === 3) {
    productDimension.formValidationState = false
    validationObj.shipping.productType.isValid = false
  }
  return validateDimensionKeys(vm, productDimension, shippingValidation, preOrderValidation)
}

const validateDimensionKeys = function (vm, productDimension, shippingValidation, preOrderValidation) {
  if (validationObj.shipping.productType.isValid && validationObj.shipping.productType.value !== 3) {
    productDimension = validationService.validateFormData(validationObj.productDimension)
    if (productDimension.formValidationState) {
      for (const key in validationObj.productDimension) {
        if (checkIsValidDimensionLimit(key)) {
          validationObj.productDimension[key].isValid = false
          productDimension.formValidationState = false
        }
      }
    } else if (isInstoreProduct()) {
      const dimensionValues = Object.values(validationObj.productDimension)
      const firstValue = dimensionValues[0]?.isValid
      const isAllItemsFilled = dimensionValues.every(dimension => dimension.isValid === firstValue)
      // isAllItemsFilled say if all items are filled or all items are empty, if partial filled then return false
      // if all empty then we will remove error for instore product
      if (isAllItemsFilled) {
        for (const key in validationObj.productDimension) {
          validationObj.productDimension[key].isValid = true
        }
      }
      productDimension.formValidationState = isAllItemsFilled
    }
  }
  if (!errorSection) {
    errorSection = setDimensionError(shippingValidation, productDimension, preOrderValidation)
  }
  setTrackerErrorsForShipping(vm, productDimension, validationObj.preOrderSection)
  return errorSection
}


const setTrackerErrorsForShipping = function (vm, productDimension, preorder) {
  setDimensionTrackers(vm, productDimension)
  setPreOrderTracker(vm, preorder)
}

function setDimensionTrackers(vm, productDimension) {
  const objectKeys = Object.keys(productDimension.validatedData || {})
  for (let key of objectKeys) {
    const dimension = productDimension.validatedData[key]
    if (!dimension.isValid && !dimension.value) {
      checkAndSetErrorList(vm, dimension.name, 'error-messages.must-be-filled')
    }
    if (checkUpperLimit(dimension.name, dimension.value)) {
      checkAndSetErrorList(vm, dimension.name, 'error-messages.dimension-upper-limit')
    }
  }
}

const setPreOrderTracker = function (vm, preorder) {
  if (preorder.isPreOrder) {
    if (!preorder.value) {
      checkAndSetErrorList(vm, 'pre_order', 'error-messages.must-be-filled')
    } else if (!preorder.preOrderType) {
      checkAndSetErrorList(vm, 'pre_order', 'error-messages.must-be-filled')
    } else if (!validationObj.preOrderSection.isInRange) {
      const errorKey = preorder.preOrderType === 'WEEK'
        ? 'add-new-product.weeks-limit-error'
        : 'add-new-product.days-limit-error'
      checkAndSetErrorList(vm, 'pre_order', errorKey)
    }
  }
}

const checkUpperLimit = function (name, value) {
  return name !== 'shippingWeight' && value > (name !== 'weight' ? commonConstants.dimensionUpperLimit : commonConstants.weightUpperLimt)
}

const checkIsValidDimensionLimit = function (key) {
  return key !== 'shippingWeight' && validationObj.productDimension[key].value > (key !== 'weight' ? commonConstants.dimensionUpperLimit : commonConstants.weightUpperLimt)
}

const setDimensionError = function (shippingValidation, productDimension,preOrderValidation) {
  if (!validationObj.shipping.productType.isValid && !shippingValidation.formValidationState) {
    return 'shippingSection'
  } else if (!productDimension.formValidationState) {
    return 'shipping'
  } else if (!preOrderValidation) {
    return 'preOrderSection'
  } else {
    // nothing
  }
  return ''
}

const preOrderValidations = function () {
  if (validationObj.preOrderSection.isPreOrder) {
    if (!validationObj.preOrderSection.preOrderType) {
      validationObj.preOrderSection.isSelected = false
      return false
    } else if (!validationObj.preOrderSection.value) {
      validationObj.preOrderSection.isValid = false
      return false
    } else if (!validationObj.preOrderSection.isInRange) {
      return false
    }
  }
  return true
}

const checkValidationStatus = function () {
  if (errorSection) {
    scrollToErrorSection(errorSection)
  }
}

const scrollToErrorSection = function (id) {
  const element = document.getElementById(id)
  if (element) {
    window.scrollTo(0, element.offsetTop)
  }
}

const allStepsValidationsService = {
  triggerValidations,
  storeFulfillmentValidation,
  scrollToErrorSection,
  priceStockSectionValidations,
  specificationSectionValidation,
  dimensionSectionValidations,
  validateRestrictedKeywords,
  checkScheduleData
}

export default allStepsValidationsService
