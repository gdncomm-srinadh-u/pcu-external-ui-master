import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import VariantSection from '@vue3/components/RA-Product/js/mobile/variant-section.js'
import {useCommonStore} from '@vue3/store/module/common-store'
setActivePinia(createPinia())

describe('VariantSection', () => {
  let component
  beforeEach(() => {
    component = shallowMount(VariantSection, {
      mocks: {
        $router: [],
        $route: {
          query: {}
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
  })
  it('getMainImage', () => {
    component.vm.getMainImage([{mainImages: true, locationPath: 'apple.png', activeLocation: true}])
    expect(component.vm.getMainImage([{mainImages: true, locationPath: 'apple.png', activeLocation: true}])).toEqual('/wcsstore/Indraprastha/images/catalog/full/apple.png')
  })
  it('getMainImage with no mainImages', () => {
    component.vm.getMainImage([{mainImages: false, locationPath: 'apple.png', activeLocation: true}])
    expect(component.vm.getMainImage([{mainImages: true, locationPath: 'apple.png', activeLocation: true}])).toEqual('/wcsstore/Indraprastha/images/catalog/full/apple.png')
  })
  it('getPromoName', () => {
    expect(component.vm.getPromoName({itemCampaignActivated: false,
      merchantPromoDiscountActivated: false,
      promoBundling: false,
      activePromoBundlings: null,
      itemName: '',
      promoTypes: [],
      itemSku: 'ABC-12345_PK-12345'})).toEqual({'message': ''}
    )
  })
  it('getPromoName for ongoing and registered', () => {
    expect(component.vm.getPromoName({ itemCampaignActivated: true,
      itemCampaignMapped: true,
      merchantPromoDiscount: false,
      merchantPromoDiscountActivated: true,
      promoBundling: true,
      activePromoBundlings: null,
      itemName: '',
      promoTypes: [],
      itemSku: 'ABC-12345_PK-12345'})).toEqual({'message': 'campaign_promo.ongoing-upcoming-promo-details'})
  })
  it('getPromoName ongoing', () => {
    expect(component.vm.getPromoName({itemCampaignActivated: false,
      merchantPromoDiscountActivated: true,
      promoBundling: true,
      activePromoBundlings: [{}],
      itemName: '',
      promoTypes: [],
      itemSku: 'ABC-12345_PK-12345'})).toEqual({'message': 'campaign_promo.ongoing-promo-details'})
  })
  it('getPromoName registered', () => {
    expect(component.vm.getPromoName({itemCampaignActivated: false,
      itemCampaignMapped: true,
      merchantPromoDiscount: true,
      merchantPromoDiscountActivated: false,
      promoBundling: false,
      activePromoBundlings: [],
      itemName: '',
      promoTypes: [],
      itemSku: 'ABC-12345_PK-12345'})).toEqual({'message': 'campaign_promo.upcoming-promo-details'})
  })
  it('getFormattedPrice', () => {
    expect(component.vm.getFormattedPrice(1234)).toMatch(/1,234|1.234/)
  })
  it('getTooltipMessage for upcCode', () => {
    component.vm.getTooltipMessage('upcCode')
    expect(component.vm.showTooltip).toBeTruthy()
  })
  it('getTooltipMessage for minStock', () => {
    component.vm.getTooltipMessage('minStock')
    expect(component.vm.showTooltip).toBeTruthy()
  })
  it('getTooltipMessage for warehouseStock', () => {
    component.vm.getTooltipMessage('warehouseStock')
    expect(component.vm.showTooltip).toBeTruthy()
  })
  it('getTooltipMessage for promoWarning', () => {
    component.vm.getTooltipMessage('promoWarning')
    expect(component.vm.showTooltip).toBeTruthy()
  })
  it('getTooltipMessage for else case', () => {
    component.vm.getTooltipMessage('reservedStock')
    expect(component.vm.tooltip.message).toEqual('')
  })
  it('closeTooltip', () => {
    component.vm.closeTooltip()
    expect(component.vm.showTooltip).toBeFalsy()
  })
  it('openReservedStockPopup', () => {
    component.vm.openReservedStockPopup({itemSku: 'MTA-1234',
      isWareHouse: true,
      pickUpPointCode: 'PP-1234'})
    expect(component.vm.isOpenReservedStockPopup).toBeTruthy()
  })
  it('closeReservedPopUp', () => {
    component.vm.closeReservedPopUp()
    expect(component.vm.isOpenReservedStockPopup).toBeFalsy()
  })
  it('calculateDiscount', () => {
    expect(component.vm.calculateDiscount({price: 13455, salePrice: 1222})).toEqual(91)
  })

  it('isWarehouseMerchant true', () => {
    component.vm.getBusinessPartner.company.inventoryFulfillment = 'BL'
    expect(component.vm.isWarehouseMerchant).toBe(true)
  })
  it('isWarehouseMerchant false', () => {
    component.vm.getBusinessPartner.company.inventoryFulfillment = 'BP'
    expect(component.vm.isWarehouseMerchant).toBe(false)
  })
  it('togglePromoPopup', () => {
    component.vm.showPromoPopup = false
    component.vm.togglePromoPopup()
    expect(component.vm.showPromoPopup).toBeTruthy()
  })
  it('togglePromoPopup', () => {
    component = shallowMount(VariantSection, {
      mocks: {
        $router: {
          go: vi.fn()
        },
        $route: {
          query: {}
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    component.vm.showPromoPopup = true
    component.vm.togglePromoPopup()
    expect(component.vm.showPromoPopup).toBeFalsy()
  })
  it('toggleWholesalePopup', () => {
    component.vm.showWholesalePopup = false
    component.vm.toggleWholesalePopup()
    expect(component.vm.showWholesalePopup).toBeTruthy()
  })
  it('toggleWholesalePopup for else case', () => {
    component = shallowMount(VariantSection, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      mocks: {
        $router: {
          go: vi.fn()
        },
        $route: {
          query: {}
        }
      }
    })
    component.vm.showWholesalePopup = true
    component.vm.toggleWholesalePopup()
    expect(component.vm.showWholesalePopup).toBeFalsy()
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
    useCommonStores.businessPartner = businessPartner
    expect(component.vm.isFbbSeller).toBe(true)
  })
  it('getScheduleInfo', () => {
    expect(component.vm.getScheduleInfo([{channelId: 'DEFAULT', buyableSchedule: {startDateTime: 3798620520000, endDateTime: 3798966120000}, discoverableSchedule: {startDateTime: 3798620520000, endDateTime: 3798966120000}}])).toMatch(/Online untuk dikirim pada 16 May 2090, 17:52|Online untuk dikirim pada 16 May 2090, 19:22/)
  })
  it('getScheduleInfo discoverableSchedule', () => {
    expect(component.vm.getScheduleInfo([{channelId: 'DEFAULT', buyableSchedule: {startDateTime: '', endDateTime: ''}, discoverableSchedule: {startDateTime: 3798620520000, endDateTime: 3798966120000}}])).toMatch(/Tampil untuk dikirim pada 16 May 2090, 17:52|Tampil untuk dikirim pada 16 May 2090, 19:22/)
  })
  it('getScheduleInfo else', () => {
    expect(component.vm.getScheduleInfo([{channelId: 'DEFAULT', buyableSchedule: {startDateTime: '', endDateTime: 3798966120000}, discoverableSchedule: {startDateTime: '', endDateTime: 3798966120000}}])).toBeUndefined()
  })
  it('checkMultiPickupEnabled', () => {
    expect(component.vm.checkMultiPickupEnabled()).toBeFalsy()
  })
})
