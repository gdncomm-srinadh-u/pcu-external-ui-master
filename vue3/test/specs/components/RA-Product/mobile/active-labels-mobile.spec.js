import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ActiveLabelsMobile from '@vue3/components/RA-Product/js/mobile/active-labels-mobile.js'
describe('ActiveLabelsMobile', () => {
  let component
  beforeEach(() => {
    component = shallowMount(ActiveLabelsMobile, {
      propsData: {
        activeLabels: ['PROMO', 'INSTORE', 'FREESAMPLE']
      }
    })
  })
  it('closeActiveLabelsPopup', () => {
    component.vm.closeActiveLabelsPopup()
    expect(component.emitted('closeActiveLabelsPopup')).toBeTruthy()
  })
})
