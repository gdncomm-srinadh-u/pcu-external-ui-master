import {shallowMount} from '@blibli/migration-vue-test-utils'
import ProductQrPopupStep1 from '@vue3/components/qr-code/js/product-qr-popup-step1.js'
import i18n from '@vue3/i18n'
import { vitest, vi } from 'vitest'


document.cookie = document.cookie = 'Static-Base-Url="https://static-uatb.gdn-app.com"'

describe('product-qr-popup-step1.js', () => {
  let component
  global.open = vitest.fn()
  beforeEach(() => {
    component = shallowMount(ProductQrPopupStep1, {
      mocks: {
        $router: [],
        i18n,
        $t: vitest.fn(),
        $toast: {
          open: vitest.fn()
        }
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('selectOption', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.selectOption(true)
    expect(spy).toHaveBeenCalledWith('selectOption', true)
  })
})
