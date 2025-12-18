import validationExtentsionRules from '@vue3/app-constants/validation-extension-rules.js'

const validateFieldData = function (name, val, validationFun) {
  let value = val
  if ((name === 'usp' || name === 'description') && value) {
    value = value.replace(/<\/?[^>]+(>|$)/g, '')
    value = value.replace(/&nbsp;/g, ' ')
  }
  const isValid = validationExtentsionRules[validationFun](value)
  const validationState = 'isValid'
  return {isValid, validationState}
}

const validateComparisonOfTwoValues = function (name, value1, value2, validationFun) {
  const isValid = validationExtentsionRules[validationFun](value1, value2)
  const validationState = 'isValid'
  return {isValid, validationState}
}

const validateFormData = function (validationObj) {
  let formValidationState = true
  const validationFailedFields = {}
  const objectKeys = Object.keys(validationObj)
  for (let key of objectKeys) {
    if (!key.includes('eanupc')) {
      let validationData = {}
      if (key === 'url' && !validationObj[key]['isValid']) {
        validationData['isValid'] = validationObj[key]['isValid']
        validationData['validationState'] = validationObj[key]['isValid']
      } else {
        validationData = validateFieldData(validationObj[key].name,
          validationObj[key].value, validationObj[key].validationFun)
        validationObj[key][validationData['validationState']] = validationData['isValid']
      }
      if (!validationData['isValid']) {
        formValidationState = false
        validationFailedFields[key] = validationData
      }
    }
  }
  return {'validatedData': validationObj, validationFailedFields, formValidationState}
}

const validationService = {
  validateFormData,
  validateFieldData,
  validateComparisonOfTwoValues
}

export default validationService
