import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import SizeChartSection from '@vue3/components/RA-Product/js/size-chart-section.js'
import validationObj from '@vue3/app-constants/validation-object'
import { setActivePinia, createPinia } from 'pinia'
import apiMock from '@vue3/api-mock/product-detail-mock.js'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'

setActivePinia(createPinia())
let productDetail = global.matchApiMockPath('/backend/product-external/api/products/TOQ-15779-07778/get-product-details', apiMock).value
productDetailStore().mutateItemSkuDetail(productDetail)
vi.mock('@vue3/api/size-chart-service', () => {
  return {
    default: {
      getSizeChartListing: vi.fn(({requestBody, params}, successCB, errorCB) => {
        successCB({
          body: {
            "requestId": "requestId-d77b40ef-c8da-43f2-967b-b09de3b0fc52",
            "success": true,
            "content": [
              {
                "updatedDate": 1718087783682,
                "updatedBy": "s",
                "markForDelete": false,
                "sizeChartName": "size-chart-test",
                "sizeChartCode": "SIZ-000016",
                "sizeAttributeName": "Ukuran",
                "sizeAttributeCode": "UK-M000304",
                "brandName": "H&M",
                "brandCode": "BR-M036969-07635"
              }
            ],
            "pageMetaData": {
              "pageSize": 20,
              "pageNumber": 0,
              "totalRecords": 100
            }
          }
        })
        errorCB({ body: { errorMessage: 'some error' } })
      })
    }
  }
})
describe('SizeChartSection', () => {
  let component
  beforeEach(() => {
    component = shallowMount(SizeChartSection, {
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('getSizeChartListing', () => {
    const productDetails = {
      'id': '6038f58de4b0d186aeee444c',
      'productSku': 'TOQ-15779-06598',
      'productCode': 'MTA-0517665',
      'businessPartnerCode': 'TOQ-15779',
      'synchronize': true,
      'productName': 'testUSP22212',
      'productType': 2,
      'categoryCode': 'AS-1000019',
      'categoryName': 'Ashok 31',
      'categoryHierarchy': 'Ashok 1 > Ashok 2 > Ashok 31',
      'brand': 'Samson',
      'description': '<p>bvjdxbcz</p>',
      'specificationDetail': '<ul><li>Brand<ul><li>Samson</li></ul></li><li>Aksesoris<ul><li>3</li></ul></li></ul>',
      'uniqueSellingPoint': '• Case Premium Bagian Belakang Dove Transparan , Kelebihan :~Bagian belakang dove.~Ada crack / Anti jatuh.~Bagian belakang transparan tampil elegant~Anti Pecah / Sobek karena pakai bahan lentur.~Penuh warna glosy di List sekelilingnya~Slim dan pas di gengam di tangan~Anti lecet karena menggunakan Kualitas bahan terbaik~Lepas pasang sangat mudah , tidak keras / kasar.',
      'productStory': null,
      'productItemResponses': [],
      'url': '',
      'installationRequired': false,
      'categoryId': 'e3c174d7-6dee-41b7-826f-7c18792ceb89',
      'enableEdit': true,
      'version': null,
      'wholesalePriceConfigEnabled': false,
      'productEditable': true,
      'isSuspended': false,
      'distinctPickUpPoints': [
        {
          'pickupPointCode': null,
          'pickupPointName': null
        }
      ],
      'cogsViewable': false,
      'pristineSupportedCategory': false,
      'itemCount': 90,
      'pickupPointCodes': ['pp-101', 'fbb-134'],
      'fbbPickupPointCodes': ['fbb-1235']
    }
    const productDetailStores = productDetailStore()
    productDetailStores.itemSkuDetail = productDetails
    expect(component.vm.getSizeChartListing()).toBeUndefined()
  })
  it('toggleSizeChartPreviewPopup', () => {
    expect(component.vm.toggleSizeChartPreviewPopup()).toBeUndefined()
  })
  it('toggleSizeChartPopup', () => {
    expect(component.vm.toggleSizeChartPopup()).toBeUndefined()
  })
  it('toggleSizeChartPopup - isSaveSuccess', () => {
    expect(component.vm.toggleSizeChartPopup(true)).toBeUndefined()
  })
  it('getSizeAttributeOnScroll if case', () => {
    component.vm.sizeChartListingParam = {page: 1}
    component.vm.sizeChartInfo = {"pageMetaData": {
      "pageSize": 10,
      "pageNumber": 0,
      "totalRecords": 20
    }}
    expect(component.vm.getSizeAttributeOnScroll()).toBeUndefined()
  })
  it('getSizeAttributeOnScroll else case', () => {
    component.vm.sizeChartListingParam = {page: 1}
    component.vm.sizeChartInfo = {"pageMetaData": {
      "pageSize": 20,
      "pageNumber": 0,
      "totalRecords": 10
    }}
    expect(component.vm.getSizeAttributeOnScroll()).toBeUndefined()
  })
  it('getSelectedSizeChart', () => {
    const item = {
      "updatedDate": 1718087783682,
      "updatedBy": "s", 
      "markForDelete": false,
      "sizeChartName": "size-chart-test",
      "sizeChartCode": "SIZ-000016",
      "sizeAttributeName": "Ukuran",
      "sizeAttributeCode": "UK-M000304",
      "brandName": "H&M",
      "brandCode": "BR-M036969-07635"
    }
    expect(component.vm.getSelectedSizeChart(item)).toBeUndefined()
  })
  it('openEditPopup', () => {
    component.vm.sizeChartContent = {sizeChartCode: 'SIZ-000016'}
    expect(component.vm.openEditPopup()).toBeUndefined()
  })
  it('removeSizeChart', () => {
    component.vm.sizeChartContent = undefined
    component.vm.selectedSizeChart = []
    validationObj.sizeChartCode = ''
    expect(component.vm.removeSizeChart()).toBeUndefined()
  })
  it('getSizeChartListingSuccess', () => {
    component.vm.sizeChartListingParam.page = 1
    expect(component.vm.getSizeChartListingSuccess({content: [], pageMetaData: {}})).toBeUndefined()
  })
  it('getSizeChartListingSuccess if case', () => {
    const useCommonStores = useCommonStore()
    useCommonStores.featureSwitchData = {isSortByNewlyCreatedSizeChart: true}
    component = shallowMount(SizeChartSection, {
      propsData: {
        attributeCode: 'UK-M000304',
        pageName: 'flow1'
      }
    })
    component.vm.sizeChartListingParam.page = 0
    component.vm.getSizeChartListingSuccess({content: [{sizeChartCode: '123', sizeChartName: 'sizeee', sizeChartBusinessPartnerCode: 'seller'}], pageMetaData: {}}, {selectSizeChart: true})  
    expect(component.vm.selectedSizeChart).toEqual(['sizeee'])
  })

  describe('getSelectedSizeChartCode watcher', () => {
    beforeEach(() => {
      // Reset validationObj before each test
      validationObj.sizeChartCode = null
      validationObj.sizeChartName = null
      validationObj.sizeChartBusinessPartnerCode = null
      validationObj.sizeChartChanged = false
    })

    it('should reset component state when size chart is cleared (newVal is falsy, oldVal is truthy, validationObj.sizeChartCode is falsy)', () => {
      // Setup initial state with a selected size chart
      component.vm.selectedSizeChart = ['Test Size Chart']
      component.vm.sizeChartContent = { sizeChartCode: 'SIZ-001', sizeChartName: 'Test Size Chart' }
      
      // Call watcher directly: newVal is null/falsy, oldVal is truthy, validationObj.sizeChartCode is null
      component.vm.$options.watch.getSelectedSizeChartCode.call(component.vm, null, 'SIZ-001')
      
      expect(component.vm.selectedSizeChart).toEqual([])
      expect(component.vm.sizeChartContent).toBeUndefined()
    })

    it('should not reset when newVal is falsy but validationObj.sizeChartCode exists', () => {
      // Setup initial state
      component.vm.selectedSizeChart = ['Test Size Chart']
      component.vm.sizeChartContent = { sizeChartCode: 'SIZ-001', sizeChartName: 'Test Size Chart' }
      validationObj.sizeChartCode = 'SIZ-001'
      
      // Call watcher: newVal is null, oldVal is truthy, but validationObj.sizeChartCode exists
      component.vm.$options.watch.getSelectedSizeChartCode.call(component.vm, null, 'SIZ-001')
      
      // State should remain unchanged
      expect(component.vm.selectedSizeChart).toEqual(['Test Size Chart'])
      expect(component.vm.sizeChartContent).toEqual({ sizeChartCode: 'SIZ-001', sizeChartName: 'Test Size Chart' })
    })

    it('should not reset when newVal is falsy and oldVal is also falsy', () => {
      // Setup initial state
      component.vm.selectedSizeChart = []
      component.vm.sizeChartContent = undefined
      
      // Call watcher: both oldVal and newVal are falsy
      component.vm.$options.watch.getSelectedSizeChartCode.call(component.vm, null, null)
      
      // State should remain unchanged
      expect(component.vm.selectedSizeChart).toEqual([])
      expect(component.vm.sizeChartContent).toBeUndefined()
    })

    it('should update component state when size chart is set and validationObj has values', () => {
      // Setup validationObj with size chart data
      validationObj.sizeChartName = 'New Size Chart'
      validationObj.sizeChartCode = 'SIZ-002'
      validationObj.sizeChartBusinessPartnerCode = 'BP-001'
      
      // Ensure sizeChartContent is undefined initially
      component.vm.sizeChartContent = undefined
      component.vm.selectedSizeChart = []
      
      // Mock getSelectedSizeChart to verify it's called
      const getSelectedSizeChartSpy = vi.spyOn(component.vm, 'getSelectedSizeChart')
      
      // Call watcher: newVal is truthy, validationObj.sizeChartName exists, sizeChartContent is undefined
      component.vm.$options.watch.getSelectedSizeChartCode.call(component.vm, 'SIZ-002', null)
      
      // Verify getSelectedSizeChart was called with correct parameters
      expect(getSelectedSizeChartSpy).toHaveBeenCalledWith({
        sizeChartName: 'New Size Chart',
        sizeChartCode: 'SIZ-002',
        sizeChartBusinessPartnerCode: 'BP-001'
      })
      
      // Verify selectedSizeChart was updated
      expect(component.vm.selectedSizeChart).toEqual(['New Size Chart'])
      
      getSelectedSizeChartSpy.mockRestore()
    })

    it('should not update when newVal is truthy but validationObj.sizeChartName does not exist', () => {
      // Setup validationObj without sizeChartName
      validationObj.sizeChartName = null
      validationObj.sizeChartCode = 'SIZ-002'
      
      component.vm.sizeChartContent = undefined
      component.vm.selectedSizeChart = []
      
      const getSelectedSizeChartSpy = vi.spyOn(component.vm, 'getSelectedSizeChart')
      
      // Call watcher: newVal is truthy but validationObj.sizeChartName is null
      component.vm.$options.watch.getSelectedSizeChartCode.call(component.vm, 'SIZ-002', null)
      
      // Verify getSelectedSizeChart was not called
      expect(getSelectedSizeChartSpy).not.toHaveBeenCalled()
      
      // Verify selectedSizeChart was not updated
      expect(component.vm.selectedSizeChart).toEqual([])
      
      getSelectedSizeChartSpy.mockRestore()
    })

    it('should not update when newVal is truthy and validationObj.sizeChartName exists but sizeChartContent already exists', () => {
      // Setup validationObj with size chart data
      validationObj.sizeChartName = 'New Size Chart'
      validationObj.sizeChartCode = 'SIZ-002'
      validationObj.sizeChartBusinessPartnerCode = 'BP-001'
      
      // sizeChartContent already exists
      component.vm.sizeChartContent = { sizeChartCode: 'SIZ-001', sizeChartName: 'Existing Chart' }
      component.vm.selectedSizeChart = ['Existing Chart']
      
      const getSelectedSizeChartSpy = vi.spyOn(component.vm, 'getSelectedSizeChart')
      
      // Call watcher: newVal is truthy, validationObj.sizeChartName exists, but sizeChartContent already exists
      component.vm.$options.watch.getSelectedSizeChartCode.call(component.vm, 'SIZ-002', 'SIZ-001')
      
      // Verify getSelectedSizeChart was not called (because sizeChartContent already exists)
      expect(getSelectedSizeChartSpy).not.toHaveBeenCalled()
      
      // Verify selectedSizeChart was not updated
      expect(component.vm.selectedSizeChart).toEqual(['Existing Chart'])
      
      getSelectedSizeChartSpy.mockRestore()
    })

    it('should handle initial set when newVal is truthy and oldVal is falsy', () => {
      // Setup validationObj with size chart data
      validationObj.sizeChartName = 'Initial Size Chart'
      validationObj.sizeChartCode = 'SIZ-003'
      validationObj.sizeChartBusinessPartnerCode = 'BP-002'
      
      // Initial state
      component.vm.sizeChartContent = undefined
      component.vm.selectedSizeChart = []
      
      const getSelectedSizeChartSpy = vi.spyOn(component.vm, 'getSelectedSizeChart')
      
      // Call watcher: oldVal is null/falsy, newVal is truthy
      component.vm.$options.watch.getSelectedSizeChartCode.call(component.vm, 'SIZ-003', null)
      
      // Verify getSelectedSizeChart was called
      expect(getSelectedSizeChartSpy).toHaveBeenCalledWith({
        sizeChartName: 'Initial Size Chart',
        sizeChartCode: 'SIZ-003',
        sizeChartBusinessPartnerCode: 'BP-002'
      })
      
      // Verify selectedSizeChart was updated
      expect(component.vm.selectedSizeChart).toEqual(['Initial Size Chart'])
      
      getSelectedSizeChartSpy.mockRestore()
    })

    it('should handle transition from one size chart to another', () => {
      // Setup initial state with first size chart
      component.vm.selectedSizeChart = ['First Chart']
      component.vm.sizeChartContent = { sizeChartCode: 'SIZ-001', sizeChartName: 'First Chart' }
      validationObj.sizeChartCode = 'SIZ-001'
      validationObj.sizeChartName = 'First Chart'
      
      // Setup for second size chart
      validationObj.sizeChartCode = 'SIZ-002'
      validationObj.sizeChartName = 'Second Chart'
      validationObj.sizeChartBusinessPartnerCode = 'BP-002'
      
      // Clear sizeChartContent to allow update
      component.vm.sizeChartContent = undefined
      
      const getSelectedSizeChartSpy = vi.spyOn(component.vm, 'getSelectedSizeChart')
      
      // Call watcher: transitioning from first to second size chart
      component.vm.$options.watch.getSelectedSizeChartCode.call(component.vm, 'SIZ-002', 'SIZ-001')
      
      // Verify getSelectedSizeChart was called with new chart data
      expect(getSelectedSizeChartSpy).toHaveBeenCalledWith({
        sizeChartName: 'Second Chart',
        sizeChartCode: 'SIZ-002',
        sizeChartBusinessPartnerCode: 'BP-002'
      })
      
      // Verify selectedSizeChart was updated
      expect(component.vm.selectedSizeChart).toEqual(['Second Chart'])
      
      getSelectedSizeChartSpy.mockRestore()
    })
  })
})