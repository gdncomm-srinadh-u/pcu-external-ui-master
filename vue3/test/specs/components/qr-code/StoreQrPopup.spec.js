import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, vi } from 'vitest'
import StoreQRPopup from '@vue3/components/qr-code/js/store-qr-popup.js'
import { useCommonStore } from '@vue3/store/module/common-store'
import commonActions from '@vue3/utils/common-actions.js'
import { createTestingPinia } from '@pinia/testing'
import externalService from '@vue3/api/external-service'
import i18n from '@vue3/i18n'

document.cookie = document.cookie = 'Static-Base-Url="https://static-uatb.gdn-app.com"'


describe('store-qr-popup.js', () => {
  let component
  global.open = vi.fn()
  beforeEach(() => {
    component = shallowMount(StoreQRPopup, {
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
        getBusinessPartner: () => {
          return {
            businessPartnerCode: '7557576876'
          }
        }
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  afterEach(() => {
    component.destroy()
  })

  it('init', () => {
    const spy = vi.spyOn(component.vm, 'fetchPickupPointDetails')
    component.vm.init()
    expect(spy).toHaveBeenCalled()
  })

  it('closeStoreQR', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.closeStoreQr()
    expect(spy).toHaveBeenCalledWith('closeStoreQr', undefined, 'STORE')
  })

  it('primaryAction', () => {
    const spy = vi.spyOn(component.vm, 'closeStoreQr')
    component.vm.step = 1
    component.vm.primaryAction()
    expect(component.vm.step).toBe(2)
    component.vm.step = 2
    component.vm.primaryAction()
    expect(spy).toHaveBeenCalled()
  })

  it('secondaryAction', () => {
    const spy = vi.spyOn(component.vm, 'closeStoreQr')
    component.vm.step = 1
    component.vm.secondaryAction()
    expect(spy).toHaveBeenCalled()
    component.vm.step = 2
    component.vm.secondaryAction()
    expect(component.vm.step).toBe(1)
  })

  it('selectPickupPointType', () => {
    component.vm.selectPickupPointType('ALL')
    expect(component.vm.selectedPickupPointType).toBe('ALL')
  })
  it('selectPickupPointType', () => {
    expect(component.vm.selectPickupPointType('SPECIFIC')).toBeUndefined()
  })
  it('selectedPickupPoints', () => {
    expect(component.vm.selectedPickupPoints()).toBeUndefined()
  })

  it('selectTemplate', () => {
    const templateObj = {
      selectedDisplayMode: true,
      selectedPerPage: 1,
      selectedSize: 'A1'
    }
    component.vm.selectTemplate(templateObj)
    expect(component.vm.templateInfoObj.isDarkTheme).toBe(true)
  })

  it('fetchPickupPointDetails', () => {
    commonActions.isFbbSeller = vi.fn().mockReturnValue(true)
    let selectedPPData = {
      ppSearchValue: '',
      cncFilter: [{
        value: true
      }]
    }
    component.vm.currentPage = 2
    useCommonStore().mutateFeatureSwitchData({multiPickupPointEnabled: true})
    component.vm.fetchPickupPointDetails(selectedPPData)
    expect(component.vm.pageParams.page).toEqual(0)
  })

  it('fetchPickupPointDetails', () => {
    commonActions.isFbbSeller = vi.fn().mockReturnValue(false)
    externalService.getPickupPointDetails = vi.fn((requestData, params, successCB, errorCB) => {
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
    })
    let selectedPPData = {
      ppSearchValue: '',
      cncFilter: null,
    }
    component.vm.currentPage = 2
    component.vm.fetchPickupPointDetails(selectedPPData,'pageChange')
    expect(component.vm.pageParams.page).toEqual(1)
  })
  it('fetchPickupPointDetails', () => {
    commonActions.isFbbSeller = vi.fn().mockReturnValue(false)
    externalService.getPickupPointDetails = vi.fn((requestData, params, successCB, errorCB) => {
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
    })
    let selectedPPData = {
      ppSearchValue: '',
      cncFilter: null,
    }
    component.vm.currentPage = NaN
    component.vm.fetchPickupPointDetails(selectedPPData,'pageChange')
    expect(component.vm.pageParams.page).toEqual(0)
  })

  it('primaryAction ALL_PRODUCTS', () => {
    const spy = vi.spyOn(component.vm, 'closeStoreQr')
    component.vm.step = 2
    component.vm.selectedPickupPointType = 'ALL_PRODUCTS'
    component.vm.primaryAction()
    expect(spy).toHaveBeenCalled()
  })

  it('updatePaginationData', () => {
    const spy = vi.spyOn(component.vm, 'fetchPickupPointDetails')
    component.vm.updatePaginationData()
    expect(spy).toHaveBeenCalled()
  })

  it('computed getTotalPages fbbpickuppoints', () => {
    useCommonStore().fbbPickupPoints = {
      metadata: {
         totalItems: 34,
         size: 10,
       }
    }
    component.vm.selectedPickupPointFilterData = {
      selectedTab: 1
    }
    expect(component.vm.getTotalPages).toBe(4)
  })

  it('computed getTotalPages pickuppoints', () => {
    useCommonStore().pickupPoints = {
      metadata: {
         totalItems: 34,
         size: 10,
       }
    }
    component.vm.selectedPickupPointFilterData = null
    expect(component.vm.getTotalPages).toBe(4)
  })

})
