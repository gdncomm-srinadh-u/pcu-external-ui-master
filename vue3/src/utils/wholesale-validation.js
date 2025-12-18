import commonConstants from '@vue3/app-constants/common-constants'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'

let wholesaleValidation = {}
let wholesaleValidator
let errorMap = {}
let minDiscountArr

const checkWholesaleValidation = function (index, validator, minDiscount) {
  wholesaleValidator = validator
  minDiscountArr = minDiscount
  errorMap = commonConstants.errorMap
  for (let i = index; i < wholesaleValidator.length; i++) {
    wholesaleValidator[i].error = {}
    for (let err of errorMap) {
      wholesaleValidation[err.function](i, err)
    }
  }
}

const checkSameTiering = function (index, errorObj) {
  let flag = false
  for (let i = 0; i < index; i++) {
    if (parseFloat(wholesaleValidator[index][errorObj.column]) <= parseFloat(wholesaleValidator[i][errorObj.column])) {
      flag = true
      wholesaleValidator[index].error[errorObj.column] = errorObj.value
      break
    }
  }
  if (!flag) {
    wholesaleValidator[index].error[errorObj.column] = wholesaleValidator[index].error[errorObj.column] || ''
    // for one field multiple funct can be there. So checking if prev func gave error, then retaining that, else making it empty
  }
}

const getNumericValue = function (fieldValue) {
  let value = (fieldValue || 0).toString()
  if (value.includes(',') || value.includes('.')) {
    value = value.replace(/[,/.]/g, '')
  }
  return parseInt(value, 10)
}

const checkMinValue = function (index, errorObj) {
  if (errorObj.column === 'price') {
    errorObj.minValue = parseInt(useCommonStore().getMinimumPrice, 10)
  }
  const value = getNumericValue(wholesaleValidator[index][errorObj.column])
  if (parseInt(value, 10) < errorObj.minValue) {
    wholesaleValidator[index].error[errorObj.column] = errorObj.value
  } else {
    wholesaleValidator[index].error[errorObj.column] = wholesaleValidator[index].error[errorObj.column] || ''
  }
}

const checkMinDiscountConfig = function (index, errorObj) {
  if (minDiscountArr.length && parseFloat(wholesaleValidator[index][errorObj.column]) < parseFloat(minDiscountArr[index])) {
    wholesaleValidator[index].error[errorObj.column] = errorObj.value
  } else {
    wholesaleValidator[index].error[errorObj.column] = wholesaleValidator[index].error[errorObj.column] || ''
  }
}

const calculateWholesalePrice = function (index, validator, salePrice) {
  if (validator[index].discount > 100) {
    validator[index].discount = 100
  }
  const sellingPrice = parseFloat(salePrice)
  validator[index].price = Math.round(sellingPrice - (validator[index].discount / 100) * sellingPrice)
}

const calculateWholesaleDiscount = function (index, validator, salePrice) {
  const sellingPrice = parseFloat(salePrice)
  const wholesalePrice = getNumericValue(validator[index].price)
  if (parseInt(sellingPrice, 10) !== 0) {
    validator[index].discount = ((sellingPrice - wholesalePrice) / sellingPrice) * 100
    if (validator[index].discount < 0) {
      validator[index].discount = 0
    }
  }
}

const initializeRow = function (index, validator, sellingPrice) {
  validator[index].quantity = validator[index].quantity || 0
  if (validator[index].discount === '') {
    validator[index].discount = 0
    calculateWholesalePrice(index, validator, sellingPrice)
  }
  if (validator[index].price === '') {
    // when price field is emptied while typing
    calculateWholesalePrice(index, validator, sellingPrice)
  }
}

const setSectionError = function (validator) {
  let errorCount = 0
  let sectionError = ''
  for (let i = 0; i < validator.length; i++) {
    for (const column in validator[i].error) {
      if (validator[i].error[column] !== '') {
        sectionError = validator[i].error[column]
        errorCount++
        if (errorCount > 1) {
          break
        }
      }
    }
  }
  sectionError = (errorCount > 1) ? 'wholesale-section.multiple-error' : sectionError
  return {sectionError, count: errorCount}
}

const toggleDiscountWarning = function (discountWarning, validator, boolVal) {
  discountWarning.closed = discountWarning.closed || boolVal
  if (!discountWarning.closed) {
    discountWarning.show = false
    for (let value of validator) {
      if (value.discount >= 60) {
        discountWarning.show = true
        break
      }
    }
  }
}

const getMatchingConfigObj = function (configObj, key, field) {
  let index = 0
  let flag = false
  for (let i = 0; i < configObj.length; i++) {
    index = i - 1
    if (parseFloat(field) < parseFloat(configObj[i][key])) {
      flag = true
      break
    }
  }
  if (index === -1 && flag) {
    return false
  }
  return flag ? configObj[index] : configObj[configObj.length - 1]
}

const getMinDiscount = function (validator, sellingPrice) {
  let minDiscount = ''
  const categoryConfig = JSON.parse(JSON.stringify(flow1Store().getCategoryConfig))
  if (validator.quantity && categoryConfig) {
    const configType = categoryConfig.configurationType
    const configObj = getMatchingConfigObj(categoryConfig.wholesaleConfig, 'quantity', validator.quantity)
    if (configObj) {
      if (configType === 'PRICE_PERCENTAGE') {
        const discountObj = getMatchingConfigObj(configObj.minWholesaleDiscount, 'price', parseFloat(sellingPrice))
        minDiscount = discountObj.percentage || ''
      } else {
        minDiscount = configObj.minWholesaleDiscount[0].percentage
      }
    }
  }
  return minDiscount
}

const updateFormat = function (index, validator, boolVal) {
  validator[index].discount = (parseFloat(validator[index].discount)).toString()
  validator[index].quantity = (parseInt(validator[index].quantity, 10)).toString()
  if (!boolVal) {
    validator[index].price = (parseInt(validator[index].price, 10)).toString()
  }
}

wholesaleValidation = {
  checkWholesaleValidation,
  checkSameTiering,
  checkMinValue,
  checkMinDiscountConfig,
  getNumericValue,
  calculateWholesalePrice,
  calculateWholesaleDiscount,
  initializeRow,
  setSectionError,
  toggleDiscountWarning,
  getMinDiscount,
  updateFormat
}

export default wholesaleValidation
