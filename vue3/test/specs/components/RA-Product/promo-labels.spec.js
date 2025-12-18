import { vitest, expect } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import i18n from '@vue3/i18n'
import PromoLabels from '@vue3/components/RA-Product/js/promo-labels.js'

describe('PromoPopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(PromoLabels, {
      i18n,
      propsData: {
        skuCode: 'ABC-12345',
        pickupPointCode: 'PK-12345'
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('getPromoType', () => {
    component.vm.itemPickupointMap = {
      'ABC-12345_PK-12345': {
        itemCampaignActivated: false,
        merchantPromoDiscountActivated: false,
        promoBundling: false,
        activePromoBundlings: null,
        itemName: '',
        promoTypes: [],
        itemSku: 'ABC-12345_PK-12345'
      }
    }
    expect(component.vm.getPromoType('ABC-12345_PK-12345')).toEqual(null)
  })

  it('getPromoType', () => {
    component.vm.itemPickupointMap = {
      'ABC-12345_PK-12345': {
        itemCampaignActivated: false,
        merchantPromoDiscountActivated: true,
        promoBundling: true,
        activePromoBundlings: [{}],
        itemName: '',
        promoTypes: [],
        itemSku: 'ABC-12345_PK-12345'
      }
    }
    expect(component.vm.getPromoType('ABC-12345_PK-12345')).toEqual('ongoing_promo')
  })

  it('getPromoType', () => {
    component.vm.itemPickupointMap = {
      'ABC-12345_PK-12345': {
        itemCampaignActivated: true,
        merchantPromoDiscountActivated: false,
        promoBundling: true,
        activePromoBundlings: [{}],
        itemName: '',
        promoTypes: [],
        itemSku: 'ABC-12345_PK-12345'
      }
    }
    expect(component.vm.getPromoType('ABC-12345_PK-12345')).toEqual('ongoing_promo')
  })

  it('getPromoType', () => {
    component.vm.itemPickupointMap = {
      'ABC-12345_PK-12345': {
        itemCampaignActivated: false,
        itemCampaignMapped: true,
        merchantPromoDiscount: true,
        merchantPromoDiscountActivated: false,
        promoBundling: false,
        activePromoBundlings: [],
        itemName: '',
        promoTypes: [],
        itemSku: 'ABC-12345_PK-12345'
      }
    }
    expect(component.vm.getPromoType('ABC-12345_PK-12345')).toEqual('registered_promo')
  })

  it('getPromoType', () => {
    component.vm.itemPickupointMap = {
      'ABC-12345_PK-12345': {
        itemCampaignActivated: false,
        itemCampaignMapped: true,
        merchantPromoDiscount: false,
        merchantPromoDiscountActivated: false,
        promoBundling: false,
        activePromoBundlings: [],
        itemName: '',
        promoTypes: [],
        itemSku: 'ABC-12345_PK-12345'
      }
    }
    expect(component.vm.getPromoType('ABC-12345_PK-12345')).toEqual('registered_promo')
  })

  it('getPromoType', () => {
    component.vm.itemPickupointMap = {
      'ABC-12345_PK-12345': {
        itemCampaignActivated: true,
        itemCampaignMapped: true,
        merchantPromoDiscount: false,
        merchantPromoDiscountActivated: true,
        promoBundling: true,
        activePromoBundlings: null,
        itemName: '',
        promoTypes: [],
        itemSku: 'ABC-12345_PK-12345'
      }
    }
    expect(component.vm.getPromoType('ABC-12345_PK-12345')).toEqual('ongoing_registed_promo')
  })

  it('sendPromoData', () => {
    component.vm.itemPickupointMap = {
      'ABC-12345_PK-12345': {
        itemCampaignActivated: true,
        itemCampaignMapped: true,
        merchantPromoDiscount: false,
        merchantPromoDiscountActivated: true,
        promoBundling: true,
        activePromoBundlings: null,
        itemName: '',
        promoTypes: [],
        itemSku: 'ABC-12345_PK-12345'
      }
    }
    component.vm.sendPromoData()
    expect(component.emitted('open-promo-popup')).toBeTruthy()
  })
})
