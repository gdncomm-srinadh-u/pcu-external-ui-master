import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import MobileTooltip from '@vue3/components/RA-Product/js/mobile/mobile-tooltip.js'
describe('MobileTooltip', () => {
  let component
  beforeEach(() => {
    component = shallowMount(MobileTooltip, {})
  })
  it('closeTooltip', () => {
    component.vm.closeTooltip()
    expect(component.emitted('closeTooltip')).toBeTruthy()
  })
})
