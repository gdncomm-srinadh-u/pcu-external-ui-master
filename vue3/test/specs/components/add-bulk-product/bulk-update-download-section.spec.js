import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import BulkUpdateDownloadSection from '@vue3/components/add-bulk-product/js/bulk-update-download-section.js'
import commonMock from '@vue3/api-mock/common-mock.js'
import i18n from '@vue3/i18n'
import {useCommonStore} from '@vue3/store/module/common-store'

setActivePinia(createPinia())
var businessPartnerDetail = global.matchApiMockPath('/backend/product-external/api/productBusinessPartners/getBusinessPartnerProfileById', commonMock).value
useCommonStore().mutateBusinessPartner(businessPartnerDetail)

let pickupPointList = {
  content: [{
    'code': 'PP-3042146',
    'name': 'PP-3042146',
    'defaultAddress': false
  }, {
    'code': 'PP-3042147',
    'name': 'PP-3042147',
    'defaultAddress': false
  }, {
    'code': 'PP-3042148',
    'name': 'PP-3042148',
    'defaultAddress': true
  }]
}
useCommonStore().mutateAllPickupPoints(pickupPointList)
const accessibilities = [{
  code: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_CHANGE-DATA',
  privilege: 'READ'
}]
let accessibilityMap = new Map()
for (let i = 0; i < accessibilities.length; i++) {
  accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
}
useCommonStore().mutateUserAccessibilities(accessibilityMap)

vi.mock('@vue3/api/external-service', () => {
  return {
    default: {
      getUserDetails: vi.fn((success, errorHandler) =>
        success({
          body: {
            'errorMessage': null,
            'errorCode': null,
            'success': true,
            'requestId': '1',
            'value': {
              'username': 'swathi.salipalli@gdn-commerce.com',
              'name': 'Swathi Salipalli',
              'customFields': {
                'commissionType': 'TD'
              },
              'mode': {
                'code': 'TOQ-60003',
                'type': 'STORE',
                'name': 'Toko Qa AGR'
              },
              'userId': 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb',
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
                'code': 'MAINTAIN_PRODUK_SKU_O2O',
                'privilege': null
              }]
            }
          }
        })
      ),
      getPickupPointDetails: vi.fn((requestData, params, successCB, errorHandler, vm) => {
        successCB({
          body: {
            'success': true,
            'content': [{
              'code': 'PP-3096899',
              'name': '345345345',
              'defaultAddress': false,
              'archived': false
            },
            {
              'code': 'PP-3096896',
              'name': '345345345',
              'defaultAddress': true,
              'archived': false
            }],
            'metadata': {
              'pageSize': 20,
              'pageNumber': 0,
              'totalItems': 25
            }
          }
        })
        errorHandler({body: {errorMessage: 'some error'}})
      })
    }
  }
})

