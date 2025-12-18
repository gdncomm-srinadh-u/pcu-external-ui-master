import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import Calculator from '@vue3/components/common/js/calculator.js'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import validationObj from '@vue3/app-constants/validation-object'
setActivePinia(createPinia())

validationObj['productItems'] = [{pickupPoints: [{'sellingPrice': {value: null}}]}]
document.getElementById = () => {
  return {
    select: () => {
      return {}
    }
  }
}

document.execCommand = () => {
  return {
  }
}

describe('Calculator', () => {
  let component
  beforeEach(() => {
    component = shallowMount(Calculator, {
      mocks: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      i18n,
      propsData: {'getPriceMarginDetail': {'transactionFee': 1233, 'valueType': 'PERCENTAGE', 'minimumValue': 2000, 'maximumValue': 500000, 'value': 10, 'maginType': 'BASE-MARGIN'}}
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('calculateMargin', () => {
    component.vm.normalPrice = 10000
    component.vm.marginPercentage = 10
    component.vm.marginPrice = 10000
    component.vm.blibliCommissionAmount = 500
    component.vm.calculateMargin()
  })

  it('calculateMargin', () => {
    component.vm.normalPrice = 10000
    component.vm.marginPercentage = 10
    component.vm.marginPrice = 1000
    component.vm.blibliCommissionAmount = 1500
    component.vm.calculateMargin()
  })

  it('calculateMargin with no sellingprice', () => {
    component.vm.normalPrice = 10000
    component.vm.marginPercentage = 10
    component.vm.marginPrice = 1000
    component.vm.calculateMargin()
  })

  it('calculateMargin when blicommision is greater than maximumValue', () => {
    component.vm.marginPrice = 1000
    component.vm.sellingPrice = 5000000
    component.vm._props.getPriceMarginDetail.value = 1000
    component.vm._props.getPriceMarginDetail.maximumValue = 50000
    component.vm._props.getPriceMarginDetail.valueType = 'PERCENTAGE'
    component.vm.calculateMargin()
    expect(component.vm.blibliCommissionAmount).toBe(50000)
  })

  it('calculateMargin when blicommision is less than minimumValue', () => {
    component.vm.normalPrice = 10000
    component.vm.marginPercentage = 10
    component.vm.marginPrice = 1000
    component.vm._props.getPriceMarginDetail.minimumValue = 200
    component.vm.calculateMargin()
  })

  it('calculateMargin when valueType is AMOUNT', () => {
    component.vm.normalPrice = 10000
    component.vm.marginPercentage = 10
    component.vm.marginPrice = 1000
    component.vm._props.getPriceMarginDetail.valueType = 'AMOUNT'
    component.vm.calculateMargin()
  })

  it('calculateMargin when transactionfee is null', () => {
    component.vm._props.getPriceMarginDetail.valueType = null
    component.vm._props.getPriceMarginDetail.transactionFee = 0
    component.vm.calculateMargin()
  })

  it('calculateMargin when valueType is null', () => {
    component.vm.normalPrice = 10000
    component.vm.marginPercentage = 10
    component.vm.marginPrice = 1000
    component.vm._props.getPriceMarginDetail.valueType = ''
    component.vm.calculateMargin()
  })

  it('copyToClipBoard', () => {
    document.getElementById = (id) => {
      return {
        getElementsByClassName (className) {
          return [{
            select: vi.fn()
          }]
        }
      }
    }
    document.execCommand = function () {
      return {}
    }
    component.vm.copyToClipBoard()
  })
  it('copyToClipBoard without copy text', () => {
    document.getElementById = (id) => {
      return {
        getElementsByClassName (className) {
          return []
        }
      }
    }
    document.execCommand = function () {
      return {}
    }
    component.vm.copyToClipBoard()
  })

  it('copyToClipBoard for catch', () => {
    document.getElementById = (id) => {
      return {
      }
    }
    document.execCommand = function () {
      return {}
    }
    component.vm.copyToClipBoard()
  })


  it('copyToAll', () => {
    component.vm.sellingPrice = 2
    component.vm.copyToAll()
  })

  it('copyToAll', () => {
    component.vm.sellingPrice = 0
    component.vm.copyToAll()
  })

  it('blibliCommissionTypeChecker', () => {
    component.vm._props.getPriceMarginDetail.valueType = 'AMOUNT'
    component.vm.blibliCommissionTypeChecker()
  })

  it('blibliCommissionTypeChecker', () => {
    component.vm._props.getPriceMarginDetail.valueType = ''
    component.vm.blibliCommissionTypeChecker()
  })

  it('marginTabUrl', () => {
    component.vm._props.getPriceMarginDetail.marginType = 'SPECIAL-MARGIN'
    expect(component.vm.marginTabUrl).toBe(`${global.window.location.origin}/contract?tab=special`)
  })
  
  it('marginTabUrl', () => {
    component.vm._props.getPriceMarginDetail.marginType = 'BASE-MARGIN'
    expect(component.vm.marginTabUrl).toBe(`${global.window.location.origin}/contract?tab=margin`)
  })

  it('calculateBlibliCommissionAmount if case', () => {
    component.vm._props.getPriceMarginDetail = {
      commission: 23,
      maximumValue: 12,
      minimumValue: 6
    }
    expect(component.vm.calculateBlibliCommissionAmount()).toBe(12)
  })

  it('calculateBlibliCommissionAmount else if case', () => {
    component.vm._props.getPriceMarginDetail = {
      commission: 9,
      minimumValue: 11,
      maximumValue: 23
    }
    expect(component.vm.calculateBlibliCommissionAmount()).toBe(11)
  })

  it('calculateBlibliCommissionAmount else case', () => {
    component.vm._props.getPriceMarginDetail = {
      maximumValue: 12,
      minimumValue: 1,
      commission: 6
    }
    expect(component.vm.calculateBlibliCommissionAmount()).toBe(6)
  })

  it('getProfitCalculatorData', () => {
    const profitMarginRequest = {
      basicProductPrice: 12,
      sellingPrice: 456
    }
    expect(component.vm.getProfitCalculatorData()).toBeUndefined()
  })
})
