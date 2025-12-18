import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'
import categoryFilter from '@vue3/components/product-listing/filters/js/category-filter.js'
import i18n from '@vue3/i18n'
import {useCommonStore} from '@vue3/store/module/common-store'
import {qrCodeStore} from '@vue3/store/module/qrcode-store.js'

setActivePinia(createPinia())

global.window.dataLayer = []

vi.mock('@vue3/api/flow1-api-service.js', () => {
  return {
    default: {
      getCatalogData: vi.fn((success, errorHandler) =>
        success({
          body: {
            'errorMessage': null,
            'errorCode': null,
            'success': true,
            'requestId': 'ratan@mail.com-8612420352398145266',
            'content': [
              {
                'id': '41591a5a-daad-11e4-b9d6-1681e6b88ec1',
                'name': 'MASTER CATALOG',
                'catalogCode': '10001',
                'catalogType': 'MASTER_CATALOG'
              }
            ],
            'metadata': {
              'page': 0,
              'size': 0,
              'totalItems': null
            }
          }
        })
      ),
      getSubcategoryData: vi.fn((success, errorHandler) =>
        success({
          body: {
            'success': true,
            'requestId': 'swathiampi@mailinator.com-3157445522592697090',
            'content': [{
              'id': '1535233e-0e00-498d-9683-ae908018e57d',
              'name': 'abcd',
              'categoryCode': 'AB-1000013',
              'sequence': 0,
              'shortDescription': null,
              'description': null,
              'defaultDescription': 'bmV3',
              'state': null,
              'display': false,
              'logisticAdjustment': 12,
              'warranty': false,
              'needIdentity': false,
              'activated': true,
              'viewable': false,
              'catalog': null,
              'parentCategoryId': null,
              'internalActivationInterval': 121,
              'nameEnglish': 'abcd',
              'descriptionEnglish': 'dGVzdA==',
              'childCount': 0
            }, {
              'id': '2c7aae75-0ffe-4412-abd8-fae5cf250b0f',
              'name': 'abcd store 123 edit',
              'categoryCode': 'AB-1000002',
              'sequence': 0,
              'shortDescription': 'test3-MEditest-1231',
              'description': null,
              'defaultDescription': 'YWJjZCBzdG9yZSAxMjMgZWRpdA==',
              'state': null,
              'display': false,
              'logisticAdjustment': 3,
              'warranty': false,
              'needIdentity': false,
              'activated': true,
              'viewable': false,
              'catalog': null,
              'parentCategoryId': null,
              'internalActivationInterval': 120,
              'nameEnglish': 'abcd store 123 edit',
              'descriptionEnglish': 'YWJjZCBzdG9yZSAxMjMgZWRpdA==',
              'childCount': 0
            }, {
              'id': 'a037a2c4-0c6d-42d4-8749-f3e21c266cb2',
              'name': 'AllWarna',
              'categoryCode': 'CA-1000661',
              'sequence': 0,
              'shortDescription': null,
              'description': null,
              'defaultDescription': 'QWxsV2FybmE=',
              'state': null,
              'display': false,
              'logisticAdjustment': 100,
              'warranty': false,
              'needIdentity': false,
              'activated': true,
              'viewable': false,
              'catalog': null,
              'parentCategoryId': null,
              'internalActivationInterval': 120,
              'nameEnglish': 'AllWarna',
              'descriptionEnglish': 'QWxsV2FybmE=',
              'childCount': 0
            }, {
              'id': 'e314f585-15f2-41c4-b892-c50338759dc6',
              'name': 'APIAutomationCategory',
              'categoryCode': 'AP-1000012',
              'sequence': 0,
              'shortDescription': null,
              'description': null,
              'defaultDescription': 'QVBJQXV0b21hdGlvbkNhdGVnb3J5',
              'state': null,
              'display': false,
              'logisticAdjustment': 100,
              'warranty': false,
              'needIdentity': false,
              'activated': true,
              'viewable': false,
              'catalog': null,
              'parentCategoryId': null,
              'internalActivationInterval': 11,
              'nameEnglish': 'APIAutomationCategory',
              'descriptionEnglish': 'QVBJQXV0b21hdGlvbkNhdGVnb3J5',
              'childCount': 0
            }, {
              'id': 'd6cd4425-def7-411a-ae95-bca5f26e7127',
              'name': 'APICATEGORY 1',
              'categoryCode': 'AP-1000010',
              'sequence': 0,
              'shortDescription': null,
              'description': null,
              'defaultDescription': 'QVBJQ0FURUdPUlkgMQ==',
              'state': null,
              'display': false,
              'logisticAdjustment': 100,
              'warranty': false,
              'needIdentity': false,
              'activated': true,
              'viewable': false,
              'catalog': null,
              'parentCategoryId': null,
              'internalActivationInterval': 10,
              'nameEnglish': 'APICATEGORY 1',
              'descriptionEnglish': 'QVBJQ0FURUdPUlkgMQ==',
              'childCount': 1
            }],
            'metadata': {
              'page': 0,
              'size': 2147483647,
              'totalItems': 102
            }
          }
        })
      )
    }
  }
})

