import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import popUp from '@vue3/components/RA-Product/js/pop-up.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {useCommonStore} from '@vue3/store/module/common-store'

global.window.dataLayer = []
setActivePinia(createPinia())

describe('popUp', () => {
  let component
  beforeEach(() => {
    component = shallowMount(popUp, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('hideAddBrandPopUp', () => {
    const userDetails = {
      mode: {
        code: 'TOQ-15120'
      }
    }
    useCommonStore().mutateUserDetails(userDetails)
    expect(component.vm.hideAddBrandPopUp()).toBeUndefined()
  })
})
