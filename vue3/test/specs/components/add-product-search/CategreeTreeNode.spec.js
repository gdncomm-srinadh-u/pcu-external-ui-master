import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import CategoryTreeNode from '@vue3/components/add-product-search/js/category-tree-node.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import {searchStore} from '@vue3/store/module/search-store'
import {useCommonStore} from '@vue3/store/module/common-store'

setActivePinia(createPinia())

global.window.dataLayer = []

document.getElementById = () => {
  return {
    select: () => {
      return {}
    }
  }
}

describe('category-tree-node.js', () => {
  let component
  beforeEach(() => {
    component = shallowMount(CategoryTreeNode, {
      propsData: {
        selected: true,
        indeterminate: false,
        categoryCode: 'CAT-101',
        parentNode: 'phone;0;0',
        node: {
          id: 111,
          selected: true,
          indeterminate: false,
          childCategories: [{
            id: 112,
            selected: true,
            indeterminate: false,
            childCategories: [{
              id: 1121, selected: true, indeterminate: false, childCategories: []
            }]
          }]
        }
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    component.vm.categoryList = {'phone':
      {
        id: 111,
        selected: true,
        indeterminate: false,
        childCategories: [{
          id: 112,
          selected: true,
          indeterminate: false,
          childCategories: [{
            id: 1121, selected: true, indeterminate: false, childCategories: []
          }]
        }]
      }
    }
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('computed isChildPresent of length 0', () => {
    component.vm.node = {childCategories: []}
    expect(component.vm.isChildPresent).toEqual(0)
  })

  it('computed isChildPresent of length 2', () => {
    component.vm.node = {childCategories: [1, 2]}
    expect(component.vm.isChildPresent).toEqual(2)
  })

  it('computed changeCheckboxValue of length 2', () => {
    component.vm.selected = true
    component.vm.indeterminate = false
    expect(component.vm.changeCheckboxValue).toBeUndefined()
  })

  it('method toggle with child present', () => {
    component.vm.node = {
      childCategories: [1, 2, 3]
    }
    component.vm.openNode = false
    component.vm.toggle()
    expect(component.vm.openNode).toEqual(true)
  })

  it('method toggle with no child present', () => {
    component.vm.node = {
      childCategories: []
    }
    component.vm.openNode = true
    component.vm.toggle()
    expect(component.vm.openNode).toEqual(true)
  })

  it('method selectCategory with child present', () => {
    component.vm.node = {childCategories: [{id: 123, selected: false, childCategories: []}]}
    component.vm.isParentCalculations = true
    const searchStores = searchStore()
    searchStores.searchProduct.selectedFilter = {
      keyword: 'apple',
      categoryId: 'a8e2686c-daac-11e4-b9d6-1681e6b88ec1',
      categoryList: null
    }
    let userDetails = {
      'mode': {
        'code': 'abc'
      }
    }
    useCommonStore().mutateUserDetails(userDetails)
    component.vm.selectCategory(component.vm.node, true)
    expect(searchStore().selectedFilters.keyword).toEqual('apple')
    expect(searchStore().selectedFilters.categoryId).toEqual('a8e2686c-daac-11e4-b9d6-1681e6b88ec1')
  })

  it('method selectCategory with all selected false', () => {
    component.vm.node = {childCategories: [{id: 123, selected: false, childCategories: []}]}
    component.vm.isParentCalculations = true
    searchStore().mutateSelectedFilters({
      keyword: 'apple',
      categoryId: 'a8e2686c-daac-11e4-b9d6-1681e6b88ec1',
      categoryList: null
    })
    const userDetails = {
      'mode': {
        'code': 'abc'
      }
    }
    useCommonStore().mutateUserDetails(userDetails)
    component.vm.categoryList = {
      'phone': {
        id: 111,
        selected: false,
        indeterminate: false,
        childCategories: [{
          id: 112,
          selected: false,
          indeterminate: false,
          childCategories: [{
            id: 1121, selected: false, indeterminate: false, childCategories: []
          }]
        }]
      }
    }
    component.vm.selectCategory(component.vm.node, true)
    expect(searchStore().selectedFilters.keyword).toEqual('apple')
    expect(searchStore().selectedFilters.categoryId).toEqual('a8e2686c-daac-11e4-b9d6-1681e6b88ec1')
  })

  it('method selectCategory with all selected false and indeterminate as true', () => {
    component.vm.node = {childCategories: [{id: 123, selected: false, childCategories: []}]}
    component.vm.isParentCalculations = true
    searchStore().mutateSelectedFilters({
      keyword: 'apple',
      categoryId: 'a8e2686c-daac-11e4-b9d6-1681e6b88ec1',
      categoryList: null
    })
    const userDetails = {
      'mode': {
        'code': 'abc'
      }
    }
    useCommonStore().mutateUserDetails(userDetails)
    component.vm.categoryList = {
      'phone': {
        id: 111,
        selected: true,
        indeterminate: true,
        childCategories: [{
          id: 112,
          selected: true,
          indeterminate: true,
          childCategories: [{
            id: 1121, selected: true, indeterminate: true, childCategories: []
          }]
        }]
      }
    }
    component.vm.selectCategory(component.vm.node, true)
    expect(searchStore().selectedFilters.keyword).toEqual('apple')
    expect(searchStore().selectedFilters.categoryId).toEqual('a8e2686c-daac-11e4-b9d6-1681e6b88ec1')
  })

  it('method selectCategory with no child present', () => {
    component.vm.node = {childCategories: []}
    searchStore().mutateSelectedFilters({
      keyword: 'apple',
      categoryId: 'a8e2686c-daac-11e4-b9d6-1681e6b88ec1',
      categoryList: null
    })
    let userDetails = {
      'mode': {
        'code': 'abc'
      }
    }
    useCommonStore().mutateUserDetails(userDetails)
    component.vm.isParentCalculations = false
    component.vm.selectCategory(component.vm.node, false)
    expect(searchStore().selectedFilters.keyword).toEqual('apple')
    expect(searchStore().selectedFilters.categoryId).toEqual('a8e2686c-daac-11e4-b9d6-1681e6b88ec1')
  })

  it('method searchProducts', () => {
    component.vm.selectedFilters = { keyword: 'apple' }
    expect(component.vm.searchProducts({selected: true})).toBeUndefined()
  })

  it('selected', () => {
    component.vm.selected = false
    expect(component.vm.selected).toBeFalsy()
  })

  it('default props', () => {
    component = shallowMount(CategoryTreeNode, {
      propsData: { },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
  })
})
