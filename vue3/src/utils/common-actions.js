import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {flow2Store} from '@vue3/store/module/flow2-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import {searchStore} from '@vue3/store/module/search-store'
import {useUploadVideoStore} from '@vue3/store/module/upload-video-store'

import webUtils from '@global-libs/Web/WebUtils/WebUtils'

import validationObject from '@vue3/app-constants/validation-object.js'
import i18n from '@vue3/i18n'
import commonConstants from '@vue3/app-constants/common-constants.js'
import productDetailConstants from '@vue3/app-constants/product-detail-constants.js'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import formTrackerData from '@vue3/utils/form-trackers-data.js'
import promoteStoreConstants from '@vue3/app-constants/qr-code-constants.js'
import BliToast from '@blibli/blue.toast/dist/toast/blue/toast-index'
import distributionObject from '@vue3/app-constants/distribution-object.js'

const resetSweetAlert = function () {
  useCommonStore().mutateSweetAlert({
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
    linkFn: null
  })
}

const resetDialogBox = function () {
  useCommonStore().mutateDialogBox({show: false, data: {}})
}

const resetToaster = function () {

}
const showDLSToaster = function (vm, type, text, action = {}) {
  const status = type === 'danger' ? 'error' : type
  BliToast.open({
    duration: 3000,
    text,
    status,
    action
  })
}

const apiFailureDLSToaster = function (error, vm) {
  showDLSToaster(vm, 'danger', error?.body?.errorMessage)
  useCommonStore().mutateTextLoader(false)
}

const showNewToaster = function (type, text) {
  showDLSToaster(undefined, type, text)
}

const showToaster = function (type, text) {
  showDLSToaster(undefined, type, text)
}

const showSweetAlertsForStep3 = function (message) {
  const localeLangObj = i18n.global.messages.value[i18n.global.locale.value]['add-new-product']
  useCommonStore().mutateSweetAlert({
    show: true,
    type: 'error',
    title: localeLangObj['fail'],
    text: message,
    confirmBtnText: 'OK',
    confirmBtnFn: resetSweetAlert
  })
}

const formatPrice = function (value) {
  return value.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,')
}
const convertArrOfObjToMap = function (arrOfObject) {
  return arrOfObject.reduce(function (accum, currentItem) {
    accum[currentItem.name] = currentItem
    return accum
  }, {})
}

const createCopyOfObj = function (obj) {
  return JSON.parse(JSON.stringify(obj))
}

const callOnSuccess = function () {
  useCommonStore().mutateTextLoader(false)
}

const toasterOnApiFail = function () {
  useCommonStore().mutateTextLoader(false)
  showNewToaster('error', i18n.global.messages.value[i18n.global.locale.value]['product-detail']['error_message_on_api_fail'])
}
const callOnFail = function (error) {
  useCommonStore().mutateTextLoader(false)
  showToaster('error', error?.body?.errorMessage)
}

const cartesianProduct = function (arr) {
  return arr.reduce(function (a, b) {
    return a.map(function (x) {
      return b.map(function (y) {
        return x.concat(y)
      })
    }).reduce(function (a, b) {
      return a.concat(b)
    }, [])
  }, [
    []
  ])
}

const getUserDetails = function () {
  useCommonStore().getUserDetails({
    'success': callOnSuccess,
    'failure': callOnFail
  })
}

const redirectToPage = function (pageURL) {
  window.location = pageURL
}

const scrollToTop = function () {
  window.scrollTo(0, 0)
}

const setStepsValidationObj = function (step, validationObj) {
  validationObject.createOrUpdateAttr[step] = validationObj
}

const attributeConversion = function (key, item) {
  if (key === 'name') {
    if (i18n.global.locale.value === 'en' && item.nameEnglish) {
      return item.nameEnglish
    }
    return item.name
  } else {
    if (i18n.global.locale.value === 'en' && item.descriptionEnglish) {
      return item.descriptionEnglish
    }
    return item.description
  }
}

const categoryConversion = function (item) {
  if (i18n.global.locale.value === 'en' && item.nameEnglish) {
    return item.nameEnglish
  }
  return item.name
}

const decodeDescription = function (value) {
  try {
    return btoa(atob(value)) === value
  } catch (err) {
    return false
  }
}

const convertToNum = function (val) {
  if (typeof val === 'string') {
    return parseInt(val.replace(/[,/.]/g, ''), 10)
  }
  return val
}

const isColorAttrPresent = function () {
  const result = flow1Store().getProductItemAttributes.filter(item => item.name === 'Warna')
  return result.length || false
}

const restrictedKeys = function (event) {
  const restrictedKeyValues = [123, 125, 91, 93, 40, 41, 94]
  if (restrictedKeyValues.includes(event.charCode)) {
    event.preventDefault()
  }
}

const getStaticImgURL = function () {
  try {
    const pairs = document.cookie.split(';')
    const cookies = {}
    for (let i = 0; i < pairs.length; i++) {
      const pair = pairs[i].split('=')
      cookies[(pair[0] + '').trim()] = unescape(pair[1])
    }
    return JSON.parse(cookies['Static-Base-Url'])
  } catch (e) {
    return ''
  }
}

const getDeviceType = function () {
  return 'Web'
}

const getDeviceTypeForPdpView = function () {
  if (/MTAAndroid|SellerAndroid/i.test(navigator.userAgent)) {
    return 'MTA Android'
  } else if (/BlibliMobile|SellerIOS/i.test(navigator.userAgent)) {
    return 'MTA iOS'
  } else if (/Mobile|iP(hone|od|ad)|Android|BlackBerry|IEMobile|Silk/i.test(navigator.userAgent)) {
    return 'Mobileweb'
  } else {
    return 'Web'
  }
}

const getImgPath = function (locationPath, active, isThumbnail) {
  const imagePath = getStaticImgURL()
  let path = imagePath
  const sourceImgPath = isThumbnail ? '/wcsstore/Indraprastha/images/catalog/thumbnail/' : '/wcsstore/Indraprastha/images/catalog/full/'
  path = active ? path + sourceImgPath
    : `${path}/images/source/`
  return `${path}${locationPath}`
}
const getVideoAndThumbnailUrl = function (url) {
  return `${getStaticImgURL()}${url}`
}

const getDataFromCookie = function (key) {
  try {
    const pairs = document.cookie.split(';')
    const cookies = {}
    for (let i = 0; i < pairs.length; i++) {
      const pair = pairs[i].split('=')
      cookies[(pair[0] + '').trim()] = unescape(pair[1])
    }
    return cookies[key]
  } catch (e) {
    console.log(e)
    return ''
  }
}

