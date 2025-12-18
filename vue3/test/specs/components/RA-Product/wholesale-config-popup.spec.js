import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect } from 'vitest'
import WholesaleConfigPopup from '@vue3/components/RA-Product/js/wholesale-config-popup.js'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import {flow1Store} from '@vue3/store/module/flow1-store'

setActivePinia(createPinia())

document.cookie = 'Static-Base-Url="https://static-uata.gdn-app.com"'
global.window.dataLayer = []

let categoryConfig = {
  'configurationType': 'PERCENTAGE',
  'wholesaleConfig': [{
    'quantity': 2,
    'minWholesaleDiscount': [{
      'price': null,
      'percentage': '5'
    }, {
      'price': null,
      'percentage': '5'
    }, {
      'price': null,
      'percentage': '5'
    }, {
      'price': null,
      'percentage': '5'
    }, {
      'price': null,
      'percentage': '5'
    }]
  }, {
    'quantity': 5,
    'minWholesaleDiscount': [{
      'price': null,
      'percentage': '10'
    }]
  }]
}

flow1Store().mutateCategoryWholesaleConfig(categoryConfig)

describe('WholesaleConfigPopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(WholesaleConfigPopup, {
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('closeConfigPopup', () => {
    component.vm.closeConfigPopup()
  })

  it('scrollToLeft', () => {
    component.vm.$refs = {
      price_percentage: {
        scrollLeft: 112
      }
    }
    component.vm.scrollToLeft()
    expect(component.vm.disableLeftArrow).toBe(true)
  })

  it('scrollToRight', () => {
    component.vm.$refs = {
      price_percentage: {
        scrollLeft: 0
      }
    }
    component.vm.scrollToRight()
    expect(component.vm.disableRightArrow).toBe(false)
  })

  it('setDynamicWidth with length > 4', () => {
    component.vm.$refs = {
      price_percentage_header: {
        style: {
          width: ''
        }
      },
      price_percentage_item: [{
        style: {
          width: ''
        }
      }],
      price_percentage: {
        style: {
          width: ''
        }
      },
      unit_price: {
        style: {
          width: ''
        }
      },
      content_wrapper: {
        style: {
          width: ''
        }
      },
      subtitle: {
        style: {
          width: ''
        }
      }
    }
    component.vm.setDynamicWidth()
    expect(component.vm.$refs.content_wrapper.style.width).toEqual('752px')
  })

  it('setDynamicWidth with length < 2', () => {
    component.vm.configType = 'PRICE_PERCENTAGE'
    component.vm.$refs = {
      price_percentage_header: {
        style: {
          width: ''
        }
      },
      price_percentage_item: [{
        style: {
          width: ''
        }
      }],
      price_percentage: {
        style: {
          width: ''
        }
      },
      unit_price: {
        style: {
          width: ''
        }
      },
      content_wrapper: {
        style: {
          width: ''
        }
      },
      subtitle: {
        style: {
          width: ''
        }
      }
    }
    component.vm.wholesaleConfig = [{
      'quantity': 2,
      'minWholesaleDiscount': [{
        'price': null,
        'percentage': '5'
      }]
    }]
    component.vm.init()
    expect(component.vm.$refs.content_wrapper.style.width).toEqual('432px')
  })

  it('setDynamicWidth with length > 2 and < 4', () => {
    component.vm.$refs = {
      price_percentage_header: {
        style: {
          width: ''
        }
      },
      price_percentage_item: [{
        style: {
          width: ''
        }
      }],
      price_percentage: {
        style: {
          width: ''
        }
      },
      unit_price: {
        style: {
          width: ''
        }
      },
      content_wrapper: {
        style: {
          width: ''
        }
      },
      subtitle: {
        style: {
          width: ''
        }
      }
    }
    component.vm.wholesaleConfig = [{
      'quantity': 2,
      'minWholesaleDiscount': [{
        'price': null,
        'percentage': '5'
      }, {
        'price': null,
        'percentage': '5'
      }, {
        'price': null,
        'percentage': '5'
      }]
    }]
    component.vm.setDynamicWidth()
    expect(component.vm.$refs.content_wrapper.style.width).toEqual('624px')
  })

  it('checkIsDisableArrow for empty refs', () => {
    component.vm.$refs = null
    expect(component.vm.checkIsDisableArrow()).toBeUndefined()
  })
})
