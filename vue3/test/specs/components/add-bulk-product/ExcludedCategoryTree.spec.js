import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import ExcludedCategoryTree from '@vue3/components/add-bulk-product/js/excluded-category-tree.js'
import i18n from '@vue3/i18n'

describe('Footer', () => {
  let component
  global.open = vi.fn()
  beforeEach(() => {
    component = shallowMount(ExcludedCategoryTree, {
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('toggleSubCategoryTree', () => {
    component.vm.toggleSubCategoryTree()
    expect(component.vm.showChildData).toBeTruthy()
  })

  it('getCategoryName for en', () => {
    i18n.global.locale.value = 'en'
    expect(component.vm.getCategoryName({categoryName: 'ab', categoryEnglishName: 'ab EN'})).toEqual('ab EN')
  })
  it('getCategoryName for in', () => {
    i18n.global.locale.value = 'id'
    expect(component.vm.getCategoryName({categoryName: 'ab', categoryEnglishName: 'ab EN'})).toEqual('ab')
  })
  it('getCategoryName for en without english name', () => {
    i18n.global.locale.value = 'en'
    expect(component.vm.getCategoryName({categoryName: 'ab', categoryEnglishName: null})).toEqual('ab')
  })
})
