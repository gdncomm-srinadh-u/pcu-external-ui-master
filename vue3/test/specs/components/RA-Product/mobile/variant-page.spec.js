import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import VariantPage from '@vue3/components/RA-Product/js/mobile/variant-page.js'
import commonActions from '@vue3/utils/common-actions.js'
import { JSDOM } from 'jsdom'
import {useCommonStore} from '@vue3/store/module/common-store'
setActivePinia(createPinia())

const { window } = new JSDOM()
global.window = window

vi.mock('@vue3/utils/common-actions', () => {
  return {
    default: {
      getDeviceType: vi.fn().mockReturnValue('MTA Android'),
      getDeviceTypeForPdpView: vi.fn().mockReturnValue('MTA Android'),
      deepCopyObjOrArray: vi.fn(),
      apiFailureDLSToaster: vi.fn(),
      checkMultiPickupEnabled: vi.fn()
    }
  }
})

vi.mock('@vue3/api/product-detail-service', () => {
  return {
    default: {
      deepCopyObjOrArray: vi.fn(),
      checkMultiPickupEnabled: vi.fn(),
      apiFailureDLSToaster: vi.fn(),
      getProductItemPickupPoint: vi.fn((params, body, successCB, errorCB) => {
        successCB({body: {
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
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }
      )
    }
  }
})

describe('VariantPage', () => {
  let component
  beforeEach(() => {
    component = shallowMount(VariantPage, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      mocks: {
        $router: [],
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {}
        }
      }
    })
  })
  it('openVariantSearchPage', () => {
    component.vm.openVariantSearchPage('TOQ-1234')
    expect(component.vm.openSearchPage).toBeTruthy()
  })
  it('closeSearchPage', () => {
    component = shallowMount(VariantPage, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      mocks: {
        $router: {
          go: vi.fn()
        },
        $toast: {
          open: vi.fn()
        },
        $route: {
          query: {}
        },
        window: {
          open: vi.fn(),
          URL: {
            createObjectURL: vi.fn()
          },
          SellerAndroidProductWebInterface: {
            goToEditProduct: vi.fn()
          },
          webkit: {
            messageHandlers: {
              goToEditProductPriceAndStock: {
                postMessage: vi.fn()
              }
            }
          }
        }
      }
    })
    component.vm.closeSearchPage()
    expect(component.vm.openSearchPage).toBeFalsy()
  })
  it('gotoPage', () => {
    component.vm._props.variantData = {'TOQ-1234': [{itemName: 'apple'}]}
    component.vm.variantItemMap = {'TOQ-1234': [{itemName: 'apple'}]}
    commonActions.isWarehouseSellerDeletionEligible = vi.fn().mockReturnValue(true)
    expect(component.vm.gotoPage(1)).toBeUndefined()
  })
  it('editVariantSection', () => {
    global.window['SellerAndroidProductWebInterface'] = {
      goToEditProductPriceAndStock: vi.fn()
    }
    global.window['webkit'] = {
      messageHandlers: {
        goToEditProductPriceAndStock: {
          postMessage: vi.fn()
        }
      }
    }
    commonActions.getDeviceTypeForPdpView = vi.fn().mockReturnValue('MTA Android')
    expect(component.vm.editVariantSection()).toBeUndefined()
    commonActions.getDeviceTypeForPdpView = vi.fn().mockReturnValue('MTA iOS')
    expect(component.vm.editVariantSection()).toBeUndefined()
    commonActions.getDeviceTypeForPdpView = vi.fn().mockReturnValue('MTA iS')
    expect(component.vm.editVariantSection()).toBeUndefined()
  })
  it('checkMultiPickupEnabled with mpp off', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: false}
    expect(component.vm.checkMultiPickupEnabled()).toBeFalsy()
  })
  it('checkMultiPickupEnabled with mpp on', () => {
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': true,
        'merchantType': 'CM'
      },
      'productSettings': null,
      multiDefaultAddressFlag: true
    })
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    expect(component.vm.checkMultiPickupEnabled()).toBeFalsy()
  })
  it('checkMultiPickupEnabled with mpp on and multiDefaultAddressFlag false', () => {
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        'merchantType': 'CM'
      },
      'productSettings': null,
      multiDefaultAddressFlag: false
    })
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    expect(component.vm.checkMultiPickupEnabled()).toBeFalsy()
  })
  it('checkMultiPickupEnabled with mpp on and multiDefaultAddressFlag true and merchantType cc', () => {
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        'merchantType': 'CC'
      },
      'productSettings': null,
      multiDefaultAddressFlag: false
    })
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    expect(component.vm.checkMultiPickupEnabled()).toBeFalsy()
  })
  it('getDeviceType', () => {
    commonActions.getDeviceTypeForPdpView = vi.fn().mockReturnValue('MWeb')
    expect(component.vm.getDeviceType()).toEqual('MWeb')
  })
})
