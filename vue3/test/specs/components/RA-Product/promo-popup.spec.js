import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import PromoPopup from '@vue3/components/RA-Product/js/promo-popup.js'
import {useCommonStore} from '@vue3/store/module/common-store'

setActivePinia(createPinia())

vi.mock('@vue3/api/product-listing-service', () => {
  return {
    default: {
      getPromoDetailsByPromoType: vi.fn((requestBody, successCB, errorCB) => {
        successCB({
          body: {
            'success': false,
            'requestId': 'sachin.chippalkatti@gdn-commerce.com-1942336469286383192',
            'content': [
              {
                // on going
                'createdDate': 1615967020202,
                'promoId': 'CAMP-09581',
                'promoName': 'OnGoing BliBli',
                'promoType': 'CAMPAIGN',
                'startDate': 1622529733000,
                'endDate': 1626247872000,
                'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo'
              }, {
                // on going
                'createdDate': 1615967020202,
                'promoId': 'CAMP-09581',
                'promoName': 'OnGoing BliBli 2',
                'promoType': 'CAMPAIGN',
                'startDate': 1623655872000,
                'endDate': 1626247872000,
                'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo'
              }, {
                // on going seller promo
                'createdDate': 1615967020202,
                'promoId': 'CAMP-09581',
                'promoName': 'OnGoing Seller Promo',
                'promoType': 'PROMO_DISCOUNT',
                'startDate': 1623655872000,
                'endDate': 1626247872000,
                'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo'
              }, {
                // on going seller promo
                'createdDate': 1615967020202,
                'promoId': 'CAMP-09581',
                'promoName': 'OnGoing Seller Promo',
                'promoType': 'PROMO_DISCOUNT',
                'startDate': 1623655872000,
                'endDate': 1622529733000,
                'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo'
              }, {
                // on going promo bundle
                'createdDate': 1615967020202,
                'promoId': 'CAMP-09581',
                'promoName': 'OnGoing Seller Promo 2',
                'promoType': 'PROMO_BUNDLE',
                'startDate': 1623655872000,
                'endDate': 1626247872000,
                'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo'
              }, {
                'createdDate': 1615967020202,
                'promoId': 'CAMP-09581',
                'promoName': 'Registered BliBli promo',
                'promoType': 'CAMPAIGN',
                'startDate': 1624174272000,
                'endDate': 1626247872000,
                'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo'
              }, {
                // registered seller promo
                'createdDate': 1615967020202,
                'promoId': 'CAMP-09581',
                'promoName': 'Registered Seller Promo',
                'promoType': 'PROMO_DISCOUNT',
                'startDate': 1624174272000,
                'endDate': 1626247872000,
                'campaignFinalPrice': '222',
                'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo'
              }, {
                // registered  promo bundle
                'createdDate': 1615967020202,
                'promoId': 'CAMP-09581',
                'promoName': 'Registered Seller Promo 2',
                'promoType': 'PROMO_BUNDLE',
                'startDate': 1624174272000,
                'endDate': 1626247872000,
                'detailUrl': 'https://seller-qa1-gcp.gdn-app.com/MTA/promo'
              }
            ],
            'metadata': {
              'page': 0,
              'size': 2147483647,
              'totalItems': 1
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      }
      )
    }
  }
})

describe('PromoPopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(PromoPopup, {
      i18n,
      propsData: {
        itemData: {startDate: 1622529733000, endDate: 1626247872000, promoName: 'Ongoing blibli promo', promoTypes: [], itemSku: 'TOQ-123-000-001'}
      },
      mocks: {
        $t: vi.fn()
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('formRequestData', () => {
    component.vm._props.itemData = {
      merchantPromoDiscount: true,
      promoTypes: ['PROMO_BUNDLING'],
      itemSku: 'TOQ-123-000-001',
      pickupPointCode: 'PP-12345'
    }
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        'merchantType': 'TD'
      },
      'productSettings': {
        'regular': false,
        'fbb': false,
        'offlineToOnline': false,
        'cnc': false
      },
      multiDefaultAddressFlag: true
    })
    expect(component.vm.formRequestData()).toEqual({'itemPickupPointId': null, 'itemSku': 'TOQ-123-000-001', 'pickUpPointCode': 'PP-12345', 'promoTypes': ['PROMO_BUNDLING', 'PROMO_DISCOUNT']})
  })
  it('formRequestData', () => {
    component.vm._props.itemData = {
      promoBundling: true,
      promoTypes: ['CAMPAIGN'],
      itemSku: 'TOQ-123-000-001',
      pickupPointCode: 'PP-12345'
    }
    expect(component.vm.formRequestData()).toEqual({'itemPickupPointId': null, 'itemSku': 'TOQ-123-000-001', 'pickUpPointCode': 'PP-12345', 'promoTypes': ['CAMPAIGN', 'PROMO_BUNDLING']})
  })
  it('formRequestData', () => {
    component.vm._props.itemData = {
      itemCampaignMapped: true,
      promoTypes: [],
      itemSku: 'TOQ-123-000-001',
      pickupPointCode: 'PP-12345'
    }
    expect(component.vm.formRequestData()).toEqual({'itemPickupPointId': null, 'itemSku': 'TOQ-123-000-001', 'pickUpPointCode': 'PP-12345', 'promoTypes': ['CAMPAIGN']})
  })
  it('closePromoDetails', () => {
    component.vm.closePromoDetails()
    expect(component.emitted('closePromoPopup')).toBeTruthy()
  })
  it('closeErrorPopUP', () => {
    component.vm.closeErrorPopUP()
    expect(component.vm.toggleErrorPopup).toBeFalsy()
  })

  it('getFilterPromoData', () => {
    expect(component.vm.getFilterPromoData({value: 'CAMPAIGN'})).toBeUndefined()
  })

  it('formatDate', () => {
    expect(component.vm.formatDate({startDate: 1622529733000, endDate: 1626247872000})).toMatch(/Jun 01, 2021 - Jul 14, 2021|01 Jun 2021 - 14 Jul 2021/)
  })

  it('confirmAction', () => {
    component.vm.confirmActionOnErrorPopup({type: 'cancel'})
    expect(component.vm.toggleErrorPopup).toBeFalsy()
  })
  it('confirmAction', () => {
    component.vm.confirmActionOnErrorPopup({type: 'confirm'})
    component.vm.toggleErrorPopup = true
    expect(component.vm.toggleErrorPopup).toBeTruthy()
  })

  it('getPromoType MAIN_PRODUCT COMPLEMENTARY FREE_GIFT', () => {
    i18n.global.locale.value = 'en'
    component.vm.getPromoType(['MAIN_PRODUCT', 'COMPLEMENTARY'], 'FREE GIFT')
    // expect(component.vm.getPromoType(['MAIN_PRODUCT', 'COMPLEMENTARY'], 'FREE GIFT')).toEqual('Main product+Free gift')
  })
  it('getPromoType MAIN_PRODUCT FREE_SAMPLE', () => {
    i18n.global.locale.value = 'en'
    component.vm.getPromoType(['MAIN_PRODUCT'], 'FREE SAMPLE')
    // expect(component.vm.getPromoType(['MAIN_PRODUCT'], 'FREE SAMPLE')).toEqual('Main product')
  })
  it('getPromoType COMPLEMENTARY FREE_SAMPLE', () => {
    i18n.global.locale.value = 'en'
    component.vm.getPromoType(['COMPLEMENTARY'], 'FREE SAMPLE')
    // expect(component.vm.getPromoType(['COMPLEMENTARY'], 'FREE SAMPLE')).toEqual('Free sample')
  })
  it('getPromoType ALL_STORE_COMPLEMENTARY FREESAMPLE', () => {
    expect(component.vm.getPromoType(['ALL_STORE_COMPLEMENTARY'], 'FREESAMPLE')).toEqual('')
  })
  it('getPromoType PWP MAIN_PRODUCT', () => {
    expect(component.vm.getPromoType(['MAIN_PRODUCT'], 'PWP')).toBeUndefined()
  })
  it('getPromoType PWP ADDITIONAL_PRODUCT', () => {
    expect(component.vm.getPromoType(['ADDITIONAL_PRODUCT'], 'PWP')).toBeUndefined()
  })
  it('getPromoType PWP ADDITIONAL_PRODUCT, MAIN_PRODUCT', () => {
    expect(component.vm.getPromoType(['ADDITIONAL_PRODUCT', 'MAIN_PRODUCT'], 'PWP')).toBeUndefined()
  })
  it('getPromoType PWP', () => {
    expect(component.vm.getPromoType([], 'PWP')).toBe('')
  })
  it('setPromoType', () => {
    expect(component.vm.setPromoType()).toBe(null)
  })
  it('pwpPromoFilterSwitch off', () => {
    useCommonStore().mutateFeatureSwitchData({pwpPromoFilterSwitch: false})
    component = shallowMount(PromoPopup, {
      i18n,
      propsData: {
        itemData: {startDate: 1622529733000, endDate: 1626247872000, promoName: 'Ongoing blibli promo', promoTypes: [], itemSku: 'TOQ-123-000-001'}
      },
      mocks: {
        $t: vi.fn()
      }
    })
    expect(component.vm.values).toEqual([{
      promoTypeName: 'combodiscount',
      promoTypeKey: 'COMBO'
    }, {
      promoTypeName: 'campaign',
      promoTypeKey: 'CAMPAIGN'
    }, {
      promoTypeName: 'flashsale',
      promoTypeKey: 'FLASH_SALE'
    }, {
      promoTypeName: 'freegift',
      promoTypeKey: 'FREE_GIFT'
    }, {
      promoTypeName: 'freesample',
      promoTypeKey: 'FREE_SAMPLE'
    }, {
      promoTypeName: 'promodiscount',
      promoTypeKey: 'PROMO_DISCOUNT'
    }])
  })
  it('pwpPromoFilterSwitch on', () => {
    useCommonStore().mutateFeatureSwitchData({pwpPromoFilterSwitch: true})
    component = shallowMount(PromoPopup, {
      i18n,
      propsData: {
        itemData: {startDate: 1622529733000, endDate: 1626247872000, promoName: 'Ongoing blibli promo', promoTypes: [], itemSku: 'TOQ-123-000-001'}
      },
      mocks: {
        $t: vi.fn()
      }
    })
    expect(component.vm.values).toEqual([{
      promoTypeName: 'combodiscount',
      promoTypeKey: 'COMBO'
    }, {
      promoTypeName: 'campaign',
      promoTypeKey: 'CAMPAIGN'
    }, {
      promoTypeName: 'flashsale',
      promoTypeKey: 'FLASH_SALE'
    }, {
      promoTypeName: 'freegift',
      promoTypeKey: 'FREE_GIFT'
    }, {
      promoTypeName: 'freesample',
      promoTypeKey: 'FREE_SAMPLE'
    }, {
      promoTypeName: 'promodiscount',
      promoTypeKey: 'PROMO_DISCOUNT'
    }, {
      promoTypeName: 'purchase_with_purchase',
      promoTypeKey: 'PWP'
    }])
  })
  it('formRequestData promoBundling and PWP', () => {
    component.vm._props.itemData = {
      promoBundling: true,
      activePromoBundlings: ['PWP_ADDITIONAL_PENDING'],
      promoTypes: [],
      itemSku: 'TOQ-123-000-001',
      pickupPointCode: 'PP-12345'
    }
    expect(component.vm.formRequestData()).toEqual({'itemPickupPointId': null, 'itemSku': 'TOQ-123-000-001', 'pickUpPointCode': 'PP-12345', 'promoTypes': ['PROMO_BUNDLING', 'PURCHASE_WITH_PURCHASE']})
  })
})
