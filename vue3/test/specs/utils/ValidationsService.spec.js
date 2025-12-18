import { vitest, expect } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import validationService from '@vue3/utils/validation-service.js'

setActivePinia(createPinia())

const createOrUpdateAttr = {
  '1234': { name: '1234', validationFun: 'isEmpty', isValid: true, value: '' }
}

describe('validationService.js', () => {
  beforeEach(() => {
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('validateComparisonOfTwoValues', () => {
    validationService.validateComparisonOfTwoValues('pagination', 100, 1, 'isGreaterThanValue')
  })

  it('validateFieldData for validating field data with value', () => {
    let validationObj = {
      isValid: true,
      validationState: 'isValid'
    }
    expect(validationService.validateFieldData('1234', 'any string', 'isEmpty')).toEqual(validationObj)
  })

  it('validateFieldData for validating field data with value', () => {
    let validationObj = {
      isValid: true,
      validationState: 'isValid'
    }
    expect(validationService.validateFieldData('usp', 'any string', 'isEmpty')).toEqual(validationObj)
  })

  it('validateFieldData for validating field data with value', () => {
    let validationObj = {
      isValid: true,
      validationState: 'isValid'
    }
    expect(validationService.validateFieldData('description', 'any string', 'isEmpty')).toEqual(validationObj)
  })

  it('validateFieldData for validating field data without value', () => {
    let validationObj = {
      isValid: false,
      validationState: 'isValid'
    }
    expect(validationService.validateFieldData('1234', '', 'isEmpty')).toEqual(validationObj)
  })

  it('validateFieldData for validating field data with spaces only', () => {
    let validationObj = {
      isValid: false,
      validationState: 'isValid'
    }
    expect(validationService.validateFieldData('1234', '        ', 'isEmpty')).toEqual(validationObj)
  })
  it('validateFieldData for validating field data with value with priceValueCheck with value 10000', () => {
    let validationObj = {
      isValid: true,
      validationState: 'isValid'
    }
    expect(validationService.validateFieldData('12344', 1000, 'priceValueCheck')).toEqual(validationObj)
  })

  it('validateFieldData for validating field data with value with priceValueCheck with value 0', () => {
    let validationObj = {
      isValid: false,
      validationState: 'isValid'
    }
    expect(validationService.validateFieldData('12344', 0, 'priceValueCheck')).toEqual(validationObj)
  })
  it('validateFormData for validating form data with value', () => {
    var dataToSend = {}
    dataToSend = JSON.parse(JSON.stringify(createOrUpdateAttr))
    dataToSend['1234'].value = '1234'
    let validatedData = {
      validatedData: {
        '1234': {
          name: '1234',
          validationFun: 'isEmpty',
          isValid: true,
          value: '1234'
        }
      },
      'validationFailedFields': {},
      formValidationState: true
    }
    expect(validationService.validateFormData(dataToSend)).toEqual(validatedData)
  })

  it('validateFormData for validating form data with and without values', () => {
    var dataToSend = {}
    dataToSend = JSON.parse(JSON.stringify(createOrUpdateAttr))
    dataToSend['1234'].value = ''
    let validatedData = {
      validatedData: {
        '1234': {
          name: '1234',
          validationFun: 'isEmpty',
          isValid: false,
          value: ''
        }
      },
      'validationFailedFields': {
        '1234': {
          'isValid': false,
          'validationState': 'isValid'
        }
      },
      formValidationState: false
    }
    expect(validationService.validateFormData(dataToSend)).toEqual(validatedData)
  })

  it('validateFormData for validating form data without value', () => {
    var dataToSend = {}
    dataToSend = JSON.parse(JSON.stringify(createOrUpdateAttr))
    let validatedData = {
      validatedData: {
        '1234': {
          name: '1234',
          validationFun: 'isEmpty',
          isValid: false,
          value: ''
        }
      },
      'validationFailedFields': {
        '1234': {
          'isValid': false,
          'validationState': 'isValid'
        }
      },
      formValidationState: false
    }
    expect(validationService.validateFormData(dataToSend)).toEqual(validatedData)
  })
})
