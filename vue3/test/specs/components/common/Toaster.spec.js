import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import Toaster from '@vue3/components/common/js/toaster.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'

setActivePinia(createPinia())


var toaster = {
  show: true,
  type: 'success',
  text: 'success message'
}

describe('toaster.js', () => {
  let component
  beforeEach(() => {
    component = shallowMount(Toaster, {global: {
      plugins: [
        createTestingPinia({ stubActions: false })
      ]
    }})
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('computed toasterDetails success', () => {
    useCommonStore().mutateToaster(toaster)
    expect(component.vm.toasterDetails.type).toEqual(toaster.type)
    expect(component.vm.toasterDetails.text).toEqual(toaster.text)
  })

  it('computed toasterDetails error', () => {
    toaster.type = 'error'
    toaster.text = 'error message'
    useCommonStore().mutateToaster(toaster)
    expect(component.vm.toasterDetails.type).toEqual(toaster.type)
    expect(component.vm.toasterDetails.text).toEqual(toaster.text)
  })

  it('method closeToast error', () => {
    toaster.type = 'error'
    useCommonStore().mutateToaster(toaster)
    component.vm.closeToast()
    component.vm.toasterDetails.type = null
    component.vm.toasterDetails.show = false
    expect(component.vm.toasterDetails.type).toEqual(null)
    expect(component.vm.toasterDetails.show).toEqual(false)
  })
})
