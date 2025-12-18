import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import PriceStockMobilePDPView from '@vue3/components/RA-Product/js/mobile/price-stock-mobile-pdp-view.js'
import {useCommonStore} from '@vue3/store/module/common-store'
setActivePinia(createPinia())

describe('PriceStockMoPriceStockMobilePDPViewbileView', () => {
  let component
  beforeEach(() => {
    component = shallowMount(PriceStockMobilePDPView, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      mocks: {
        $router: [],
        $route: {
          query: {}
        }
      }
    })
  })
  it('getIndexOfItem', () => {
    expect(component.vm.getIndexOfItem('TOQ-1234')).toEqual(-1)
  })
  it('openVariantPageDetails', () => {
    component.vm.openVariantPageDetails()
    expect(component.vm.openVariantPage).toBeTruthy()
  })
  it('closeVariantPage', () => {
    component = shallowMount(PriceStockMobilePDPView, {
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
    component.vm.closeVariantPage()
    expect(component.vm.openVariantPage).toBeFalsy()
  })
  it('isShowMore with mnore than 5 L5s', () => {
    component.vm.variantItemMap = {
      'TOQ-1234': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}],
      'TOQ-1235': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}],
      'TOQ-1236': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}],
      'TOQ-1237': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}]
    }
    expect(component.vm.isShowMore()).toBeTruthy()
  })
  it('isShowMore with less than 5 L5s', () => {
    component.vm.variantItemMap = {
      'TOQ-1234': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}]
    }
    expect(component.vm.isShowMore()).toBeFalsy()
  })
  it('showItem with item length as 1', () => {
    component.vm.showItem([{itemName: 'dress XL'}], 'TOQ-1234')
  })
  it('showItem with more items for mpp on', () => {
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        'merchantType': 'CM'
      },
      'productSettings': null,
      multiDefaultAddressFlag: true
    })
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    component.vm.variantItemMap = {
      'TOQ-1234': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}],
      'TOQ-1235': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}],
      'TOQ-1236': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}],
      'TOQ-1237': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}]
    }
    component.vm.showItem([{itemName: 'dress XL'}, {itemName: 'dress 2XL'}], 'TOQ-1234')
    component.vm.showItem([{itemName: 'dress XL'}, {itemName: 'dress 2XL'}], 'TOQ-1234')
    expect(component.vm.showItem([{itemName: 'dress XL'}, {itemName: 'dress 2XL'}], 'TOQ-1235')).toBeTruthy()
  })
  it('showItem with more items for mpp on for 5 l5s', () => {
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        'merchantType': 'CM'
      },
      'productSettings': null,
      multiDefaultAddressFlag: true
    })
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    component.vm.variantItemMap = {
      'TOQ-1234': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}, {itemName: 'dress XL'}, {itemName: 'dress XL'}, {itemName: 'dress XL'}],
      'TOQ-1235': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}],
      'TOQ-1236': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}],
      'TOQ-1237': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}]
    }
    component.vm.showItem([{itemName: 'dress XL'}, {itemName: 'dress 2XL'}, {itemName: 'dress XL'}, {itemName: 'dress XL'}, {itemName: 'dress XL'}, {itemName: 'dress XL'}], 'TOQ-1234')
    component.vm.showItem([{itemName: 'dress XL'}, {itemName: 'dress 2XL'}], 'TOQ-1234')
    expect(component.vm.showItem([{itemName: 'dress XL'}, {itemName: 'dress 2XL'}], 'TOQ-1235')).toBeTruthy()
  })
  it('showItem with more items for mpp on with one l5 and more l4s', () => {
    useCommonStore().mutateBusinessPartner({
      'pickupPoints': [{'code': 'JKT-123', 'name': 'Jakarta'}],
      'company': {
        'cncActivated': false,
        'merchantType': 'CM'
      },
      'productSettings': null,
      multiDefaultAddressFlag: true
    })
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {multiPickupPointEnabled: true}
    component.vm.variantItemMap = {
      'TOQ-1234': [{itemName: 'dress XL'}],
      'TOQ-1235': [{itemName: 'dress XL'}],
      'TOQ-1236': [{itemName: 'dress XL'}],
      'TOQ-1237': [{itemName: 'dress XL'}],
      'TOQ-1238': [{itemName: 'dress XL'}],
      'TOQ-1239': [{itemName: 'dress XL'}]
    }
    component.vm.showItem([{itemName: 'dress XL'}], 'TOQ-1239')
    component.vm.showItem([{itemName: 'dress XL'}, {itemName: 'dress 2XL'}], 'TOQ-1234')
    expect(component.vm.showItem([{itemName: 'dress XL'}, {itemName: 'dress 2XL'}], 'TOQ-1235')).toBeTruthy()
  })
  it('getItem for 2 l5s', () => {
    component.vm.variantItemMap = {
      'TOQ-1234': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}],
      'TOQ-1235': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}],
      'TOQ-1236': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}],
      'TOQ-1237': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}]
    }
    expect(component.vm.getItem([{itemName: 'dress XL'}, {itemName: 'dress 2XL'}], 'TOQ-1234')).toEqual([{'itemName': 'dress XL'}, {'itemName': 'dress 2XL'}])
  })
  it('getItem for 3 l5s', () => {
    component.vm.variantItemMap = {
      'TOQ-1234': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}, {itemName: 'dress XL'}],
      'TOQ-1235': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}, {itemName: 'dress XL'}],
      'TOQ-1236': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}, {itemName: 'dress XL'}],
      'TOQ-1237': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}, {itemName: 'dress XL'}]
    }
    expect(component.vm.getItem([{itemName: 'dress XL'}, {itemName: 'dress 2XL'}, {itemName: 'dress XL'}], 'TOQ-1235')).toEqual(
      [{'itemName': 'dress XL'}, {'itemName': 'dress 2XL'}]
    )
  })
  it('getItem for 4 l5s', () => {
    component.vm.variantItemMap = {
      'TOQ-1234': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}, {itemName: 'dress XL'}, {itemName: 'dress 2XL'}],
      'TOQ-1235': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}, {itemName: 'dress XL'}, {itemName: 'dress 2XL'}],
      'TOQ-1236': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}, {itemName: 'dress XL'}, {itemName: 'dress 2XL'}],
      'TOQ-1237': [{itemName: 'dress XL'}, {itemName: 'dress 2XL'}, {itemName: 'dress XL'}, {itemName: 'dress 2XL'}]
    }
    expect(component.vm.getItem([{itemName: 'dress XL'}, {itemName: 'dress 2XL'}, {itemName: 'dress XL'},
      {itemName: 'dress 2XL'}], 'TOQ-1235')).toEqual([{'itemName': 'dress XL'}])
  })
  it('getItem for 1 l5s', () => {
    component.vm.variantItemMap = {
      'TOQ-1234': [{itemName: 'dress XL'}],
      'TOQ-1235': [{itemName: 'dress XL'}],
      'TOQ-1236': [{itemName: 'dress XL'}],
      'TOQ-1237': [{itemName: 'dress XL'}]
    }
    expect(component.vm.getItem([{itemName: 'dress XL'}], 'TOQ-1235')).toEqual([{'itemName': 'dress XL'}])
  })
  it('getItem for 6 l5s', () => {
    component.vm.variantItemMap = {
      'TOQ-1235': [{itemName: 'dress XL'}, {itemName: 'dress XL'}, {itemName: 'dress XL'}, {itemName: 'dress XL'}, {itemName: 'dress XL'}, {itemName: 'dress XL'}],
      'TOQ-1236': [{itemName: 'dress XL'}],
      'TOQ-1237': [{itemName: 'dress XL'}],
      'TOQ-1238': [{itemName: 'dress XL'}],
      'TOQ-1239': [{itemName: 'dress XL'}],
      'TOQ-1230': [{itemName: 'dress XL'}]
    }
    expect(component.vm.getItem([{itemName: 'dress XL'}, {itemName: 'dress XL'}, {itemName: 'dress XL'}, {itemName: 'dress XL'}, {itemName: 'dress XL'}, {itemName: 'dress XL'}], 'TOQ-1235')).toEqual(
      [{'itemName': 'dress XL'}, {'itemName': 'dress XL'}, {'itemName': 'dress XL'}, {'itemName': 'dress XL'}, {'itemName': 'dress XL'}]
    )
  })
  it('openSchedulePageDetails', () => {
    expect(component.vm.openSchedulePageDetails()).toBeUndefined()
  })
  it('openSchedulePageDetails', () => {
    component = shallowMount(PriceStockMobilePDPView, {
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
    expect(component.vm.closeSchedulePage()).toBeUndefined()
  })
})
