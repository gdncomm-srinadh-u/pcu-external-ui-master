// import categoryObj from '@/app-constants/category-data'
import brandObj from '@vue3/app-constants/brand-data'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import validationObj from '@vue3/app-constants/validation-object'

const catalogType = function () {
  return 'MASTER_CATALOG'
}

const subCategoryParams = function () {
  return {
    catalogType: 'MASTER_CATALOG',
    catalogId: useCommonStore().catalogData.id,
    filterType: 'ACTIVE',
    parentId: flow1Store().getSubCatId
  }
}

const topCategoryParams = function () {
  return {
    keyword: encodeURIComponent(flow1Store().getProductName),
    size: 5
  }
}

const catAttrDataParams = function () {
  return flow1Store().getSubCatId
}

const brandSuggestionsParams = function () {
  return {
    page: brandObj.page,
    size: brandObj.size,
    isSearch: brandObj.searchFlag,
    value: encodeURIComponent(brandObj.value)
  }
}

const brandListSearch = function () {
  return {
    brandName: brandObj.availableBrands.brandListSearchValue,
    markForDelete: brandObj.availableBrands.markForDelete,
    page: brandObj.availableBrands.page,
    size: brandObj.availableBrands.size
  }
}

const newBrandRequest = function () {
  const brandRequestObj = brandObj.brand
  const brandData = {
    brandName: brandObj.brand.brandName,
    brandDescription: brandObj.brand.brandDescription,
    protectedBrand: false
  }
  const formData = new FormData()
  formData.append('request', new Blob([ JSON.stringify(brandData) ], {
    type: 'application/json'
  }))
  formData.append('brandLogo', brandRequestObj.imageLogo)
  formData.append('profileBanner', brandRequestObj.profileBanner)
  return {
    brandFormData: formData
  }
}

const generateShippingWeightParams = function () {
  return {
    length: validationObj['productDimension']['length'].value,
    width: validationObj['productDimension']['width'].value,
    height: validationObj['productDimension']['height'].value,
    weight: validationObj['productDimension']['weight'].value,
    categoryCode: flow1Store().getSelectedCatCode
  }
}

const shippingWeightDimensionParams = function () {
  return {
    length: validationObj['productDimension']['length'].value,
    width: validationObj['productDimension']['width'].value,
    height: validationObj['productDimension']['height'].value,
    weight: validationObj['productDimension']['weight'].value / 1000
  }
}

const getCommonParams = function () {
  return {
    'storeId': '10001',
    'channelId': 'frontend',
    'clientId': 'external-ui',
    'requestId': new Date().getTime()
  }
}

export default {
  catalogType,
  subCategoryParams,
  topCategoryParams,
  catAttrDataParams,
  brandSuggestionsParams,
  brandListSearch,
  newBrandRequest,
  generateShippingWeightParams,
  shippingWeightDimensionParams,
  getCommonParams
}