const resetProductData = function (boolVal) {
  if (!boolVal) {
    flow1Store().mutateIsDuplicateProduct(false)
    searchStore().mutateResetSearchState(createCopyOfObj(commonConstants.searchStoreObj))
  }
  useCommonStore().mutateShowWarningAlert(true)
  useCommonStore().mutateShowPreorderQuota(false)
  flow1Store().mutateUndoOption({show: false, clicked: false})
  productListingStore().mutateNeedCorrectionReason('')
  flow1Store().mutateDocumentType('')
  flow2Store().mutateOriginalProductData(null)
  flow2Store().mutateImagesFlag(false)
  flow1Store().mutateDefiningValidationObj(null)
  flow1Store().mutateCreateNewProduct(JSON.parse(JSON.stringify(commonConstants.flow1.createNewProduct)))
  flow1Store().mutateValidationObj(JSON.parse(JSON.stringify(commonConstants.flow1.validationObj)))
  useCommonStore().mutateLogisticProducts([])
  flow1Store().mutateCategoryData({})
  productDetailStore().mutateItemSkuDetail({})
  productDetailStore().mutateProductSyncState(false)
  productDetailStore().mutateWarehouseStockPickupPoints([])
  productDetailStore().mutateWarehousePickupPointData([])
  productDetailStore().mutateDistributionSkuCodeMap({})
  useUploadVideoStore().resetSignedUrlInfo()
  flow1Store().mutateSelectedSizeChartCode('')
  flow1Store().mutateIsSizeAttributeError(false)
  flow1Store().mutateIsSizeChartError(false)
  validationObject.productInfo = JSON.parse(JSON.stringify(commonConstants.validator.productInfo))
  validationObject.salesOption = JSON.parse(JSON.stringify(commonConstants.validator.salesOption))
  validationObject.commonImages = JSON.parse(JSON.stringify(commonConstants.validator.commonImages))
  validationObject.copyProductInfo = JSON.parse(JSON.stringify(commonConstants.validator.copyProductInfo))
  validationObject.productData = JSON.parse(JSON.stringify(commonConstants.validator.productData))
  validationObject.productSpecification = JSON.parse(JSON.stringify(commonConstants.validator.productSpecification))
  validationObject.productItems = JSON.parse(JSON.stringify(commonConstants.validator.productItems))
  validationObject.productDimension = JSON.parse(JSON.stringify(commonConstants.validator.productDimension))
  validationObject.shipping = JSON.parse(JSON.stringify(commonConstants.validator.shipping))
  validationObject.nonMandatoryFieldObj = JSON.parse(JSON.stringify(commonConstants.validator.nonMandatoryFieldObj))
  validationObject.prototypeObj = JSON.parse(JSON.stringify(commonConstants.validator.prototypeObj))
  validationObject.preOrderSection = JSON.parse(JSON.stringify(commonConstants.validator.preOrderSection))
  distributionObject.distributionData = JSON.parse(JSON.stringify(commonConstants.distributionData))
}

const resetScoring = function () {
  productScoringRules.productScoringConsideredRules = {}
  productScoringRules.totalProductScore = 0
  useCommonStore().mutateProductScoringRules({})
}

const createHash = function (parameters) {
  let params = parameters
  let hash = ''
  const alphabet = 'abcdefghijklmnopqrstuvwxyz1234567890'
  const alphabetLength = alphabet.length

  do {
    hash = alphabet[params % alphabetLength] + hash
    params = parseInt(params / alphabetLength, 10)
  } while (params)

  return hash
}

