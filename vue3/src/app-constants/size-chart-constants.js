const sizeChartListingParams = {
  size: 50,
  page: 0
}
const sizeChartListingPayload = {
  sizeChartName: '',
  brandCode: '',
  sizeAttributeCode: '',
  businessPartnerCodes: []
}
const sizeAttributePayload = {
  name: '',
  attributeType: 'DEFINING_ATTRIBUTE',
  sortedBy: 'name',
  sortDirection: 'asc',
  sizeAttribute: true
}
const sizeAttributeParams = {
  page: 0,
  size: 20
}
const createEditSizeChart = {
  sizeAttribute: {
    name: 'sizeAttribute',
    validationFun: 'isEmpty',
    isValidSizeAttribute: true,
    value: ''
  },
  sizeChartName: {
    name: 'sizeChartName',
    validationFun: 'isEmpty',
    isValid: true,
    value: ''
  },
  valueType: {
    name: 'valueType',
    validationFun: 'isEmptyArray',
    isValid: true,
    value: []
  },
  dimensions: {
    name: 'dimensions',
    validationFun: 'isEmptyArray',
    isValid: true,
    value: []
  },
  unit: {
    name: 'unit',
    validationFun: 'isEmpty',
    isValidUnit: true,
    value: 'cm'
  }
}
const sizeChartRequestBody = {
  sizeChartCode: '',
  name: '',
  brand: '',
  brandCode: '',
  sizeAttributeCode: '',
  sizeAttributeName: '',
  selectedValueTypes: [],
  selectedDimensionCodes: [],
  gender: 'MALE',
  unit: 'cm',
  fitTip: '',
  businessPartnerCode: 'INTERNAL',
  sizeChartRows: []
}

export {
  sizeChartListingParams,
  sizeChartListingPayload,
  sizeAttributePayload,
  sizeAttributeParams,
  createEditSizeChart,
  sizeChartRequestBody
}