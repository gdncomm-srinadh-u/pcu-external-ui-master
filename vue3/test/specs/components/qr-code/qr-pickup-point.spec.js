import { shallowMount } from '@blibli/migration-vue-test-utils'
import { useCommonStore } from '@vue3/store/module/common-store'
import { vitest, vi } from 'vitest'
import qrPickupPoint from '@vue3/components/qr-code/js/qr-pickup-point.js'
import { createTestingPinia } from '@pinia/testing'
import i18n from '@vue3/i18n'

document.cookie = document.cookie = 'Static-Base-Url="https://static-uatb.gdn-app.com"'

let businessPartner = {
  businessPartnerName: 'abc',
  businessPartnerCode: 'ABC-123',
  cncActivated: true,
  company: {
    cncActivated: true
  }
}


describe('qr-pickup-point.js', () => {
  let component
  global.open = vi.fn()
  beforeEach(() => {
    const selectedFilters = {
      cncActivated: null,
      keyword: ''
    }
    
    component = shallowMount(qrPickupPoint, {
      propsData: { selectedFilters },
      mocks: {
        $router: [],
        i18n,
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      computed: {
        getPickupPointList: () => {
          return { content: [{code: 'PP-123'}, {code: 'PP-124'}] }
        }
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
    useCommonStore().mutateFeatureSwitchData( {qrSelectionThreshold: 1})
    useCommonStore().mutateBusinessPartner( businessPartner)
    component.vm._props.selectedFilters = {
      cncActivated: null,
      keyword: ''
    }
  })

  it('ppTabClick', () => {
    expect(component.vm.ppTabClick(1)).toBeUndefined()
  })

  it('ppTabClick', () => {
    expect(component.vm.ppTabClick(2)).toBeUndefined()
  })

  it('isFbbSeller', () => {
    expect(component.vm.isFbbSeller).toBeFalsy()
  })

  it('toggleSelectAll', () => {
    component.vm.selectAll = true
    expect(component.vm.toggleSelectAll()).toBeUndefined()
  })

  it('toggleSelectAll', () => {
    component.vm.selectAll = true
    component.vm.selectedPickupPoints = {}
    expect(component.vm.toggleSelectAll()).toBeUndefined()
  })

  it('toggleSelectAll', () => {
    component.vm.selectAll = false
    component.vm.selectedPickupPoints = {'PP-123': {}}
    expect(component.vm.toggleSelectAll()).toBeUndefined()
  })

  it('checkMaxSelectionLimit', () => {
    expect(component.vm.checkMaxSelectionLimit).toBeFalsy()
  })

  it('checkMaxSelectionLimit', () => {
    component.vm.selectedPickupPoints = {
      'PP-0001': {
        code: 'PP-0001'
      }
    }
    expect(component.vm.checkMaxSelectionLimit).toBeTruthy()
  })

  it('selectPickupPoint', () => {
    component.vm.selectedPickupPoints = {
      'PP-0001': {
        code: 'PP-0001'
      }
    }
    const selectedPP = {
      code: 'PP-0001'
    }
    component.vm.selectPickupPoint(selectedPP)
    expect(component.vm.selectedPickupPoints).toEqual({})
  })

  it('selectPickupPoint', () => {
    component.vm.selectedPickupPoints = {
      'PP-0001': {
        code: 'PP-0001'
      }
    }
    const selectedPP = {
      code: 'PP-0002'
    }
    component.vm.selectPickupPoint(selectedPP)
    expect(component.vm.selectedPickupPoints).toEqual({
      'PP-0001': {
        code: 'PP-0001'
      },
      'PP-0002': {
        code: 'PP-0002'
      }
    })
  })

  it('selectPickupPoint', () => {
    component.vm.selectedPickupPoints = {
      'PP-123': {
        code: 'PP-123'
      }
    }
    const selectedPP = {
      code: 'PP-124'
    }
    component.vm.selectPickupPoint(selectedPP)
    expect(component.vm.selectedPickupPoints).toEqual({
      'PP-123': {
        code: 'PP-123'
      },
      'PP-124': {
        code: 'PP-124'
      }
    })
  })

  it('selectPickupPoint', () => {
    component.vm.selectedPickupPoints = {
      'PP-123': {
        code: 'PP-123'
      },
      'PP-124': {
        code: 'PP-124'
      }
    }
    const selectedPP = {
      code: 'PP-124'
    }
    component.vm.selectPickupPoint(selectedPP)
    expect(component.vm.selectedPickupPoints).toEqual({
      'PP-123': {
        code: 'PP-123'
      }
    })
  })

  it('init', () => {
    component.vm._props.selectedPickupPointsObj = {selectAll: false, selectedPickupPoints: {'pp1': {name: 'ppname', code: 'pp1'}}}
    expect(component.vm.init()).toBeUndefined()
  })
  it('init', () => {
    component.vm._props.selectedPickupPointsObj = {selectAll: true}
    expect(component.vm.init()).toBeUndefined()
  })
  it('init props conditions', () => {
    component.vm._props.selectedFilters = {
      cncActivated: 'true',
      keyword: ''
    }
    component.vm._props.selectedPickupPointsObj = {selectAll: true}
    expect(component.vm.init()).toBeUndefined()

    component.vm._props.selectedFilters = {
      cncActivated: 'false',
      keyword: ''
    }
    component.vm._props.selectedPickupPointsObj = {selectAll: true}
    expect(component.vm.init()).toBeUndefined()
  })
  it('computed: selectAllTotalItemsCount', () => {
    component.vm.selectedPickupPoints = {
      'PP-123': {
        code: 'PP-123'
      },
      'PP-124': {
        code: 'PP-124'
      }
    }
    expect(component.vm.selectAllTotalItemsCount).toBe(2)
  })
  it('updateStoreList', () => {
    component.vm.selectedFilterData = {
      cncFilter: []
    }
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.updateStoreList('ppSearch')
    expect(spy).toHaveBeenCalledWith('fetchStoreQrList',{
      cncFilter: [{
        text: '',
        value: ''
      }]
    })
  })
  it('updateStoreList return initially case', () => {
    component.vm.selectedFilterData = {
      cncFilter: [{value: '', text: ''}]
    }
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.updateStoreList('cncFilter')
    expect(spy).toHaveBeenCalledTimes(0)
  })
  it('showResetButton', () => {
    component.vm.selectedFilterData.ppSearchValue = 'qwerty'
    expect(component.vm.showResetButton).toEqual(6)
  })
  it('showResetButton', () => {
    component.vm.selectedFilterData.cncFilter[0].text = 'Active'
    expect(component.vm.showResetButton).toEqual('Active')
  })
  it('resetFilters', () => {
    component.vm.resetFilters()
    expect(component.vm.selectedFilterData).toStrictEqual({
      cncFilter: [{
        text: '',
        value: ''
      }],
      ppSearchValue: '',
      selectedTab: 0
    })
  })

  it('setPickupPoint', () => {
    expect(component.vm.setPickupPoint()).toBeUndefined()
  })
})
