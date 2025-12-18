import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import NewToaster from '@vue3/components/common/js/new-toaster.js'
import i18n from '@vue3/i18n'

describe('NewToaster', () => {
  let component
  beforeEach(() => {
    component = shallowMount(NewToaster, {
      mocks: {
        $t: vi.fn(),
        $root: {
          $on: {
            showToaster: vi.fn(null)
          }
        }
      },
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('showToaster with empty toaster', (done) => {
    vi.useFakeTimers()
    component.vm.toasterArray = []
    component.vm.$root.$emit('showToaster', {})
    expect(component.vm.toasterArray.length).toBe(1)
    vi.runAllTimers()
  })

  it('showToaster with  toaster', (done) => {
    vi.useFakeTimers()
    component.vm.toasterArray = []
    component.vm.$root.$emit('showToaster', {})
    expect(component.vm.toasterArray.length).toBe(1)
    vi.runAllTimers()
  })

})
