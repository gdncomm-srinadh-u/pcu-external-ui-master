import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import PromoBundlingDetails from '@vue3/components/product-listing/components/js/promo-bundling-details.js'

describe('PromoBundlingDetails', () => {
  let component
  beforeEach(() => {
    component = shallowMount(PromoBundlingDetails, {})
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('formatDate', () => {
    component.vm.formatDate(1579890600000)
    expect(component.vm.formatDate(1579890600000)).toMatch(/1\/25\/2020|25\/01\/2020|25\/1\/2020/)
  })
})
