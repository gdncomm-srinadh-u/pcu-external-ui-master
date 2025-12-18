import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { useRoute } from 'vue-router'
import Filters from '@vue3/components/product-listing/filters/js/filters.js'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import commonActions from '@vue3/utils/common-actions'

setActivePinia(createPinia())

// document.getElementById = () => {
//   return {
//     click: () => {
//       return {}
//     }
//   }
// }
const userDetails = {
  'username': 'swathi.salipalli@gdn-commerce.com',
  'name': 'Swathi Salipalli',
  'mode': {
    'code': 'TOQ-60003',
    'type': 'STORE',
    'name': 'Toko Qa AGR'
  },
  'accessibilities': [{
    'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT',
    'privilege': null
  }, {
    'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE',
    'privilege': null
  }, {
    'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-AVAILABLE-STOCK',
    'privilege': null
  }, {
    'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE',
    'privilege': null
  }, {
    'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE',
    'privilege': null
  }, {
    'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-ARCHIVE',
    'privilege': 'WRITE'
  }, {
    'code': 'STORE_PRODUCT_MANAGE-PRODUCT_ARCHIVE',
    'privilege': 'WRITE'
  }, {
    'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-UPDATE',
    'privilege': 'WRITE'
  }],
  pickupPoints: ['ABC']
}
const accessibilities = userDetails.accessibilities
let accessibilityMap = new Map()
if (accessibilities) {
  for (let i = 0; i < accessibilities.length; i++) {
    accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
  }
  useCommonStore().mutateUserAccessibilities(accessibilityMap)
}
useCommonStore().mutateUserDetails(userDetails)

vi.mock('@vue3/api/product-listing-service', () => ({
  checkBulkProcessInQueue: vi.fn((params, successCB, errorCB) => {
    successCB({
      body: {
        'success': true,
        'value': {
          'bulkUpdateStatusFlag': true,
          'pendingRequestsCount': 1
        }
      }
    })
    errorCB({
      body: {
        'success': false,
        'errorMessage': 'something went wrong'
      }
    })
  }),
  getPrimaryFilterCounts: vi.fn((successCB, errorCB) => {
    successCB({
      body: {
        'success': true,
        'requestId': 'sachin.sekhar@gdn-commerce.com--7682898958314947255',
        'value': {
          'all': 22,
          'inReview': 1,
          'needCorrection': 0,
          'businessPartnerCode': 'CHA-60001'
        }
      }
    })
    errorCB({ body: { errorMessage: 'some error' } })
  })
}))

