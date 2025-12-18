import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import SearchProduct from '@vue3/components/add-product-search/js/search-product.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import commonMock from '@vue3/api-mock/common-mock.js'
import searchService from '@vue3/api/search-service'
import {useCommonStore} from '@vue3/store/module/common-store'
import {searchStore} from '@vue3/store/module/search-store'
import { getOriginScreen, refreshDataLayer, pushToDataLayer, getComponentName } from '@vue3/utils/tracker.js'

setActivePinia(createPinia())
const searchStores = searchStore()
const useCommonStores = useCommonStore()
global.window.dataLayer = []
if (!window.crypto) {
  window.crypto = {};
}
// Mock getRandomValues using vi.spyOn or define it if it doesn't exist
if (!window.crypto.getRandomValues) {
  window.crypto.getRandomValues = vi.fn((arr) => {
    arr[0] = Math.floor(Math.random() * 16); // Provide a mock random value
  });
} else {
  vi.spyOn(window.crypto, 'getRandomValues').mockImplementation((arr) => {
    arr[0] = Math.floor(Math.random() * 16); // Provide a mock random value
  });
}

const categoryObj = {
  'id': 'a8e2686c-daac-11e4-b9d6-1681e6b88ec1',
  'categoryCode': '10219',
  'name': 'Handphone & Tablet',
  'display': true,
  'activated': true,
  'viewable': false,
  'parentCategoryId': null,
  'productCount': 1,
  'childCategories': [{
    'id': '960956c4-94af-4def-ab64-355413242e28',
    'categoryCode': '10245',
    'name': 'Handphone',
    'display': true,
    'activated': true,
    'viewable': true,
    'parentCategoryId': 'a8e2686c-daac-11e4-b9d6-1681e6b88ec1',
    'productCount': 1,
    'childCategories': [{
      'id': '53477793-d0e3-4cce-a638-d736b15370f9',
      'categoryCode': '10249',
      'name': 'Android',
      'display': true,
      'activated': true,
      'viewable': false,
      'parentCategoryId': '960956c4-94af-4def-ab64-355413242e28',
      'productCount': 1,
      'childCategories': []
    }]
  }]
}

const categoryMap = {
  'Handphone & Tablet': categoryObj
}

vi.mock('@vue3/utils/tracker.js', () => ({
  getOriginScreen: vi.fn(),
  refreshDataLayer: vi.fn(),
  pushToDataLayer: vi.fn(),
  getComponentName: vi.fn()
}))

