import { vi, expect } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { createTestingPinia } from '@pinia/testing'

import {searchStore} from '@vue3/store/module/search-store'
import {useCommonStore} from '@vue3/store/module/common-store'

import commonMock from '@vue3/api-mock/common-mock.js'
import searchService from '@vue3/api/search-service'

const productList = global.matchApiMockPath('/backend/product-external/api/products/filterByNameAndCategoryCodes', commonMock)
setActivePinia(createPinia())

describe('search-store.js', () => {
  beforeEach(() => {
    createTestingPinia()
  })
  it('action getProductByNameAndCategoryCodes', () => {
    const productList = global.matchApiMockPath('/backend/product-external/api/products/filterByNameAndCategoryCodes', commonMock)
    searchService.getProductByNameAndCategoryCodes = vi.fn((params, reqData, successHandler, errorHandler) =>
      successHandler({body: productList})
    )
    const store = searchStore()
    store.searchedProductList.pageMetaData.totalItems = 6
    searchStore().mutateSearchedProductList({
      reqObj: {
        productName: 'apple',
        page: 0,
        size: 10
      },
      success: vi.fn(),
      failure: vi.fn()
    })
    expect(searchStore().searchedProductList.pageMetaData.totalItems).toEqual(productList.metadata.totalItems)
  })

  it('action getProductByNameAndCategoryCodes failure', () => {
    const store = useCommonStore()
    searchService.getProductByNameAndCategoryCodes = vi.fn((params, reqData, successHandler, errorHandler) =>
      errorHandler({body: {errorMessage: 'error message'}})
    )
    searchStore().mutateSearchedProductList({
      reqObj: {
        productName: 'apple',
        page: 0,
        size: 10
      },
      success: vi.fn(),
      failure: (error) => {
      }
    })
    const toast = {
      show: true,
      type: 'error',
      text: 'error message'
    }
    store.toaster = toast
    expect(searchStore().searchedProductList.pageMetaData.totalItems).toEqual(0)
    expect(useCommonStore().toaster.type).toEqual('error')
    expect(useCommonStore().toaster.text).toEqual('error message')
  })

  it('getters', () => {
    const store = searchStore()
    store.searchProduct.isLoading = true
    expect(store.isProductListLoading).toEqual(true)

    store.searchProduct.isLoading = false
    expect(store.isProductListLoading).toEqual(false)

    expect(store.getSearchProductState).toEqual({'isSearchPageVisited': false, 'categorySuggestionList': [], 'categorySuggestionListCopy': [], 'categoryTotalCount': null, 'isLoading': false, 'productList': {'content': [], 'pageMetaData': {'page': 0, 'size': 10, 'totalItems': 0}}, 'searchString': '', 'selectedFilter': {'categoryId': '', 'categoryList': null, 'keyword': ''}})

    store.searchProduct.isSearchPageVisited = false
    expect(store.getIsSearchPageVisited).toEqual(false)

    store.searchProduct.categoryTotalCount = 10
    expect(store.getCategoryTotalCount).toEqual(10)
  })
})
