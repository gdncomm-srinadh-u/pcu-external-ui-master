import { defineStore } from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'

import searchService from '@vue3/api/search-service'
import commonActions from '@vue3/utils/common-actions.js'

export const searchStore = defineStore('searchStore', {
  state: () => ({
    searchProduct: {
      searchString: '',
      categorySuggestionList: [],
      categorySuggestionListCopy: [],
      productList: {
        content: [],
        pageMetaData: {
          page: 0,
          size: 10,
          totalItems: 0
        }
      },
      selectedFilter: {
        keyword: '',
        categoryId: '',
        categoryList: null
      },
      isLoading: false,
      categoryTotalCount: null,
      isSearchPageVisited: false
    }
  }),
  actions: {
    mutateResetSearchState (obj) {
      this.searchProduct = obj
    },
    mutateSearchString (value) {
      this.searchProduct.selectedFilter.keyword = value
    },
    mutateCategorySuggestionList (categoryData) {
      this.searchProduct.categorySuggestionList = commonActions.convertArrOfObjToMap(categoryData)
      this.searchProduct.categorySuggestionListCopy = JSON.parse(JSON.stringify(commonActions.convertArrOfObjToMap(categoryData)))
    },
    mutateSetCategorySuggestList (categoryData) {
      this.searchProduct.categorySuggestionList = JSON.parse(JSON.stringify(categoryData))
    },
    mutateSearchedProductList (productList) {
      if (productList.length) {
        this.searchProduct.productList.content.push.apply(this.searchProduct.productList.content, productList)
      } else {
        this.searchProduct.productList.content = []
      }
    },
    mutateSelectedFilters (filterObj) {
      this.searchProduct.selectedFilter = {
        keyword: filterObj.keyword,
        categoryId: filterObj.categoryId,
        categoryList: filterObj.categoryList
      }
    },
    mutateProductPageMetaData (pageMetaData) {
      this.searchProduct.productList.pageMetaData = {
        page: pageMetaData.page,
        totalItems: pageMetaData.totalItems,
        size: pageMetaData.size
      }
    },
    mutateCategoryTotalCount (count) {
      this.searchProduct.categoryTotalCount = count
    },
    mutateIsProductListingLoading (boolVal) {
      this.searchProduct.isLoading = boolVal
    },
    mutateIsSearchPageVisited (boolVal) {
      this.searchProduct.isSearchPageVisited = boolVal
    },
    getCategorySuggestions ({requestParams, success, failure}) {
      let categoryData = []
      searchService.getCategorySuggestions(
        requestParams,
        response => {
          if (response.body.success && response.body.content.length) {
            categoryData = response.body.content
            this.searchProduct.categorySuggestionList = commonActions.convertArrOfObjToMap(categoryData)
            this.searchProduct.categorySuggestionListCopy = JSON.parse(JSON.stringify(commonActions.convertArrOfObjToMap(categoryData)))
          } else {
            this.searchProduct.categorySuggestionList = commonActions.convertArrOfObjToMap(categoryData)
            this.searchProduct.categorySuggestionListCopy = JSON.parse(JSON.stringify(commonActions.convertArrOfObjToMap(categoryData)))
          }
          success()
        },
        error => {
          this.searchProduct.categorySuggestionList = commonActions.convertArrOfObjToMap(categoryData)
          this.searchProduct.categorySuggestionListCopy = JSON.parse(JSON.stringify(commonActions.convertArrOfObjToMap(categoryData)))
          failure(error)
        }
      )
    },
    getProductByNameAndCategoryCodes ({params, reqBody, success, failure}) {
      searchService.getProductByNameAndCategoryCodes(
        params,
        reqBody,
        response => {
          if (response.body.success && response.body.content.length) {
            this.mutateSearchedProductList(response.body.content)
            useCommonStore().mutatePageNumber(2)
            this.mutateProductPageMetaData(response.body.metadata)
            this.mutateCategoryTotalCount(response.body.metadata.totalItems)
          }
          success()
        },
        error => {
          this.mutateSearchedProductList([])
          this.mutateProductPageMetaData({
            page: 0,
            size: 10,
            totalItems: 0
          })
          failure(error)
        }
      )
    }
  },
  getters: {
    getCategorySuggestionList: state => state.searchProduct.categorySuggestionList,
    getCategorySuggestionListCopy: state => state.searchProduct.categorySuggestionListCopy,
    searchedProductList: state => state.searchProduct.productList,
    selectedFilters: state => state.searchProduct.selectedFilter,
    isProductListLoading: state => state.searchProduct.isLoading,
    getSearchProductState: state => state.searchProduct,
    getIsSearchPageVisited: state => state.searchProduct.isSearchPageVisited,
    getCategoryTotalCount: state => state.searchProduct.categoryTotalCount
  }
})
