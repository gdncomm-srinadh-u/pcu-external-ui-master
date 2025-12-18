import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import categoryTree from '@vue3/components/common/js/category-tree.js'
import i18n from '@vue3/i18n'
import {qrCodeStore} from '@vue3/store/module/qrcode-store.js'

setActivePinia(createPinia())

global.window.dataLayer = []

vi.mock('@vue3/api/flow1-api-service', () => {
  return {
    default: {
      getSubcategoryData: vi.fn((success, failure) =>
        success({ body: {
          'success': true,
          'content': [{
            'catalog': null,
            'categoryCode': 'C3-1000001',
            'childCount': 0,
            'display': false,
            'id': '7c726f34-50af-42d8-aa32-549bfa6397da',
            'name': 'C3-predefine',
            'parentCategoryId': '65610b9d-7625-4406-aaf0-f0d8cea25fef',
            'sequence': 1,
            'shortDescription': 'C3-predefine'
          }],
          'metadata': {
            'page': 0,
            'size': 2147483647,
            'totalItems': 1
          }
        }})
      )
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

describe('categoryTree', () => {
  let component
  beforeEach(() => {
    component = shallowMount(categoryTree, {
      propsData: {
        selected: {categoryCodes: [], parentHierarchies: []}
      },
      i18n,
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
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
    component.vm.treePath = '0;0;0'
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
    component.vm.treeDataCopy = dummyTreeDataWithNodes
    component.vm.filterType = 'ALL'
    component.vm.catalogId = '41591a5a-daad-11e4-b9d6-1681e6b88ec1'
    const qrStore = qrCodeStore()
    qrStore.mastercategoryTreeData = dummyTreeDataWithNodes
    expect(component.vm.getSubCategoryData(dummyTreeDataWithNodes, 0, '65610b9d-7625-4406-aaf0-f0d8cea25fef')).toBeUndefined()
  })

  it('getSubCategoryData for getting child data', () => {
    component.vm.filterType = 'ALL'
    component.vm.catalogId = '41591a5a-daad-11e4-b9d6-1681e6b88ec1'
    component.vm.treeDataCopy = dummyTreeDataWithNodes
    const qrStore = qrCodeStore()
    qrStore.mastercategoryTreeData = dummyTreeDataWithNodes
    expect(component.vm.getSubCategoryData(null, 0, '65610b9d-7625-4406-aaf0-f0d8cea25fef')).toBeUndefined()
  })

  it('getSubCategoryData for remove child data', () => {
    component.vm.filterType = 'ALL'
    component.vm.catalogId = '41591a5a-daad-11e4-b9d6-1681e6b88ec1'
    component.vm.treeDataCopy = dummyTreeDataWithNodes
    const qrStore = qrCodeStore()
    qrStore.mastercategoryTreeData = dummyTreeDataWithNodes
    expect(component.vm.getSubCategoryData(null, 0, '65610b9d-7625-4406-aaf0-f0d8cea25fef')).toBeUndefined()
  })

  it('selectCategories', () => {
    let event = {
      target: {
        checked: true
      }
    }
    component.vm.selectCategories('C3-1000001', event, '1;0;0')
    expect(component.vm.selectCategories()).toBeUndefined()
  })

  it('selectedCategories', () => {
    component.vm.selectedCategories('C3-1000001', true, '1;0;0')
    expect(component.vm.selectCategories()).toBeUndefined()
  })

  it('selectedCategories', () => {
    component.vm.selectedCategories('C3-1000001', false, '1;0;0')
    expect(component.vm.selectCategories()).toBeUndefined()
  })
})
