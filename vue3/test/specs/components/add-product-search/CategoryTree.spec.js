import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import CategoryTree from '@vue3/components/add-product-search/js/category-tree.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import {searchStore} from '@vue3/store/module/search-store'

setActivePinia(createPinia())


describe('category-tree.js', () => {
  let component
  beforeEach(() => {
    component = shallowMount(CategoryTree, {
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('method selectCategory', () => {
    let categoryTree = {
      'Handphone & Tablet': {
        'id': 'a8e2686c-daac-11e4-b9d6-1681e6b88ec1',
        'categoryCode': '10219',
        'name': 'Handphone & Tablet',
        'childCategories': [{
          'id': '960956c4-94af-4def-ab64-355413242e28',
          'categoryCode': '10245',
          'name': 'Handphone',
          'parentCategoryId': 'a8e2686c-daac-11e4-b9d6-1681e6b88ec1',
          'productCount': 1,
          'childCategories': [{
            'id': '53477793-d0e3-4cce-a638-d736b15370f9',
            'categoryCode': '10249',
            'name': 'Android',
            'childCategories': []
          }]
        }]
      }
    }
    searchStore().mutateSelectedFilters({
      keyword: 'apple',
      categoryId: '',
      categoryList: categoryTree
    })
    searchStore().mutateCategorySuggestionList([{
      'id': 'a8e2686c-daac-11e4-b9d6-1681e6b88ec1',
      'categoryCode': '10219',
      'name': 'Handphone & Tablet',
      'childCategories': [{
        'id': '960956c4-94af-4def-ab64-355413242e28',
        'categoryCode': '10245',
        'name': 'Handphone',
        'parentCategoryId': 'a8e2686c-daac-11e4-b9d6-1681e6b88ec1',
        'productCount': 1,
        'childCategories': [{
          'id': '53477793-d0e3-4cce-a638-d736b15370f9',
          'categoryCode': '10249',
          'name': 'Android',
          'childCategories': []
        }]
      }]
    }])
    component.vm.selectCategory()
    expect(searchStore().searchedProductList.content).toEqual([])
    expect(searchStore().selectedFilters.keyword).toEqual('apple')
    expect(searchStore().selectedFilters.categoryId).toEqual('all')
    expect(searchStore().selectedFilters.categoryList).toEqual(categoryTree)
  })
})
