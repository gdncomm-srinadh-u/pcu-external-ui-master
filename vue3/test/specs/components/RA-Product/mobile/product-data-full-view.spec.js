import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ProductDataFullView from '@vue3/components/RA-Product/js/mobile/product-data-full-view.js'

describe('ProductInfoMobileView', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ProductDataFullView, {
      mocks: {
        $router: [],
        $route: {
          query: {}
        }
      }
    })
  })
  it('closeProductDetails', () => {
    component.vm.closeProductDetails()
    expect(component.emitted('closeProductDetails')).toBeTruthy()
  })
})
