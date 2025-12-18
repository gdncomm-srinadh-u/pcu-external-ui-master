import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import WholesalePriceMobilePopup from '@vue3/components/RA-Product/js/mobile/wholesale-price-mobile-popup.js'
describe('WholesalePriceMobilePopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(WholesalePriceMobilePopup, {})
  })
  it('closeWholesaleDetails', () => {
    component.vm.closeWholesaleDetails()
    expect(component.emitted('closeWholesalePopup')).toBeTruthy()
  })
  it('getWholesalePrice', () => {
    expect(component.vm.getWholesalePrice(1000, 10)).toEqual(900)
  })
})
