import { vitest, expect } from 'vitest'

import scrollToError from '@vue3/utils/scroll-to-error-section-service.js'

describe('category-attribute-service.js', () => {
  beforeEach(() => {
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('getErrorSectionByName', () => {
    let validationFailedFields = {
      'prdName': {
        'isValid': false,
        'validationState': 'isValid'
      }
    }
    let attr = ['prdNameField', 'brand']
    expect(scrollToError.getErrorSectionByName(validationFailedFields, attr)).toEqual('prdNameField')
  })

  it('getErrorSectionByName', () => {
    let validationFailedFields = {
      '12345': {
        'isValid': false,
        'validationState': 'isValid'
      }
    }
    let attr = ['prdName', 'brand']
    let dynamicAttr = [{
      'value': '12345',
      'isValid': false,
      'validationFun': 'isEmpty',
      'id': '12345'
    }]
    expect(scrollToError.getErrorSectionByName(validationFailedFields, attr, dynamicAttr)).toEqual('12345')
  })

  it('getErrorSectionByName', () => {
    let validationFailedFields = {
      '12345': {
        'isValid': false,
        'validationState': 'isValid'
      }
    }
    let attr = ['prdNameField', 'brand']
    scrollToError.getErrorSectionByName(validationFailedFields, attr)
  })

  it('getErrorSectionById', () => {
    let validationFailedFields = {
      '12345': {
        'isValid': false,
        'validationState': 'isValid'
      }
    }
    let attr = [{
      'value': '12345',
      'isValid': false,
      'validationFun': 'isEmpty',
      'id': '12345'
    }]
    expect(scrollToError.getErrorSectionById(validationFailedFields, attr)).toEqual('12345')
  })

  it('getErrorSectionById', () => {
    let validationFailedFields = {
      '54321': {
        'isValid': false,
        'validationState': 'isValid'
      }
    }
    let attr = [{
      'value': '12345',
      'isValid': false,
      'validationFun': 'isEmpty',
      'id': '12345'
    }]
    expect(scrollToError.getErrorSectionById(validationFailedFields, attr)).toEqual(undefined)
  })
})