describe('Filters', () => {
  let component
  beforeEach(() => {
    document.body.innerHTML = "<div id='mainTab></div>"
    component = shallowMount(Filters, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        'components': ['search', 'reset', 'category', 'status', 'store'],
        'searchData': {'searchKey': 'apple'},
        'selectedCategoryCodes': ['123', '456'],
        'pickupPointsList': [{name: 'all'}, {name: 'jakarta'}],
        'pageActionsData': {
          'lengthOfSelectedProducts': 0
        },
        'selectedStatus': true,
        promoList: ['Instore', 'Promo']
      },
      i18n
    })
    component.vm.selectedSku = [1, 2]
    component.vm.tableItems = [{itemSku: 1, promoBundling: true}, {itemSku: 2, promoBundling: true}, {itemSku: 3, promoBundling: false}, {itemSku: 4, promoBundling: false}, {itemSku: 5, promoBundling: true}]
    // Mocking `useRoute` to return default route object
    vi.mock('vue-router', () => ({
      useRoute: vi.fn()
    }))
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('itemSearch', () => {
    component.vm.itemSearch('Apple')
  })
  it('makeAction', () => {
    component.vm.makeAction('searchAction', 'apple')
  })
  it('showComponent', () => {
    component.vm.showComponent('search')
  })
  it('resetFilters', () => {
    component.vm.resetFilters()
  })
  it('showOrHideReset', () => {
    component.vm.showOrHideReset()
  })
  it('showOrHideReset without promo list', () => {
    component.vm._props.promoList = undefined
    expect(component.vm.showOrHideReset()).toBeFalsy()
  })
  it('showOrHideReset', () => {
    component = shallowMount(Filters, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        'components': ['search', 'reset', 'category', 'store'],
        'searchData': {'searchKey': '', 'selectedCategories': ['123', '456']},
        promoList: ['Instore', 'Promo'],
        'pickupPointsList': [{name: 'all'}, {name: 'jakarta'}],
      }
    })
    component.vm.selectedCategories = ['123', '456']
    component.vm.showOrHideReset()
  })
  it('showOrHideReset', () => {
    component = shallowMount(Filters, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        'components': ['search', 'reset', 'category', 'store'],
        'searchData': {'searchKey': '', 'selectedCategories': ['123', '456']},
        promoList: null,
        'pickupPointsList': [{name: 'all'}, {name: 'jakarta'}],
      }
    })
    component.vm.selectedCategories = ['123', '456']
    component.vm.showOrHideReset()
  })
  it('showReset', () => {
    component.vm.components = 'search'
    component.vm.searchKey = 'abc'
    expect(component.vm.showReset).toEqual(true)
  })

  it('getSelectedCategoryCode', () => {
    component.vm.getSelectedCategoryCode({'selectedCategoryCodes': ['123', '234']})
  })

  it('searchProducts with all as category code', () => {
    component.vm.searchKey = 'apple'
    component.vm.pickUpPoints = ['product-listing.all']
    component.vm.promoTypes = ['product-listing.all']
    component.vm.selectedCategories = ['all']
    commonActions.isPPAccessFeatureAndMultiPickupEnabled = () => {
      return true
    }
    commonActions.isPickupPointThresholdReached = () => {
      return false
    }
    component.vm.selectedPickupPoints = {}
    const commonStore = useCommonStore()
    commonStore.userDetails = {pickupPoints: ['PP-0001']}
    expect(component.vm.searchProducts()).toBeUndefined()
  })
  it('searchProducts', () => {
    component.vm.searchKey = 'apple'
    component.vm.selectedCategories = ['123', '2344']
    component.vm.pickUpPoints = ['toko-134']
    component.vm.promoTypes = ['promo']
    commonActions.isPPAccessFeatureAndMultiPickupEnabled = () => {
      return false
    }
    expect(component.vm.searchProducts()).toBeUndefined()
  })
  it('getSelectedProductName without enter', () => {
    component.vm.getSelectedProductName({'searchKeyWord': 'apple'})
  })

  it('getSelectedProductName for enter', () => {
    component.vm.getSelectedProductName({'searchKeyWord': 'apple', 'isEnterPressed': true})
  })

  it('selectPickUpPoints', () => {
    const selectedItem = [
      'jakarta'
    ]
    component.vm.selectedPickUpPoint = [{text: 'product-listing.all', value: 'product-listing.all'}, {text: 'jakarta', value: 'JKT-123'}]
    expect(component.vm.selectPickUpPoints(selectedItem, 'selectedPickUpPoint')).toBeUndefined()
  })

  it('selectPickUpPoints', () => {
    const selectedItem = [
      'product-listing.all'
    ]
    component.vm.selectedPickUpPoint = [{text: 'jakarta', value: 'JKT-123'}]
    expect(component.vm.selectPickUpPoints(selectedItem, 'selectedPickUpPoint')).toBeUndefined()
  })

  it('selectPickUpPoints', () => {
    const selectedItem = [
      'jakarta'
    ]
    component.vm._props.pickupPointsList = [{name: 'all', code: ''}, {name: 'jakarta', code: ''}]
    component.vm.selectedPickUpPoint = [{text: 'jakarta', value: 'JKT-123'}]
    expect(component.vm.selectPickUpPoints(selectedItem, 'selectedPickUpPoint')).toBeUndefined()
  })

  it('selectPickUpPoints', () => {
    const selectedItem = [
      'promo'
    ]
    component.vm.selectedPickUpPoint = [{text: 'preorder', value: 'PREORDER'}]
    expect(component.vm.selectPickUpPoints(selectedItem, 'selectedPromos')).toBeUndefined()
  })
  it('selectPickUpPoints else if case', () => {
    component.vm.selectedItem = []
    component.vm.selectedPromos = ['product-listing.all']
    expect(component.vm.selectPickUpPoints(['product-listing.alll'], 'selectedPromos')).toBeUndefined()
  })
  it('updateFilterName if case', () => {
    component.vm.selectedPickUpPoint = ['1', '2']
    component.vm.pickUpPointFilterValues = [{code: '1', name: '1'}, {code: '2'}]
    expect(component.vm.updateFilterName('selectedStoreText')).toBeUndefined()
  })
  it('updateFilterName else case', () => {
    component.vm.selectedPromos = ['1', '2']
    component.vm.promoListFilterValues = [{code: '1', name: '1'}, {code: '2'}]
    expect(component.vm.updateFilterName('selectedStoreTextt')).toBeUndefined()
  })

  it('callOnSingleAction for reActivate length 1', () => {
    commonActions.isPPAccessFeatureAndMultiPickupEnabled = vi.fn().mockReturnValue(false)
    component = shallowMount(Filters, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        promoList: ['Instore', 'Promo'],
        'components': ['search', 'reset', 'category', 'status', 'store'],
        'searchData': {'searchKey': 'apple'},
        'selectedCategoryCodes': ['123', '456'],
        'pickupPointsList': [{name: 'all'}, {name: 'jakarta'}],
        'pageActionsData': {
          'lengthOfSelectedProducts': 1
        },
        'selectedStatus': true
      }
    })
    component.vm.selectedSku = [1, 2]
    component.vm.tableItems = [{itemSku: 1, promoBundling: true}, {itemSku: 2, promoBundling: true}, {itemSku: 3, promoBundling: false}, {itemSku: 4, promoBundling: false}, {itemSku: 5, promoBundling: true}]
    component.vm.dialogData = {
      type: 'warning',
      title: 'reActivate',
      text: 'this product',
      cancelBtnText: 'cancel',
      confirmBtnText: 'confirm',
      confirmAction: vi.fn(),
      data: 'reActivate'
    }
    component.vm.callOnSingleAction('reActivate')
  })

  it('callOnSingleAction for activaten and length 2', () => {
    commonActions.isPPAccessFeatureAndMultiPickupEnabled = vi.fn().mockReturnValue(true)
    component = shallowMount(Filters, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        promoList: ['Instore', 'Promo'],
        'components': ['search', 'reset', 'category', 'status', 'store'],
        'searchData': {'searchKey': 'apple'},
        'selectedCategoryCodes': ['123', '456'],
        'pageActionsData': {
          'lengthOfSelectedProducts': 2
        },
        'pickupPointsList': [{name: 'all'}, {name: 'jakarta'}],
        'selectedStatus': true
      }
    })
    component.vm.dialogData = {
      type: 'warning',
      title: 'reActivate',
      text: 'this product',
      cancelBtnText: 'cancel',
      confirmBtnText: 'confirm',
      confirmAction: vi.fn(),
      data: {}
    }
    component.vm.selectedSku = [1, 2]
    component.vm.tableItems = [{itemSku: 1, promoBundling: true}, {itemSku: 2, promoBundling: true}, {itemSku: 3, promoBundling: false}, {itemSku: 4, promoBundling: false}, {itemSku: 5, promoBundling: true}]
    component.vm.callOnSingleAction('activate')
  })

  it('callOnSingleAction for delete and lengthOfSelectedProducts 2 ', () => {
    component = shallowMount(Filters, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        promoList: ['Instore', 'Promo'],
        'components': ['search', 'reset', 'category', 'status', 'store'],
        'searchData': {'searchKey': 'apple'},
        'selectedCategoryCodes': ['123', '456'],
        'pageActionsData': {
          'lengthOfSelectedProducts': 2
        },
        'pickupPointsList': [{name: 'all'}, {name: 'jakarta'}],
        'selectedStatus': true
      }
    })
    component.vm.selectedSku = [1, 2]
    component.vm.tableItems = [{itemSku: 1, promoBundling: true}, {itemSku: 2, promoBundling: true}, {itemSku: 3, promoBundling: false}, {itemSku: 4, promoBundling: false}, {itemSku: 5, promoBundling: true}]
    component.vm.dialogData = {
      type: 'warning',
      title: 'delete',
      text: 'this product',
      cancelBtnText: 'cancel',
      confirmBtnText: 'confirm',
      confirmAction: vi.fn(),
      data: {}
    }
    component.vm.callOnSingleAction('delete')
  })

  it('callOnSingleAction for delete and lengthOfSelectedProducts 1 ', () => {
    component = shallowMount(Filters, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        promoList: ['Instore', 'Promo'],
        'components': ['search', 'reset', 'category', 'status', 'store'],
        'searchData': {'searchKey': 'apple'},
        'selectedCategoryCodes': ['123', '456'],
        'pageActionsData': {
          'lengthOfSelectedProducts': 1
        },
        'pickupPointsList': [{name: 'all'}, {name: 'jakarta'}],
        'selectedStatus': true
      }
    })
    component.vm.selectedSku = [1, 2]
    component.vm.tableItems = [{itemSku: 1, promoBundling: true}, {itemSku: 2, promoBundling: true}, {itemSku: 3, promoBundling: false}, {itemSku: 4, promoBundling: false}, {itemSku: 5, promoBundling: true}]
    component.vm.dialogData = {
      type: 'warning',
      title: 'delete',
      text: 'this product',
      cancelBtnText: 'cancel',
      confirmBtnText: 'confirm',
      confirmAction: vi.fn(),
      data: {}
    }
    component.vm.callOnSingleAction('delete')
  })

  it('callOnSingleAction for delete and lengthOfSelectedProducts 1 ', () => {
    component = shallowMount(Filters, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        promoList: ['Instore', 'Promo'],
        'components': ['search', 'reset', 'category', 'status', 'store'],
        'searchData': {'searchKey': 'apple'},
        'selectedCategoryCodes': ['123', '456'],
        'pageActionsData': {
          'lengthOfSelectedProducts': 1
        },
        'pickupPointsList': [{name: 'all'}, {name: 'jakarta'}],
        'selectedStatus': true
      }
    })
    component.vm.selectedSku = [1, 2]
    component.vm.tableItems = [{itemSku: 1, promoBundling: true}, {itemSku: 2, promoBundling: true}, {itemSku: 3, promoBundling: false}, {itemSku: 4, promoBundling: false}, {itemSku: 5, promoBundling: true}]
    component.vm.dialogData = {
      type: 'warning',
      title: 'delete',
      text: 'this product',
      cancelBtnText: 'cancel',
      confirmBtnText: 'confirm',
      confirmAction: vi.fn(),
      data: {}
    }
    expect(component.vm.callOnSingleAction()).toBeUndefined()
  })

  it('bulkAction updateUsingExcel', () => {
    component.vm.bulkAction('updateUsingExcel')
  })
  it('bulkAction archiveUsingExcel', () => {
    component.vm.bulkAction('archiveUsingExcel')
  })
  it('bulkAction createQr', () => {
    component.vm.bulkAction('createQr')
  })
  it('bulkAction usingOtherMarketplaceTemplate', () => {
    const mockPush = vi.fn()
    component.vm.$router = { push: mockPush }
    component.vm.bulkAction('usingOtherMarketplaceTemplate')
    expect(mockPush).toHaveBeenCalledWith({ name: 'uploadFromMarketplace' })
  })
  it('bulkAction usingBlibliTemplate', () => {
    const mockPush = vi.fn()
    component.vm.$router = { push: mockPush }
    component.vm.bulkAction('usingBlibliTemplate')
    expect(mockPush).toHaveBeenCalledWith({ name: 'UploadProduct' })
  })
  it('bulkAction deleteSelected', () => {
    commonActions.isPPAccessFeatureAndMultiPickupEnabled = vi.fn().mockReturnValue(false)
    component = shallowMount(Filters, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        promoList: ['Instore', 'Promo'],
        'components': ['search', 'reset', 'category', 'status', 'store'],
        'searchData': {'searchKey': 'apple'},
        'selectedCategoryCodes': ['123', '456'],
        'pageActionsData': {
          'lengthOfSelectedProducts': 1
        },
        'pickupPointsList': [{name: 'all'}, {name: 'jakarta'}],
        'selectedStatus': true
      }
    })
    component.vm.bulkAction('deleteSelected')
  })

  it('bulkAction deleteSelected isPPAccessFeatureAndMultiPickupEnabled true', () => {
    commonActions.isPPAccessFeatureAndMultiPickupEnabled = vi.fn().mockReturnValue(true)
    component = shallowMount(Filters, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        promoList: ['Instore', 'Promo'],
        'components': ['search', 'reset', 'category', 'status', 'store'],
        'searchData': {'searchKey': 'apple'},
        'selectedCategoryCodes': ['123', '456'],
        'pageActionsData': {
          'lengthOfSelectedProducts': 1
        },
        'pickupPointsList': [{name: 'all'}, {name: 'jakarta'}],
        'selectedStatus': true
      }
    })
    component.vm.bulkAction('deleteSelected')
  })

  it('bulkAction deleteSelected with lengthOfSelectedProducts > 1', () => {
    commonActions.checkBundlingEligible = vi.fn().mockReturnValue(true)
    component = shallowMount(Filters, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        promoList: ['Instore', 'Promo'],
        'components': ['search', 'reset', 'category', 'status', 'store'],
        'searchData': {'searchKey': 'apple'},
        'selectedCategoryCodes': ['123', '456'],
        'pageActionsData': {
          'lengthOfSelectedProducts': 2
        },
        'pickupPointsList': [{name: 'all'}, {name: 'jakarta'}],
        'selectedStatus': true
      }
    })
    component.vm.bulkAction('deleteSelected')
  })

  it('bulkAction downloadSelected', () => {
    component.vm.bulkAction('downloadSelected')
  })

  it('bulkAction other', () => {
    component.vm.bulkAction('delete')
  })

  it('downloadConfirm with matching selected value', () => {
    component.vm._props.tableItems = [{itemSku: '1'}]
    component.vm.selectedSku = ['1', 2]
    component.vm.downloadConfirm()
    expect(component.vm.isOpenTableDialog).toBe(false)
  })

  it('downloadConfirm without selected value', () => {
    component.vm.selectedSku = []
    component.vm.downloadConfirm()
    expect(component.vm.isOpenTableDialog).toBe(false)
  })

  it('updatedBulkOptions computed 1', () => {
    component = shallowMount(Filters, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        promoList: ['Instore', 'Promo'],
        'components': ['search', 'reset', 'category', 'status', 'store'],
        'searchData': {'searchKey': 'apple'},
        'selectedCategoryCodes': ['123', '456'],
        'pageActionsData': {
          'lengthOfSelectedProducts': 0,
          'isProductSelected': true
        },
        'pickupPointsList': [{name: 'all'}, {name: 'jakarta'}],
        'selectedStatus': true
      }
    })
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'accessibilities': [{
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-AVAILABLE-STOCK',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-ARCHIVE',
        'privilege': 'WRITE'
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_ARCHIVE',
        'privilege': 'WRITE'
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-UPDATE',
        'privilege': 'WRITE'
      }]
    }
    const accessibilities = userDetails.accessibilities
    let accessibilityMap = new Map()
    if (accessibilities) {
      for (let i = 0; i < accessibilities.length; i++) {
        accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
      }
      useCommonStore().mutateUserAccessibilities(accessibilityMap)
    }
    expect(component.vm.updatedBulkOptions).toEqual([{ 'childNodes': [{ 'isDisabled': false, 'name': 'product-listing.all', 'value': 'downloadAll' }, { 'isDisabled': false, 'name': 'product-listing.selected', 'value': 'downloadSelected' }], 'name': 'product-listing.download' }, { 'childNodes': [{ 'isDisabled': false, 'name': 'product-listing.selected', 'value': 'deleteSelected' }, { 'isDisabled': false, 'name': 'product-listing.using_excel', 'value': 'archiveUsingExcel' }], 'name': 'product-listing.archive' }, { 'childNodes': null, 'name': 'product-listing.update_using_excel', 'value': 'updateUsingExcel' },{ 'childNodes': null, 'name': 'product-listing.create_qr', 'value': 'createQr' }])
  })

  it('updatedBulkOptions computed 2', () => {
    component = shallowMount(Filters, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        promoList: ['Instore', 'Promo'],
        'components': ['search', 'reset', 'category', 'status', 'store'],
        'searchData': {'searchKey': 'apple'},
        'selectedCategoryCodes': ['123', '456'],
        'pageActionsData': {
          'lengthOfSelectedProducts': 0,
          'isProductSelected': false
        },
        'pickupPointsList': [{name: 'all'}, {name: 'jakarta'}]
      }
    })
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'accessibilities': [{
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-AVAILABLE-STOCK',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-ARCHIVE',
        'privilege': 'WRITE'
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_ARCHIVE',
        'privilege': 'WRITE'
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-UPDATE',
        'privilege': 'WRITE'
      }]
    }
    const accessibilities = userDetails.accessibilities
    let accessibilityMap = new Map()
    if (accessibilities) {
      for (let i = 0; i < accessibilities.length; i++) {
        accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
      }
      useCommonStore().mutateUserAccessibilities(accessibilityMap)
    }
    expect(component.vm.updatedBulkOptions).toEqual([{ 'childNodes': [{ 'isDisabled': false, 'name': 'product-listing.all', 'value': 'downloadAll' }, { 'isDisabled': true, 'name': 'product-listing.selected', 'value': 'downloadSelected' }], 'name': 'product-listing.download' }, { 'childNodes': [{ 'isDisabled': true, 'name': 'product-listing.selected', 'value': 'deleteSelected' }, { 'isDisabled': false, 'name': 'product-listing.using_excel', 'value': 'archiveUsingExcel' }], 'name': 'product-listing.archive' }, { 'childNodes': null, 'name': 'product-listing.update_using_excel', 'value': 'updateUsingExcel' },{ 'childNodes': null, 'name': 'product-listing.create_qr', 'value': 'createQr' }])
  })

  it('updatedBulkOptions computed 3', () => {
    component = shallowMount(Filters, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        promoList: ['Instore', 'Promo'],
        'components': ['search', 'reset', 'category', 'status', 'store'],
        'searchData': {'searchKey': 'apple'},
        'selectedCategoryCodes': ['123', '456'],
        'pageActionsData': {
          'lengthOfSelectedProducts': 0,
          'isProductSelected': false
        },
        'pickupPointsList': [{name: 'all'}, {name: 'jakarta'}]
      }
    })
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'accessibilities': [{
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-AVAILABLE-STOCK',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE',
        'privilege': null
      }]
    }
    const accessibilities = userDetails.accessibilities
    let accessibilityMap = new Map()
    if (accessibilities) {
      for (let i = 0; i < accessibilities.length; i++) {
        accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
      }
      useCommonStore().mutateUserAccessibilities(accessibilityMap)
    }
    useCommonStore().mutateUserDetails(userDetails)
    expect(component.vm.updatedBulkOptions).toEqual([{ 'childNodes': [{ 'isDisabled': false, 'name': 'product-listing.all', 'value': 'downloadAll' }, { 'isDisabled': true, 'name': 'product-listing.selected', 'value': 'downloadSelected' }], 'name': 'product-listing.download' }, { 'childNodes': [{ 'isDisabled': true, 'name': 'product-listing.selected', 'value': 'deleteSelected' }, { 'isDisabled': true, 'name': 'product-listing.using_excel', 'value': 'archiveUsingExcel' }], 'name': 'product-listing.archive' },{ 'childNodes': null, 'name': 'product-listing.create_qr', 'value': 'createQr' }])
  })

  it('updatedBulkOptions computed 4', () => {
    component = shallowMount(Filters, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        promoList: ['Instore', 'Promo'],
        'components': ['search', 'reset', 'category', 'status', 'store'],
        'searchData': {'searchKey': 'apple'},
        'selectedCategoryCodes': ['123', '456'],
        'pageActionsData': {
          'lengthOfSelectedProducts': 0,
          'isProductSelected': false
        },
        'pickupPointsList': [{name: 'all'}, {name: 'jakarta'}]
      }
    })
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'accessibilities': [{
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-AVAILABLE-STOCK',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-ARCHIVE',
        'privilege': 'WRITE'
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_ARCHIVE',
        'privilege': 'WRITE'
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-UPDATE',
        'privilege': 'WRITE'
      }]
    }
    useCommonStore().mutateFeatureSwitchData({externalBulkOtherMarketPlaceUploadEnabled: true})
    const accessibilities = userDetails.accessibilities
    let accessibilityMap = new Map()
    if (accessibilities) {
      for (let i = 0; i < accessibilities.length; i++) {
        accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
      }
      useCommonStore().mutateUserAccessibilities(accessibilityMap)
    }
    expect(component.vm.updatedBulkOptions).toEqual([{ 'childNodes': [{ 'isDisabled': false, 'name': 'product-listing.all', 'value': 'downloadAll' }, { 'isDisabled': true, 'name': 'product-listing.selected', 'value': 'downloadSelected' }], 'name': 'product-listing.download' }, { 'childNodes': [{ 'isDisabled': true, 'name': 'product-listing.selected', 'value': 'deleteSelected' }, { 'isDisabled': false, 'name': 'product-listing.using_excel', 'value': 'archiveUsingExcel' }], 'name': 'product-listing.archive' }, { 'childNodes': null, 'name': 'product-listing.update_using_excel', 'value': 'updateUsingExcel' }, { 'childNodes': null, 'name': 'product-listing.create_qr', 'value': 'createQr' }])
  })

  it('updatedBulkOptions computed 5', () => {
    component = shallowMount(Filters, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        promoList: ['Instore', 'Promo'],
        'components': ['search', 'reset', 'category', 'status', 'store'],
        'searchData': {'searchKey': 'apple'},
        'selectedCategoryCodes': ['123', '456'],
        'pageActionsData': {
          'lengthOfSelectedProducts': 0,
          'isProductSelected': false
        },
        'pickupPointsList': [{name: 'all'}, {name: 'jakarta'}]
      }
    })
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'accessibilities': [{
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-AVAILABLE-STOCK',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-ARCHIVE',
        'privilege': 'WRITE'
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_ARCHIVE',
        'privilege': 'WRITE'
      }]
    }
    useCommonStore().mutateFeatureSwitchData({externalBulkOtherMarketPlaceUploadEnabled: true})
    const accessibilities = userDetails.accessibilities
    let accessibilityMap = new Map()
    if (accessibilities) {
      for (let i = 0; i < accessibilities.length; i++) {
        accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
      }
      useCommonStore().mutateUserAccessibilities(accessibilityMap)
    }
    expect(component.vm.updatedBulkOptions).toEqual([{ 'childNodes': [{ 'isDisabled': false, 'name': 'product-listing.all', 'value': 'downloadAll' }, { 'isDisabled': true, 'name': 'product-listing.selected', 'value': 'downloadSelected' }], 'name': 'product-listing.download' }, { 'childNodes': [{ 'isDisabled': true, 'name': 'product-listing.selected', 'value': 'deleteSelected' }, { 'isDisabled': false, 'name': 'product-listing.using_excel', 'value': 'archiveUsingExcel' }], 'name': 'product-listing.archive' }, { 'childNodes': null, 'name': 'product-listing.create_qr', 'value': 'createQr' }])
  })

  it('productAction', () => {
    component.vm.productAction({data: {}, type: 'cancel'})
  })

  it('productAction', () => {
    component.vm.productAction({data: {}, type: 'confirm'})
  })

  it('getStatusData with isAmphiUser as true', () => {
    component.vm.isAmphiUser = true
    component.vm.searchData = { statusData: [1, 2, 3, 4] }
    expect(component.vm.getStatusData.length).toBe([1, 2, 3, 4].length)
  })

  it('getStatusData with isAmphiUser as false', () => {
    component.vm.isAmphiUser = false
    component.vm.searchData = { statusData: [1, 2, 3, 4] }
    expect(component.vm.getStatusData.length).toBe([1, 2].length)
  })

  it('selectedStatus with true', () => {
    component.vm.selectedStatus = true
    expect(component.vm.selectedStatus).toBeTruthy()
  })

  it('selectedStatus with null', () => {
    component.vm.selectedStatus = null
    expect(component.vm.selectedStatus).toBe(null)
  })

  it('closeBulkUpload', () => {
    component.vm.closeBulkUpload()
  })

  it('searchSuccessCB', () => {
    component.vm.searchSuccessCB()
    expect(component.vm.showTotalCount).toBe(true)
  })

  it('watcher with empty selected values', () => {
    component.vm.$options.watch.selectedStatus.call(component.vm, null)
    expect(component.vm.status).toBeUndefined()
  })

  it('watcher with selected values', () => {
    component.vm.$options.watch.selectedStatus.call(component.vm, 'aasd')
    expect(component.vm.status).toEqual('aasd')
  })

  it('selectedSalesOption', () => {
    let salesOption = ['All']
    component.vm.salesOption = {
      'b2cActivated': null,
      'b2bActivated': null
    }
    expect(component.vm.selectedSalesOption(salesOption)).toBeFalsy()
  })

  it('selectedSalesOption', () => {
    let salesOption = ['Blibli']
    component.vm.salesOption = {
      'b2cActivated': false,
      'b2bActivated': true
    }
    expect(component.vm.selectedSalesOption(salesOption)).toBeFalsy()
  })

  it('selectedSalesOption', () => {
    let salesOption = ['BFB']
    component.vm.salesOption = {
      'b2cActivated': false,
      'b2bActivated': true
    }
    expect(component.vm.selectedSalesOption(salesOption)).toBeFalsy()
  })

  it('selectedSalesOption', () => {
    let salesOption = ['Blibli & BFB']
    component.vm.salesOption = {
      'b2cActivated': true,
      'b2bActivated': true
    }
    expect(component.vm.selectedSalesOption(salesOption)).toBeFalsy()
  })

  it('isB2bSeller', () => {
    expect(component.vm.isB2bSeller).toBeFalsy()
  })
  it('setPickUpPointCodes if case', () => {
    expect(component.vm.setPickUpPointCodes('selectedPromos')).toBeFalsy()
  })
  it('setPickUpPointCodes else case', () => {
    component.vm.selectedPickUpPoint = ['abc', 'def']
    expect(component.vm.setPickUpPointCodes('selectedPickUpPoint')).toBeFalsy()
  })
  it('isMaximumProductLimitReached', () => {
    const listingStore = productListingStore()
    listingStore.primaryFilterCounts = {}
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {
      'productLimitThreshold': '1000'
    }
    commonStore.businessPartner = {
      'productLimitEnabled': true
    }
    expect(component.vm.isMaximumProductLimitReached).toEqual(false)
  })
  it('isMaximumProductLimitReached is false', () => {
    const listingStore = productListingStore()
    listingStore.primaryFilterCounts = {
      'all': 999,
      'inReview': 1,
      'needCorrection': 0}
    const commonStore = useCommonStore()
    commonStore.featureSwitchData = {
      'productLimitThreshold': '10000'
    }
    commonStore.businessPartner = {
      'productLimitEnabled': true
    }
    expect(component.vm.isMaximumProductLimitReached).toEqual(false)
  })
  it('cssVars', () => {
    document.body.innerHTML = `<div id='mainTab'></div>`
    let element = document.getElementById('mainTab')
    const newChild = document.createElement('div')
    element.appendChild(newChild)
    expect(component.vm.cssVars).toEqual({'--tickerOffSet': '0px'})
  })

  it('setProperties ticker present', () => {
   document.getElementById = () => {
     return `<div></div>`
   }
   component.vm.setProperties()
    expect(component.vm.tickerOffSet).toEqual(60)
  })

  it('setProperties ticker absent', () => {
    document.getElementById = () => {
      return null
    }
    component.vm.setProperties()
     expect(component.vm.tickerOffSet).toEqual(0)
   })

   it('togglePickupPointPopup', () => {
    expect(component.vm.togglePickupPointPopup()).toBeUndefined()
   })
   
  it('qrOnboardingMasking', () => {
    expect(component.vm.qrOnboardingMasking()).toBeUndefined()
  })

   it('savePickupPointsFromPopup', () => {
     const ppObj = {
       'PP-0001': {
         name: 'PickupPoint 1',
         code: 'PP-0001'
       }
     }
     component.vm.savePickupPointsFromPopup(ppObj)
     expect(component.vm.selectedPickupPoints).toBe(ppObj)
   })
  it('savePickupPointsFromPopup else', () => {
    expect(component.vm.savePickupPointsFromPopup({})).toBeUndefined()
  })
  it('trackUserAction when route is undefined', () => {
    component.vm._props.components = ['bulkAction']
    expect(component.vm.trackUserAction({})).toBeUndefined()
  })
  it('trackUserAction when route is defined', () => {
    component.vm._props.components = ['bulkAction']
    useRoute.mockReturnValueOnce({ name: 'someRoute', matched: [{ name: 'product-listing' }] })
    component.vm.route = useRoute()
    expect(component.vm.trackUserAction({})).toBeUndefined()
  })

  it('updatedBulkOptions computed with mass upload enabled and permission', () => {
    component = shallowMount(Filters, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        promoList: ['Instore', 'Promo'],
        'components': ['search', 'reset', 'category', 'status', 'store'],
        'searchData': {'searchKey': 'apple'},
        'selectedCategoryCodes': ['123', '456'],
        'pageActionsData': {
          'lengthOfSelectedProducts': 0,
          'isProductSelected': false
        },
        'pickupPointsList': [{name: 'all'}, {name: 'jakarta'}]
      }
    })
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'accessibilities': [{
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-AVAILABLE-STOCK',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-ARCHIVE',
        'privilege': 'WRITE'
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_ARCHIVE',
        'privilege': 'WRITE'
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-UPDATE',
        'privilege': 'WRITE'
      }, {
        'code': 'STORE_PRODUCT_MASS-UPLOAD',
        'privilege': 'WRITE'
      }]
    }
    useCommonStore().mutateFeatureSwitchData({externalBulkOtherMarketPlaceUploadEnabled: true})
    const accessibilities = userDetails.accessibilities
    let accessibilityMap = new Map()
    if (accessibilities) {
      for (let i = 0; i < accessibilities.length; i++) {
        accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
      }
      useCommonStore().mutateUserAccessibilities(accessibilityMap)
    }
    expect(component.vm.updatedBulkOptions).toEqual([
      { 'childNodes': [{ 'isDisabled': false, 'name': 'product-listing.all', 'value': 'downloadAll' }, { 'isDisabled': true, 'name': 'product-listing.selected', 'value': 'downloadSelected' }], 'name': 'product-listing.download' }, 
      { 'childNodes': [{ 'isDisabled': true, 'name': 'product-listing.selected', 'value': 'deleteSelected' }, { 'isDisabled': false, 'name': 'product-listing.using_excel', 'value': 'archiveUsingExcel' }], 'name': 'product-listing.archive' }, 
      { 'childNodes': null, 'name': 'product-listing.update_using_excel', 'value': 'updateUsingExcel' }, 
      { 'childNodes': [{ 'isDisabled': false, 'name': 'product-listing.blibli_template', 'value': 'usingBlibliTemplate' }, { 'isDisabled': false, 'name': 'product-listing.update_using_other_marketplace', 'value': 'usingOtherMarketplaceTemplate' }], 'name': 'product-listing.mass_upload', 'value': 'massUpload' }, 
      { 'childNodes': null, 'name': 'product-listing.create_qr', 'value': 'createQr' }
    ])
  })

  it('updatedBulkOptions computed with mass upload disabled', () => {
    component = shallowMount(Filters, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        promoList: ['Instore', 'Promo'],
        'components': ['search', 'reset', 'category', 'status', 'store'],
        'searchData': {'searchKey': 'apple'},
        'selectedCategoryCodes': ['123', '456'],
        'pageActionsData': {
          'lengthOfSelectedProducts': 0,
          'isProductSelected': false
        },
        'pickupPointsList': [{name: 'all'}, {name: 'jakarta'}]
      }
    })
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'accessibilities': [{
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-AVAILABLE-STOCK',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-ARCHIVE',
        'privilege': 'WRITE'
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_ARCHIVE',
        'privilege': 'WRITE'
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-UPDATE',
        'privilege': 'WRITE'
      }]
    }
    useCommonStore().mutateFeatureSwitchData({externalBulkOtherMarketPlaceUploadEnabled: false})
    const accessibilities = userDetails.accessibilities
    let accessibilityMap = new Map()
    if (accessibilities) {
      for (let i = 0; i < accessibilities.length; i++) {
        accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
      }
      useCommonStore().mutateUserAccessibilities(accessibilityMap)
    }
    expect(component.vm.updatedBulkOptions).toEqual([
      { 'childNodes': [{ 'isDisabled': false, 'name': 'product-listing.all', 'value': 'downloadAll' }, { 'isDisabled': true, 'name': 'product-listing.selected', 'value': 'downloadSelected' }], 'name': 'product-listing.download' }, 
      { 'childNodes': [{ 'isDisabled': true, 'name': 'product-listing.selected', 'value': 'deleteSelected' }, { 'isDisabled': false, 'name': 'product-listing.using_excel', 'value': 'archiveUsingExcel' }], 'name': 'product-listing.archive' }, 
      { 'childNodes': null, 'name': 'product-listing.update_using_excel', 'value': 'updateUsingExcel' }, 
      { 'childNodes': null, 'name': 'product-listing.create_qr', 'value': 'createQr' }
    ])
  })

  it('updatedBulkOptions computed with mass upload enabled but no permission', () => {
    component = shallowMount(Filters, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        promoList: ['Instore', 'Promo'],
        'components': ['search', 'reset', 'category', 'status', 'store'],
        'searchData': {'searchKey': 'apple'},
        'selectedCategoryCodes': ['123', '456'],
        'pageActionsData': {
          'lengthOfSelectedProducts': 0,
          'isProductSelected': false
        },
        'pickupPointsList': [{name: 'all'}, {name: 'jakarta'}]
      }
    })
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'accessibilities': [{
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-AVAILABLE-STOCK',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-ARCHIVE',
        'privilege': 'WRITE'
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_ARCHIVE',
        'privilege': 'WRITE'
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-UPDATE',
        'privilege': 'WRITE'
      }]
    }
    useCommonStore().mutateFeatureSwitchData({externalBulkOtherMarketPlaceUploadEnabled: true})
    const accessibilities = userDetails.accessibilities
    let accessibilityMap = new Map()
    if (accessibilities) {
      for (let i = 0; i < accessibilities.length; i++) {
        accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
      }
      useCommonStore().mutateUserAccessibilities(accessibilityMap)
    }
    expect(component.vm.updatedBulkOptions).toEqual([
      { 'childNodes': [{ 'isDisabled': false, 'name': 'product-listing.all', 'value': 'downloadAll' }, { 'isDisabled': true, 'name': 'product-listing.selected', 'value': 'downloadSelected' }], 'name': 'product-listing.download' }, 
      { 'childNodes': [{ 'isDisabled': true, 'name': 'product-listing.selected', 'value': 'deleteSelected' }, { 'isDisabled': false, 'name': 'product-listing.using_excel', 'value': 'archiveUsingExcel' }], 'name': 'product-listing.archive' }, 
      { 'childNodes': null, 'name': 'product-listing.update_using_excel', 'value': 'updateUsingExcel' }, 
      { 'childNodes': null, 'name': 'product-listing.create_qr', 'value': 'createQr' }
    ])
  })

  it('updatedBulkOptions computed without bulk update permission', () => {
    component = shallowMount(Filters, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        promoList: ['Instore', 'Promo'],
        'components': ['search', 'reset', 'category', 'status', 'store'],
        'searchData': {'searchKey': 'apple'},
        'selectedCategoryCodes': ['123', '456'],
        'pageActionsData': {
          'lengthOfSelectedProducts': 0,
          'isProductSelected': false
        },
        'pickupPointsList': [{name: 'all'}, {name: 'jakarta'}]
      }
    })
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'accessibilities': [{
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-AVAILABLE-STOCK',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-ARCHIVE',
        'privilege': 'WRITE'
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_ARCHIVE',
        'privilege': 'WRITE'
      }]
    }
    useCommonStore().mutateFeatureSwitchData({externalBulkOtherMarketPlaceUploadEnabled: false})
    const accessibilities = userDetails.accessibilities
    let accessibilityMap = new Map()
    if (accessibilities) {
      for (let i = 0; i < accessibilities.length; i++) {
        accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
      }
      useCommonStore().mutateUserAccessibilities(accessibilityMap)
    }
    expect(component.vm.updatedBulkOptions).toEqual([
      { 'childNodes': [{ 'isDisabled': false, 'name': 'product-listing.all', 'value': 'downloadAll' }, { 'isDisabled': true, 'name': 'product-listing.selected', 'value': 'downloadSelected' }], 'name': 'product-listing.download' }, 
      { 'childNodes': [{ 'isDisabled': true, 'name': 'product-listing.selected', 'value': 'deleteSelected' }, { 'isDisabled': false, 'name': 'product-listing.using_excel', 'value': 'archiveUsingExcel' }], 'name': 'product-listing.archive' }, 
      { 'childNodes': null, 'name': 'product-listing.create_qr', 'value': 'createQr' }
    ])
  })

  it('updatedBulkOptions computed without archive permission', () => {
    component = shallowMount(Filters, {
      mocks: {
        $router: [],
        $t: vi.fn()
      },
      propsData: {
        promoList: ['Instore', 'Promo'],
        'components': ['search', 'reset', 'category', 'status', 'store'],
        'searchData': {'searchKey': 'apple'},
        'selectedCategoryCodes': ['123', '456'],
        'pageActionsData': {
          'lengthOfSelectedProducts': 0,
          'isProductSelected': false
        },
        'pickupPointsList': [{name: 'all'}, {name: 'jakarta'}]
      }
    })
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'accessibilities': [{
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-AVAILABLE-STOCK',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE',
        'privilege': null
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-ARCHIVE',
        'privilege': 'WRITE'
      }, {
        'code': 'STORE_PRODUCT_MANAGE-PRODUCT_BULK-UPDATE',
        'privilege': 'WRITE'
      }]
    }
    useCommonStore().mutateFeatureSwitchData({externalBulkOtherMarketPlaceUploadEnabled: false})
    const accessibilities = userDetails.accessibilities
    let accessibilityMap = new Map()
    if (accessibilities) {
      for (let i = 0; i < accessibilities.length; i++) {
        accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
      }
      useCommonStore().mutateUserAccessibilities(accessibilityMap)
    }
    expect(component.vm.updatedBulkOptions).toEqual([
      { 'childNodes': [{ 'isDisabled': false, 'name': 'product-listing.all', 'value': 'downloadAll' }, { 'isDisabled': true, 'name': 'product-listing.selected', 'value': 'downloadSelected' }], 'name': 'product-listing.download' }, 
      { 'childNodes': [{ 'isDisabled': true, 'name': 'product-listing.selected', 'value': 'deleteSelected' }, { 'isDisabled': false, 'name': 'product-listing.using_excel', 'value': 'archiveUsingExcel' }], 'name': 'product-listing.archive' }, 
      { 'childNodes': null, 'name': 'product-listing.update_using_excel', 'value': 'updateUsingExcel' }, 
      { 'childNodes': null, 'name': 'product-listing.create_qr', 'value': 'createQr' }
    ])
  })
})