const debounce = function (func, wait) {
  let timeout
  return function () {
    const context = this
    const args = arguments
    const later = function () {
      timeout = null
      func.apply(context, args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

const formateDate = function (dateVal, showTime=true) {
  let date = dateVal/1
  const monthNames = [
    'Jan', 'Feb', 'Mar',
    'Apr', 'May', 'Jun', 'Jul',
    'Aug', 'Sep', 'October',
    'Nov', 'Dec'
  ]
  date = new Date(date)
  const day = String(date.getDate()).padStart(2, '0')
  const hour = String(date.getHours()).padStart(2, '0')
  const minute = String(date.getMinutes()).padStart(2, '0')
  return showTime ? `${day} ${monthNames[date.getMonth()]} ${date.getFullYear()}, ${hour}:${minute}`
    : `${day} ${monthNames[date.getMonth()]} ${date.getFullYear()}`
}
const getStatusData = function(status) {
  switch (status) {
    case 'ACTIVE':
      return {
        color: 'green',
        prominence: ''
      }
    case 'INACTIVE':
    case 'UPCOMING':
      return {
        color: 'gray',
        prominence: 'secondary'
      }
    case 'NEED_REVISION':
    case 'NEAR_EXPIRY':
      return {
        color: 'yellow',
        prominence: status === 'NEED_REVISION' ? 'secondary' : ''
      }
    case 'EXPIRED':
    case 'REJECTED':
      return {
        color: 'red',
        prominence: status === 'EXPIRED' ? 'secondary' : ''
      }
    case 'IN_REVIEW':
      return {
        color: 'blue',
        prominence: 'secondary'
      }
    default:
      return ''
  }
}
const getDate = function (longValue, isDateFirst) {
  let date = '-'
  if (longValue) {
    const newDate = new Date(longValue)
    const day = String(newDate.getDate()).padStart(2, '0')
    const month = String(newDate.getMonth() + 1).padStart(2, '0')
    const hour = String(newDate.getHours()).padStart(2, '0')
    const minute = String(newDate.getMinutes()).padStart(2, '0')
    const second = String(newDate.getSeconds()).padStart(2, '0')
    date = isDateFirst ? `${day}/${month}` : `${month}/${day}`
    date = `${date}/${newDate.getFullYear()} ${hour}:${minute}:${second}`
  }
  return date
}

const getFormattedDate = function (longValue) {
  let date = '-'
  if (longValue) {
    const newDate = new Date(longValue)
    // date format is '18 Jul 2023'
    date = newDate.toLocaleString('default', { day: '2-digit', month: 'short', year: 'numeric' })
  }
  return date
}

const getFormattedTime = function (longValue) {
  let time = ''
  if (longValue) {
    const newDate = new Date(longValue)
    // time format is '17:47'
    time = newDate.toLocaleString('default', { hour: '2-digit', minute: '2-digit' })
  }
  return time
}

const getDateAndTime = function (longValue, isDateFirst) {
  let date = { }
  if (longValue) {
    const newDate = new Date(longValue)
    const day = String(newDate.getDate()).padStart(2, '0')
    const month = String(newDate.getMonth() + 1).padStart(2, '0')
    const hour = String(newDate.getHours()).padStart(2, '0')
    const minute = String(newDate.getMinutes()).padStart(2, '0')
    const second = String(newDate.getSeconds()).padStart(2, '0')
    date = isDateFirst ? `${day}/${month}` : `${month}/${day}`
    date = {
      date: `${date}/${newDate.getFullYear()}`,
      time: `${hour}:${minute}:${second}`
    }
  }
  return date
}
const getOnlyDateInSlashFormat = function (date) {
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return `${day}/${month}/${date.getFullYear().toString().substr(-2)}`
}
const getDateByFormatWithoutTime = function (dateData, format = 'DD-MM-YYYY') {
  // dateData can be long date or date object, format is case insensitive
  let date = '-'
  if (dateData) {
    date = format.toUpperCase()
    const newDate = new Date(dateData)
    const formatReplacer = {
      DD: String(newDate.getDate()).padStart(2, '0'),
      MM: String(newDate.getMonth() + 1).padStart(2, '0'),
      YYYY: newDate.getFullYear()
    }
    const formatMatcher = new RegExp(Object.keys(formatReplacer).join('|'), 'g')
    /* formatMatcher will have the regex ex: (DD|MM|YYYY, 'g'), using this regex
    we match the format in date variable with values taken from formatReplacer and return the date string
    Any format can be send ex: MM-DD-YYYY or MM/DD/YYYY or DD/YYYY or MM-DD ..,
    but format string should have 'DD', 'MM', 'YYYY' */
    date = date.replace(formatMatcher, function (matched) {
      return formatReplacer[matched]
    })
  }
  return date
}

const getSingleDateForCalender = function(dateValue) {
  if (!dateValue) {
    return ''
  }
  return new Date(dateValue).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  })
}

const getFormattedTimePicker = function (dateValue) {
  const startHours = new Date(dateValue).getHours()+''
  const startMinutes = new Date(dateValue).getMinutes()+''
  return `${startHours.padStart(2, '0')}:${startMinutes.padStart(2, '0')}`
}

const isAmphiUser = function() {
  return useCommonStore().isMode('STORE') && useCommonStore().isMultiMode
}

const deepCopyObjOrArray = function (value) {
  if (!value) {
    return value
  }
  const valueCopy = Array.isArray(value) ? [] : {}
  for (const k in value) {
    const key = value[k]
    valueCopy[k] = (typeof key === 'object' && k !== 'file') ? deepCopyObjOrArray(key) : key
  }

  return valueCopy
}

const formatPeriod = function (promo) {
  let date = new Date(promo.startDate)
  const startDate = date.toLocaleDateString()
  date = new Date(promo.endDate)
  const endDate = date.toLocaleDateString()
  return `${startDate} - ${endDate}`
}

const getConvertedPrice = function (price) {
  return i18n.global.locale.value === 'en' ? (parseInt(price, 10)).toLocaleString()
    : (parseInt(price, 10)).toLocaleString(['ban', 'id'])
}

const showCannotUploadProductPopUp = function () {
  const sessionData = useCommonStore().getUserDetails
  if (Object.keys(sessionData).length) {
    return ((sessionData.customFields.hasOwnProperty('onboardingStatus') &&
    sessionData.customFields.hasOwnProperty('onboardingSteps') &&
    sessionData.customFields['onboardingStatus'] === 'ONBOARD' &&
    (!sessionData.customFields['onboardingSteps'].includes('PICKUP-POINT') ||
    !sessionData.customFields['onboardingSteps'].includes('PAYMENT-AND-LEGAL'))) ||
    sessionData.customFields['postliveStatus'] === 'LEGAL_REVIEW')
  }
}

const compareName = function (nameVal1 = '', nameVal2 = '') {
  let name1 = nameVal1
  let name2 = nameVal2
  name1 = name1.replace(/\s+/g, ' ').trim()
  name2 = name2.replace(/\s+/g, ' ').trim()
  const splitName1 = name1.split(' ')
  const splitResult = name2.split(' ')
  if (splitName1.length !== splitResult.length) {
    return false
  } else if (name1 === name2) {
    return true
  } else {
    // no action
  }
  for (let i = 0; i < splitResult.length; i++) {
    const index = splitName1.indexOf(splitResult[i])
    if (index > -1) {
      splitName1.splice(index, 1)
    }
  }
  return splitName1.length === 0
}

const generateRandomUniqueId = function () {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    const r = array[0] % 16;
    const v = c === 'x' ? r : (r & 0x3 | 0x8)
    return v.toString(16)
  })
}

const generateNavigationTracker = function (requestedFlow, eventSectionCd2) {
  useCommonStore().mutateAddProductId(generateRandomUniqueId())
  formTrackerData.masterSearch(requestedFlow, 'search-bar', 'search', eventSectionCd2, [{'id': '', 'cd_2': '', 'cd_3': useCommonStore().getAddProductId}])
}

const generateCreateProductId = function () {
  useCommonStore().mutateCreateProductId(generateRandomUniqueId())
}
const uploadLocalImage = function () {
  if (navigator.userAgent.indexOf('Firefox') !== -1) {
    try {
      // intentionally throwing error here to avoid image paste.
      window.tinyMCE.restoreSelection()
    } catch (error) {
      // do nothing
    }
  } else {
    window.tinyMCE.execCommand('mceInsertContent', false, '')
  }
}
const pasteHandler = function (e) {
  let clipboardData = {}
  if (e && e.clipboardData) {
    clipboardData = e.clipboardData
  } else if (window.clipboardData) {
    clipboardData = window.clipboardData
  }
  if (e.msConvertURL) {
    const fileList = clipboardData.files
    if (fileList.length > 0) {
      for (let i = 0; i < fileList.length; i++) {
        uploadLocalImage()
      }
    }
  }
  if (clipboardData && clipboardData.items) {
    for (let i = 0; i < clipboardData.items.length; i++) {
      if (clipboardData.items[i].type.indexOf('image') !== -1) {
        uploadLocalImage()
      }
    }
  }
}
const showApiFailureToaster = function (vm, error) {
  showDLSToaster(undefined, 'error', error.body?.errorMessage)
  useCommonStore().mutateTextLoader(false)
}
const convertCurrency = function (number) {
  const languageKey = useCommonStore().getLanguageKey
  return new Intl.NumberFormat(languageKey === 'en' ? 'EN' : 'IN').format(
    number
  )
}
const generateYouTubeUrl = function (url) {
  // Check if YouTube Shorts are allowed based on feature switch
  const allowShorts = useCommonStore().getFeatureSwitchData?.allowYoutubeShorts
  // Create regex pattern based on feature switch
  let youTubeUrlRegex = /^(?:https?:\/\/)?(?:m\.|www\.)?(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))((\w|-){11})(?:\S+)?$/
  if (allowShorts) {
    // Include shorts in the regex pattern
    youTubeUrlRegex = /^(?:https?:\/\/)?(?:m\.|www\.)?(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))((\w|-){11})(?:\S+)?$/
  }
  const matchedUrl = url.match(youTubeUrlRegex)
  const baseUrl = 'https://www.youtube.com/embed/'
  if (matchedUrl && matchedUrl.length && matchedUrl.length >= 1) {
    return `${baseUrl}${matchedUrl[1]}?playlist=${matchedUrl[1]}&loop=1`
  } else {
    return null
  }
}
const emitSFSEvent = async function (vm, eventCode) {
  try {
    webUtils.getEventManager().emit('main-seller-feedback-trigger-2', {
      detail: {
        eventCodes: [eventCode],
        recurringEventCodes: ['PRODUCT_CREATE', 'PRODUCT_EDIT']
      }
    })
  } catch (e) {
    console.error('$eventManager not found ', e)
  }
}
const isContainsMultiPickupPoint = function (validator) {
  for (let i = 0; i < validator.length; i++) {
    if (validator[i].pickupPoints.length > 1) {
      return true
    }
  }
  return false
}
const checkMultiPickupEnabled = function () {
  return (useCommonStore().getFeatureSwitchData.multiPickupPointEnabled &&
    (useCommonStore().getBusinessPartner.company.cncActivated ||
    (useCommonStore().getBusinessPartner.multiDefaultAddressFlag &&
    (useCommonStore().getBusinessPartner.company.merchantType === 'CM' || useCommonStore().getBusinessPartner.company.merchantType === 'CC')))) || isMppForWHEnabled()
}
const isL5Accessible = function (pickupPointCode) {      
  if (!useCommonStore().getUserDetails?.pickupPoints.length) {
    return true
  }
  return useCommonStore().getUserDetails?.pickupPoints.some(pickupPoint => pickupPoint === pickupPointCode)    
}
const isPPAccessFeatureAndMultiPickupEnabled = function () {
  return useCommonStore().getFeatureSwitchData.userPicFeatureSwitch && checkMultiPickupEnabled()
}
const isL5Disabled = function (pickupPointCode) {
  return isPPAccessFeatureAndMultiPickupEnabled() && !isL5Accessible(pickupPointCode)
}
const isAnyPickupPointNotAccessible = function (pickupPointsList) {
  if (!useCommonStore().getUserDetails?.pickupPoints.length) {
    return false
  }
  for (let i = 0; i < pickupPointsList.length; i++) {
    if (!isL5Accessible(pickupPointsList[i])) {
      return true
    }
  }
  return false
}

