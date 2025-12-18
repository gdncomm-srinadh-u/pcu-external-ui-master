import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import DialogBox from '@vue3/components/common/js/dialog-box.js'

describe('DialogBox', () => {
  let component
  beforeEach(() => {
    component = shallowMount(DialogBox, {
      propsData: {
        dialogBox: {
          confirmAction: function () {},
          data: {}
        }
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('callOnClick', () => {
    component.vm.callOnClick('cancel')
  })

  it('toggleCheckboxValue', () => {
    component.vm.checkboxSelected = false
    component.vm.toggleCheckboxValue()
    expect(component.vm.checkboxSelected).toBe(true)
  })

  it('closeDialogBox', () => {
    expect(component.vm.closeDialogBox()).toBeUndefined()
  })
})
