import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import PhotoAndVideoMobileView from '@vue3/components/RA-Product/js/mobile/photo-and-video-mobile-view.js'
describe('PhotoAndVideoMobileView', () => {
  let component
  beforeEach(() => {
    component = shallowMount(PhotoAndVideoMobileView, {
      mocks: {
        $router: [],
        $route: {
          query: {}
        }
      }
    })
  })
  it('openPhotoVideoEdit', () => {
    expect(component.vm.openPhotoVideoEdit()).toBeUndefined()
  })
})
