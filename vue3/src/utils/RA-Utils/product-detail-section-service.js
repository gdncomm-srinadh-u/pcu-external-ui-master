import validationService from '@vue3/utils/validation-service'
import allStepsValidation from '@vue3/utils/all-steps-validations-service'
import commonConstants from '@vue3/app-constants/common-constants'

const isNeedRevision = function (fieldName, isNeedCorrection, vendorNeedCorrectionData) {
  return isNeedCorrection && vendorNeedCorrectionData.vendorErrorFields.includes(fieldName)
}
const isRevised = function (fieldName, isNeedCorrection, vendorNeedCorrectionData) {
  return isNeedCorrection && vendorNeedCorrectionData.merchantModifiedFields.includes(fieldName)
}
const validateData = function (name, validator) {
  const validationData =
      validationService.validateFieldData(name, validator[name].value, validator[name].validationFun)
  if (name === 'usp') {
    if (!allStepsValidation.validateRestrictedKeywords(validator[name].value)) {
      validator[name]['isValid'] = checkUspLength(validator) <= commonConstants.uspLength
    }
  } else {
    validator[name]['isValid'] = validationData['isValid']
  }
  madeCorrectionToFields(name === 'usp' ? 'uniqueSellingPoint' : name)
}
const madeCorrectionToFields = function (field, isNeedCorrection, vendorNeedCorrectionData, vm) {
  if (isNeedCorrection && vendorNeedCorrectionData.vendorErrorFields.includes(field)) {
    vm.$emit('made-correction-to-fields', field)
  }
}
const focusUspField = function (vm, validator) {
  if (vm.$refs.usp.BliField.value === '') {
    vm.$refs.usp.BliField.value += '• '
  }
  validator.usp.value = vm.$refs.usp.BliField.value
}
const keyUpUspField = function (event, vm, validator) {
  const key = event.keyCode || event.charCode || event.which
  if (!vm.$refs.usp.BliField.value) {
    vm.$refs.usp.BliField.value += '• '
  }
  const val = event.target
  if (key === 13) {
    if (event.target.selectionStart < val.value.length && val.value[event.target.selectionStart] === '•') {
      typeInTextarea('')
    } else {
      typeInTextarea('• ')
    }
  }
  validator.usp.value = document.activeElement.value
}
const blurUspField = function (vm, validator) {
  if (vm.$refs.usp.BliField.value.charAt(0) !== '•') {
    vm.$refs.usp.BliField.value = `• ${vm.$refs.usp.BliField.value}`
  }
  if (vm.$refs.usp.BliField.value.trim() === '•') {
    vm.$refs.usp.BliField.value = ''
  }
  validator.usp.value = vm.$refs.usp.BliField.value
}
const onPasteUspField = function (evt, vm, validator) {
  let usp = evt.clipboardData.getData('text/plain')
  evt.preventDefault()
  if (usp.charAt(0) === '•') {
    usp = `\r\n${usp}\r\n`
  }
  typeInTextarea(usp)
  vm.$refs.usp.BliField.value = vm.$refs.usp.BliField.value.replace(/•+/g, '•').replace(/[ \t]{2,}/ig, ' ').replace(/•/g, '• ').replace(/[\r\n]+•/gm, '\r\n•')
  if (vm.$refs.usp.BliField.value.charAt(0) !== '•') {
    vm.$refs.usp.BliField.value = `• ${vm.$refs.usp.BliField.value}`
  }
  validator.usp.value = vm.$refs.usp.BliField.value
}
const typeInTextarea = function (newText, el = document.activeElement) {
  const [start, end] = [el.selectionStart, el.selectionEnd]
  el.setRangeText(newText, start, end, 'end')
}
const checkUspLength = function (validator) {
  const uspValue = validator.usp.value.replace(/[^\x20-\x7E]+/g, ' ').replace(/\r\n|\n|\r/gm, ' ').replace(/ +/ig, ' ').trim()
  return uspValue.length
}
export default {
  isNeedRevision,
  isRevised,
  validateData,
  madeCorrectionToFields,
  focusUspField,
  keyUpUspField,
  blurUspField,
  onPasteUspField,
  typeInTextarea,
  checkUspLength
}
