
const distributionData = {
  distributionProductName: {
    name: 'distributionProductName',
    validationFun: 'isEmpty',
    value: '',
    isValid: true
  },
  distributionCategory: {
    name: 'distributionCategory',
    validationFun: 'isEmpty',
    value: '',
    isValid: true
  },
  distributionItemMap: {}
}

const distributionSkeletonObj = {
  itemSku: null, // for edit
  itemName: null, // for edit
  skuCode: null, // for edit
  distributionItemInfoRequest: {
    origin: 'LOCAL',
    omniChannelSku: '',
    expiry: false
  },
  dimensionsAndUOMRequest: [],
  isDimensionsAndUOMRequestExist: true
}
const distributionListingParams = {
  size: 50,
  page: 0
}
export default{ 
  distributionData,
  distributionSkeletonObj,
  distributionListingParams
}