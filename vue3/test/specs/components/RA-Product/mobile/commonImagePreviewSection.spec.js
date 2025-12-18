import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import commonImagePreviewSection from '@vue3/components/RA-Product/js/mobile/common-image-preview-section.js'

describe('commonImagePreviewSection', () => {
  let component
  beforeEach(() => {
    component = shallowMount(commonImagePreviewSection, {
      propsData: {
        commonImages: [{location: '/apple.png'}]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('getImagePath', () => {
    expect(component.vm.getImagePath('/apple.png', true)).toEqual('/wcsstore/Indraprastha/images/catalog/full//apple.png')
  })
})
