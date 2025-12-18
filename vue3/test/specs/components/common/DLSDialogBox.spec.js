import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import DlsDialogBox from '@vue3/components/common/js/dls-dialog-box.js'

describe('DlsDialogBox', () => {
  let component
  beforeEach(() => {
    component = shallowMount(DlsDialogBox)
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('closeDialogBox with data', () => {
    component.vm._props = {
      dialogData: {
        data: {name: 'info Section'},
        confirmAction: vi.fn()
      }
    }
    component.vm.closeDialogBox()
    expect(component.vm.visibleModal).toBeFalsy()
  })
  it('closeDialogBox without data', () => {
    component.vm._props = {
      dialogData: {
        confirmAction: vi.fn()
      }
    }
    component.vm.closeDialogBox()
    expect(component.vm.visibleModal).toBeFalsy()
  })
  it('closeDialogBoxOnBlur without data', () => {
    component.vm._props = {
      dialogData: {
        confirmAction: vi.fn()
      }
    }
    component.vm.closeDialogBoxOnBlur()
    expect(component.vm.visibleModal).toBeTruthy()
  })
  it('closeDialogBoxOnBlur with data', () => {
    component.vm._props = {
      dialogData: {
        blurAction: true,
        confirmAction: vi.fn()
      }
    }
    component.vm.closeDialogBoxOnBlur()
    expect(component.vm.visibleModal).toBeFalsy()
  })
})
