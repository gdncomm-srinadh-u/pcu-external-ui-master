import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import PromoDetails from '@vue3/components/product-listing/components/js/promo-details.js'

describe('PromoDetails', () => {
  let component
  beforeEach(() => {
    component = shallowMount(PromoDetails, {})
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('formatDate', () => {
    component.vm.formatDate(1579890600000)
  })
})