describe('categoryFilter', () => {
  let component
  beforeEach(() => {
    component = shallowMount(categoryFilter, {
      propsData: {
        categoryCodes: ['C3-1000001'],
        selectedCategoryDetails: {}
      },
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      i18n
    })
    component.vm.showTreeInside = true
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('showCategoryTree', () => {
    component.vm.showTreeInside = false
    const qrCodeStores = qrCodeStore()
    qrCodeStores.mastercategoryTreeData = ['1', '2', '3', '4']
    component.vm._props.categoryCodes = []
    component.vm.selected.categoryCodes = []
    component.vm.showCategoryTree()
  })

  it('showCategoryTree', () => {
    component.vm._props.categoryCodes = []
    component.vm.showTreeInside = true
    component.vm.selected.categoryCodes = []
    component.vm.showCategoryTree()
  })

  it('selectedCategories', () => {
    component.vm.selectedCategories('AB-1000013', true, '2;0;0')
  })

  it('selectedCategories', () => {
    component.vm.selected.categoryCodes = ['AB-1000013']
    component.vm.selectedCategories('AB-1000013', true, '2;0;0')
  })
  it('selectedCategories', () => {
    component.vm.selected.categoryCodes = ['AB-1000013']
    component.vm.selectedCategories('all', true, '2;0;0')
  })
  it('selectedCategories', () => {
    component.vm._props.categoryCodes = ['all']
    component.vm._props.selectedCategoryDetails = {
      categoryCodes: [],
      parentHierarchies: [],
      categoryNames: [],
      categoryNamesEn: []
    }
    expect(component.vm.init()).toBeUndefined()
  })
  it('selectedCategories', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.masterCatalogData = {id: '123'}
    component.vm._props.categoryCodes = ['all']
    component.vm._props.selectedCategoryDetails = undefined
    expect(component.vm.init()).toBeUndefined()
  })
  it('getCatalogDataSuccess', () => {
    expect(component.vm.getCatalogDataSuccess([{key: 'hii'}])).toBeUndefined()
  })
  it('getCatalogDataSuccess', () => {
    const qrCodeStores = qrCodeStore()
    qrCodeStores.mastercategoryTreeData = ['1', '2']
    expect(component.vm.getCatalogDataSuccess([{key: 'hii'}])).toBeUndefined()
  })
  it('getSubcategoryDataSuccess', () => {
    expect(component.vm.getSubcategoryDataSuccess([{key: 'hii'}])).toBeUndefined()
  })

  it('selectedCategories with EnglishName', () => {
    component.vm.selectedCategories('AB-1000015', true, '2;0;0', 'Fashion', 'Fashion En')
    expect(component.vm.selected.categoryNamesEn.includes('Fashion En')).toBeTruthy()
    component.vm.selectedCategories('AB-1000016', true, '2;0;0', 'Dress', null)
    expect(component.vm.selected.categoryNamesEn.includes('Dress')).toBeTruthy()
  })
  it('selectedCategories with EnglishName', () => {
    component.vm.selected.categoryCodes = ['all']
    component.vm.selectedCategories('AB-1000013', true, '2;0;0', 'Fashion', 'Fashion En')
    expect(component.vm.selected.categoryNamesEn.includes(' En')).toBeFalsy()
    component.vm.selectedCategories('AB-1000016', true, '2;0;0', 'Dress', null)
    expect(component.vm.selected.categoryNamesEn.includes('Dress')).toBeTruthy()
  })

  it('hideCategoryTree', () => {
    component.vm.selected.parentHierarchies = ['0;0;0']
    component.vm.hideCategoryTree()
  })

  it('hideCategoryTree', () => {
    component.vm.selected.parentHierarchies = [1]
    component.vm.hideCategoryTree()
  })

  it('hideCategoryTree', () => {
    component.vm.selected.categoryCodes = ['AB-1000013']
    component.vm.hideCategoryTree()
  })

  it('hideCategoryTree', () => {
    component.vm.selected.categoryCodes = ['AB-1000013']
    component.vm.selected.parentHierarchies = ['5;0;0']
    component.vm.showTreeInside = false
    const qrCodeStores = qrCodeStore()
    qrCodeStores.mastercategoryTreeData = [{children: []}, '2']
    component.vm.hideCategoryTree()
  })

  it('resetSelectedCategoryNames', () => {
    component.vm.resetSelectedCategoryNames()
  })
  it('extractParentLevel', () => {
    component.vm.extractParentLevel([1])
  })

  it('resetSelectedCategoryNames', () => {
    component.vm._props.categoryCodes = []
    component.vm.resetSelectedCategoryNames()
  })
})
