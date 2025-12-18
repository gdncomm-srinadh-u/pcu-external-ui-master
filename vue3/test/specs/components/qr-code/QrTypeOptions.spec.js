import {shallowMount} from '@blibli/migration-vue-test-utils'
import QrTypeOptions from '@vue3/components/qr-code/js/qr-type-options.js'
import { useCommonStore } from '@vue3/store/module/common-store'

import i18n from '@vue3/i18n'
import { vitest, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'


document.cookie = document.cookie = 'Static-Base-Url="https://static-uatb.gdn-app.com"'

describe('qr-type-options.js', () => {
  let component
  global.open = vitest.fn()
  beforeEach(() => {
    component = shallowMount(QrTypeOptions, {
      mocks: {
        $router: [],
        i18n,
        $t: vitest.fn(),
        $toast: {
          open: vitest.fn()
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      propsData: {
        isProductQr: false
      },
      computed: {
        getBusinessPartner: () => { return { company: { cncActivated: true } } }
      },
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('selectOption isProductQr false', () => {
    component.vm._props.qrTypeName = 'selectedProductQrOption'
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.selectOption('ALL')
    expect(spy).toHaveBeenCalledWith('selectOption', 'ALL', 'selectedProductQrOption')
  })

  it('selectOption isProductQr true', () => {
    component.vm._props.qrTypeName = 'selectedProductQrOption'
    component.vm._props.isProductQr = true
    const emitSpy = vi.spyOn(component.vm, '$emit')
    component.vm.selectOption('ALL')
    expect(emitSpy).toHaveBeenCalledWith('selectOption', 'ALL', 'selectedProductQrOption')
  })

  it('selectFulfillmentType', () => {
    component.vm._props.fulfillmentTypeName = 'cncActivated'
    const spy = vi.spyOn(component.vm, '$emit')
    const emptyFulfillmentObj = { value: '', label: '' }
    component.vm.selectFulfillmentType()
    expect(spy).toHaveBeenCalledWith('selectFulfillmentType', emptyFulfillmentObj , 'cncActivated')
  })

  it('selectFulfillmentType return initially case', () => {
    component.vm._props.fulfillmentTypeName = 'cncActivated'
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.currentFulfillmentType =[{ value: '', label: '' }]
    component.vm.selectFulfillmentType()
    expect(spy).toHaveBeenCalledTimes(0)
  })

  it('showOptionsBasedOnSwitch', () => {
    const optionData = {
      value: 'ADD_TO_BAG'
    }
    useCommonStore().mutateFeatureSwitchData({qrCodeForAddToBagSwitch: true})
    expect(component.vm.showOptionsBasedOnSwitch(optionData)).toBeTruthy()
  })

  it('showOptionsBasedOnSwitch', () => {
    const optionData = {
      value: 'ADD_TO_BAG'
    }
    useCommonStore().mutateFeatureSwitchData({qrCodeForAddToBagSwitch: false})
    expect(component.vm.showOptionsBasedOnSwitch(optionData)).toBeFalsy()
  })

  it('showOptionsBasedOnSwitch', () => {
    const optionData = {
      value: 'ADD_TO_BAG'
    }
    useCommonStore().mutateFeatureSwitchData({qrCodeForAllProducts: false})
    expect(component.vm.showOptionsBasedOnSwitch(optionData)).toBeFalsy()
  })

  it('showOptionsBasedOnSwitch', () => {
    const optionData = {
      value: 'ALL_PRODUCTS'
    }
    useCommonStore().mutateFeatureSwitchData({qrCodeForAllProducts: true})
    expect(component.vm.showOptionsBasedOnSwitch(optionData)).toBeTruthy()
  })
})
