const flow1ValidationRequest = {
  'step1': {
    'name': {
      'name': 'name',
      'value': '',
      'validationFun': 'newProductNameCheck',
      'isValid': true
    },
    'brand': {
      'name': 'brand',
      'value': '',
      'validationFun': 'isEmpty',
      'isValid': true
    },
    'category': {
      'name': 'category',
      'value': '',
      'validationFun': 'isEmpty',
      'isValid': true
    },
    'description': {
      'name': 'description',
      'value': '',
      'validationFun': 'checkEditorLength',
      'isValid': true
    },
    'uniqueSellingPoint': {
      'name': 'uniqueSellingPoint',
      'value': '',
      'validationFun': 'checkEditorLength',
      'isValid': true
    }
  }
}

const getStep1Validation = function () {
  return flow1ValidationRequest
}

const setStep1Validation = function (values) {
  flow1ValidationRequest['step1'] = values
}

const flow1ValidationObj = {
  getStep1Validation,
  setStep1Validation
}

export default flow1ValidationObj
