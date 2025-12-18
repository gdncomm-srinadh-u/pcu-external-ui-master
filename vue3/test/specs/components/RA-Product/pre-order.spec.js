import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import preOrder from '@vue3/components/RA-Product/js/pre-order.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import { useCommonStore } from '@vue3/store/module/common-store'
setActivePinia(createPinia())

describe('preOrder', () => {
  let component
  beforeEach(() => {
    component = shallowMount(preOrder, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n,
      propsData: {
        preOrderData: {
          name: 'preOrder',
          preOrderType: 'WEEK',
          isPreOrder: false,
          value: '',
          isValid: true,
          isSelected: true,
          isInRange: true
        },
        activeFlow: 'flow1'
      },
      mocks: {
        $t: vi.fn()
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('selectTimeOption', () => {
    component.vm.selectTimeOption('DAYS')
    expect(component.vm.validator.isSelected).toBeTruthy()
  })

  it('selectTimeOption', () => {
    component.vm.selectTimeOption('WEEK')
    expect(component.vm.validator.isSelected).toBeTruthy()
  })

  it('selectTimeOption', () => {
    component.vm.selectTimeOption('DATE')
    expect(component.vm.validator.isSelected).toBeTruthy()
  })

  it('toggleDatePicker', () => {
    component.vm.toggleDatePicker()
    expect(component.vm.showDatePicker).toBeTruthy()
  })

  it('updateValue', () => {
    const date = new Date()
    component.vm.updateValue({start: date, end: null})
    expect(component.vm.validator.isValid).toBeTruthy()
  })

  it('updateValue', () => {
    const date = new Date()
    component.vm.updateValue({start: null, end: null})
    expect(component.vm.validator.isValid).toBeTruthy()
  })
  it('selectDayType', () => {
    const dayType = {
      value: 'DAYS',
      text: 'add-new-product.day'
    }
    component.vm.selectDayType(dayType)
    expect(component.vm.showTypeDropDown).toBeFalsy()
  })

  it('selectDayType', () => {
    const dayType = {
      value: 'WEEK',
      text: 'add-new-product.week'
    }
    component.vm.selectDayType(dayType)
    expect(component.vm.showTypeDropDown).toBeFalsy()
  })

  it('updateValidationObj', () => {
    component.vm.updateValidationObj({start: '27'})
    expect(component.vm.validator.value).toEqual('27')
  })

  it('updateValidationObj', () => {
    component.vm.updateValidationObj('')
    expect(component.vm.validator.isValid).toBeFalsy()
  })

  it('validateDaysOrWeeks', () => {
    component.vm.validator.value = 99
    component.vm.validateDaysOrWeeks('DAYS')
    expect(component.vm.validator.isInRange).toBeFalsy()
  })

  it('validateDaysOrWeeks', () => {
    component.vm.validator.value = 14
    component.vm.validateDaysOrWeeks('WEEK')
    expect(component.vm.validator.isInRange).toBeFalsy()
  })

  it('init', () => {
    component.vm._props.activeFlow = 'pdp'
    component.vm.init()
    expect(component.vm.resetType).toEqual('existingData')
  })

  it('init', () => {
    component.vm.validator.preOrderType = 'DAYS'
    component = shallowMount(preOrder, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n,
      propsData: {
        preOrderData: {
          name: 'preOrder',
          preOrderType: 'DAYS',
          isPreOrder: false,
          value: '2',
          isValid: true,
          isSelected: true,
          isInRange: true
        },
        activeFlow: 'pdp'
      },
      mocks: {
        $t: vi.fn()
      }})
    component.vm.preOrderData.preOrderType = 'DAYS'
    component.vm.init()
    expect(component.vm.resetType).toEqual('existingData')
  })

  it('init', () => {
    component.vm._props.activeFlow = 'pdp'
    component.vm._props.preOrderData.preOrderType = 'WEEK'
    component.vm.validator.preOrderType = 'WEEK'
    component.vm.init()
    expect(component.vm.resetType).toEqual('existingData')
  })

  it('init', () => {
    component.vm._props.activeFlow = 'pdp'
    component.vm._props.preOrderData.preOrderType = 'DATE'
    component.vm.validator.preOrderType = 'DATE'
    component.vm.init()
    expect(component.vm.resetType).toEqual('existingData')
  })

  it('togglePreOrderInfo', () => {
    component.vm.showPreOrderInfo = false
    component.vm.togglePreOrderInfo()
    expect(component.vm.showPreOrderInfo).toBeTruthy()
  })

  it('watch preOrderData', () => {
    component.vm.$options.watch.preOrderData.call(component.vm, {isPreOrder: false})
    expect(component.vm.validator).toEqual({isPreOrder: false})
  })
  it('checkAllowedKeys with not allowed key', () => {
    expect(component.vm.checkAllowedKeys({charCode: 41})).toBeFalsy()
  })
  it('checkAllowedKeys with allowed key', () => {
    expect(component.vm.checkAllowedKeys({charCode: 49})).toBeTruthy()
  })
  it('resetDate', () => {
    expect(component.vm.resetDate()).toBeUndefined()
  })
  it('disableProcesingTime computed', () => {
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({ preOrderSwitch: true })
    commonStore.mutateUserDetails({ customFields: { isBlibliOMG: true } })
    commonStore.mutateBusinessPartner({ company: { merchantType: 'CM' } })
    expect(component.vm.disableProcesingTime).toBeTruthy()
  })
  it('viewDetails emits scrollToPriceStockForPoStock', () => {
    const emitSpy = vi.spyOn(component.vm, '$emit')
    component.vm.viewDetailsToScrollToPriceStock()
    expect(emitSpy).toHaveBeenCalledWith('scrollToPriceStockForPoStock')
  })
  it('keeps DATE value on remount', () => {
    const propsData = {
      preOrderData: {
        name: 'preOrder',
        preOrderType: 'DATE',
        isPreOrder: true,
        value: '2025-10-12',
        isValid: true,
        isSelected: true,
        isInRange: true
      },
      activeFlow: 'flow1'
    }
    const mountComponent = () => shallowMount(preOrder, {
      global: { plugins: [createTestingPinia({ stubActions: false })] },
      i18n,
      propsData,
      mocks: { $t: vi.fn() }
    })
    [mountComponent(), mountComponent()].forEach(w => {
      w.vm.init()
      expect(w.vm.resetType).toEqual('existingData')
      expect(w.vm.validator.value).toEqual('2025-10-12')
    })
  })
})
