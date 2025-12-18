import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import contentGuidelines from '@vue3/components/RA-Product/js/content-guide-lines-popup.js'

describe('WatermarkGuidelinePopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(contentGuidelines, {
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('closePopup', () => {
    component.vm.closePopup()
    expect(component.emitted('close-content-guidelines-popup')).toBeTruthy()
  })
})
