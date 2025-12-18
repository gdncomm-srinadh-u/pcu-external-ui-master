import { shallowMount } from '@blibli/migration-vue-test-utils'
import {expect, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import BulkErrorPopup from '@vue3/components/add-bulk-product/js/bulk-error-popup.js'

setActivePinia(createPinia())
global.window.dataLayer = []

describe('BulkErrorPopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(BulkErrorPopup, {
      mocks: {
        $t: vi.fn(),
        $toast: {
          open: vi.fn()
        }
      },
      propsData: {
        invalidErrorRowColumnsMap: [{
          column: 'Foto-1*',
          columnError: 'mandatory_field_value_missing',
          row: 5
        },
        {
          column: 'BfB Harga dasar*',
          columnError: 'mandatory_field_value_missing',
          row: 5
        },
        {
          column: 'BfB Diatur*',
          columnError: 'mandatory_field_value_missing',
          row: 5
        },
        {
          column: 'BfB Status*',
          columnError: 'mandatory_field_value_missing',
          row: 5
        },
        {
          column: "Panjang (cm)*",
          columnError: "must_be_numeric",
          row: 5,
        }]
      }
    })
  })
  it('toggleModal', () => {
    component.vm.toggleModal()
    expect(component.emitted('toggle-error-modal')).toBeTruthy()
  })

  it('paginatedErrors', () => {
    component.vm.currentPage = 0
    component.vm.pageSize = 2
    expect(component.vm.paginatedErrors).toHaveLength(2)
  })

  it('paginatedErrors', () => {
    component.vm.currentPage = 0
    component.vm.pageSize = 2
    component.vm._props.invalidErrorRowColumnsMap = []
    expect(component.vm.paginatedErrors).toHaveLength(0)
  })
})
