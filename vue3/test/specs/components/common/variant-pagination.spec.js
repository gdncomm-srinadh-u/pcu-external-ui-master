import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import VariantPagination from '@vue3/components/common/js/variant-pagination.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import i18n from '@vue3/i18n'
setActivePinia(createPinia())


describe('VariantPagination', () => {
  let component
  beforeEach(() => {
    component = shallowMount(VariantPagination, {
      mocks: {
        $t: vi.fn()
      },
      i18n,
      propsData: {
        pageMetaData: {
          totalItems: 100,
          size: 50
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('getTotalPages', () => {
    component.vm.getTotalPages()
    expect(component.vm.totalPages).toEqual(2)
  })

  it('clickOnPageNumber', () => {
    expect(component.vm.clickOnPageNumber(2)).toBeUndefined()
  })
})
