import commonActions from '@vue3/utils/common-actions.js'
import formTrackerData from '@vue3/utils/form-trackers-data.js'

import {searchStore} from '@vue3/store/module/search-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow2Store} from '@vue3/store/module/flow2-store'

let categoryCodesArr = []
let categoryNamesArr = []

const selectedCategoryCodes = function (catData, isOnload) {
  const createKey = 'categoryCode'
  const catCopyData = catData
  if (catCopyData.childCategories.length) {
    for (let i = 0; i < catCopyData.childCategories.length; i++) {
      if (catCopyData.childCategories[i]['selected'] || isOnload) {
        categoryCodesArr.push(catCopyData.childCategories[i][createKey])
        categoryNamesArr.push(catCopyData.childCategories[i]['name'])
      }
      selectedCategoryCodes(catCopyData.childCategories[i], isOnload)
    }
  } else if (catCopyData['selected'] || isOnload) {
    categoryCodesArr.push(catCopyData[createKey])
    categoryNamesArr.push(catCopyData['name'])
  } else {
    // no action
  }
  categoryCodesArr = [...new Set(categoryCodesArr)]
  categoryNamesArr = [...new Set(categoryNamesArr)]
}

const getAllCategoryCodes = function (categoryList, isOnload) {
  Object.keys(categoryList).forEach(itemKey =>
    selectedCategoryCodes(categoryList[itemKey], isOnload)
  )
}

const setProductListLoader = function (boolVal) {
  searchStore().mutateIsProductListingLoading(boolVal)
}

const checkIsUpcCodeOrNot = function (searchKeyword) {
  const validUpcLength = [5, 8, 12, 13]
  return ((!isNaN(Number(searchKeyword))) && validUpcLength.includes(searchKeyword.length))
}

const callOnSuccess = function () {
  const isUpcCode = checkIsUpcCodeOrNot(searchStore().selectedFilters.keyword.trim())
  formTrackerData.masterSearch('load-of-search-result-page', 'search-result-load', 'search',
    null, [{'id': searchStore().searchedProductList.pageMetaData.totalItems,
      'cd_1': '',
      'cd_2': isUpcCode,
      'cd_3': useCommonStore().getAddProductId}])
  setProductListLoader(false)
}

const callOnFail = function (error) {
  setProductListLoader(false)
  commonActions.showToaster('error', error.body?.errorMessage)
}

const getProductListByCategory = function (searchKeyword, category, categoryList, pageMetaData, isOnload = true, isSelected = false) {
  categoryCodesArr = []
  categoryNamesArr = []
  setProductListLoader(true)
  category ? selectedCategoryCodes(categoryList[category]) : getAllCategoryCodes(categoryList, isOnload)
  if (categoryCodesArr.length === 0) {
    getAllCategoryCodes(categoryList, true)
  }
  const reqBody = {
    categoryCodes: categoryCodesArr
  }
  const params = {
    page: pageMetaData.page,
    size: pageMetaData.size,
    productName: searchKeyword
  }
  const reqObj = {
    params,
    reqBody,
    success: callOnSuccess,
    failure: callOnFail
  }
  searchStore().getProductByNameAndCategoryCodes(reqObj)
  if (isSelected) {
    formTrackerData.masterSearch('category-navigation-by-search', 'search-by-category',
      'category-search', null,
      [{'id': categoryCodesArr.toString(),
        'cd_1': categoryNamesArr.toString(),
        'cd_2': flow2Store().getIsUpcCodeStatus,
        'cd_3': useCommonStore().getAddProductId}])
  }
}

const setCategoryFilters = function (filterObj) {
  searchStore().mutateSelectedFilters({
    keyword: filterObj.keyword,
    categoryId: filterObj.categoryId,
    categoryList: filterObj.categoryList
  })
}

const searchProduct = {
  getProductListByCategory,
  setCategoryFilters,
  setProductListLoader,
  checkIsUpcCodeOrNot
}

export default searchProduct
