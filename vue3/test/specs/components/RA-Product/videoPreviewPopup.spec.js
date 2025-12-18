
import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import VideoPreviewPopup from '@vue3/components/RA-Product/js/video-preview-popup.js'

describe('VariantDialogBox', () => {
  let component
  beforeEach(() => {
    component = shallowMount(VideoPreviewPopup, {})
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('closeVideoPreviewPopup', () => {
    expect(component.vm.closeVideoPreviewPopup()).toBeUndefined()
  })
})
