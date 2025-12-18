import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import CopyWholesaleDialog from '@vue3/components/RA-Product/js/mobile/copy-wholesale-dialog.js'

describe('CopyWholesaleDialog', () => {
  let component
  beforeEach(() => {
    component = shallowMount(CopyWholesaleDialog)
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('closeDialogBox with confirm', () => {
    component.vm._props = {
      dialogData: {
        data: 'all-variants',
        confirmAction: vi.fn()
      }
    }
    component.vm.closeDialogBox('confirm')
    expect(component.vm.visibleModal).toBeFalsy()
  })
  it('closeDialogBox with cancel', () => {
    component.vm._props = {
      dialogData: {
        data: 'all-variants',
        confirmAction: vi.fn()
      }
    }
    component.vm.closeDialogBox('cancel')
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
})
