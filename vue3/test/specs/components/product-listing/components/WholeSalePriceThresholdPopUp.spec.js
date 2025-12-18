import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import wholesaleThresholdPopUp from '@vue3/components/product-listing/components/js/wholesale-price-threshold-pop-up.js'

describe('wholesaleThresholdPopUp', () => {
  let component
  beforeEach(() => {
    component = shallowMount(wholesaleThresholdPopUp, {
      propsData: {
        tableDialogData: {
          confirmAction: function () {},
          data: {},
          values: {table1: '', table2: ''}
        }
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('callOnClick', () => {
    component.vm.callOnClick('cancel')
    expect(component.vm.tableDialogData.data).toEqual({})
  })
  it('getTableColumnsList', () => {
    expect(component.vm.getTableColumnsList([{value: 'productname'}])).toEqual([{title: 'productname'}])
  })
})