const isMppForWHEnabled = function () {
  return useCommonStore().getFeatureSwitchData.mppForWhEnabled && useCommonStore().getBusinessPartner.multiDefaultAddressFlag &&
    (useCommonStore().getBusinessPartner.company.merchantType === 'TC' || useCommonStore().getBusinessPartner.company.merchantType === 'TD')
}
const isFbbSeller = function () {
  const isValidSeller = useCommonStore().getBusinessPartner.company.merchantType === 'CC'
  const isWhitelistedSeller = useCommonStore().getFeatureSwitchData.multiPickupPointEnabled &&
    (useCommonStore().getBusinessPartner.company.cncActivated || useCommonStore().getBusinessPartner.multiDefaultAddressFlag)
  return isValidSeller && isWhitelistedSeller
}
const callTrackersForAppOnPageStart = function (pageName) {
  if (getDeviceTypeForPdpView() === 'MTA Android') {
    window.SellerAndroidWebInterface.onPageStarted &&
      window.SellerAndroidWebInterface.onPageStarted(JSON.stringify({page: pageName}))
  } else if (getDeviceTypeForPdpView() === 'MTA iOS') {
    window.webkit.messageHandlers.onPageStarted &&
      window.webkit.messageHandlers.onPageStarted.postMessage(pageName)
  } else {
    // do nothing
  }
}
const callTrackersForAppOnComponentLoad = function (pageName) {
  if (getDeviceTypeForPdpView() === 'MTA Android') {
    window.SellerAndroidWebInterface.onPageFirstSectionFinished &&
      window.SellerAndroidWebInterface.onPageFirstSectionFinished(JSON.stringify({page: pageName}))
    window.SellerAndroidWebInterface.onPageFinished &&
      window.SellerAndroidWebInterface.onPageFinished(JSON.stringify({page: pageName}))
  } else if (getDeviceTypeForPdpView() === 'MTA iOS') {
    window.webkit.messageHandlers.onPageFirstSectionFinished &&
      window.webkit.messageHandlers.onPageFirstSectionFinished.postMessage(pageName)
    window.webkit.messageHandlers.onPageFinished &&
      window.webkit.messageHandlers.onPageFinished.postMessage(pageName)
  } else {
    // do nothing
  }
}
const specialCharRegex = /[`~!@#$%^&*()_+/\\,.'"|:*?<>{}[\]=;]/g
const getRegexForRestrictedKeywords = function () {
  // removing special characters from keywords
  const restrictedKeywords = useCommonStore().getKeywordValidationsList.map(item => item.keyword.replace(specialCharRegex, '')).join('|')
  return new RegExp('\\b(' + restrictedKeywords + ')\\b', 'gi')
}
const checkIfRestrcitedKeywordsPresent = function () {
  const restrictedKeywordsFound = []
  const productName = validationObject.productInfo.productName.value ? validationObject.productInfo.productName.value.toLowerCase() : ''
  const description = validationObject.productData.description.value ? validationObject.productData.description.value.replace(/<\/?[^>]+(>|$)/g, '').replace(/&nbsp;/g, ' ').toLowerCase() : ''
  const usp = validationObject.nonMandatoryFieldObj.productData.usp.value ? validationObject.nonMandatoryFieldObj.productData.usp.value.replace(/<\/?[^>]+(>|$)/g, '').replace(/&nbsp;/g, ' ').toLowerCase() : ''
  const regex = getRegexForRestrictedKeywords()
  restrictedKeywordsFound.push(...(productName.match(regex) || []), ...(description.match(regex) || []), ...(usp.match(regex) || []))
  const result = [...new Set(restrictedKeywordsFound)]
  return result.length === 1 && result[0] === '' ? [] : result
}

const checkExcelFileSize = function (fileSize, expectedFileSize) {
  return fileSize <= expectedFileSize
}

const getFilePath = function (selectedProductQrType, cncSeller) {
  const baseUrl = `${getStaticImgURL()}${promoteStoreConstants.excelTemplatesBasePath}Product_Qr_`
  if (selectedProductQrType === 'PRODUCT') {
    return `${baseUrl}${cncSeller ? 'Cnc' : 'Pure_Online'}_Seller_Product_level_Template.xlsx`
  } else if (selectedProductQrType === 'VARIANT') {
    return `${baseUrl}${cncSeller ? 'Cnc' : 'Pure_Online'}_Seller_Variant_level_Template.xlsx`
  } else if (selectedProductQrType === 'PICKUPPOINT') {
    return `${baseUrl}${cncSeller ? 'Cnc' : 'Pure_Online'}_Seller_Pickup_Point_level_Template.xlsx`
  } else {
    return `${baseUrl}Cnc_Seller_Add_To_Bag_Template.xlsx`
  }
}

const isB2bSeller = function () {
  const salesChannel = useCommonStore().getBusinessPartner.company.salesChannel || []
  const isB2b = salesChannel.includes('BLIBLI FOR BUSINESS') && salesChannel.includes('BLIBLI')
  return isB2b
}

const isInstoreSeller = function () {
  return useCommonStore().getBusinessPartner.company.offlineToOnlineFlag 
}

const isInstoreSwitchEnabled = function() {
  return useCommonStore().getFeatureSwitchData.instore2Enabled && isInstoreSeller()
}

const checkBundlingEligible = function () {
  const bundlingEnabledMerchants = useCommonStore().getFeatureSwitchData.productBundlingEligibleMerchants ? useCommonStore().getFeatureSwitchData.productBundlingEligibleMerchants.split(',') : []
  const isBundleProduct = useCommonStore().getFeatureSwitchData.productBundlingEnabled && bundlingEnabledMerchants.includes(useCommonStore().getBusinessPartner.company.merchantType)
  return isBundleProduct
}
const isOnlyB2bSeller = function () {
  const salesChannel = useCommonStore().getBusinessPartner.company?.salesChannel || []
  const isB2b = salesChannel.includes('BLIBLI FOR BUSINESS')
  return isB2b
}
const isPureB2bSeller = function () {
  const salesChannel = useCommonStore().getBusinessPartner.company?.salesChannel || []
  const isPureB2b = salesChannel.includes('BLIBLI FOR BUSINESS') && !salesChannel.includes('BLIBLI')
  return isPureB2b
}

const isMaximumProductLimitReached = function () {
  const productLimitEligibleSeller = useCommonStore().getBusinessPartner.productLimitEnabled
  const productLimitCount = (productListingStore().getPrimaryFilterCounts.all + productListingStore().getPrimaryFilterCounts.inReview + productListingStore().getPrimaryFilterCounts.needCorrection) || 0
  return productLimitEligibleSeller && (productLimitCount >= useCommonStore().getFeatureSwitchData.productLimitThreshold)
}

const isPickupPointThresholdReached = function () {
  return useCommonStore().getUserDetails.pickupPoints.length > useCommonStore().getFeatureSwitchData.userPicPickupPointCodeThreshold
}

const getB2bOptionValue = function (value) {
  if (value.b2cActivated && value.b2bActivated) {
    return 'b2b.blibli_and_bfb'
  } else if (value.b2bActivated) {
    return 'b2b.bfb'
  } else if (value.b2cActivated) {
    return 'b2b.blibli'
  } else {
    // do nothing
  }
}

const getQrTemplateImageName = function (qrData, priceStatus, generationType, extension = '.webp') {
  const { selectedSize, selectedDisplayMode, selectedPerPage } = qrData
  let displayMode = ''
  if (selectedDisplayMode) {
    displayMode = 'DARK'
  } else if (selectedDisplayMode === false) {
    displayMode = 'LIGHT'
  }

  let qrPerPage = selectedPerPage === null ? '' : selectedPerPage

  // return Image path in format: "BY46DARK1WITH_PRICEPRODUCT.webp"
  return `${selectedSize}${displayMode}${qrPerPage}${priceStatus}${generationType}${extension}`
}

const convertScientificNumberToNumber = function (x) {
  let e = 0
  if (Math.abs(x) < 1.0) {
    e = parseInt(x.toString().split('e-')[1])
    if (e) {
      x *= Math.pow(10, e - 1)
      x = '0.' + (new Array(e)).join('0') + x.toString().substring(2)
    }
  } else {
    e = parseInt(x.toString().split('+')[1])
    if (e > 20) {
      e -= 20
      x /= Math.pow(10, e)
      x += (new Array(e + 1)).join('0')
    }
  }
  return x
}
const convertDateToTimeStamp = function (dateInput) {
  const dateArray = dateInput.split(/\D/)
  const date = new Date(dateArray[2], --dateArray[1], dateArray[0])
  return date.getTime()
}

const bulkTemplateInfo = function () {
  const {en, id, version} = 
  isInstoreSwitchEnabled() ? JSON.parse(useCommonStore().getFeatureSwitchData?.bulkExcelVersioningInstoreDescription || '{}') : JSON.parse(useCommonStore().getFeatureSwitchData?.bulkExcelVersioningDescription || '{}')
  const languageKey = i18n.global.locale.value
  const description = languageKey === 'en' ? en : id
  return {description, version}
}

// case - 7
// display - 4 - 6
// buyable - 4 - 6
// current - 3 and <4 - return - online on  4
// current - 4 and <5 - return - online until 6
// current - 5 and <6 - return - online until 6
// current - 6 and <7 - return - '' 
// current - 7 and >7 - return - ''
// case - 1
// display - 6 - 7
// buyable - 4 - 5
// current - 3 and <4 - return - buyable on  4
// current - 4 and <5 - return - buyable until 5
// current - 5 and <6 - return - display on 6
// current - 6 and <7 - return - display until 7
// current - 7 and >7 - return - ''
// case - 2
// display - 5 - 7
// buyable - 4 - 6
// current - 3 and <4 - return - buyable on  4
// current - 4 and <5 - return - buyable until 5
// current - 5 and <6 - return - online until 6
// current - 6 and <7 - return - display until 7
// current - 7 and >7 - return - ''
// case - 3
// display - 5 - 6
// buyable - 4 - 7
// current - 3 and <4 - return - buyable on  4
// current - 4 and <5 - return - buyable until 5
// current - 5 and <6 - return - online until 6
// current - 6 and <7 - return - buyable until 7
// current - 7 and >7 - return - ''
// case - 8
// display - 5 - 6
// buyable - 4 - 6
// current - 3 and <4 - return - buyable on  4
// current - 4 and <5 - return - buyable until 5
// current - 5 and <6 - return - online until 6 
// current - 6 and <7 - return - ''
// current - 7 and >7 - return - ''
// case- - 4
// display - 4 - 7
// buyable - 5 - 6
// current - 3 and <4 - return - display on  4
// current - 4 and <5 - return - display until 5
// current - 5 and <6 - return - online until 6
// current - 6 and <7 - return - display until 7
// current - 7 and >7 - return - ''
// case - 5
// display - 4 - 6
// buyable - 5 - 7
// current - 3 and <4 - return - display on  4
// current - 4 and <5 - return - display until 5
// current - 5 and <6 - return - online until 6
// current - 6 and <7 - return - buyable until 7
// current - 7 and >7 - return - ''
// case - 6
// display - 4 - 5
// buyable - 6 - 7
// current - 3 and <4 - return - display on  4
// current - 4 and <5 - return - display until 5
// current - 5 and <6 - return - buyable on 6
// current - 6 and <7 - return - buyable until 7
// current - 7 and >7 - return - ''
// case - 9
// display - 4 - 6
// buyable - 5 - 6
// current - 3 and <4 - return - display on  4
// current - 4 and <5 - return - display until 5
// current - 5 and <6 - return - online until 6
// current - 6 and <7 - return - ''
// current - 7 and >7 - return - ''
// case 10
// display - '' - ''
// buyable - 5 - 6
// current - 4 and < 5 -  buyable on 5
// current - 5 and < 6 - buyable until 6
// current - 6 and < 7 - ' '
// case 11
// display - 5 - 6
// buyable - '' - ''
// current - 4 and < 5 -  display on 5
// current - 5 and < 6 - display until 6
// current - 6 and < 7 - ' '
// case 12
// display - 4 - 6
// buyable - 4 - 5
// current - 3 and <4  - online on 4
// current - 4 and <5  - online until 5
// current - 5 and <6 - display until 6
// current - 6 and <7 - ''
// case 13
// display - 4 - 5
// buyable - 4 - 6
// current - 3 and <4  - online on 4
// current - 4 and <5  - online until 5
// current - 5 and <6 - buyable until 6
// current - 6 and <7 - ''
const scheduleResultsMap = {}
const formScheduleInfo = function (buyableSchedule, discoverableSchedule) {
  let scheduleInfo = ''
  if (scheduleResultsMap[`${buyableSchedule?.startDateTime}_${buyableSchedule?.endDateTime}_${discoverableSchedule?.startDateTime}_${discoverableSchedule?.endDateTime}`]) {
    return scheduleResultsMap[`${buyableSchedule?.startDateTime}_${buyableSchedule?.endDateTime}_${discoverableSchedule?.startDateTime}_${discoverableSchedule?.endDateTime}`]
  }
  const localeLangObj = i18n.global.messages.value[i18n.global.locale.value]['product-detail']
  let currentDate = new Date().getTime()
  if (buyableSchedule?.startDateTime && discoverableSchedule?.startDateTime) {
    if (buyableSchedule.startDateTime === discoverableSchedule.startDateTime && buyableSchedule.endDateTime === discoverableSchedule.endDateTime &&
      (currentDate <= buyableSchedule.startDateTime || currentDate <= buyableSchedule.endDateTime)) {
      // case 7
      scheduleInfo = buildingScheduleInfo(localeLangObj.online, currentDate <= buyableSchedule.startDateTime ? localeLangObj.on : localeLangObj.until,
        currentDate <= buyableSchedule.startDateTime ? buyableSchedule.startDateTime : buyableSchedule.endDateTime)
    } else if (buyableSchedule.startDateTime === discoverableSchedule.startDateTime) {
      // case 12, 13
      if (currentDate <= buyableSchedule.startDateTime) {
        scheduleInfo = buildingScheduleInfo(localeLangObj.online, localeLangObj.on, buyableSchedule.startDateTime)
      } else if (currentDate <= buyableSchedule.endDateTime && currentDate <= discoverableSchedule.endDateTime) {
        scheduleInfo = buildingScheduleInfo(localeLangObj.online, localeLangObj.until,  discoverableSchedule.endDateTime < buyableSchedule.endDateTime ? discoverableSchedule.endDateTime : buyableSchedule.endDateTime)
      } else {
        scheduleInfo = buildingScheduleInfo(discoverableSchedule.endDateTime < buyableSchedule.endDateTime ? localeLangObj.buyable_schedule : localeLangObj.displayed, localeLangObj.until,  discoverableSchedule.endDateTime < buyableSchedule.endDateTime ? buyableSchedule.endDateTime : discoverableSchedule.endDateTime)
      }
    } else if (buyableSchedule.startDateTime < discoverableSchedule.startDateTime) {
      // case 1, 2, 3, 8
      scheduleInfo = bothDateCombinationScheduleInfo(localeLangObj, currentDate, buyableSchedule, discoverableSchedule)
    } else {
      // case 4, 5, 6, 9
      scheduleInfo = bothDateCombinationScheduleInfo(localeLangObj, currentDate, discoverableSchedule, buyableSchedule, true)
    }
  } else if (buyableSchedule?.startDateTime && !discoverableSchedule?.startDateTime && (currentDate <= buyableSchedule?.startDateTime || currentDate <= buyableSchedule?.endDateTime)) {
    scheduleInfo = buildingScheduleInfo(localeLangObj.buyable_schedule, currentDate < buyableSchedule.startDateTime ? localeLangObj.on : localeLangObj.until,
      currentDate < buyableSchedule.startDateTime ? buyableSchedule.startDateTime : buyableSchedule.endDateTime)
  } else if (!buyableSchedule?.startDateTime && discoverableSchedule?.startDateTime && (currentDate <= discoverableSchedule?.startDateTime || currentDate <= discoverableSchedule?.endDateTime)) {
    scheduleInfo = buildingScheduleInfo(localeLangObj.displayed, currentDate < discoverableSchedule.startDateTime ? localeLangObj.on : localeLangObj.until,
      currentDate < discoverableSchedule.startDateTime ? discoverableSchedule.startDateTime : discoverableSchedule.endDateTime)
  }
  scheduleResultsMap[`${buyableSchedule?.startDateTime}_${buyableSchedule?.endDateTime}_${discoverableSchedule?.startDateTime}_${discoverableSchedule?.endDateTime}`] = scheduleInfo
  return scheduleInfo
}
const bothDateCombinationScheduleInfo = function (localeLangObj, currentDate, buyableSchedule, discoverableSchedule, isDisplay) {
  if (currentDate <= buyableSchedule.startDateTime) {
    // case 1a, 2a, 3a, 8a - buyable on startDateTime
    return buildingScheduleInfo(isDisplay ? localeLangObj.displayed : localeLangObj.buyable_schedule, localeLangObj.on, buyableSchedule.startDateTime)
  } else if ((buyableSchedule.endDateTime > discoverableSchedule.startDateTime && currentDate <= discoverableSchedule.startDateTime) || (buyableSchedule.endDateTime < discoverableSchedule.startDateTime && currentDate <= buyableSchedule.endDateTime)) {
    // case 1b, 2b, 3b, 8b - buyable until buyable endDateTime or display startDateTime
    return buildingScheduleInfo(isDisplay ? localeLangObj.displayed : localeLangObj.buyable_schedule, localeLangObj.until, buyableSchedule.endDateTime > discoverableSchedule.startDateTime ? discoverableSchedule.startDateTime : buyableSchedule.endDateTime)
  } else if (buyableSchedule.endDateTime > discoverableSchedule.startDateTime && currentDate <=  buyableSchedule.endDateTime && currentDate <= discoverableSchedule.endDateTime) {
    // case 2c, 3c, 8c - online until buyable endDateTime or display endDateTime
    return buildingScheduleInfo(localeLangObj.online, localeLangObj.until, buyableSchedule.endDateTime <= discoverableSchedule.endDateTime ? buyableSchedule.endDateTime : discoverableSchedule.endDateTime)
  } else if (buyableSchedule.endDateTime < discoverableSchedule.startDateTime && currentDate <= discoverableSchedule.startDateTime) {
    // case 1c - display on startDateTime
    return buildingScheduleInfo(isDisplay ? localeLangObj.buyable_schedule : localeLangObj.displayed, localeLangObj.on, discoverableSchedule.startDateTime)
  } else if (buyableSchedule.endDateTime < discoverableSchedule.startDateTime) {
    // case 1d, 2d - display until endDateTime
    return buildingScheduleInfo(isDisplay ? localeLangObj.buyable_schedule : localeLangObj.displayed, localeLangObj.until, discoverableSchedule.endDateTime)
  } else {
    // case 3d - buyable until endDateTime
    return buildingScheduleInfo(isDisplay ? localeLangObj.displayed : localeLangObj.buyable_schedule, localeLangObj.until, buyableSchedule.endDateTime)
  }
}
const buildingScheduleInfo = function (status, connector, dateshow) {
  return `${status} ${i18n.global.messages.value[i18n.global.locale.value]['schedule']['for_shipping']} ${connector} ${formateDate(dateshow)}`
}

const isValidURL = function (value) {
  try {
    new URL(value);
    return true;
  } catch (_) {
    return false;
  }
}
const isSellerBopisIneligible = function () {
  return (checkMerchantEligibility(useCommonStore().getFeatureSwitchData?.bopisUnsupportedMerchantTypes) && !isAmphiUser() && (!useCommonStore().getBusinessPartner.bopisFlag || !flow1Store().getSelectedCnCategoryDetail?.bopisEligible))
}

const checkMerchantEligibility =  function (merchantTypes) {
  let unsupportedMerchantTypes = merchantTypes
  if (unsupportedMerchantTypes?.length) {
    unsupportedMerchantTypes = unsupportedMerchantTypes.split(',').map(item => item.trim())
    return unsupportedMerchantTypes.includes(useCommonStore().getBusinessPartner.company.merchantType)
  }
  return false
}

const isWarehouseSellerDeletionEligible = function () {
  const isWarehouseSeller = useCommonStore().getBusinessPartner.company?.inventoryFulfillment === 'BL'
  return isWarehouseSeller && 
    useCommonStore().getFeatureSwitchData?.validateWarehouseDeletionEligibleSellers?.length && 
    checkMerchantEligibility(useCommonStore().getFeatureSwitchData?.validateWarehouseDeletionEligibleSellers)
}

const isSellerBopisEligible = function () {
  return (checkMerchantEligibility(useCommonStore().getFeatureSwitchData?.bopisUnsupportedMerchantTypes) && isAmphiUser() && (!flow1Store().getSelectedCnCategoryDetail?.bopisEligible))
}

const copyToClipboard = function (text) {
  const listener = function (ev) {
    ev.preventDefault()
    ev.clipboardData.setData('text/plain', text)
  }

  document.addEventListener('copy', listener)
  document.execCommand('copy')
  document.removeEventListener('copy', listener)
}

const checkChannelStatus = function (config, status) {
  switch (status) {
    case 'offline':
      return !config?.buyable && !config?.display
    case 'online':
      return config?.buyable && config?.display
    case 'teaser':
      return !config?.buyable && config?.display
    case 'buyable':
      return config?.buyable && !config?.display
    default:
      return null; // or handle invalid status
  }
}

const isAnyChannelBuyableOrTeaser = function (data) {
  return checkChannelStatus(data.DEFAULT, 'buyable') || checkChannelStatus(data.CNC, 'buyable') || checkChannelStatus(data.DEFAULT, 'teaser') || checkChannelStatus(data.CNC, 'teaser')
}

const validateAndSetData = (configData) => { 
  const { teaser, buyable } = productDetailConstants.configState
  if (checkChannelStatus(configData.DEFAULT, 'offline') && checkChannelStatus(configData.CNC, 'offline')) {
    return { statusName: 'product-detail.offline', configs: configData }
  } else if (checkChannelStatus(configData.DEFAULT, 'online') || checkChannelStatus(configData.CNC, 'online')) {
    if (checkChannelStatus(configData.CNC, 'teaser') || checkChannelStatus(configData.DEFAULT, 'teaser')) {
      return { statusName: 'product-detail.teaser', configs: { DEFAULT: teaser, CNC: teaser } }
    } else if (checkChannelStatus(configData.CNC, 'buyable') || checkChannelStatus(configData.DEFAULT, 'buyable')) {
      return { statusName: 'product-detail.b2b', configs: { DEFAULT: buyable, CNC: buyable }}
    } else {
      return { statusName: 'product-detail.online', configs: configData }
    }
  } else if ((checkChannelStatus(configData.DEFAULT, 'teaser') || checkChannelStatus(configData.CNC, 'teaser'))) {
    if (checkChannelStatus(configData.CNC, 'buyable') || checkChannelStatus(configData.DEFAULT, 'buyable')) {
      return { statusName: 'product-detail.teaser', configs: { DEFAULT: teaser, CNC: teaser }}
    } else {
      return { statusName: 'product-detail.teaser', configs: configData }
    }
  } else {
      return { statusName: 'product-detail.b2b', configs: configData }
  } 
}

const getAllowedImageTypes = function () {
  return useCommonStore().getFeatureSwitchData?.validImageExtension || '.jpg, .png, .jpeg'
}

const isBasicInfoBulkUpdateEligible = function () {
  const eligibleMerchants = useCommonStore().getFeatureSwitchData.basicInfoBulkUpdateEligibleSellers?.split(',') || []
  return eligibleMerchants.includes(useCommonStore().getBusinessPartner.company.merchantType)
}

const showPreorderQuota = function (preOrderData, pageName = '') {
  return (preOrderData.isPreOrder && preOrderData.preOrderType === 'DATE' && (pageName !== 'edit'
     || (!!preOrderData.value && (new Date(preOrderData.value) > new Date()))))
}


const showPreOrderInfo = function () {
  const isSellerOmg = useCommonStore().getUserDetails.customFields?.isBlibliOMG
  const isCmSeller = useCommonStore().getBusinessPartner.company?.merchantType === 'CM'
  return useCommonStore().getFeatureSwitchData.preOrderSwitch && isSellerOmg && isCmSeller
}

const checkAccessiblityBasedOnPageName = function (pageName, accessCode) {
  return pageName !== 'edit' || (pageName === 'edit' &&  useCommonStore().getUserDetails.accessibilities.some(item =>
    item.code === accessCode && item.privilege === 'WRITE')) 
}
const isSellerHavingPenalty = function () {
  return useCommonStore().getFeatureSwitchData?.sellerPenaltyEnabledPhase1 && useCommonStore().getBusinessPartner.productConsequenceLimitation
}
const isSellerHavingPenaltyPhase2 = function () {
  return useCommonStore().getFeatureSwitchData?.sellerPenaltyEnabledPhase2 && useCommonStore().getBusinessPartner.productConsequenceLimitation
}
const navigateToPenaltyPage = function () {
  const url = useCommonStore().getSellerPenaltyData.tickerAction?.url
  if (url) {
    window.open(url, '_blank')
  }
}
const getStockValue = function (itemData, isPDPEdit) {
  let stockValue = 0
  if (!isPDPEdit) {
    stockValue = itemData.availableStockLevel2
    if (itemData.webSyncStock) {
      stockValue = itemData.availableStockLevel1
    }
  } else {
    stockValue = itemData.stock.value
    if (itemData.webSyncStock) {
      stockValue = itemData.warehouseStock
    }
  }
  return {stockValue, stockKey: itemData.webSyncStock ? 'availableStockLevel1' : 'availableStockLevel2'}
}
const isPenaltySellerIncreasingStock = function (itemData, originalItemData, isPDPEdit) {
  if (isSellerHavingPenaltyPhase2()) {
    const {stockValue, stockKey} = getStockValue(itemData, isPDPEdit)
    return stockValue > originalItemData[stockKey]
  }
  return false
}
const resetStock = function (itemData, originalItemData) {
  if (itemData.webSyncStock) {
    itemData.availableStockLevel1 = originalItemData.availableStockLevel1
  } else {
    itemData.availableStockLevel2 = originalItemData.availableStockLevel2
  }
}

const isRanchMarketEnabled = function () {
  return !!(useCommonStore().getFeatureSwitchData?.ranchMarketEnabled && isAmphiUser() && useCommonStore().getBusinessPartner?.distributionSeller)
}

const isDistributionPPSelected = function () {
  return isRanchMarketEnabled() && validationObject.pickupPointIds.some(obj => obj.distribution)
}
const isDistributionL5 = function (pageName, isDistribution) {
  // only when switch is on, distribution can be true
  return !isAmphiUser() && pageName === 'edit' && isDistribution
}

const isDistributionL5ForAmphiUser = function (isDistribution) {
  return isAmphiUser() && isDistribution
}
const getLoggedInSellerType = function () {
  // Logic to get what is the logged in seller type
  const sellerType = []
  if (isB2bSeller()) {
    sellerType.push('BFB')
  }
  if (useCommonStore().getBusinessPartner.company.cncActivated) {
    sellerType.push('CNC')
  }
  
  if (isInstoreSwitchEnabled()) {
    sellerType.push('INSTORE')
  }
  return sellerType
}

const getEanUpcAllowedCharactersLimit = function () {
  const eanUpcAllowedCharacterString = useCommonStore().getFeatureSwitchData?.eanUpcAllowedCharactersLimit || commonConstants.eanUpcAllowedCharactersLimit
  if (Array.isArray(eanUpcAllowedCharacterString)) {
    return eanUpcAllowedCharacterString
  }
  if (typeof eanUpcAllowedCharacterString === 'string') {
    return eanUpcAllowedCharacterString.split(',').map(val => Number(val.trim()))
  }
  return [0,5,8,12,13,14,15]
}

const getEanUpcAllowedCharactersLimitInfoMsg = function () {
  const localeLangObj = i18n.global.messages.value[i18n.global.locale.value]['add-new-product']
  const filteredArray = getEanUpcAllowedCharactersLimit().filter(char => char !== 0)
  if (filteredArray.length === 1) return filteredArray[0].toString()
  if (filteredArray.length === 2) return `${filteredArray[0]}, ${localeLangObj.and} ${filteredArray[1]}`
  const lastValue = filteredArray[filteredArray.length - 1]
  const otherValues = filteredArray.slice(0, -1).join(', ')
  return `${otherValues}, ${localeLangObj.and} ${lastValue}`
}

const isOtherMarketPlaceUploadEnabled = function () {
  return useCommonStore().getFeatureSwitchData.externalBulkOtherMarketPlaceUploadEnabled && useCommonStore().getUserAccessibilities?.get('STORE_PRODUCT_MASS-UPLOAD') === 'WRITE'
}

const commonActions = {
  resetSweetAlert,
  resetToaster,
  showToaster,
  convertArrOfObjToMap,
  createCopyOfObj,
  callOnFail,
  callOnSuccess,
  getImgPath,
  cartesianProduct,
  formatPrice,
  getUserDetails,
  redirectToPage,
  scrollToTop,
  setStepsValidationObj,
  attributeConversion,
  decodeDescription,
  categoryConversion,
  convertToNum,
  restrictedKeys,
  isColorAttrPresent,
  showSweetAlertsForStep3,
  resetProductData,
  getStaticImgURL,
  createHash,
  debounce,
  formateDate,
  getStatusData,
  toasterOnApiFail,
  deepCopyObjOrArray,
  showNewToaster,
  formatPeriod,
  getDataFromCookie,
  getConvertedPrice,
  showCannotUploadProductPopUp,
  resetDialogBox,
  resetScoring,
  compareName,
  generateRandomUniqueId,
  generateNavigationTracker,
  generateCreateProductId,
  getDate,
  getFormattedDate,
  getFormattedTime,
  getDateAndTime,
  pasteHandler,
  uploadLocalImage,
  convertCurrency,
  showApiFailureToaster,
  getDateByFormatWithoutTime,
  getSingleDateForCalender,
  getFormattedTimePicker,
  isAmphiUser,
  apiFailureDLSToaster,
  showDLSToaster,
  getDeviceType,
  generateYouTubeUrl,
  checkMultiPickupEnabled,
  isL5Accessible,
  isPPAccessFeatureAndMultiPickupEnabled,
  isL5Disabled,
  isMppForWHEnabled,
  isFbbSeller,
  emitSFSEvent,
  isContainsMultiPickupPoint,
  getDeviceTypeForPdpView,
  callTrackersForAppOnPageStart,
  callTrackersForAppOnComponentLoad,
  checkIfRestrcitedKeywordsPresent,
  getRegexForRestrictedKeywords,
  checkExcelFileSize,
  getFilePath,
  isB2bSeller,
  checkBundlingEligible,
  isInstoreSeller,
  isInstoreSwitchEnabled,
  getB2bOptionValue,
  isOnlyB2bSeller,
  isPureB2bSeller,
  getQrTemplateImageName,
  convertScientificNumberToNumber,
  specialCharRegex,
  convertDateToTimeStamp,
  isMaximumProductLimitReached,
  bulkTemplateInfo,
  formScheduleInfo,
  bothDateCombinationScheduleInfo,
  isPickupPointThresholdReached,
  getOnlyDateInSlashFormat,
  isAnyPickupPointNotAccessible,
  isValidURL,
  isSellerBopisIneligible,
  isSellerBopisEligible,
  copyToClipboard,
  checkChannelStatus,
  isAnyChannelBuyableOrTeaser,
  checkMerchantEligibility,
  isWarehouseSellerDeletionEligible,
  validateAndSetData,
  getAllowedImageTypes,
  getVideoAndThumbnailUrl,
  isBasicInfoBulkUpdateEligible,
  checkAccessiblityBasedOnPageName,
  isSellerHavingPenalty,
  navigateToPenaltyPage,
  showPreorderQuota,
  showPreOrderInfo,
  isRanchMarketEnabled,
  isDistributionPPSelected,
  isDistributionL5,
  isPenaltySellerIncreasingStock,
  isSellerHavingPenaltyPhase2,
  resetStock,
  isDistributionL5ForAmphiUser,
  getLoggedInSellerType,
  getEanUpcAllowedCharactersLimit,
  getEanUpcAllowedCharactersLimitInfoMsg,
  isOtherMarketPlaceUploadEnabled
}

export default commonActions
