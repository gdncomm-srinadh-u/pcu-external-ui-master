import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import WatermarkGuidelinePopup from '@vue3/components/RA-Product/js/watermark-guideline-popup.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
setActivePinia(createPinia())

describe('WatermarkGuidelinePopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(WatermarkGuidelinePopup, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('closePopup', () => {
    component.vm.closePopup()
    expect(component.emitted('close-watermark-popup')).toBeTruthy()
  })

  it('triggerAction', () => {
    component.vm.triggerAction()
    expect(component.vm.visibleModal).toBeFalsy()
  })
})
