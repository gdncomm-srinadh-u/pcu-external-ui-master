import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ProductInfo from '@vue3/components/RA-Product/js/product-info.js'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import productConstants from '@vue3/app-constants/ra-product-constants'
import searchService from '@vue3/api/search-service'
import commonMock from '@vue3/api-mock/common-mock.js'
import validationObj from '@vue3/app-constants/validation-object'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {searchStore} from '@vue3/store/module/search-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import commonActions from '@vue3/utils/common-actions'
import commonService from '@vue3/utils/common-service.js'
import productFieldTracker from '@vue3/utils/product-field-tracker.js'

setActivePinia(createPinia())
productConstants.pickupPoints['cnc'].value = false
productConstants.pickupPoints['offlineToOnline'].value = true
global.window.dataLayer = []
document.cookie = document.cookie = 'creationTutorialVisitedUser=[]'
document.cookie = document.cookie = 'multipPpTutorialVisitedUser=[]'
const productList = global.matchApiMockPath('/backend/product-external/api/products/filterByNameAndCategoryCodes', commonMock)

vi.mock('@vue3/utils/product-field-tracker.js', () => ({
  default: {
    trackFieldBlur: vi.fn()
  }
}))

vi.mock('@vue3/api/product-detail-service', () => {
  return {
    default: {
      isProductNameEditable: vi.fn((params, successCB, errorCB) => {
        successCB({
          body: {
            success: true,
            value: {
              'productSku': 'TOQ-15779-07778',
              'isSuccessfulOrderPlaced': true
            }
          }
        })
        errorCB({
          body: { errorMessage: 'some error' }
        })
      }),
      syncProduct: vi.fn((data, successCB, errorCB) => {
        successCB({
          body: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }
      ),
      unSyncProduct: vi.fn((data, successCB, errorCB) => {
        successCB({
          body: {
            success: true
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }
      )
    }
  }
})

searchService.getProductByNameAndCategoryCodes = vi.fn((params, reqData, success, errorHandler) =>
  success({body:
    {success: true,
      content: [{
        'productItemWebResponse': {
          'id': '84711c2a-b7c4-4bb2-a4b6-4253b9d14c4b',
          'generatedItemName': 'Sony 50cm Flat',
          'itemLength': null,
          'itemWidth': null,
          'itemHeight': null,
          'itemWeight': null,
          'itemDeliveryWeight': null,
          'upcCode': '01160729131423967',
          'skuCode': 'MTA-0300717-00001',
          'activated': true,
          'viewable': true,
          'hash': 'kfx3sHIur+RABovoGovI+EmI59e8rGg5V93zoGbWNdE=',
          'images': [{
            'id': '5686e387-0446-423f-9bc8-56277a40d615',
            'locationPath': '1price_sony-50cm-flat_full03.jpg',
            'sequence': 0,
            'markForDelete': false,
            'hashCode': null,
            'active': false,
            'mainImages': true
          }],
          'productItemAttributeValueResponses': null,
          'dangerousGoodsLevel': 0
        },
        'productId': '2c0bb6d7-6195-41bd-9c12-9b2e308d9c53',
        'productCode': 'MTA-0300717'
      }, {
        'productItemWebResponse': {
          'id': '5ddd0c01-fbd0-4360-9440-ca23332a9650',
          'generatedItemName': 'Sony 61cm Flat',
          'itemLength': null,
          'itemWidth': null,
          'itemHeight': null,
          'itemWeight': null,
          'itemDeliveryWeight': null,
          'upcCode': '01160729131429556',
          'skuCode': 'MTA-0300719-00001',
          'activated': true,
          'viewable': true,
          'hash': 'nbZ5ve3zM+tnsNPvUwKMLac8D/3fFVl7ERNyWlujaj0=',
          'images': [{
            'id': 'fc174b30-ab49-444b-803d-79a7240bc923',
            'locationPath': '1price_sony-60cm-flat_full03.jpg',
            'sequence': 0,
            'markForDelete': false,
            'hashCode': null,
            'active': false,
            'mainImages': true
          }],
          'productItemAttributeValueResponses': null,
          'dangerousGoodsLevel': 0
        },
        'productId': '5c713fe0-eebb-4fc4-b906-78a07b6c90ab',
        'productCode': 'MTA-0300719'
      }, {
        'productItemWebResponse': {
          'id': '10b54e4b-6c16-4f87-b8ef-7d99e269ba69',
          'generatedItemName': 'Sony 42cm UHD',
          'itemLength': null,
          'itemWidth': null,
          'itemHeight': null,
          'itemWeight': null,
          'itemDeliveryWeight': null,
          'upcCode': '01160729131439821',
          'skuCode': 'MTA-0300723-00001',
          'activated': true,
          'viewable': true,
          'hash': 'utgRD25vxmfH7tLWXX7LDzosqfe2e4jamGB3AVK8ioU=',
          'images': [{
            'id': '82090924-84b8-44b3-b134-584ef822328b',
            'locationPath': '1price_sony-42cm-uhd_full03.jpg',
            'sequence': 0,
            'markForDelete': false,
            'hashCode': null,
            'active': false,
            'mainImages': true
          }],
          'productItemAttributeValueResponses': null,
          'dangerousGoodsLevel': 0
        },
        'productId': 'c200e2ee-903e-4fcd-9039-a3b691e80315',
        'productCode': 'MTA-0300723'
      }, {
        'productItemWebResponse': {
          'id': 'cdd22dc2-9b83-4d9c-85dd-9ee72bd052d8',
          'generatedItemName': 'Sony 60cm LCD',
          'itemLength': null,
          'itemWidth': null,
          'itemHeight': null,
          'itemWeight': null,
          'itemDeliveryWeight': null,
          'upcCode': '011607291315476710',
          'skuCode': 'MTA-0300752-00001',
          'activated': true,
          'viewable': true,
          'hash': 'BjDaV7y8aGyOZpbXZ9HAEi3ZGX2MkT1BwPuwCx4Cw+o=',
          'images': [{
            'id': '7f403932-71f5-4754-926e-5966fd8090a3',
            'locationPath': '1price_sony-60cm-lcd_full03.jpg',
            'sequence': 0,
            'markForDelete': false,
            'hashCode': null,
            'active': false,
            'mainImages': true
          }],
          'productItemAttributeValueResponses': null,
          'dangerousGoodsLevel': 0
        },
        'productId': '2dc8dc77-d33e-4e07-ba14-1a9af76d0726',
        'productCode': 'MTA-0300752'
      }, {
        'productItemWebResponse': {
          'id': '3a30d5df-07db-407e-9c85-54ff7518a6a9',
          'generatedItemName': 'Sony 42cm LCD',
          'itemLength': null,
          'itemWidth': null,
          'itemHeight': null,
          'itemWeight': null,
          'itemDeliveryWeight': null,
          'upcCode': '01160729131555927',
          'skuCode': 'MTA-0300755-00001',
          'activated': true,
          'viewable': true,
          'hash': 'Ets9j6JAYqrNQGEyDZ6vt4KGRz6R/74A4zZwjvfG3/k=',
          'images': [{
            'id': '711b2f60-9134-483b-8ad4-5977c04845f3',
            'locationPath': '1price_sony-42cm-lcd_full03.jpg',
            'sequence': 0,
            'markForDelete': false,
            'hashCode': null,
            'active': false,
            'mainImages': true
          }],
          'productItemAttributeValueResponses': null,
          'dangerousGoodsLevel': 0
        },
        'productId': 'c5a3c63f-beb4-44c6-9f8b-89bcd081a16a',
        'productCode': 'MTA-0300755'
      }, {
        'productItemWebResponse': {
          'id': '084272a3-d5e8-4ee9-aa8f-b453d378a5bb',
          'generatedItemName': 'Sony NW-WS413 Walkman - Black [4 GB/Waterproof] Diedit lagi',
          'itemLength': null,
          'itemWidth': null,
          'itemHeight': null,
          'itemWeight': null,
          'itemDeliveryWeight': null,
          'upcCode': '01160826131853357',
          'skuCode': 'MTA-0305281-00001',
          'activated': true,
          'viewable': true,
          'hash': '8elR1/FGTvMUOXr3JNYte25hFZIiApYFY2zUEux/a8g=',
          'images': [{
            'id': 'fcf09e9f-d362-4d75-babf-ea69dfb1d913',
            'locationPath': 'sony_sony-nw-ws413-walkman---black--4-gb-waterproof-and-dustproof-_full09.jpg',
            'sequence': 4,
            'markForDelete': false,
            'hashCode': '149b95912aa7f3c49c963d683910e81d',
            'active': false,
            'mainImages': true
          }],
          'productItemAttributeValueResponses': null,
          'dangerousGoodsLevel': 0
        },
        'productId': '30ddd78e-30a2-4265-aa52-bff8924978f4',
        'productCode': 'MTA-0305281'
      }],
      'metadata': {
        'page': 0,
        'size': 10,
        'totalItems': 6
      }}
  })
)

describe('ProductInfo', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ProductInfo, {
      global: {
        plugins: []
      },
      i18n,
      propsData: {
        pageName: 'edit',
        isNeedCorrection: true,
        vendorNeedCorrectionData: {
          vendorErrorFields: ['productName'],
          merchantModifiedFields: [],
          itemNotes: [{
            vendorErrorFields: ['images'],
            merchantModifiedFields: ['images']
          }]
        },
      },
      mocks: {
        $router: [],
        $route: {
          query: {bundleProduct: 'true'}
        },
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('data of bread crumb object', () => {
    document.cookie = document.cookie = 'productNameSuggestionRecommendationKey=true'
    document.cookie = document.cookie = 'Partners-Signature=true'
    expect(typeof ProductInfo.data).toBe('function')
  })
  it('Free Sample For False', () => {
    component.vm.pageName = 'flow1'
    component.vm.defaultShippingConfig = {
      offlineToOnline: {
        value: false
      },
      cnc: {
        value: false
      }
    }
    component.vm.freeSampleFlag = false
    expect(component.vm.toggleFreeSample()).toBeUndefined()
    component.vm.isDlsDialogBoxOpen = false
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
  })
  it('Free Sample Close DialogBox', () => {
    component.vm.closeDialogBox({type: 'confirm'})
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
    expect(component.vm.freeSampleFlag).toBe(true)
  })
  it('Free Sample Close DialogBox', () => {
    component.vm.closeDialogBox({type: 'cancel'})
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
    expect(component.vm.freeSampleFlag).toBe(false)
  })
  it('promo labels preorder and instore', () => {
    component.vm.defaultShippingConfig = {
      offlineToOnline: {
        value: false
      },
      cnc: {
        value: false
      }
    }
    component.vm.itemSkuDetails.promoLabels = ['PREORDER', 'INSTORE']
    component.vm.freeSampleFlag = true
    component.vm.toggleFreeSample()
    expect(component.vm.isDlsDialogBoxOpen).toBe(true)
  })
  it('warining popup preorder and instore', () => {
    component.vm.pageName = 'edit'
    component.vm.defaultShippingConfig = {
      offlineToOnline: {
        value: false
      },
      cnc: {
        value: false
      }
    }
    component.vm.itemSkuDetails.promoLabels = ['PREORDER', 'INSTORE']
    component.vm.freeSampleFlag = true
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue('false')
    component.vm.toggleFreeSample()
    expect(component.vm.isDlsDialogBoxOpen).toBe(true)
  })
  it('warining popup instore in promolabels', () => {
    component.vm.pageName = 'edit'
    component.vm.defaultShippingConfig = {
      offlineToOnline: {
        value: false
      },
      cnc: {
        value: false
      }
    }
    component.vm.itemSkuDetails.promoLabels = ['INSTORE']
    component.vm.freeSampleFlag = true
    component.vm.toggleFreeSample()
    expect(component.vm.isDlsDialogBoxOpen).toBe(true)
  })
  it('warining popup preorder in promolabels', () => {
    component.vm.pageName = 'edit'
    component.vm.itemSkuDetails.promoLabels = ['PROMO']
    component.vm.defaultShippingConfig = {
      offlineToOnline: {
        value: false
      },
      cnc: {
        value: false
      }
    }
    validationObj.preOrderSection.isPreOrder = true
    component.vm.itemSkuDetails.promoLabels = ['PREORDER']
    component.vm.freeSampleFlag = true
    component.vm.toggleFreeSample()
    expect(component.vm.isDlsDialogBoxOpen).toBe(true)
  })
  it('warining popup preorder in promolabels', () => {
    component.vm._props.pageName = 'flow2'
    component.vm.itemSkuDetails.promoLabels = ['PROMO']
    component.vm.defaultShippingConfig = {
      offlineToOnline: {
        value: false
      },
      cnc: {
        value: false
      }
    }
    validationObj.preOrderSection.isPreOrder = true
    component.vm.itemSkuDetails.promoLabels = ['PREORDER']
    component.vm.freeSampleFlag = true
    component.vm.toggleFreeSample()
    expect(component.vm.isDlsDialogBoxOpen).toBe(true)
  })
  it('warining popup preorder in promolabels', () => {
    component.vm.defaultShippingConfig = {
      offlineToOnline: {
        value: false
      },
      cnc: {
        value: false
      }
    }
    validationObj.preOrderSection.isPreOrder = false
    component.vm.freeSampleFlag = false
    component.vm.toggleFreeSample()
    component.vm.isDlsDialogBoxOpen = false
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
  })

  it('warining popup promo', () => {
    component.vm.pageName = 'edit'
    component.vm.defaultShippingConfig = {
      offlineToOnline: {
        value: false
      },
      cnc: {
        value: false
      }
    }
    component.vm.itemSkuDetails.promoLabels = ['PROMO']
    component.vm.freeSampleFlag = true
    component.vm.toggleFreeSample()
    expect(component.vm.isDlsDialogBoxOpen).toBe(true)
  })
  it('warining popup for instore true in edit page', () => {
    component.vm.pageName = 'edit'
    component.vm.itemSkuDetails.promoLabels = []
    component.vm.defaultShippingConfig = {
      offlineToOnline: {
        value: true
      },
      cnc: {
        value: true
      }
    }
    component.vm.freeSampleFlag = true
    component.vm.toggleFreeSample()
    expect(component.vm.isDlsDialogBoxOpen).toBe(true)
  })
  it('warining popup for instore true in flow1 page', () => {
    component.vm.itemSkuDetails.promoLabels = []
    component.vm.defaultShippingConfig = {
      offlineToOnline: {
        value: true
      },
      cnc: {
        value: true
      }
    }
    component.vm.freeSampleFlag = true
    component.vm.toggleFreeSample()
    expect(component.vm.isDlsDialogBoxOpen).toBe(true)
  })
  it('warining popup for instore true in flow1 page else case', () => {
    component.vm.itemSkuDetails.promoLabels = []
    productConstants.pickupPoints['offlineToOnline'].value = false
    component.vm.defaultShippingConfig = {
      offlineToOnline: {
        value: false
      },
      cnc: {
        value: false
      }
    }
    component.vm.freeSampleFlag = true
    component.vm.toggleFreeSample()
    expect(component.vm.isDlsDialogBoxOpen).toBe(true)
  })
  it('warining popup for cnc true', () => {
    component.vm.itemSkuDetails.promoLabels = []
    component.vm.defaultShippingConfig = {
      cnc: {
        value: true
      },
      offlineToOnline: {
        value: false
      }
    }
    productConstants.pickupPoints['cnc'].value = true
    component.vm.freeSampleFlag = true
    component.vm.toggleFreeSample()
    expect(component.vm.isDlsDialogBoxOpen).toBe(true)
  })
  it('Free Sample For False', () => {
    component.vm.defaultShippingConfig = {
      offlineToOnline: {
        value: false
      },
      cnc: {
        value: false
      }
    }
    component.vm.freeSampleFlag = false
    component.vm.toggleFreeSample()
    component.vm.isDlsDialogBoxOpen = false
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
  })
  it('Free sample Close Warning DialogBox', () => {
    component.vm.closeWarningDialogBox()
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
    expect(component.vm.freeSampleFlag).toBe(false)
  })
  it('validateData for product brand field', () => {
    expect(component.vm.validateData('brand')).toBeUndefined()
  })
  it('validateData for product name field', () => {
    expect(component.vm.validateData('productName')).toBeUndefined()
  })
  it('validateData for product name field for copy product', () => {
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = true
    flow1Stores.originalProductName = 'appl'
    component.vm.productCopyNameValidator = {
      name: 'productName',
      validationFun: 'isDuplicateProductName',
      value: 'apple',
      isValid: true
    }
    expect(component.vm.validateData('productName')).toBeUndefined()
  })
  it('beforePageLoad', () => {
    expect(component.vm.beforePageLoad()).toBeUndefined()
  })
  it('isUseExistingProductNameSelected', () => {
    component.vm.bundleCreationRadioButton = 0
    expect(component.vm.isUseExistingProductNameSelected).toBeTruthy()
  })
  it('isUseExistingProductNameSelected', () => {
    component.vm.bundleCreationRadioButton = 1
    expect(component.vm.isUseExistingProductNameSelected).toBeFalsy()
  })
  it('blur for valid name', () => {
    component.vm.validator.productName.isValid = true
    expect(component.vm.blur()).toBeUndefined()
  })
  it('blur for invalid name', () => {
    component.vm.validator.productName.isValid = false
    expect(component.vm.blur()).toBeUndefined()
  })
  it('blur should call tracker when pageName is flow1', () => {
    vi.clearAllMocks()
    component.vm.pageName = 'flow1'
    useCommonStore().pagesNames = 'flow1'
    component.vm.validator.productName.value = 'Test Product'
    component.vm.blur()
    expect(productFieldTracker.trackFieldBlur).toHaveBeenCalledWith('product_name', 'Test Product')
  })
  it('onEnter', () => {
    expect(component.vm.onEnter()).toBeUndefined()
  })
  it('getPrdSuggestionsOnInput', () => {
    expect(component.vm.getPrdSuggestionsOnInput()).toBeUndefined()
  })
  it('hideNameSuggestions', () => {
    expect(component.vm.hideNameSuggestions()).toBeUndefined()
  })
  it('getNameSuggestions isLoading true', () => {
    component.vm.pageName = 'someName'
    component.vm.validator['productName']['value'] = 'apple'
    component.vm.showBrandSuggestions = true
    component.vm.showRecommedationFromCookie = true
    expect(component.vm.getNameSuggestions(0, true)).toBeUndefined()
  })
  it('getNameSuggestions isLoading false', () => {
    component.vm.pageName = 'someName'
    component.vm.validator['productName']['value'] = 'apple'
    component.vm.showBrandSuggestions = true
    component.vm.showRecommedationFromCookie = true
    expect(component.vm.getNameSuggestions(0, false)).toBeUndefined()
  })
  it('callOnNameSuggestionsSuccess', () => {
    const searchStores = searchStore()
    searchStores.searchProduct.productList = {content: []}
    expect(component.vm.callOnNameSuggestionsSuccess()).toBeUndefined()
  })
  it('scrollMore if', () => {
    document.getElementById = () => {
      return {offsetHeight: 155,
        scrollTop: 10,
        scrollHeight: 166,
        addEventListener: () => {
          return true
        }
      }
    }
    expect(component.vm.scrollMore()).toBeUndefined()
  })
  it('scrollMore else', () => {
    document.getElementById = () => {
      return null
    }
    expect(component.vm.scrollMore()).toBeUndefined()
  })
  it('callOnNameSuggestionsFailure', () => {
    expect(component.vm.callOnNameSuggestionsFailure({
      body: {
        errorMessage: '{org.hibernate.validator.constraints.NotEmpty.message}'
      }
    })).toBeUndefined()
  })
  it('method loadMore with total pages length 2', () => {
    const searchStores = searchStore()
    searchStores.searchProduct.productList.pageMetaData = {
      'page': 0,
      'size': 10,
      'totalItems': 16
    }
    expect(component.vm.loadMore()).toBeUndefined()
  })

  it('method loadMore with total pages length 1', () => {
    const searchStores = searchStore()
    searchStores.searchProduct.productList.pageMetaData = productList.metadata
    expect(component.vm.loadMore()).toBeUndefined()
    commonService.setValuesInCookie('creationTutorialVisitedUser', (10 * 365 * 24 * 60 * 60), 'EDE4B0BA9889DAADF98099779F4B5B39A24AC64ECAC593CA1BD25E70B950A9C8')
  })
  it('init if condition disable field', () => {
    component.vm.pageName = 'edit'
    const userData = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'userId': '123',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD'
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }]
    }
    const commonStore = useCommonStore()
    commonStore.userDetails = userData
    component.vm.getItemSkuInfo.productEditable = false
    component.vm.getItemSkuInfo.disableUnSync = true
    component.vm.getIsProductSync = true
    const businessPartners = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'TD',
        salesChannel: ['BLIBLI FOR BUSINESS'],
        cncActivated: true
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    commonStore.businessPartner = businessPartners
    commonStore.featureSwitchData = {multiPickupPointEnabled: true, mppForWhEnabled: true}
    document.cookie = document.cookie = 'creationTutorialVisitedUser=["cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb"]'
    commonService.setValuesInCookie('creationTutorialVisitedUser', (10 * 365 * 24 * 60 * 60), 'EDE4B0BA9889DAADF98099779F4B5B39A24AC64ECAC593CA1BD25E70B950A9C8')
    expect(component.vm.init()).toBeUndefined()
  })
  it('init if condition disable field 2', () => {
    component.vm.pageName = 'flow1'
    const userData = {
      'username': 'swati_s_qa2@mailinator.com',
      'userId': 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD'
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }]
    }
    const commonStore = useCommonStore()
    commonStore.userDetails = userData
    const businessPartners = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'TD',
        salesChannel: ['BLIBLI FOR BUSINESS'],
        cncActivated: true
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    commonStore.businessPartner = businessPartners
    commonStore.featureSwitchData = {multiPickupPointEnabled: true, mppForWhEnabled: true, enableSchedulesAtL5: true}
    document.cookie = document.cookie = 'creationTutorialVisitedUser=["cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb4", "cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb"]'
    component.vm.getItemSkuInfo.productEditable = false
    component.vm.getItemSkuInfo.disableUnSync = true
    component.vm.getIsProductSync = true
    expect(component.vm.init()).toBeUndefined()
  })
  it('init if condition disable field 3', () => {
    component.vm.pageName = 'flow1'
    const userData = {
      'username': 'swati_s_qa2@mailinator.com',
      'userId': 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD'
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }]
    }
    const commonStore = useCommonStore()
    commonStore.userDetails = userData
    const businessPartners = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'TD',
        salesChannel: ['BLIBLI FOR BUSINESS'],
        cncActivated: true
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    component.vm.defaultShippingConfig = {
      offlineToOnline: {
        value: false
      },
      cnc: {
        value: false
      }
    }
    component.vm.itemSkuDetails.promoLabels = ['PREORDER', 'INSTORE']
    component.vm.freeSampleFlag = true
    commonStore.businessPartner = businessPartners
    commonStore.featureSwitchData = {multiPickupPointEnabled: true, mppForWhEnabled: true, enableSchedulesAtL5: true}
    component.vm._props.isNeedCorrection = false
    component.vm._props.pageName = 'edit'
    expect(component.vm.isScheduleTabEnabled).toBe(true)
    component.vm.toggleFreeSample()
    document.cookie = document.cookie = 'creationTutorialVisitedUser=["cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb4", "cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb"]'
    component.vm.getItemSkuInfo.productEditable = false
    component.vm.getItemSkuInfo.disableUnSync = true
    component.vm.getIsProductSync = true
    expect(component.vm.init()).toBeUndefined()
  })
  it('init else condition disable field', () => {
    const userData = {
      'username': 'swati_s_qa2@mailinator.com',
      'userId': 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD'
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }]
    }
    const commonStore = useCommonStore()
    commonStore.userDetails = userData
    const businessPartners = {
      activated: true,
      activationDate: null,
      businessPartnerCode: 'TOQ-15120',
      businessPartnerName: 'Toko QA TD',
      businessPartnerType: '1',
      id: '56931bd2e4b04e69cd0759a7',
      markForDelete: false,
      merchantStatus: 'ACTIVE',
      company: {
        merchantDeliveryType: 'PICKUP',
        merchantType: 'TD',
        salesChannel: ['BLIBLI FOR BUSINESS'],
        cncActivated: true
      },
      viewable: false,
      multiDefaultAddressFlag: true
    }
    commonStore.businessPartner = businessPartners
    commonStore.featureSwitchData = {multiPickupPointEnabled: true, mppForWhEnabled: true}
    component.vm.pageName = 'edit'
    component.vm.getItemSkuInfo.productEditable = true
    commonService.checkUserIdInCookieExists('creationTutorialVisitedUser', 'cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb')
    expect(component.vm.init()).toBeUndefined()
  })
  it('init if condition', () => {
    component.vm.pageName = 'edit'
    expect(component.vm.init()).toBeUndefined()
  })
  it('init else condition', () => {
    document.cookie = document.cookie = 'multipPpTutorialVisitedUser=["cd9d51a9-0091-1ae0-69ad-6e239b8b7cfb"]'
    commonService.setValuesInCookie('multipPpTutorialVisitedUser', (10 * 365 * 24 * 60 * 60), 'EDE4B0BA9889DAADF98099779F4B5B39A24AC64ECAC593CA1BD25E70B950A9C8')
    component.vm.pageName = 'edit'
    expect(component.vm.init()).toBeUndefined()
  })
  it('init freeSample if condition', () => {
    component.vm.pageName = 'edit'
    component.vm.freeSampleFlag = true
    expect(component.vm.init()).toBeUndefined()
  })
  it('init freeSample else condition', () => {
    component.vm.pageName = 'flow1'
    component.vm.freeSampleFlag = false
    expect(component.vm.init()).toBeUndefined()
  })
  it('callOnSyncOrUnSyncFail', () => {
    const err = {
      body: {
        success: false,
        errorCode: 'ERR-PBP100001'
      }
    }
    expect(component.vm.callOnSyncOrUnSyncFail(err)).toBeUndefined()
  })

  it('callOnSyncOrUnSyncFail', () => {
    const err = {
      body: {
        success: false,
        errorCode: 'ERR-PBP100002'
      }
    }
    expect(component.vm.callOnSyncOrUnSyncFail(err)).toBeUndefined()
  })

  it('callOnSyncOrUnSyncFail', () => {
    const err = {
      body: {
        success: false,
        errorCode: 'ERR-PBP100003'
      }
    }
    expect(component.vm.callOnSyncOrUnSyncFail(err)).toBeUndefined()
  })

  it('callOnSyncOrUnSyncFail', () => {
    const err = {
      body: {
        success: false,
        errorCode: 'ERR-PBP100004'
      }
    }
    expect(component.vm.callOnSyncOrUnSyncFail(err)).toBeUndefined()
  })
  it('syncProductToMaster for cancel for sync', () => {
    const productDetailStores = productDetailStore()
    component.vm.syncOrUnSycProduct({type: 'cancel', data: 'sync'})
    expect(productDetailStores.getIsProductSync).toBe(false)
  })
  it('syncProductToMaster for confirm for sync', () => {
    const productDetailStores = productDetailStore()
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name'}]}
    component.vm.syncOrUnSycProduct({type: 'confirm', data: 'sync'})
    productDetailStores.isProductSync = true
    expect(productDetailStores.getIsProductSync).toBe(true)
  })

  it('syncProductToMaster for confirm for Unsync', () => {
    const productDetailStores = productDetailStore()
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name'}]}
    component.vm.syncOrUnSycProduct({type: 'confirm', data: 'unSync'})
    expect(productDetailStores.getIsProductSync).toBe(false)
  })

  it('syncProductToMaster for cancel for unSync', () => {
    const productDetailStores = productDetailStore()
    component.vm.syncOrUnSycProduct({type: 'cancel', data: 'unSync'})
    expect(productDetailStores.getIsProductSync).toBe(false)
  })

  it('Sync For True', () => {
    expect(component.vm.syncSwitch(true)).toBeUndefined()
    expect(component.vm.isDlsDialogBoxOpen).toBe(true)
  })
  it('Sync For False', () => {
    expect(component.vm.syncSwitch(false)).toBeUndefined()
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
  })

  it('Unsync For True', () => {
    expect(component.vm.unsyncSwitch(true)).toBeUndefined()
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
  })
  it('Unsync For False', () => {
    expect(component.vm.unsyncSwitch(false)).toBeUndefined()
    expect(component.vm.isDlsDialogBoxOpen).toBe(true)
  })
  it('Sync and Unsync Close DialogBox', () => {
    component.vm.syncAndUnsync = false
    const productDetailStores = productDetailStore()
    productDetailStores.productItemPickupPoint = {content: [{itemSku: 'TOQ-15100-10000-112000', itemName: 'product item name'}]}
    component.vm.closeSyncDialogBox({type: 'confirm'})
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
  })
  it('Sync and Unsync Close DialogBox else case', () => {
    component.vm.syncAndUnsync = true
    component.vm.closeSyncDialogBox({type: 'cancel'})
    expect(component.vm.isDlsDialogBoxOpen).toBe(false)
    expect(component.vm.syncAndUnsync).toBe(true)
  })
  it('routeToList', () => {
    expect(component.vm.routeToList('TOQ-1234-12032')).toBeUndefined()
  })
  it('Sync and Unsync Close DialogBox', () => {
    component.vm.getIsProductSync = true
    expect(component.vm.callOnSyncOrUnSyncSuccess())
    expect(component.vm.disableSyncOrUnSync).toBe(false)
  })
  it('Sync and Unsync Close DialogBox', () => {
    component.vm.getIsProductSync = false
    expect(component.vm.callOnSyncOrUnSyncSuccess())
    expect(component.vm.disableSyncOrUnSync).toBe(false)
  })

  it('callOnSyncOrUnSyncFail', () => {
    expect(component.vm.callOnSyncOrUnSyncFail(null)).toBeUndefined()
  })

  it('applyInfo', () => {
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.isExistingProduct = true
    component.vm.applyInfo('TOQ-1234-0001')
    expect(flow1Stores.getIsExistingProduct).toEqual(true)
  })
  it('checkDontShowRecommendations', () => {
    expect(component.vm.checkDontShowRecommendations()).toBeUndefined()
  })
  it('isNeedRevision', () => {
    expect(component.vm.isNeedRevision('productName')).toBeTruthy()
  })
  it('isRevised', () => {
    expect(component.vm.isRevised('productName')).toBeFalsy()
  })
  it('madeCorrectionToFields with isNeedCorrection as false', () => {
    component = shallowMount(ProductInfo, {
      propsData: {
        isNeedCorrection: false,
        vendorNeedCorrectionData: {
          vendorErrorFields: ['productName'],
          merchantModifiedFields: [],
          itemNotes: [{
            vendorErrorFields: ['images'],
            merchantModifiedFields: []
          }]
        }
      },
      mocks: {
        $route: {query: {params: 'productName'}}
      }
    })
    expect(component.vm.madeCorrectionToFields('productName')).toBeUndefined()
  })
  it('scrollToBottom', () => {
    expect(component.vm.scrollToBottom({offsetHeight: 156, scrollTop: 10, scrollHeight: 166})).toBeUndefined()
  })
  it('madeCorrectionToFields with isNeedCorrection as true', () => {
    expect(component.vm.madeCorrectionToFields('productName')).toBeUndefined()
    expect(component.vm.isAllRevised).toBeFalsy()
  })
  it('refreshCopyPage', () => {
    component = shallowMount(ProductInfo, {
      i18n,
      propsData: {
        pageName: 'edit',
        isNeedCorrection: true,
        vendorNeedCorrectionData: {
          vendorErrorFields: ['productName'],
          merchantModifiedFields: [],
          itemNotes: [{
            vendorErrorFields: ['images'],
            merchantModifiedFields: ['images']
          }]
        }
      },
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {params: 'productName'}},
        $toast: {
          open: vi.fn()
        }
      }
    })
    expect(component.vm.refreshCopyPage()).toBeUndefined()
  })
  it('toggleFreeSampleWarningPopup', () => {
    component.vm.pageName = 'flow1'
    component.vm.defaultShippingConfig = {
      offlineToOnline: {
        value: true
      },
      cnc: {
        value: true
      }
    }
    component.vm.validatorSalesOption = {
      instore: true
    }
    // productConstants.pickupPoints['offlineToOnline'].value = true
    expect(component.vm.toggleFreeSampleWarningPopup()).toBeUndefined()
  })
  it('toggleFreeSampleWarningPopup else', () => {
    component.vm.pageName = 'flow1'
    component.vm.defaultShippingConfig = {
      offlineToOnline: {
        value: false
      },
      cnc: {
        value: true
      }
    }
    // productConstants.pickupPoints['offlineToOnline'].value = false
    commonActions.isInstoreSwitchEnabled = vi.fn().mockReturnValue('true')
    expect(component.vm.toggleFreeSampleWarningPopup()).toBeUndefined()
  })
  it('toggleBrandListMobile', () => {
    expect(component.vm.toggleBrandListMobile()).toBeUndefined()
  })
  it('selectedBrandMobile', () => {
    expect(component.vm.selectedBrandMobile({value: 'Apple'})).toBeUndefined()
  })
  it('getProductNameErrorMessage with restricted keyword and flase', () => {
    component.vm.validator = {
      productName: {
        value: 'apple alcohol',
        isValid: false
      }
    }
    expect(component.vm.getProductNameErrorMessage).toEqual('error-messages.restricted-keyword-error')
  })
  it('getProductNameErrorMessage with out value flase', () => {
    component.vm.validator = {
      productName: {
        value: '',
        isValid: false
      }
    }
    expect(component.vm.getProductNameErrorMessage).toEqual('error-messages.must-be-filled')
  })
  it('getProductNameErrorMessage with duplicate value flase for duplicate product', () => {
    component.vm.validator = {
      productName: {
        value: 'apple',
        isValid: false
      }
    }
    component.vm.productCopyNameValidator.isValid = false
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = true
    expect(component.vm.getProductNameErrorMessage).toEqual('error-messages.copy-prod-error')
  })
  it('getProductNameErrorMessage valid data', () => {
    component.vm.validator = {
      productName: {
        value: 'apple',
        isValid: true
      }
    }
    const flow1Stores = flow1Store()
    flow1Stores.isDuplicateProduct = false
    expect(component.vm.getProductNameErrorMessage).toEqual('ra_product.format')
  })
  it('getProductNameErrorMessage with bundleProduct', () => {
    component = shallowMount(ProductInfo, {
      i18n,
      propsData: {
        pageName: 'edit',
        isNeedCorrection: true,
        vendorNeedCorrectionData: {
          vendorErrorFields: ['productName'],
          merchantModifiedFields: [],
          itemNotes: [{
            vendorErrorFields: ['images'],
            merchantModifiedFields: ['images']
          }]
        }
      },
      mocks: {
        $router: {go: vi.fn()},
        $route: {query: {bundleProduct: 'true'}},
        $toast: {
          open: vi.fn()
        }
      }
    })
    component.vm.validator = {
      productName: {
        value: 'apple',
        isValid: true
      }
    }
    const flow1Stores = flow1Store()
    const useCommonStores = useCommonStore()
    flow1Stores.isDuplicateProduct = false
    useCommonStores.featureSwitchData.productBundlingEnabled = true
    component.vm.isBundleProduct =  true
    useCommonStores.businessPartner.company.merchantType = 'TD'
    component.vm.$route.query = {bundleProduct: 'true'}
    expect(component.vm.getProductNameErrorMessage).toEqual('bundle_product.format')
  })
  it('toggleRestrictedKeywordPopup', () => {
    component.vm.openRestrictedPopup = false
    const useCommonStores = useCommonStore()
    useCommonStores.keywordValidationList = [{keywordId: 'KEY_101', keyword: 'alcohol'}, {keywordId: 'KEY_102', keyword: 'guns'}]
    validationObj.productInfo = {
      productName: {
        value: 'guns'
      }
    }
    component.vm.toggleRestrictedKeywordPopup()
    expect(component.vm.openRestrictedPopup).toBeTruthy()
  })

  it('toggleRestrictedKeywordPopup if no restricted keyword present', () => {
    component.vm.openRestrictedPopup = false
    const useCommonStores = useCommonStore()
    useCommonStores.keywordValidationList = []
    validationObj.productInfo = {
      productName: {
        value: 'guns'
      }
    }
    component.vm.toggleRestrictedKeywordPopup()
    expect(component.vm.openRestrictedPopup).toBeTruthy()
  })

  it('toggleRestrictedKeywordPopup', () => {
    component.vm.openRestrictedPopup = true
    component.vm.toggleRestrictedKeywordPopup()
    expect(component.vm.openRestrictedPopup).toBeFalsy()
  })

  it('init', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.businessPartner.official = true
    expect(component.vm.init()).toBeFalsy()
  })
  it('hideProductNamesList', () => {
    expect(component.vm.hideProductNamesList()).toBeUndefined()
  })
  it('getProductNamesList if case', () => {
    component.vm._props.pageName = 'flow1'
    component.vm.selectedProduct = 'apple'
    expect(component.vm.getProductNamesList()).toBeUndefined()
  })
  it('getProductNamesList if case merchantType TD', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.businessPartner = {
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        merchantType: 'TD'
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: true
    }
    component.vm._props.pageName = 'flow1'
    component.vm.selectedProduct = 'apple'
    expect(component.vm.getProductNamesList()).toBeUndefined()
  })
  it('getProductNamesList else case', () => {
    component.vm.selectedProduct = 'a'
    expect(component.vm.getProductNamesList()).toBeUndefined()
  })
  it('callOnProductNameSuggestionsSuccess else case', () => {
    expect(component.vm.callOnProductNameSuggestionsSuccess({
      "body": {
          "content": [
              {
                  "productSku": "FBB-60021-00065",
                  "productName": "check fbb for> 50 variants",
                  "variantCount": 110,
                  "categoryName": "Android",
                  "imageUrl": "/catalog-image/98/MTA-48702715/apple_donut_-_bakery_check_fbb_for-_50_variants_full01_qr2yakrq.jpg",
                  "l5Count": 440
              },
              {
                  "productSku": "FBB-60021-00063",
                  "productName": "fulfil_01",
                  "variantCount": 2,
                  "categoryName": "Android",
                  "imageUrl": "/catalog-image/101/MTA-48701557/lg_fulfil-01_full01_ipdrf5lb.jpg",
                  "l5Count": 6
              },
          ]
      }
  })).toBeUndefined()
  })
  it('callOnProductNameSuggestionsSuccess if case', () => {
    expect(component.vm.callOnProductNameSuggestionsSuccess({
      "body": {
          "content": []
      }
  })).toBeUndefined()
  })
  it('applySelectedProductInfo', () => {
    const flow1Stores = flow1Store()
    flow1Stores.createNewProduct.isExistingProduct = true
    component.vm.applySelectedProductInfo('TOQ-1234-0001')
    expect(flow1Stores.getIsExistingProduct).toEqual(true)
  })
  it('onEnterBundleSearch', () => {
    component.vm.selectedProduct = 'apple'
    expect(component.vm.onEnterBundleSearch()).toBeUndefined()
  })
  it('emitBundleRadioValue', () => {
    component.vm.emitBundleRadioValue()
    expect(component.emitted('selectedBundleRadioValue')).toBeTruthy()
  })
  it('checkBundlingEligible', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {productBundlingEnabled: true, productBundlingEligibleMerchants: 'TD'}
    useCommonStores.businessPartner = {company: {'merchantType': 'TD'}}
    expect(commonActions.checkBundlingEligible()).toBeTruthy()
    // expect(component.vm.checkBundlingEligible).toBeTruthy()
  })
  it('bundle product creation flow', () => {
    component = shallowMount(ProductInfo, {
      propsData: {
        isNeedCorrection: false
      },
      mocks: {
        $route: {query: {productName: 'test_product', bundleProduct: true}}
      }
    })
    const useCommonStores = useCommonStore()
    validationObj.bundleProduct = true
    useCommonStores.featureSwitchData = {productBundlingEnabled: true, productBundlingEligibleMerchants: 'TD'}
    useCommonStore().mutateBusinessPartner({company: {'merchantType': 'TD'}})
    expect(validationObj.productInfo.productName.value).toBe('test_product')
    expect(validationObj.bundleProduct).toBeTruthy()
  })
  it('checkOrderStatus', () => {
    window.location.href = ''
    expect(component.vm.checkOrderStatus()).toBeUndefined()
  })

  it('checkOrderStatus', () => {
    window.location.href = '/need-correction'
    expect(component.vm.checkOrderStatus()).toBeUndefined()
  })
  it('checkFreeSampleForPPAccess', () => {
    const userDetails = {
      'username': 'swathi.salipalli@gdn-commerce.com',
      'name': 'Swathi Salipalli',
      'mode': {
        'code': 'TOQ-60003',
        'type': 'STORE',
        'name': 'Toko Qa AGR'
      },
      'customFields': {
        'onboardingStatus': 'ONBOARD',
        'onboardingSteps': ['PAYMENT-AND-LEGAL']
      },
      'menus': [{
        'code': 'PRODUCT',
        'subs': [{
          'code': 'MANAGE-PRODUCT'
        }, {
          'code': 'PRODUCT-FBB'
        }]
      }],
      'modes': ['STORE', 'INTERNAL'],
      'pickupPoints': ['ABC-123', '234']
    }
    const useCommonStores = useCommonStore()
    useCommonStores.userDetails = userDetails
    const pds = productDetailStore()
    pds.itemSkuDetail = {'pickupPointCodes': ['ABC-123', '234']}
    commonActions.isPPAccessFeatureAndMultiPickupEnabled = vi.fn().mockReturnValue(true)
    component.vm.isInstoreSwitchEnabled
    component.vm.instoreValue
    expect(component.vm.checkFreeSampleForPPAccess).toBeFalsy()
  })
  it('updateFreeSampleOnInstoreChange if case', () => {
    component.vm.$options.watch.updateFreeSampleOnInstoreChange.call(component.vm, true)
    expect(component.vm.freeSampleFlag).toBeFalsy()
  })
  it('updateFreeSampleOnInstoreChange else case', () => {
    component.vm.$options.watch.updateFreeSampleOnInstoreChange.call(component.vm, false)
    expect(component.vm.freeSampleFlag).toBeFalsy()
  })
})