vi.mock('@vue3/api/product-listing-service', () => {
  return {
    default: {
      getActiveProductList: vi.fn((data, successCB, errorCB) => {
        successCB({
          data: {
            content: [{
              id: null,
              storeId: null,
              createdDate: 1579727522928
            }],
            metadata: {
              page: 0,
              size: 50,
              totalItems: 0
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      templateBulkUpdate: vi.fn((requestBody, params, successCB, errorCB) => {
        successCB({
          data: {
            success: true
          }
        })
        errorCB({body: {errorMessage: 'some error'}})
      }),
      templateBulkUpdateInstore: vi.fn((requestBody, successCB, errorCB) => {
        successCB({
          data: {
            success: true
          }
        })
        errorCB({body: {errorMessage: 'some error'}})
      }),
      templateBulkUpdateVat: vi.fn((requestBody, successCB, errorCB) => {
        successCB({
          data: {
            success: true
          }
        })
        errorCB({body: {errorMessage: 'some error'}})
      }),
      checkBulkProcessInQueue: vi.fn((params, successCB, errorCB) => {
        successCB({body: {
          'success': true,
          'value': {
            'bulkUpdateStatusFlag': true,
            'pendingRequestsCount': 1,
            'type': 'DOWNLOAD'
          }
        }})
        errorCB({
          body: {
            'success': false,
            'errorMessage': 'something went wrong'
          }
        })
      }),
      checkLogisticBulkProcessInQueue: vi.fn((successCB, errorCB) => {
        successCB({body: {
          'success': true,
          'value': {
            'inProgress': true
          }
        }})
        errorCB({
          body: {
            'success': false,
            'errorMessage': 'something went wrong'
          }
        })
      }),
      bulkUpdateDelete: vi.fn((reqBody, successCB, errorCB) => {
        successCB({
          data: {
            success: true
          }
        })
        errorCB({body: {errorMessage: 'some error'}})
      }),
      getLogisticTemplate: vi.fn((params, successCB, errorCB) => {
        successCB({body: {
          'success': true,
          'value': {
            'content': 'absjhabd',
            'name': 'sba'
          }
        }})
        errorCB({
          body: {
            'success': false,
            'errorMessage': 'something went wrong'
          }
        })
      }),
      templateLogisticBulkUpdate: vi.fn((reqBody, params, successCB, errorCB) => {
        successCB({body: {
          'success': true,
          'value': {
            'content': 'absjhabd',
            'name': 'sba'
          }
        }})
        errorCB({
          body: {
            'success': false,
            'errorMessage': 'something went wrong'
          }
        })
      }),
      downloadAllProducts: vi.fn(({data, params}, successCB, errorCB) => {
        successCB({
          body: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }),
      downloadAllProductsWithBasicInfo: vi.fn(({data, params}, successCB, errorCB) => {
        successCB({
          body: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})

const userDetails = {
  'username': 'swathi.salipalli@gdn-commerce.com',
  'name': 'Swathi Salipalli',
  'customFields': {'commissionType': 'TD'},
  'switchableMode': true,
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
    'code': 'some random code',
    'privilege': null
  }]
}
useCommonStore().mutateUserDetails(userDetails)

describe('BulkUpdateDownloadSection', () => {
  let component
  beforeEach(() => {
    component = shallowMount(BulkUpdateDownloadSection, {
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      },
      propsData: {
        requestObj: {
          requestBody: {},
          params: {}
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n
    })
    component.vm.file = {
      name: null,
      data: null,
      params: null
    }
    component.vm.bulkUpdateOptions = {
      'regular': {
        text: 'product-listing.regular',
        value: 'regular',
        isShown: true,
        isDisabled: false
      },
      'logistic': {
        text: 'product-listing.logisticProduct_name',
        value: 'logistic',
        isShown: true,
        isDisabled: false
      },
      'vat': {
        text: 'product-listing.vat',
        value: 'vat',
        isShown: false,
        isDisabled: false
      },
      'instore': {
        text: 'product-listing.instore',
        value: 'instore',
        isShown: false,
        isDisabled: false
      },
      'basicInfo': {
        text: 'product-listing.basic-info',
        value: 'basicInfo',
        isShown: false,
        isDisabled: false
      },
      'delete': {
        text: 'product-listing.delete',
        value: 'delete',
        isShown: true,
        isDisabled: false
      }
    }
    component.vm.bulkUpdateCounter = 0
    component.vm.categoryData = []
    component.vm.isSubmitBtnClick = true
    vitest.resetModules()
    vitest.clearAllMocks()
    useCommonStore().mutateSession({mode: {type: 'STORE'},
      modes: ['STORE', 'INTERNAL'],
      customFields: {'commissionType': 'TD'}})
  })
  it('init for CM merchant', () => {
    const useCommonStores = useCommonStore()
    const accessibilities = [{
      code: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_CHANGE-DATA',
      privilege: 'READ'
    }]
    let accessibilityMap = new Map()
    for (let i = 0; i < accessibilities.length; i++) {
      accessibilityMap.set(accessibilities[i].code, accessibilities[i].privilege)
    }
    useCommonStores.accessibilities = accessibilityMap
    const userData = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'customFields': {'commissionType': 'TD'},
      'switchableMode': true,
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
        'code': 'some random code',
        'privilege': null
      }, {
        code: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_CHANGE-DATA',
        privilege: 'READ'
      }
    ]
    }
    const businessPartnerDetail = {company: {offlineToOnlineFlag: true}}
    useCommonStores.businessPartner = businessPartnerDetail
    useCommonStores.userDetails = userData
    component.vm.init()
  })
  it('getUpdatedOptions', () => {
    expect(component.vm.getUpdatedOptions({
      'regular': {
        text: 'product-listing.regular',
        value: 'regular',
        isShown: true,
        isDisabled: false
      },
      'logistic': {
        text: 'product-listing.logisticProduct_name',
        value: 'logistic',
        isShown: true,
        isDisabled: false
      },
      'vat': {
        text: 'product-listing.vat',
        value: 'vat',
        isShown: false,
        isDisabled: false
      },
      'instore': {
        text: 'product-listing.instore',
        value: 'instore',
        isShown: false,
        isDisabled: false
      },
      'basicInfo': {
        text: 'product-listing.basic-info',
        value: 'basicInfo',
        isShown: false,
        isDisabled: false
      },
      'delete': {
        text: 'product-listing.delete',
        value: 'delete',
        isShown: true,
        isDisabled: false
      }
    })).toEqual([{'isDisabled': false, 'isShown': true, 'text': 'product-listing.regular', 'value': 'regular'},
      {'isDisabled': false, 'isShown': true, 'text': 'product-listing.logisticProduct_name', 'value': 'logistic'},
      {'isDisabled': false, 'isShown': true, 'text': 'product-listing.delete', 'value': 'delete'}])
  })
  it('downloadTemplateByType for instore', () => {
    expect(component.vm.downloadTemplateByType('instore')).toBeUndefined()
  })
  it('downloadTemplateByType for regular', () => {
    expect(component.vm.downloadTemplateByType('regular')).toBeUndefined()
  })
  it('downloadTemplateByType for var', () => {
    expect(component.vm.downloadTemplateByType('vat')).toBeUndefined()
  })
  it('downloadTemplateByType for delete', () => {
    expect(component.vm.downloadTemplateByType('delete')).toBeUndefined()
  })
  it('downloadTemplateByType for logistic', () => {
    expect(component.vm.downloadTemplateByType('logistic')).toBeUndefined()
  })
  it('setPromoTypes', () => {
    businessPartnerDetail.company.offlineToOnlineFlag = false
    useCommonStore().mutateBusinessPartner(businessPartnerDetail)
    expect(component.vm.setPromoTypes()).toBeUndefined()
  })

  it('setSelectedCategoryCode', () => {
    component.vm.setSelectedCategoryCode({'selectedCategoryCodes': ['123', '234']})
    expect(component.vm.selectedCategories).toEqual(['123', '234'])
  })
  it('base64ToArrayBuffer', () => {
    component.vm.base64ToArrayBuffer('hii')
  })

  it('downloadRegularTemplate', () => {
    expect(component.vm.downloadRegularTemplate()).toBeUndefined()
  })

  it('downloadBasicInfoTemplate', () => {
    component.vm.selectedValue = 'basicInfo'
    expect(component.vm.downloadRegularTemplate()).toBeUndefined()
  })
  it('downloadRegularTemplate with category selected', () => {
    component.vm.pickUpPoints = ['product-listing.all']
    component.vm.promoTypes = ['product-listing.all']
    component.vm.selectedCategories = ['CAT-1001']
    component.vm.checkDownloadInQueue()
    component.vm.checkBulkProcessInQueueSuccess({value: {bulkUpdateStatusFlag: true}})
    expect(component.vm.downloadRegularTemplate()).toBeUndefined()
  })
  it('checkBulkProcessInQueueSuccess', () => {
    expect(component.vm.checkBulkProcessInQueueSuccess({value: {bulkUpdateStatusFlag: false}})).toBeUndefined()
  })
  it('downloadLogisticTemplateAPISuccess', () => {
    expect(component.vm.downloadLogisticTemplateAPISuccess({body: {value: {content: []}}})).toBeUndefined()
  })
  it('selectedFilterValue if if case', () => {
    component.vm.selectedPromos = ['dsd']
    expect(component.vm.selectedFilterValue('product-listing.all', 'selectedPromos')).toBeUndefined()
  })
  it('selectedFilterValue if else case', () => {
    component.vm.selectedPromoss = ['dsd']
    expect(component.vm.selectedFilterValue('product-listing.all', 'selectedPromoss')).toBeUndefined()
  })
  it('selectedFilterValue else if case', () => {
    component.vm.selectedPromos = ['product-listing.all']
    expect(component.vm.selectedFilterValue('product-listing.alll', 'selectedPromos')).toBeUndefined()
  })
  it('selectedFilterValue else else case', () => {
    component.vm.selectedPromos = ['this.$t("product-listing.allll")']
    expect(component.vm.selectedFilterValue('product-listing.alll', 'selectedPromos')).toBeUndefined()
  })
  it('setSelectedPromos', () => {
    component.vm.selectedPromos = [undefined]
    component.vm.promoListFilterValues = [{name: 'product-listing.all'}]
    expect(component.vm.setSelectedPromos()).toBeUndefined()
  })
  it('togglePickupPointPopup', () => {
    component.vm.openPickupPointPopUp = false
    component.vm.togglePickupPointPopup()
    component.vm.selectedValue = 'basicInfo'
    component.vm.checkDownloadInQueue()
    expect(component.vm.openPickupPointPopUp).toBeTruthy()
  })

  it('savePickupPointsFromPopup', () => {
    const ppObj = {
      'product-listing.all': {
        name: 'product-listing.all',
        code: 'PP-0001'
      }
    }
    component.vm.savePickupPointsFromPopup(ppObj)
    expect(component.vm.selectedPickUpPoint).toBe(ppObj)
  })
  it('savePickupPointsFromPopup else', () => {
    expect(component.vm.savePickupPointsFromPopup({})).toBeUndefined()
  })
  it('resetFilterOnChangeBulkOption if', () => {
    component.vm.resetFilterOnChangeBulkOption()
    expect(component.vm.selectedPickUpPoint).toEqual({})
  })
  it('resetFilterOnChangeBulkOption else', () => {
    component.vm.selectedValue = 'vat'
    component.vm.resetFilterOnChangeBulkOption()
    expect(component.vm.selectedPickUpPoint).toEqual({})
  })
})
