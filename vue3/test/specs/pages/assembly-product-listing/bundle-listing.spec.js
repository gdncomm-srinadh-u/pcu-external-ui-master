import { vitest, expect } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import BundleListing from '@vue3/pages/assembly-product-listing/js/bundle-listing.js'
import {useCommonStore} from '@vue3/store/module/common-store'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
  
  describe('BundleListing', () => {
    setActivePinia(createPinia())
    let component
    beforeEach(() => {
      component = shallowMount(BundleListing, {
        global: {
          plugins: [
            createTestingPinia()
          ]
        },
        mocks: {
          $router: []
        }
      })
      vitest.resetModules()
      vitest.clearAllMocks()
    })
  
    it('computed showSweetAlert', () => {
      const commonStore = useCommonStore()
      commonStore.sweetAlerts.show = true
      expect(commonStore.sweetAlert.show).toEqual(true)
    })
    
    afterEach(() => {
      component.destroy()
    })
  })
  