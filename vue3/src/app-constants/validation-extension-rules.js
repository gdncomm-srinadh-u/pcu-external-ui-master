import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'

const isEmpty = function (anyStr) {
  if (!anyStr || !anyStr.replace(/\s/g, '').length) {
    return false
  }
  return true
}

const priceValueCheck = function (anyVal) {
  if ((anyVal >= 0 && anyVal < useCommonStore().getMinimumPrice) || anyVal === '' || !anyVal) {
    return false
  }
  return true
}

const measurementCheck = function (anyVal) {
  if (!anyVal || anyVal === '' || anyVal === '0' || anyVal === 0) {
    return false
  }
  return true
}

const shippingWeightCheck = function (anyVal) {
  if (anyVal > 50) {
    return false
  }
  return true
}

const newProductNameCheck = function (anyVal) {
  if (!anyVal || !anyVal.replace(/\s/g, '').length || anyVal.length > 150) {
    return false
  }
  return true
}

const isSelected = function (boolVal) {
  return boolVal
}

const priceCheck = function (value) {
  let val = value
  if (typeof val === 'string') {
    val = val.replace(/[,/.]/g, '')
  }
  val = parseInt(val, 10)
  if ((val >= 0 && val < useCommonStore().getMinimumPrice) || val === '' || !val) {
    return false
  }
  return true
}

const isUploaded = function (boolVal) {
  return boolVal
}

const checkEditorLength = function (numVal) {
  if (numVal === 0 || numVal > 4000 || numVal === '' || !numVal) {
    return false
  }
  return true
}

const isGreaterThanValue = function (value1, value2) {
  return !(value1 > value2)
}

const validUrl = function (url) {
  if (url) {
    let matchArray = url.match(/(?:https?:\/\/)?(?:www\.)?(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))/g)
    if (useCommonStore().getFeatureSwitchData?.allowYoutubeShorts) {
      matchArray = url.match(/(?:https?:\/\/)?(?:www\.)?(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))/g)
    }
    return matchArray?.length === 1
  }
  return true
}

const isDuplicateProductName = function (name) {
  return !(flow1Store().getOriginalProductName?.replace(/\s/g, '') === name?.replace(/\s/g, ''))
}

const isEmptyArray = function (array) {
  const allEmptyValues = array.every(element => element === "");
  if (!array.length || allEmptyValues) {
    return false
  }
  return true
}

const validationExtensionRules = {
  isEmpty,
  priceValueCheck,
  measurementCheck,
  shippingWeightCheck,
  newProductNameCheck,
  isSelected,
  priceCheck,
  isUploaded,
  checkEditorLength,
  isGreaterThanValue,
  validUrl,
  isDuplicateProductName,
  isEmptyArray
}

export default validationExtensionRules
