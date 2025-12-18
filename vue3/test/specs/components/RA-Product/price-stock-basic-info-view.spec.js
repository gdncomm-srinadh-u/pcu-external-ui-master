import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import PriceStockBasicInfoView from '@vue3/components/RA-Product/js/price-stock-basic-info-view.js'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import commonActions from '@vue3/utils/common-actions.js'

setActivePinia(createPinia())

const productDetailStores = productDetailStore()

document.cookie = 'Static-Base-Url="https://static-uata.gdn-app.com"'
productDetailStores.productItemPickupPoint = {
  'success': true,
  'requestId': '1653383852467',
  'content': [
    {
      'productCode': 'MTA-0879013',
      'itemSku': 'TOS-16005-02595-00001',
      'skuCode': 'MTA-0879013-00001',
      'productSku': 'TOS-16005-02595',
      'merchantSku': '',
      'merchantCode': 'TOS-16005',
      'itemName': 'GNC prod 1',
      'productType': 2,
      'lateFulfillment': true,
      'categoryCode': 'KA-1000133',
      'categoryId': '740f43b6-da08-4833-9e05-baf1a5f2226b',
      'categoryName': 'Kaos Kaki Wudhu',
      'categoryHierarchy': 'Fashion Muslim > Aksesoris Muslim > Kaos Kaki Wudhu',
      'images': [
        {
          'mainImage': true,
          'sequence': 0,
          'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full01.jpg',
          'markForDelete': false,
          'reviewType': null,
          'activeLocation': false,
          'commonImage': true
        },
        {
          'mainImage': false,
          'sequence': 1,
          'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full02.jpg',
          'markForDelete': false,
          'reviewType': null,
          'activeLocation': false,
          'commonImage': false
        }
      ],
      'isArchived': false,
      'cogs': null,
      'cogsErrorCode': null,
      'productScore': 58.0,
      'upcCode': '',
      'itemNumber': null,
      'freeSample': false,
      'suspended': false,
      'rejected': false,
      'availableStockLevel1': 0,
      'reservedStockLevel1': 0,
      'availableStockLevel2': 10,
      'reservedStockLevel2': 0,
      'minimumStockLevel2': 0,
      'synchronizeStock': false,
      'prices': [
        {
          'id': null,
          'channelId': 'DEFAULT',
          'price': 800.0,
          'salePrice': 800.0,
          'discountAmount': null,
          'discountStartDate': null,
          'discountEndDate': null,
          'promotionName': null,
          'discountPercentage': 0.0
        }
      ],
      'viewConfigs': [
        {
          'id': null,
          'channelId': 'DEFAULT',
          'display': true,
          'buyable': true
        }
      ],
      'off2OnActiveFlag': false,
      'promoBundling': true,
      'merchantPromoDiscount': false,
      'merchantPromoDiscountActivated': false,
      'priceEditDisabled': false,
      'priceEditDisabledReason': '',
      'itemCampaignMapped': false,
      'itemCampaignActivated': false,
      'campaignMaxPrice': 0.0,
      'campaignMinPrice': 0.0,
      'campaignCurrentPrice': null,
      'productSyncStatus': null,
      'nonDistributionAvailable': 0,
      'nonDistributionReserved': 0,
      'promoTypes': [
        'PROMO_BUNDLING'
      ],
      'enableEdit': true,
      'wholesalePriceActivated': null,
      'version': 0,
      'activePromoBundlings': [

      ],
      'productItemWholesalePrices': [

      ],
      'wholesalePromoActivated': false,
      'wholesalePriceConfigEnabled': false,
      'flashSaleActive': false,
      'cncActive': true,
      'pickUpPointCode': 'PE-12344',
      'pickUpPointName': 'name'
    },
    {
      'productCode': 'MTA-0879013',
      'itemSku': 'TOS-16005-02595-00001',
      'skuCode': 'MTA-0879013-00001',
      'productSku': 'TOS-16005-02595',
      'merchantSku': '',
      'merchantCode': 'TOS-16005',
      'itemName': 'GNC prod 1',
      'productType': 2,
      'lateFulfillment': true,
      'categoryCode': 'KA-1000133',
      'categoryId': '740f43b6-da08-4833-9e05-baf1a5f2226b',
      'categoryName': 'Kaos Kaki Wudhu',
      'categoryHierarchy': 'Fashion Muslim > Aksesoris Muslim > Kaos Kaki Wudhu',
      'images': [
        {
          'mainImage': true,
          'sequence': 0,
          'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full01.jpg',
          'markForDelete': false,
          'reviewType': null,
          'activeLocation': false,
          'commonImage': true
        },
        {
          'mainImage': false,
          'sequence': 1,
          'locationPath': '/93/MTA-0879013/apple_gnc-prod-1_full02.jpg',
          'markForDelete': false,
          'reviewType': null,
          'activeLocation': false,
          'commonImage': false
        }
      ],
      'isArchived': false,
      'cogs': null,
      'cogsErrorCode': null,
      'productScore': 58.0,
      'upcCode': '',
      'itemNumber': null,
      'freeSample': false,
      'suspended': false,
      'rejected': false,
      'availableStockLevel1': 0,
      'reservedStockLevel1': 0,
      'availableStockLevel2': 10,
      'reservedStockLevel2': 0,
      'minimumStockLevel2': 0,
      'synchronizeStock': false,
      'prices': [
        {
          'id': null,
          'channelId': 'DEFAULT',
          'price': 800.0,
          'salePrice': 800.0,
          'discountAmount': null,
          'discountStartDate': null,
          'discountEndDate': null,
          'promotionName': null,
          'discountPercentage': 0.0
        }
      ],
      'viewConfigs': [
        {
          'id': null,
          'channelId': 'DEFAULT',
          'display': true,
          'buyable': true
        }
      ],
      'off2OnActiveFlag': false,
      'promoBundling': true,
      'merchantPromoDiscount': false,
      'merchantPromoDiscountActivated': false,
      'priceEditDisabled': false,
      'priceEditDisabledReason': '',
      'itemCampaignMapped': false,
      'itemCampaignActivated': false,
      'campaignMaxPrice': 0.0,
      'campaignMinPrice': 0.0,
      'campaignCurrentPrice': null,
      'productSyncStatus': null,
      'nonDistributionAvailable': 0,
      'nonDistributionReserved': 0,
      'promoTypes': [
        'PROMO_BUNDLING'
      ],
      'enableEdit': true,
      'wholesalePriceActivated': null,
      'version': 0,
      'activePromoBundlings': [

      ],
      'productItemWholesalePrices': [

      ],
      'wholesalePromoActivated': false,
      'wholesalePriceConfigEnabled': false,
      'flashSaleActive': false,
      'cncActive': true,
      'pickUpPointCode': 'PE-12345',
      'pickUpPointName': 'name1'
    }
  ],
  'metadata': {
    'page': 0,
    'size': 50,
    'totalItems': 2
  }
}
describe('PriceStockBasicInfoView', () => {
  let component
  beforeEach(() => {
    component = shallowMount(PriceStockBasicInfoView, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n,
      mocks: {
        $toast: {
          open: vi.fn()
        },
        $t: vi.fn()
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  vi.mock('@vue3/api/product-detail-service', () => ({
    getReservedStockData: vi.fn((itemSku, params, successCB, errorCB) => {
      successCB({
        body: {
          'success': true,
          'requestId': '1',
          'value': {
            'pendingCartReserved': 10,
            'pendingPaymentReserved': 20
          }
        }
      })
      errorCB({ body: { errorMessage: 'some error' } })
    })
  })
  )
  it('getMainImage', () => {
    const images = [{
      'id': null,
      'mainImages': true,
      'sequence': 0,
      'locationPath': 'abc.com',
      'activeLocation': true,
      'commonImage': true,
      'markForDelete': false
    }]
    expect(component.vm.getMainImage(images)).toEqual('https://static-uata.gdn-app.com/wcsstore/Indraprastha/images/catalog/full/abc.com')
  })

  it('getMainImage with active', () => {
    const images = [{
      'id': null,
      'mainImages': true,
      'sequence': 0,
      'locationPath': 'abc.com',
      'active': true,
      'commonImage': true,
      'markForDelete': false
    }]
    expect(component.vm.getMainImage(images)).toBe('https://static-uata.gdn-app.com/wcsstore/Indraprastha/images/catalog/full/abc.com')
  })
  it('getMainImage with src', () => {
    const images = [{
      'id': null,
      'mainImages': true,
      'sequence': 0,
      'src': 'abc.com',
      'activeLocation': true,
      'commonImage': true,
      'markForDelete': false
    }]
    expect(component.vm.getMainImage(images)).toBe('abc.com')
  })
  it('getMainImage else', () => {
    const images = [{
      'id': null,
      'mainImages': false,
      'sequence': 0,
      'locationPath': 'abc.com',
      'activeLocation': true,
      'commonImage': true,
      'markForDelete': false
    }]
    expect(component.vm.getMainImage(images)).toBe(null)
  })

  it('convertCurrency', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.languageKey = 'id'
    expect(component.vm.convertCurrency(1000)).toMatch(/1,000|1.000/)
  })

  it('convertCurrency', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.languageKey = 'en'
    expect(component.vm.convertCurrency(1000)).toBe('1,000')
  })

  it('closeReservedPopUp', () => {
    component.vm.closeReservedPopUp()
    expect(component.vm.isOpenReservedStockPopup).toEqual(false)
  })

  it('isWarehouseMerchant true', () => {
    component.vm.getBusinessPartner.company.inventoryFulfillment = 'BL'
    expect(component.vm.isWarehouseMerchant).toBe(true)
  })
  it('isWarehouseMerchant false', () => {
    component.vm.getBusinessPartner.company.inventoryFulfillment = 'BP'
    expect(component.vm.isWarehouseMerchant).toBe(false)
  })

  it('openReservedStockPopup', () => {
    component.vm.openReservedStockPopup({itemSku: 'TOQ-11520-11090', isWareHouse: true})
    expect(component.vm.isOpenReservedStockPopup).toBe(true)
  })

  it('togglePromoPopup', () => {
    component.vm.isPromoPoupOpen = false
    component.vm.togglePromoPopup([{
      itemSku: '123-BAC',
      itemName: 'asdf',
      promoTypes: ['CAMPAIGN'],
      pickupPointCode: 'PP-12345'
    }], 0)
    expect(component.vm.isPromoPoupOpen).toBeTruthy()
  })

  it('togglePromoPopup', () => {
    component.vm.isPromoPoupOpen = true
    component.vm.togglePromoPopup([{
      itemSku: '123-BAC',
      itemName: 'asdf',
      promoTypes: ['PROMO'],
      pickupPointCode: 'PP-12345'
    }], 0)
    expect(component.vm.isPromoPoupOpen).toBeFalsy()
  })
  it('checkMultiPickupEnabled', () => {
    expect(component.vm.checkMultiPickupEnabled()).toBeUndefined()
  })
  it('checkMultiPickupEnabled for cc seller', () => {
    const businessPartner = {
      company: {
        merchantType: 'CC',
        cncActivated: false
      },
      multiDefaultAddressFlag: true
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.checkMultiPickupEnabled()).toBeTruthy()
  })
  it('getFormattedPrice', () => {
    expect(component.vm.getFormattedPrice(1234)).toMatch(/1,234|1.234/)
  })
  it('isFbbSeller', () => {
    const businessPartner = {
      company: {
        merchantType: 'CC',
        cncActivated: true
      },
      multiDefaultAddressFlag: true
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.isFbbSeller).toBe(true)
  })
  it('getStatusValue online', () => {
    let viewConfigs = [
      {
        'id': null,
        'channelId': 'DEFAULT',
        'display': false,
        'buyable': true
      },
      {
        'id': null,
        'channelId': 'B2B',
        'display': true,
        'buyable': true
      }
    ]
    expect(component.vm.getStatusValue(viewConfigs)).toEqual('Buyable link')
  })
  it('getStatusValue offline', () => {
    let viewConfigs = [
      {
        'id': null,
        'channelId': 'DEFAULT',
        'display': true,
        'buyable': false
      },
      {
        'id': null,
        'channelId': 'B2B',
        'display': false,
        'buyable': false
      }
    ]
    expect(component.vm.getStatusValue(viewConfigs)).toEqual('Upcoming')
  })
  it('getStatusValue buyableLink', () => {
    let viewConfigs = [
      {
        'id': null,
        'channelId': 'DEFAULT',
        'display': false,
        'buyable': false
      },
      {
        'id': null,
        'channelId': 'B2B',
        'display': false,
        'buyable': true
      }
    ]
    expect(component.vm.getStatusValue(viewConfigs)).toEqual('Offline')
  })
  it('getStatusValue upcoming', () => {
    let viewConfigs = [
      {
        'id': null,
        'channelId': 'DEFAULT',
        'display': true,
        'buyable': true
      },
      {
        'id': null,
        'channelId': 'B2B',
        'display': true,
        'buyable': false
      }
    ]
    expect(component.vm.getStatusValue(viewConfigs)).toEqual('Online')
  })
  it('getStatusValue upcoming', () => {
    let viewConfigs = []
    expect(component.vm.getStatusValue(viewConfigs)).toBeUndefined()
  })
  it('getStatusValue upcoming', () => {
    let viewConfigs = [{
      'id': null,
      'channelId': '',
      'display': false,
      'buyable': true
    },
    {
      'id': null,
      'channelId': '',
      'display': true,
      'buyable': false
    }]
    expect(component.vm.getStatusValue(viewConfigs)).toBeUndefined()
  })
  it('getScheduleInfo', () => {
    const viewConfigs = [{channelId: 'DEFAULT', buyableSchedule: {startDateTime: 3798620520000, endDateTime: 3798966120000}, discoverableSchedule: {startDateTime: 3798620520000, endDateTime: 3798966120000}}]
    component.vm.getScheduleInfo(viewConfigs)
  })
  it('getScheduleInfo discoverableSchedule', () => {
    const viewConfigs = [{channelId: 'DEFAULT', buyableSchedule: {startDateTime: '', endDateTime: ''}, discoverableSchedule: {startDateTime: 3798620520000, endDateTime: 3798966120000}}]
    component.vm.getScheduleInfo(viewConfigs)
  })
  it('getScheduleInfo else', () => {
    const viewConfigs = [{channelId: 'DEFAULT', buyableSchedule: null, discoverableSchedule: null}]
    component.vm.getScheduleInfo(viewConfigs)
  })

  it('isL5Disabled', () => {
    const businessPartner = {
      company: {
        merchantType: 'CC',
        cncActivated: true
      },
      multiDefaultAddressFlag: true,
    }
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
      'pickupPoints': ['ABC-123']
    }
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true, userPicFeatureSwitch: true}
    useCommonStore().mutateBusinessPartner(businessPartner)
    useCommonStore().mutateUserDetails(userDetails)
    expect(component.vm.isL5Disabled('ABC-124')).toBeTruthy()
  })

  it('copyToClipboard', () => {
    const execCommandMock = vi.fn()
    Object.defineProperty(document, 'execCommand', { value: execCommandMock })
    commonActions.copyToClipboard('pdp url to be copied')
    component.vm.copyToClipboard('pdp url to be copied')
  })
  it('isRanchMarketEnabled true', () => {
    let userDetail = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    useCommonStore().userDetails = userDetail
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = {ranchMarketEnabled: true}
    useCommonStore().mutateBusinessPartner({
      distributionSeller: true
    })
    expect(component.vm.isRanchMarketEnabled).toBe(true)
  })
  it('isRanchMarketEnabled false', () => {
    let userDetail = {modes: ['STORE', 'INTERNAL'], mode: {type: 'STORE'}}
    useCommonStore().userDetails = userDetail
    const businessPartnerDetail = useCommonStore()
    businessPartnerDetail.featureSwitchData = {ranchMarketEnabled: false}
    expect(component.vm.isRanchMarketEnabled).toBe(false)
  })
})
