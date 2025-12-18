import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import PhotoGuidelinesTooltipMobile from '@vue3/components/RA-Product/js/mobile/photo-guidelines-tooltip-mobile.js'
describe('PhotoGuidelinesTooltipMobile', () => {
  let component
  beforeEach(() => {
    component = shallowMount(PhotoGuidelinesTooltipMobile, {
      mocks: {
        $router: [],
        $route: {
          query: {}
        }
      }
    })
  })
  it('toggleWatermarkPopup', () => {
    component.vm.toggleWatermarkPopup()
    expect(component.emitted('toggle-watermark-popup')).toBeTruthy()
  })
})
