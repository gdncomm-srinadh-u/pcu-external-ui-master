import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import multiSelectCategoryTree from '@vue3/components/product-listing/filters/js/multi-select-category-tree.js'
import i18n from '@vue3/i18n'
import {qrCodeStore} from '@vue3/store/module/qrcode-store.js'

setActivePinia(createPinia())

global.window.dataLayer = []

vi.mock('@vue3/api/flow1-api-service.js', () => {
  return {
    default: {
      getSubcategoryData: vi.fn((success, failure, data) => {
        success({ body: {
          'success': true,
          'content': [{
            'catalog': null,
            'categoryCode': 'C3-1000001',
            'childCount': 1,
            'display': false,
            'id': '7c726f34-50af-42d8-aa32-549bfa6397da',
            'name': 'C3-predefine',
            'parentCategoryId': '65610b9d-7625-4406-aaf0-f0d8cea25fef',
            'sequence': 1,
            'shortDescription': 'C3-predefine',
            'children': [{
              'id': '6907b54c-92a6-4317-a483-014c2e2794ca',
              'name': 'Ashok 2',
              'categoryCode': 'AS-1000017',
              'sequence': 2,
              'shortDescription': 'Test 2',
              'state': null,
              'display': false,
              'catalog': null,
              'parentCategoryId': '601250ef-f7dd-4b59-be24-ec842373cdb0',
              'childCount': 3,
              'children': [{
                'catalog': null,
                'categoryCode': 'C3-1000001',
                'childCount': 0,
                'display': false,
                'id': '7c726f34-50af-42d8-aa32-549bfa6397da',
                'name': 'C3-predefine',
                'parentCategoryId': '65610b9d-7625-4406-aaf0-f0d8cea25fef',
                'sequence': 1,
                'shortDescription': 'C3-predefine'
              }]
            }]
          }],
          'metadata': {
            'page': 0,
            'size': 2147483647,
            'totalItems': 1
          }
        }})
      })
    }
  }
})

const dummyTreeDataWithNodes = [
  {
    'catalog': null,
    'categoryCode': 'C3-1000001',
    'childCount': 0,
    'display': false,
    'id': '7c726f34-50af-42d8-aa32-549bfa6397da',
    'name': 'C3-predefine',
    'parentCategoryId': '65610b9d-7625-4406-aaf0-f0d8cea25fef',
    'sequence': 1,
    'shortDescription': 'C3-predefine',
    'children': [{
      'id': '6907b54c-92a6-4317-a483-014c2e2794ca',
      'name': 'Ashok 2',
      'categoryCode': 'AS-1000017',
      'sequence': 2,
      'shortDescription': 'Test 2',
      'state': null,
      'display': false,
      'catalog': null,
      'parentCategoryId': '601250ef-f7dd-4b59-be24-ec842373cdb0',
      'childCount': 3,
      'children': [{
        'catalog': null,
        'categoryCode': 'C3-1000001',
        'childCount': 0,
        'display': false,
        'id': '7c726f34-50af-42d8-aa32-549bfa6397da',
        'name': 'C3-predefine',
        'parentCategoryId': '65610b9d-7625-4406-aaf0-f0d8cea25fef',
        'sequence': 1,
        'shortDescription': 'C3-predefine'
      }]
    }]
  }
]

qrCodeStore().mutateCategoryTreeData(dummyTreeDataWithNodes)

multiSelectCategoryTree.data().treeDataCopy = dummyTreeDataWithNodes
multiSelectCategoryTree.data().treePath = [0]

describe('multiSelectCategoryTree', () => {
  let component
  beforeEach(() => {
    component = shallowMount(multiSelectCategoryTree, {
      propsData: {
        selected: {categoryCodes: [], parentHierarchies: []}
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      },
      i18n
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('check', () => {
    component.vm._props.selected.code = ['C3-1000001']
    component.vm.check('C3-1000001')
  })

  it('indent for tree indentation', () => {
    component.vm.depth = 3
    expect(component.vm.indent).toEqual({'margin-left': '60px'})
  })

  it('dynamicWidth for tree alignment', () => {
    component.vm.depth = 3
    expect(component.vm.dynamicWidth).toEqual({'width': 'calc(100% - 60px)'})
  })

  it('getSubCategoryData for getting nested child data', () => {
    component.vm.filterType = 'ALL'
    component.vm.catalogId = '41591a5a-daad-11e4-b9d6-1681e6b88ec1'
    component.vm.treeDataCopy = dummyTreeDataWithNodes
    component.vm.treePath = [0]
    const qrStore = qrCodeStore()
    qrStore.mastercategoryTreeData = dummyTreeDataWithNodes
    component.vm.getSubCategoryData(null, 0, '65610b9d-7625-4406-aaf0-f0d8cea25fef')
  })

  it('getSubCategoryData for getting child data', () => {
    component.vm.filterType = 'ALL'
    component.vm.catalogId = '41591a5a-daad-11e4-b9d6-1681e6b88ec1'
    component.vm.treeDataCopy = dummyTreeDataWithNodes
    component.vm.treePath = [0]
    const qrStore = qrCodeStore()
    qrStore.mastercategoryTreeData = dummyTreeDataWithNodes
    component.vm.getSubCategoryData(null, 0, '65610b9d-7625-4406-aaf0-f0d8cea25fef')
  })

  it('getSubCategoryData for remove child data', () => {
    component.vm.filterType = 'ALL'
    component.vm.catalogId = '41591a5a-daad-11e4-b9d6-1681e6b88ec1'
    const qrCodeStores = qrCodeStore()
    qrCodeStores.mastercategoryTreeData = [{children: []}, '2']
    component.vm.treePath = [0]
    component.vm.getSubCategoryData('hii', 0, '65610b9d-7625-4406-aaf0-f0d8cea25fef')
  })

  it('selectCategories', () => {
    let event = {
      target: {
        checked: true
      }
    }
    component.vm.selectCategories('C3-1000001', event, '1;0;0')
  })

  it('selectedCategories', () => {
    component.vm.selectedCategories('C3-1000001', true, '1;0;0')
  })

  it('selectedCategories', () => {
    component.vm.selectedCategories('C3-1000001', false, '1;0;0')
  })
  it('getSubcategoryDataSuccess', () => {
    expect(component.vm.getSubcategoryDataSuccess({content: []})).toBeUndefined()
  })
})