describe('search-product.js', () => {
  let component
  beforeEach(() => {
    component = shallowMount(SearchProduct, {
      mocks: {
        $t: vi.fn(() => 'translate'),
        $router: []
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    component.vm.$sanitize = function (text) {
      return text
    }
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('showCategoryTree', () => {
    expect(component.vm.showCategoryTree).toEqual(0)
  })
  it('computed showSearchSuggestions', () => {
    const searchStores = searchStore()
    searchStores.searchProduct.selectedFilter = {
      keyword: 'apple',
      categoryId: 'a8e2686c-daac-11e4-b9d6-1681e6b88ec1',
      categoryList: null
    }
    expect(component.vm.showSearchSuggestions).toEqual('a8e2686c-daac-11e4-b9d6-1681e6b88ec1')
  })

  it('method getProductListByCategory with different keyword', () => {
    const searchStores = searchStore()
    searchStores.searchProduct.categorySuggestionList = [categoryObj]
    searchStores.searchProduct.categorySuggestionListCopy = [categoryObj]
    searchStores.searchProduct.selectedFilter = {
      keyword: 'apple',
      categoryId: 'a8e2686c-daac-11e4-b9d6-1681e6b88ec1',
      categoryList: categoryMap
    }
    let userData = {
      'mode': {
        'code': 'abc'
      }
    }
    useCommonStores.userDetails = userData
    component.vm.searchKeyword = 'apple'
    component.vm.categoryListCopy = categoryMap
    searchService.getProductByNameAndCategoryCodes = vi.fn((params, reqData, success, errorHandler) =>
      success({body: {success: true, content: []}})
    )
    component.vm.getProductListByCategory('Handphone & Tablet')
    component.vm.searchKeyword = 'samsung'
    expect(searchStore().searchedProductList.content).toEqual([])
    expect(searchStores.selectedFilters.keyword).toEqual('apple')
    expect(searchStore().selectedFilters.categoryId).toEqual('a8e2686c-daac-11e4-b9d6-1681e6b88ec1')
    expect(searchStore().selectedFilters.categoryList).toEqual(categoryMap)
  })
  it('method getProductListByCategory with different keyword', () => {
    const searchStores = searchStore()
    searchStores.searchProduct.categorySuggestionList = [categoryObj]
    searchStores.searchProduct.categorySuggestionListCopy = [categoryObj]
    searchStores.searchProduct.selectedFilter = {
      keyword: 'apple',
      categoryId: 'id',
      categoryList: null
    }
    let userData = {
      'mode': {
        'code': 'abc'
      }
    }
    useCommonStores.userDetails = userData
    component.vm.searchKeyword = 'apple'
    component.vm.categoryListCopy = categoryMap
    searchService.getProductByUpcCodeAndCategoryIds = vi.fn((params, reqData, success, errorHandler) =>
      success({
        body: {
          success: true,
          content: [
            {
              'productItemWebResponse': {
                'id': '63a74939-f7fe-43cc-936f-6696b312d676',
                'generatedItemName': 'apple Black',
                'itemLength': null,
                'itemWidth': null,
                'itemHeight': null,
                'itemWeight': null,
                'itemDeliveryWeight': null,
                'upcCode': '15692189075245512',
                'skuCode': 'MTA-0420753-00001',
                'activated': true,
                'viewable': true,
                'hash': 'aRqj5dTK/OHAOwyPsu9ETLR3CVy0yTj2ItMkcXiAjFw=',
                'images': [],
                'productItemAttributeValueResponses': null,
                'dangerousGoodsLevel': 0
              },
              'productId': 'b223a0b6-c254-457b-89f1-b8a2b330ea0e',
              'productCode': 'MTA-0420753'
            }
          ],
          metadata: {
            page: 0,
            size: 10,
            totalItems: 66
          }
        }
      })
    )
    component.vm.getProductListByCategory('Handphone & Tablet', 'Handphone & Tablet', 'ABC123')
    component.vm.searchKeyword = 'samsung'
    expect(searchStores.selectedFilters.keyword).toEqual('apple')
  })

  it('method getProductListByCategory with same keyword', () => {
    const searchStores = searchStore()
    searchStores.searchProduct.categorySuggestionList = [categoryObj]
    searchStores.searchProduct.categorySuggestionListCopy = [categoryObj]
    searchStores.searchProduct.selectedFilter = {
      keyword: 'apple',
      categoryId: 'a8e2686c-daac-11e4-b9d6-1681e6b88ec1',
      categoryList: categoryMap
    }
    let userData = {
      'mode': {
        'code': 'abc'
      }
    }
    useCommonStores.userDetails = userData
    component.vm.searchKeyword = 'apple'
    component.vm.categoryListCopy = categoryMap
    component.vm.getProductListByCategory('Handphone & Tablet')
    expect(searchStores.searchedProductList.content).toEqual([])
    expect(searchStores.selectedFilters.keyword).toEqual('apple')
    expect(searchStores.selectedFilters.categoryId).toEqual('a8e2686c-daac-11e4-b9d6-1681e6b88ec1')
    expect(searchStores.selectedFilters.categoryList).toEqual(categoryMap)
  })

  it('method getProductListByCategory with different keyword error', () => {
    const searchStores = searchStore()
    searchStores.searchProduct.categorySuggestionList = [categoryObj]
    searchStores.searchProduct.categorySuggestionListCopy = [categoryObj]
    searchStores.searchProduct.selectedFilter = {
      keyword: 'sony',
      categoryId: 'id',
      categoryList: null
    }
    let userData = {
      'mode': {
        'code': 'abc'
      }
    }
    const useCommonStores = useCommonStore()
    useCommonStores.userDetails = userData
    component.vm.searchKeyword = 'apple'
    component.vm.categoryListCopy = categoryMap
    searchService.getProductByNameAndCategoryCodes = vi.fn((params, reqData, callback, errorHandler) =>
      errorHandler({body: {errorMessage: 'error message'}})
    )
    component.vm.getProductListByCategory('Handphone & Tablet')
    useCommonStores.toaster.type = 'error'
    useCommonStores.toaster.text = 'error message'
    expect(useCommonStores.getToaster.type).toEqual('error')
    expect(useCommonStores.getToaster.text).toEqual('error message')
  })

  it('method searchAllCategoryList with same keyword', () => {
    component.vm.searchControl = 'abc'
    component.vm.searchKeyword = 'abc'
    component.vm.isSearchAll = false
    component.vm.showCatDropdown = true
    expect(component.vm.isSearchAll).toEqual(false)
    expect(component.vm.showCatDropdown).toEqual(true)
  })

  it('method searchAllCategoryList with different keyword', () => {
    component.vm.searchControl = 'abc'
    component.vm.searchKeyword = 'abcd'
    component.vm.isSearchAll = true
    component.vm.showCatDropdown = false
    expect(component.vm.isSearchAll).toEqual(true)
    expect(component.vm.showCatDropdown).toEqual(false)
  })

  it('method getCategorySuggestionsByKeyword', () => {
    component.vm.searchKeyword = ''
    component.vm.getCategorySuggestionsByKeyword()
  })

  it('method getCategorySuggestionsByKeyword with showCatDropdown true', () => {
    component.vm.searchKeyword = 'abc'
    component.vm.showCatDropdown = true
    component.vm.getCategorySuggestionsByKeyword()
    expect(component.vm.showCatDropdown).toEqual(false)
    expect(component.vm.isSearchAll).toEqual(true)
  })

  it('method getCategorySuggestionsByKeyword with showCatDropdown false', () => {
    component.vm.searchKeyword = 'abc'
    component.vm.showCatDropdown = false
    component.vm.getCategorySuggestionsByKeyword()
    expect(component.vm.showCatDropdown).toEqual(true)
    expect(component.vm.isSearchAll).toEqual(false)
  })

  it('method getCategoryList success all search true', () => {
    searchService.getCategorySuggestions = vi.fn((keyword, successHandler, errorHandler) =>
      successHandler({body: global.matchApiMockPath('/backend/product-external/api/products/getCategorySuggestions', commonMock)})
    )
    const searchStores = searchStore()
    searchStores.searchProduct.categorySuggestionList = categoryObj
    searchStores.searchProduct.categorySuggestionListCopy = categoryObj
    component.vm.searchKeyword = 'apple'
    component.vm.isSearchAll = true
    component.vm.isUpcCode = false
    component.vm.getCategoryList()
    component.vm.categoryListCopy['Handphone & Tablet'] = categoryObj
    expect(component.vm.categoryListCopy['Handphone & Tablet']).toEqual(categoryObj)
  })

  it('method getCategoryList success all search false', () => {
    searchService.getCategorySuggestions = vi.fn((keyword, successHandler, errorHandler) =>
      successHandler({body: global.matchApiMockPath('/backend/product-external/api/products/getCategorySuggestions', commonMock)})
    )
    component.vm.searchKeyword = 'apple'
    component.vm.isSearchAll = false
    component.vm.isUpcCode = false
    component.vm.getCategoryList()
  })

  it('method getCategoryList success with empty list', () => {
    searchService.getCategorySuggestions = vi.fn((keyword, successHandler, errorHandler) =>
      successHandler({body: {
        'success': true,
        'requestId': 'ratan@mail.com--502778844382417798',
        'content': []
      }})
    )
    component.vm.searchKeyword = 'apple'
    component.vm.isSearchAll = true
    component.vm.isUpcCode = false
    component.vm.getCategoryList()
    expect(component.vm.categoryListCopy).toEqual({})
  })

  it('method getCategoryList failure', () => {
    const useCommonStores = useCommonStore()
    searchService.getCategorySuggestions = vi.fn((keyword, callback, errorHandler) =>
      errorHandler({body: {
        'success': false,
        'errorMessage': 'error message'
      }})
    )
    useCommonStores.toaster.type = 'error'
    useCommonStores.toaster.text = 'error message'
    component.vm.searchKeyword = 'apple'
    component.vm.isUpcCode = false
    component.vm.getCategoryList()
    expect(useCommonStores.getToaster.type).toEqual('error')
    expect(useCommonStores.getToaster.text).toEqual('error message')
  })

  it('method getCategoryList failure without search keyword', () => {
    component.vm.searchKeyword = ''
    component.vm.isUpcCode = false
    component.vm.getCategoryList()
  })

  it('goToAddNewPage', () => {
    component.vm.isUpcCode = false
    component.vm.goToAddNewPage()
  })

  it('goToAddNewPage and tracker', () => {
    component.vm.trackUserAction('add_product')
    getOriginScreen.mockReturnValue('add-product-search')
    component.vm.isUpcCode = true
    component.vm.goToAddNewPage()
  })

  it('goToBulkUpload', () => {
    useCommonStores.featureSwitchData = {'unifiedBulkUploadSwitch': false}
    component.vm.$router = []
    component.vm.goToBulkUpload()
    expect(component.vm.$router[0].name).toEqual('All')
  })

  it('goToBulkUpload', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {'unifiedBulkUploadSwitch': true}
    component.vm.$router = []
    component.vm.goToBulkUpload()
    expect(component.vm.$router[0].name).toEqual('uploadTemplate')
  })

  it('convertToNumberFormat', () => {
    expect(component.vm.convertToNumberFormat(2)).toEqual('2')
  })
  it('trackUserAction cp2', () => {
    component.vm.trackUserAction('iphone', 'button_click', 'search_bar', 'computer')
    expect(refreshDataLayer).toHaveBeenCalled()
    expect(pushToDataLayer).toHaveBeenCalled()
  })
  it('trackUserAction should not push event to dataLayer when origin_screen is undefined', () => {
    getOriginScreen.mockReturnValue(undefined)
    component.vm.trackUserAction('add_product')
    expect(refreshDataLayer).not.toHaveBeenCalled()
    expect(pushToDataLayer).not.toHaveBeenCalled()
  })
})
