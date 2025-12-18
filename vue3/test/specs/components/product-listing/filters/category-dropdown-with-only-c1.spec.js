import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import CategoryDropdownWithOnlyC1 from '@vue3/components/product-listing/filters/js/category-dropdown-with-only-c1.js'
import { setActivePinia, createPinia } from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import {qrCodeStore} from '@vue3/store/module/qrcode-store'

setActivePinia(createPinia())
vi.mock('@vue3/api/external-service.js', () => {
  return {
    default: {
      getCatalogData: vi.fn((success, errorHandler) => {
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
        errorHandler({body: {errorMessage: 'some error'}})
      })
    }
  }
})
vi.mock('@vue3/api/flow1-api-service.js', () => {
  return {
    default: {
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

describe('CategoryDropdownWithOnlyC1', () => {
  let component
  beforeEach(() => {
    component = shallowMount(CategoryDropdownWithOnlyC1, {
      propsData: {
        selectedCategoryCode: ''
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('init', () => {
    component = shallowMount(CategoryDropdownWithOnlyC1, {
      propsData: {
        selectedCategoryCode: ''
      }
    })
    expect(component.vm.init()).toBeUndefined()
  })
  it('init', () => {
    expect(component.vm.init()).toBeUndefined()
  })
  it('getSubCategoryData', () => {
    component.vm._props.selectedCategoryCode = '12345'
    component.vm.$options.watch.selectedCategoryCode.call(component.vm, '12345')
    expect(component.vm.getSubCategoryData()).toBeUndefined()
  })
  it('getSubCategoryData', () => {
    expect(component.vm.getSubCategoryData()).toBeUndefined()
  })
  it('getSubcategoryDataSuccess', () => {
    component.vm.$options.watch.selectedCategoryCode.call(component.vm, '')
    component.vm.getSubcategoryDataSuccess()
    expect(useCommonStore().showTextLoader).toBeFalsy()
  })
  it('updateCategoryName without name English', () => {
    component.vm._props.selectedCategoryCode = ''
    qrCodeStore().mutateCategoryTreeData([{
      categoryCode: 'AB-1234',
      name: 'CAtegory Name'
    }])
    useCommonStore().mutateLanguageKey('en')
    component.vm.updateCategoryName('AB-1234')
    expect(component.vm.selectedCategoryName).toEqual(['CAtegory Name'])
  })
  it('updateCategoryName with name english', () => {
    component.vm._props.selectedCategoryCode = ''
    qrCodeStore().mutateCategoryTreeData([{
      categoryCode: 'AB-1234',
      name: 'CAtegory Name',
      nameEnglish: 'CAtegory Name En'
    }])
    useCommonStore().mutateLanguageKey('en')
    component.vm.updateCategoryName('AB-1234')
    expect(component.vm.selectedCategoryName).toEqual(['CAtegory Name En'])
  })
  it('updateCategoryName with langage id', () => {
    component.vm._props.selectedCategoryCode = ''
    qrCodeStore().mutateCategoryTreeData([{
      categoryCode: 'AB-1234',
      name: 'CAtegory Name',
      nameEnglish: 'CAtegory Name En'
    }])
    useCommonStore().mutateLanguageKey('id')
    component.vm.updateCategoryName('AB-1234')
    expect(component.vm.selectedCategoryName).toEqual(['CAtegory Name'])
  })
})
