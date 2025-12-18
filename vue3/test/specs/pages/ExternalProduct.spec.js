import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import {useCommonStore} from '@vue3/store/module/common-store'
import ExternalProduct from '@vue3/pages/js/external-product.js'
import { setActivePinia, createPinia } from 'pinia'

describe('external-product.js', () => {
  let component
  beforeEach(() => {
    setActivePinia(createPinia())
    component = shallowMount(ExternalProduct, {
      mocks: {
        $router: []
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('computed showSweetAlert', () => {
    const commonStore = useCommonStore()
    commonStore.setSweetALertVal({
      show: true
    })
    expect(commonStore.sweetAlert.show).toBe(true)
  })
})
