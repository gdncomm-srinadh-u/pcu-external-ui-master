import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import SalesOption from '@vue3/components/RA-Product/js/sales-option.js'
import { setActivePinia, createPinia } from 'pinia'
import validator from '@vue3/app-constants/validation-object'
setActivePinia(createPinia())

vi.mock('@vue3/utils/common-actions', () => {
  return {
    default: {
      isB2bSeller: vi.fn().mockReturnValue(true),
      isInstoreSeller: vi.fn().mockReturnValue(true),
      isInstoreSwitchEnabled: vi.fn().mockReturnValue(true),
      showDLSToaster: vi.fn().mockReturnValue()
    }
  }
})

describe('ProductDetails', () => {
  let component
  beforeEach(() => {
    component = shallowMount(SalesOption, {
      propsData: {
        restrictedKeywords: []
      },
      mocks: {
        $t: vi.fn()
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('toggleBlibli with b2c active', () => {
    validator.salesOption.b2cActivated = true
    component.vm.toggleBlibli()
    expect(component.emitted('isB2cActivated')).toBeUndefined()
  })
  it('toggleBlibli with b2c active no mandatory product specification', () => {
    validator.salesOption.b2cActivated = true
    validator.productSpecification = {abc: {value: ''}}
    component.vm.toggleBlibli()
    expect(component.emitted('isB2cActivated')).toBeUndefined()
  })
  it('toggleBlibli with b2c active no desc', () => {
    validator.salesOption.b2cActivated = true
    validator.productSpecification = {abc: {value: 'sd'}}
    validator.productData.description.value = ''
    component.vm.toggleBlibli()
    expect(component.emitted('isB2cActivated')).toBeUndefined()
  })
  it('toggleBlibli with b2c active no dimensions', () => {
    validator.salesOption.b2cActivated = true
    validator.productSpecification = {abc: {value: 'sdds'}}
    validator.productData.description.value = 'sdsd'
    validator.productDimension.length.value = '12'
    validator.productDimension.width.value = '34'
    validator.productDimension.height.value = '34'
    validator.productDimension.weight.value = ''
    component.vm.toggleBlibli()
    expect(component.emitted('isB2cActivated')).toBeUndefined()
  })
  it('toggleBlibli with b2c active has every mandatory fields', () => {
    validator.salesOption.b2cActivated = true
    validator.productSpecification = {abc: {value: 'sdds'}}
    validator.productData.description.value = 'sdsd'
    validator.productDimension.length.value = '12'
    validator.productDimension.width.value = '34'
    validator.productDimension.height.value = '34'
    validator.productDimension.weight.value = '23'
    component.vm.toggleBlibli()
    expect(component.emitted('isB2cActivated')).toBeUndefined()
  })

  it('emitInstoreFlag', () => {
    const existingVal = validator.salesOption.instore
    component.vm.emitInstoreFlag()
    expect(validator.salesOption.instore).toBe(existingVal)
  })

  it('closeDialogBox with confirm action', () => {
    const data = {type: 'confirm'}
    const existingVal = validator.salesOption.b2cActivated
    component.vm.closeDialogBox(data)
    expect(validator.salesOption.b2cActivated).toBe(existingVal)
  })

  it('closeDialogBox with cancel action', () => {
    const data = {type: 'cancel'}
    const existingVal = validator.salesOption.b2cActivated
    component.vm.closeDialogBox(data)
    expect(validator.salesOption.b2cActivated).toBe(!existingVal)
  })

  it('isBfbSeller', () => {
    expect(component.vm.isBfbSeller).toBe(true)
  })

  it('isInstoreSeller', () => {
    expect(component.vm.isInstoreSeller).toBe(true)
  })

  it('toggleB2b', () => {
    component.vm.toggleB2b()
    expect(component.emitted('b2bActivated')).toBeTruthy()
  })

  it('checkIfAllSalesOptionAreOff', () => {
    validator.salesOption.b2cActivated = true
    expect(component.vm.checkIfAllSalesOptionAreOff()).toBeUndefined()
  })
})
