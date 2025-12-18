import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import TableDialog from '@vue3/components/common/js/table-dialog.js'

describe('TableDialog', () => {
  let component
  beforeEach(() => {
    component = shallowMount(TableDialog, {
      propsData: {
        tableDialogData: {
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
  it('getTableColumns', () => {
    expect(component.vm.getTableColumns([{value: 'productname'}])).toEqual(['productname'])
  })
})
