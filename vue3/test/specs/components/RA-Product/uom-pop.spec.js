import { shallowMount } from '@blibli/migration-vue-test-utils'
import UomPopup from '@vue3/components/RA-Product/js/uom-popup.js'
import { setActivePinia, createPinia } from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import distributionObj from '@vue3/app-constants/distribution-object'
import validationObject from '@vue3/app-constants/validation-object'

setActivePinia(createPinia())
const commonStore = useCommonStore()
const productDetail = productDetailStore()
commonStore.mutateFeatureSwitchData({uomType: "{\"pcs\":{\"uomCode\":\"pcs\",\"uomName\":\"Pieces\",\"displayNameEn\":\"Pieces (pcs)\",\"displayName\":\"Pieces (pcs)\"},\"ltr\":{\"uomCode\":\"ltr\",\"uomName\":\"Liter\",\"displayNameEn\":\"Liter (ltr)\",\"displayName\":\"Liter (ltr)\"},\"kg\":{\"uomCode\":\"kg\",\"uomName\":\"Kilogram\",\"displayNameEn\":\"Kilogram (kg)\",\"displayName\":\"Kilogram (kg)\"}}"})

// Mock the getUpcStatus method
const mockGetUpcStatus = vi.fn()

describe('uom-popup', () => {
  let component
  beforeEach(() => {
    // Clear store data first
    commonStore.mutateFeatureSwitchData({uomType:  "{\"pcs\":{\"uomCode\":\"pcs\",\"uomName\":\"Pieces\",\"displayNameEn\":\"Pieces (pcs)\",\"displayName\":\"Pieces (pcs)\"},\"ltr\":{\"uomCode\":\"ltr\",\"uomName\":\"Liter\",\"displayNameEn\":\"Liter (ltr)\",\"displayName\":\"Liter (ltr)\"},\"kg\":{\"uomCode\":\"kg\",\"uomName\":\"Kilogram\",\"displayNameEn\":\"Kilogram (kg)\",\"displayName\":\"Kilogram (kg)\"}}"})
    productDetail.mutateProductItemPickupPoint({content: [], metadata: {}})
    productDetail.mutateDistributionSkuCodeMap({})
    component = shallowMount(UomPopup, {
      propsData: {
        isUomPopupOpen: true,
        generatedItemName: 'test-item',
        uomData: []
      }
    })
    
    // Mock the getUpcStatus method
    component.vm.getUpcStatus = mockGetUpcStatus.mockImplementation(({reqBody, successCB, errorCB}) => {
      // Simulate successful API response
      successCB({
        data: {
          content: [{
            exists: false
          }]
        }
      })
    })
    
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('isPageEditAndWareHouseStockPresent returns false when page is not edit', () => {
    productDetail.mutateProductItemPickupPoint({
      content: [{ skuCode: 'SKU1', distribution: true, webSyncStock: true }],
      metadata: {}
    })
    productDetail.mutateDistributionSkuCodeMap({})
    component = shallowMount(UomPopup, {
      propsData: {
        isUomPopupOpen: true,
        generatedItemName: 'test-item',
        pageName: 'add',
        skuCode: 'SKU1',
        uomData: []
      }
    })
    expect(component.vm.isPageEditAndWareHouseStockPresent()).toBe(false)
  })
  it('isPageEditAndWareHouseStockPresent returns undefined when no matching L5 with distribution', () => {
    // Set up validationObject.productItems with L5 variant data where SKU1 has no distribution pickup points
    validationObject.productItems = [
      {
        skuCode: 'SKU1',
        pickupPoints: [
          {
            distribution: false,
            webSyncStock: true,
            warehouseStock: 10
          }
        ]
      }
    ]
    
    productDetail.mutateProductItemPickupPoint({
      content: [
        { skuCode: 'SKU1', distribution: false, webSyncStock: true },
        { skuCode: 'OTHER', distribution: true, webSyncStock: true }
      ],
      metadata: {}
    })
    productDetail.mutateDistributionSkuCodeMap({
      SKU1: { dimensionsAndUOMRequest: [{ upcEanList: ['123456789012'] }] },
      OTHER: { dimensionsAndUOMRequest: [{ upcEanList: ['123456789012'] }] }
    })
    component = shallowMount(UomPopup, {
      propsData: {
        isUomPopupOpen: true,
        generatedItemName: 'test-item',
        pageName: 'edit',
        skuCode: 'SKU1',
        uomData: []
      }
    })
    expect(component.vm.isPageEditAndWareHouseStockPresent()).toBeUndefined()
  })
  it('isPageEditAndWareHouseStockPresent returns true when edit and L5 has webSyncStock true', () => {
    // Set up validationObject.productItems with L5 variant data
    validationObject.productItems = [
      {
        skuCode: 'SKU1',
        pickupPoints: [
          {
            distribution: true,
            webSyncStock: true,
            warehouseStock: 10
          }
        ]
      }
    ]
    
    productDetail.mutateProductItemPickupPoint({
      content: [
        { skuCode: 'SKU1', distribution: true, webSyncStock: true }
      ],
      metadata: {}
    })
    productDetail.mutateDistributionSkuCodeMap({
      SKU1: { dimensionsAndUOMRequest: [{ upcEanList: ['123456789012'] }] }
    })
    component = shallowMount(UomPopup, {
      propsData: {
        isUomPopupOpen: true,
        generatedItemName: 'test-item',
        pageName: 'edit',
        skuCode: 'SKU1',
        uomData: []
      }
    })
    expect(component.vm.isPageEditAndWareHouseStockPresent(0)).toBe(true)
  })
  it('isPageEditAndWareHouseStockPresent returns true when edit and L5 has webSyncStock true with row not present in response', () => {
    // Set up validationObject.productItems with L5 variant data
    validationObject.productItems = [
      {
        skuCode: 'SKU1',
        pickupPoints: [
          {
            distribution: true,
            webSyncStock: true,
            warehouseStock: 10
          }
        ]
      }
    ]
    
    productDetail.mutateProductItemPickupPoint({
      content: [
        { skuCode: 'SKU1', distribution: true, webSyncStock: true }
      ],
      metadata: {}
    })
    productDetail.mutateDistributionSkuCodeMap({
      SKU1: { dimensionsAndUOMRequest: [{ upcEanList: ['123456789012'] }] }
    })
    component = shallowMount(UomPopup, {
      propsData: {
        isUomPopupOpen: true,
        generatedItemName: 'test-item',
        pageName: 'edit',
        skuCode: 'SKU1',
        uomData: []
      }
    })
    expect(component.vm.isPageEditAndWareHouseStockPresent(1)).toBe(false)
  })
  it('isPageEditAndWareHouseStockPresent returns false when edit and L5 has webSyncStock false', () => {
    // Set up validationObject.productItems with L5 variant data
    validationObject.productItems = [
      {
        skuCode: 'SKU1',
        pickupPoints: [
          {
            distribution: true,
            webSyncStock: false,
            warehouseStock: 10
          }
        ]
      }
    ]
    
    productDetail.mutateProductItemPickupPoint({
      content: [
        { skuCode: 'SKU1', distribution: true, webSyncStock: false }
      ],
      metadata: {}
    })
    productDetail.mutateDistributionSkuCodeMap({
      SKU1: { dimensionsAndUOMRequest: [{ upcEanList: ['123456789012'] }] }
    })
    component = shallowMount(UomPopup, {
      propsData: {
        isUomPopupOpen: true,
        generatedItemName: 'test-item',
        pageName: 'edit',
        skuCode: 'SKU1',
        uomData: undefined
      }
    })
    expect(component.vm.isPageEditAndWareHouseStockPresent()).toBe(false)
  })
  it('closeUomPopup', () => {
    expect(component.vm.closeUomPopup()).toBeUndefined()
  })
  it('addEanUpc', () => {
    component.vm.eanUpc = [{
      value: '123456789012',
      isValid: true
    }]
    component.vm.addEanUpc(0)
    expect(component.vm.uomDetails[0].upcEanList).toEqual([{value: '123456789012', isExistsWithinSeller: false}])
    expect(component.vm.eanUpc[0].value).toBeNull()
  })
  it('addEanUpc with exists true from API', () => {
    // Mock the getUpcStatus method to return exists: true
    component.vm.getUpcStatus = mockGetUpcStatus.mockImplementation(({reqBody, successCB, errorCB}) => {
      // Simulate successful API response with exists: true
      successCB({
        data: {
          content: [{
            exists: true
          }]
        }
      })
    })
    
    component.vm.eanUpc = [{
      value: '123456789012',
      isValid: true
    }]
    component.vm.addEanUpc(0)
    expect(component.vm.uomDetails[0].upcEanList).toEqual([{value: '123456789012', isExistsWithinSeller: false}])
    expect(component.vm.eanUpc[0].value).toBeNull()
  })
  it('addEanUpc returns early when isEanUpcLoading is true', () => {
    // Set loading state to true
    component.vm.isEanUpcLoading = true
    component.vm.eanUpc = [{
      value: '123456789012',
      isValid: true
    }]
    const initialUpcEanList = component.vm.uomDetails[0].upcEanList || []
    const initialEanUpcValue = component.vm.eanUpc[0].value
    
    component.vm.addEanUpc(0)
    
    // Should not modify anything when loading
    expect(component.vm.uomDetails[0].upcEanList).toEqual(initialUpcEanList)
    expect(component.vm.eanUpc[0].value).toBe(initialEanUpcValue)
  })
  it('removeEanUpc', () => {
    component.vm.uomDetails[0].upcEanList = [{value: '1234567890', isExistsWithinSeller: false}]
    component.vm.removeEanUpc(0, 0)
    expect(component.vm.uomDetails[0].upcEanList).toEqual([])
  }) 
  it('removeEanUpc also removes code from allExistingEanUpcCodes when entry is object with value', () => {
    component.vm.uomDetails[0].upcEanList = [
      { value: '11111', isExistsWithinSeller: false },
      { value: '22222', isExistsWithinSeller: false }
    ]
    component.vm.allExistingEanUpcCodes = ['11111', '22222', '33333']
    component.vm.removeEanUpc(0, 0)
    expect(component.vm.uomDetails[0].upcEanList).toEqual([{ value: '22222', isExistsWithinSeller: false }])
    expect(component.vm.allExistingEanUpcCodes.sort()).toEqual(['22222', '33333'])
  })
  it('removeEanUpc also removes code from allExistingEanUpcCodes when entry is raw string', () => {
    component.vm.uomDetails[0].upcEanList = ['11111', '22222']
    component.vm.allExistingEanUpcCodes = ['11111', '22222', '33333']
    component.vm.removeEanUpc(0, 1)
    expect(component.vm.uomDetails[0].upcEanList).toEqual(['11111'])
    expect(component.vm.allExistingEanUpcCodes.sort()).toEqual(['11111', '33333'])
  })
  it('removeEanUpc no-ops when index out of bounds', () => {
    component.vm.uomDetails[0].upcEanList = [{ value: '99999', isExistsWithinSeller: false }]
    component.vm.allExistingEanUpcCodes = ['99999']
    component.vm.removeEanUpc(0, 5)
    expect(component.vm.uomDetails[0].upcEanList).toEqual([{ value: '99999', isExistsWithinSeller: false }])
    expect(component.vm.allExistingEanUpcCodes).toEqual(['99999'])
  })
  it('removeEanUpc no-ops when upcEanList is undefined for the row', () => {
    component.vm.uomDetails[0].upcEanList = undefined
    component.vm.allExistingEanUpcCodes = ['44444']
    component.vm.removeEanUpc(0, 0)
    expect(component.vm.uomDetails[0].upcEanList).toBeUndefined()
    expect(component.vm.allExistingEanUpcCodes).toEqual(['44444'])
  })
  it('removeEanUpc uses raw object when value is missing (no removal from allExistingEanUpcCodes)', () => {
    const objWithoutValue = { foo: 'bar' }
    component.vm.uomDetails[0].upcEanList = [objWithoutValue]
    component.vm.allExistingEanUpcCodes = ['bar']
    component.vm.removeEanUpc(0, 0)
    expect(component.vm.uomDetails[0].upcEanList).toEqual([])
    // Since removedValue becomes the object itself, string 'bar' remains
    expect(component.vm.allExistingEanUpcCodes).toEqual(['bar'])
  })
  it('addUomEanUpc', () => {
    component.vm.addUomRow()
    expect(component.vm.uomDetails.length).toBe(2)
  })
  it('deleteUom', () => {
    component.vm.uomDetails = [{
      uomCode: '1234567890',
      uomType: 'Base',
      length: 0,
      width: 0,
      height: 0,
      conversion: 0,
      upcEanList: []
    }, {
      uomCode: '1234567890',
      uomType: 'Base',
      length: 0,
      width: 0,
      height: 0,
      conversion: 0,
      upcEanList: []
    }]
    component.vm.deleteUom(0)
    expect(component.vm.uomDetails.length).toBe(1)
  })
  it('removeEanUpc with undefined uomDetails', () => {
    component.vm.uomDetails = []
    component.vm.removeEanUpc(0, 0)
    expect(component.vm.uomDetails).toEqual([])
  })
  it('formEanUpcList normalizes upcEanList items to objects with value and default flag', () => {
    component.vm.uomDetails = [{
      uomCode: [],
      uomType: 'Base',
      length: 0,
      width: 0,
      height: 0,
      weight: 0,
      conversion: 0,
      upcEanList: ['123', { value: '456', isExistsWithinSeller: true }],
      isValid: true
    }]
    component.vm.formEanUpcList()
    expect(component.vm.uomDetails[0].upcEanList).toEqual([
      { value: '123', isExistsWithinSeller: false },
      { value: { value: '456', isExistsWithinSeller: true }, isExistsWithinSeller: false }
    ])
  })
  it('isEanUpcValidForAllUoms with true', () => {
    component.vm.eanUpc = [{
      value: '123456789012',
      isValid: true
    }]
    expect(component.vm.isEanUpcValidForAllUoms).toBe(true)
  })
  it('isEanUpcValidForAllUoms with false', () => {
    component.vm.eanUpc = [{
      value: '123456789012',
      isValid: false
    }]
    expect(component.vm.isEanUpcValidForAllUoms).toBe(false)
  })
  it('addEanUpc with invalid upc code', () => {
    component.vm.eanUpc = [{
      value: '123456',
      isValid: false
    }]
    component.vm.addEanUpc(0)
    expect(component.vm.eanUpc[0].isValid).toBe(true)
  })
  it('addEanUpc with eanupc already exist in same L4', () => {
    component.vm.eanUpc = [{
      value: '123456789012',
      isValid: true
    }]
    component.vm.uomDetails[0].upcEanList = [{value: '123456789012', isExistsWithinSeller: false}]
    component.vm.addEanUpc(0)
    expect(component.vm.eanUpc[0].isValid).toBe(false)
  })
  it('addEanUpc with eanupc not exist in same L4', () => {
    component.vm.eanUpc = [{
      value: '123456789012',
      isValid: true
    }]
    component.vm.uomDetails[0].upcEanList = [{value: '12345', isExistsWithinSeller: false}]
    component.vm.addEanUpc(0)
    expect(component.vm.eanUpc[0].isValid).toBe(true)
  })
  it('addEanUpc with eanupc already exist in same product (from distribution map)', () => {
    // Arrange distribution data with existing code "12345678"
    distributionObj.distributionData.distributionItemMap = {
      ITEM1: { dimensionsAndUOMRequest: [{ upcEanList: ['12345678'] }] }
    }
    component = shallowMount(UomPopup, {
      propsData: {
        isUomPopupOpen: true,
        generatedItemName: 'test-item',
        uomData: []
      }
    })
    component.vm.uomDetails[0].upcEanList = [{value: '12345567', isExistsWithinSeller: false}]
    component.vm.eanUpc = [{ value: '12345678', isValid: true }]
    component.vm.addEanUpc(0)
    expect(component.vm.eanUpc[0].isValid).toBe(false)
    // Cleanup
    distributionObj.distributionData.distributionItemMap = {}
  })
  it('addEanUpc with eanupc not exist in same product (distribution map empty)', () => {
    distributionObj.distributionData.distributionItemMap = {}
    component = shallowMount(UomPopup, {
      propsData: {
        isUomPopupOpen: true,
        generatedItemName: 'test-item',
        uomData: []
      }
    })
    component.vm.uomDetails[0].upcEanList = [{value: '12345567', isExistsWithinSeller: false}]
    component.vm.eanUpc = [{ value: '1234567890123', isValid: true }]
    component.vm.addEanUpc(0)
    expect(component.vm.eanUpc[0].isValid).toBe(true)
  })
  it('validateUomData with Base UOM & no dimensions & conversion', () => {
    component.vm.uomDetails = [{
      uomCode: '1234567890',
      uomType: 'Base',
      length: 0,
      width: 0,
      height: 0,
      weight: 0,
      conversion: 0,
      upcEanList: [{value: '1234567890123', isExistsWithinSeller: false}],
      isValid: true
    }]
    component.vm.validateUomData()
    expect(component.vm.uomDetails[0].isValid).toEqual(false)
  })
  it('validateUomData with Base UOM & dimensions & conversion & ean upc not there', () => {
    component.vm.uomDetails = [{
      uomCode: '12345',
      uomType: 'Base',
      length: 10,
      width: 10,
      height: 10,
      conversion: 10,
      weight: 10,
      upcEanList: undefined,
      isValid: true
    }]
    component.vm.validateUomData()
    expect(component.vm.uomDetails[0].isValid).toEqual(true)
  })
  it('validateUomData with Base UOM & no conversion with dimensions', () => {
    component.vm.uomDetails = [{
      uomCode: '1234567890',
      uomType: 'Base',
      length: 10,
      width: 10,
      height: 10,
      conversion: 0,
      weight: 10,
      upcEanList: ['1234567890123'],
      isValid: true
    }]
    component.vm.validateUomData()
    expect(component.vm.uomDetails[0].isValid).toEqual(true)
  })
  it('validateUomData not Base UOM & no conversion with dimensions', () => {
    component.vm.uomDetails = [{
      uomCode: '1234567890',
      uomType: '',
      length: 10,
      width: 10,
      height: 10,
      conversion: 0,
      upcEanList: ['1234567890123'],
      isValid: true
    }]
    component.vm.validateUomData()
    expect(component.vm.uomDetails[0].isValid).toEqual(false)
  })
  it('validateUomData not Base UOM & with conversion with dimensions', () => {
    component.vm.uomDetails = [{
      uomCode: '1234567890',
      uomType: '',
      length: 10,
      width: 10,
      height: 10,
      conversion: 10,
      weight: 10,
      upcEanList: ['1234567890123'],
      isValid: true
    }]
    component.vm.validateUomData()
    expect(component.vm.uomDetails[0].isValid).toEqual(true)
  })
  it('has uomData prop', () => {
    component = shallowMount(UomPopup, {
      propsData: {
        isUomPopupOpen: true,
        generatedItemName: 'test-item',
        uomData: [{
          uomCode: '1234567890',
          uomType: '',
          length: 10,
          width: 10,
          height: 10,
          conversion: 10,
          weight: 10,
          upcEanList: ['1234567890123'],
          isValid: true
        }]
      }
    })
    component.vm.uomDetails = [{
      uomCode: '1234567890',
      uomType: '',
      length: 10,
      width: 10,
      height: 10,
      conversion: 10,
      weight: 10,
      upcEanList: ['1234567890123'],
      isValid: true
    }]
    component.vm.validateUomData()
    expect(component.vm.uomDetails[0].isValid).toEqual(true)
  })
  it('initUomData sets Base type and aggregates existing EAN/UPC codes from distribution map', () => {
    distributionObj.distributionData.distributionItemMap = {
      SKU1: { dimensionsAndUOMRequest: [{ upcEanList: ['11111', '22222'] }] },
      SKU2: { dimensionsAndUOMRequest: [{ upcEanList: ['33333'] }, { upcEanList: [] }] },
      SKU3: { dimensionsAndUOMRequest: undefined }
    }
    component = shallowMount(UomPopup, {
      propsData: { isUomPopupOpen: true, generatedItemName: 'test-item', uomData: [] }
    })
    expect(component.vm.uomDetails[0].uomType).toBe('Base')
    expect(component.vm.allExistingEanUpcCodes.sort()).toEqual(['11111', '22222', '33333'])
    // cleanup
    distributionObj.distributionData.distributionItemMap = {}
  })

  it('initUomData handles invalid feature switch JSON gracefully', () => {
    commonStore.mutateFeatureSwitchData({ uomType: 'not-a-json' })
    const cmp = shallowMount(UomPopup, {
      propsData: { isUomPopupOpen: true, generatedItemName: 'test-item', uomData: [] }
    })
    expect(Array.isArray(cmp.vm.uomList)).toBe(true)
    expect(cmp.vm.uomList).toEqual([])
  })

  it('initUomData uses {} when distributionItemMap is null', () => {
    distributionObj.distributionData.distributionItemMap = null
    const cmp = shallowMount(UomPopup, {
      propsData: { isUomPopupOpen: true, generatedItemName: 'test-item', uomData: [] }
    })
    expect(Array.isArray(cmp.vm.allExistingEanUpcCodes)).toBe(true)
    expect(cmp.vm.allExistingEanUpcCodes).toEqual([])
    // cleanup
    distributionObj.distributionData.distributionItemMap = {}
  })

  it('initUomData ignores non-array upcEanList entries', () => {
    distributionObj.distributionData.distributionItemMap = {
      SKU1: { dimensionsAndUOMRequest: [{ upcEanList: 'not-an-array' }] }
    }
    const cmp = shallowMount(UomPopup, {
      propsData: { isUomPopupOpen: true, generatedItemName: 'test-item', uomData: [] }
    })
    expect(cmp.vm.allExistingEanUpcCodes).toEqual([])
    // cleanup
    distributionObj.distributionData.distributionItemMap = {}
  })

  it('initUomData sets uomList to [] when feature switch uomType is missing', () => {
    commonStore.mutateFeatureSwitchData({ uomType: null })
    const cmp = shallowMount(UomPopup, {
      propsData: { isUomPopupOpen: true, generatedItemName: 'test-item' }
    })
    expect(Array.isArray(cmp.vm.uomList)).toBe(true)
    expect(cmp.vm.uomList).toEqual([])
  })

  it('addUomRow also pushes a new eanUpc entry', () => {
    const initialLen = component.vm.eanUpc.length
    component.vm.addUomRow()
    expect(component.vm.uomDetails.length).toBe(2)
    expect(component.vm.eanUpc.length).toBe(initialLen + 1)
  })

  it('deleteUom removes corresponding eanUpc entry as well', () => {
    component.vm.uomDetails = [{}, {}]
    component.vm.eanUpc = [{ value: '', isValid: true }, { value: '', isValid: true }]
    component.vm.deleteUom(0)
    expect(component.vm.uomDetails.length).toBe(1)
    expect(component.vm.eanUpc.length).toBe(1)
  })

  it('created with uomData initializes eanUpc placeholders for each row', () => {
    const cmp = shallowMount(UomPopup, {
      propsData: {
        isUomPopupOpen: true,
        generatedItemName: 'test-item',
        uomData: [{}, {}]
      }
    })
    expect(cmp.vm.eanUpc.length).toBe(2)
    expect(cmp.vm.eanUpc[0]).toEqual({ value: '', isValid: true })
  })

  it('addEanUpc path when API error occurs sets isExistsWithinSeller to false', () => {
    component.vm.getUpcStatus = mockGetUpcStatus.mockImplementation(({ errorCB }) => errorCB())
    component.vm.eanUpc = [{ value: '12345678', isValid: true }]
    component.vm.addEanUpc(0)
    expect(component.vm.uomDetails[0].upcEanList).toEqual([{ value: '12345678', isExistsWithinSeller: false }])
  })

  it('addEanUpc does not call API when duplicate', () => {
    const spy = vi.fn()
    component.vm.getUpcStatus = spy
    // duplicate in same row
    component.vm.eanUpc = [{ value: '12345678', isValid: true }]
    component.vm.uomDetails[0].upcEanList = [{ value: '12345678', isExistsWithinSeller: false }]
    component.vm.addEanUpc(0)
    expect(spy).not.toHaveBeenCalled()
  })

  it('validateUomData emits transformed payload and closes popup on success', () => {
    const closeSpy = vi.fn()
    component.vm.closeUomPopup = closeSpy
    component.setProps({ skuCode: 'SKU1', pageName: 'add' })
    component.vm.uomDetails = [{
      uomCode: ['pcs'],
      uomType: 'Base',
      length: '10',
      width: '20',
      height: '30',
      weight: '40',
      conversion: 0,
      upcEanList: [{ value: '12345', isExistsWithinSeller: false }],
      isValid: true
    }]
    component.vm.checkIsUomDataValid = vi.fn(() => {
      component.vm.uomDetails[0].isValid = true
    })
    component.vm.validateUomData()
    const emitted = component.emitted('validate-uom-data')
    expect(emitted && emitted[0]).toBeTruthy()
    expect(emitted[0][0]).toEqual([{
      uomCode: 'pcs',
      uomType: 'Base',
      length: 10,
      width: 20,
      height: 30,
      weight: 40,
      conversion: 0,
      upcEanList: ['12345']
    }])
    expect(closeSpy).toHaveBeenCalledTimes(1)
  })

  it('validateUomData does not emit when data invalid', () => {
    const closeSpy = vi.fn()
    component.vm.closeUomPopup = closeSpy
    component.vm.uomDetails = [{ uomCode: [], uomType: 'Base', length: 0, width: 0, height: 0, weight: 0, conversion: 0, upcEanList: [], isValid: false }]
    component.vm.validateUomData()
    expect(component.emitted('validate-uom-data')).toBeUndefined()
    expect(closeSpy).not.toHaveBeenCalled()
  })
  it('setUomName sets uomName based on language', () => {
    component.vm.getLanguageKey = 'en'
    component.vm.setUomName(0, 'pcs')
    expect(component.vm.uomDetails[0].uomName).toEqual(['pcs'])
  })
  it('setUomName sets uomName based on language', () => {
    component.vm.getLanguageKey = 'id'
    component.vm.setUomName(0, 'pcs')
    expect(component.vm.uomDetails[0].uomName).toEqual(['pcs'])
  })

  it('created maps uomName using displayNameEn when language is en', () => {
    const common = useCommonStore()
    common.mutateLanguageKey('en')
    common.mutateFeatureSwitchData({
      uomType: JSON.stringify({
        pcs: { uomCode: 'pcs', uomName: 'Potongan', displayName: 'Pieces (pcs)', displayNameEn: 'Pieces (pcs)' }
      })
    })
    const cmp = shallowMount(UomPopup, {
      propsData: {
        isUomPopupOpen: true,
        generatedItemName: 'test-item',
        uomData: [{ uomCode: 'pcs' }]
      }
    })
    expect(cmp.vm.uomDetails[0].uomCode).toEqual(['pcs'])
    expect(cmp.vm.uomDetails[0].uomName).toBe('Pieces (pcs)')
  })

  it('created maps uomName using local name when language is not en', () => {
    const common = useCommonStore()
    common.mutateLanguageKey('id')
    common.mutateFeatureSwitchData({
      uomType: JSON.stringify({
        pcs: { uomCode: 'pcs', uomName: 'Potongan', displayNameEn: 'Pieces (pcs)', displayName: 'Potongan (pcs)'}
      })
    })
    const cmp = shallowMount(UomPopup, {
      propsData: {
        isUomPopupOpen: true,
        generatedItemName: 'test-item',
        uomData: [{ uomCode: 'pcs' }]
      }
    })
    expect(cmp.vm.uomDetails[0].uomCode).toEqual(['pcs'])
    expect(cmp.vm.uomDetails[0].uomName).toBe('Potongan (pcs)')
  })
  it('isAlreadySelectedUom returns true when uomCode is already selected', () => {
    component.vm.uomDetails = [{ uomCode: ['pcs'] }]
    expect(component.vm.isAlreadySelectedUom('pcs')).toBe(true)
  })
  it('isAlreadySelectedUom returns false when uomCode is not selected', () => {
    component.vm.uomDetails = [{ uomCode: ['pcs'] }]
    expect(component.vm.isAlreadySelectedUom('ltr')).toBe(false)
  })
    it('returns false when all dimensions are at or below the limit', () => {
      // dimensionUpperLimit is 100000
      component.vm.uomDetails[0].length = 100000
      component.vm.uomDetails[0].width = 99999
      component.vm.uomDetails[0].height = 0
      expect(component.vm.isDimensionAboveUpperLimit(0)).toBe(false)
    })

    it('returns true when only length is above the limit', () => {
      component.vm.uomDetails[0].length = 100001
      component.vm.uomDetails[0].width = 10
      component.vm.uomDetails[0].height = 10
      expect(component.vm.isDimensionAboveUpperLimit(0)).toBe(true)
    })

    it('returns true when only width is above the limit', () => {
      component.vm.uomDetails[0].length = 10
      component.vm.uomDetails[0].width = 100001
      component.vm.uomDetails[0].height = 10
      expect(component.vm.isDimensionAboveUpperLimit(0)).toBe(true)
    })

    it('returns true when only height is above the limit', () => {
      component.vm.uomDetails[0].length = 10
      component.vm.uomDetails[0].width = 10
      component.vm.uomDetails[0].height = 100001
      expect(component.vm.isDimensionAboveUpperLimit(0)).toBe(true)
    })

    it('returns true when multiple dimensions are above the limit', () => {
      component.vm.uomDetails[0].length = 100002
      component.vm.uomDetails[0].width = 100003
      component.vm.uomDetails[0].height = 5
      expect(component.vm.isDimensionAboveUpperLimit(0)).toBe(true)
    })

    it('handles numeric strings and boundary correctly', () => {
      // String above limit -> true
      component.vm.uomDetails[0].length = '100001'
      component.vm.uomDetails[0].width = '100000'
      component.vm.uomDetails[0].height = '99999'
      expect(component.vm.isDimensionAboveUpperLimit(0)).toBe(true)

      // Exactly at limit (string) should be false when others below/equal
      component.vm.uomDetails[0].length = '100000'
      component.vm.uomDetails[0].width = '100000'
      component.vm.uomDetails[0].height = '100000'
      expect(component.vm.isDimensionAboveUpperLimit(0)).toBe(false)
    })
  it('active watcher should set modal to modalRef when active is true', async () => {
    const mockModalRef = { focus: vi.fn(), show: vi.fn() }
    component.vm.$refs.modalRef = mockModalRef
    
    // Directly call the watcher function with true
    component.vm.$options.watch.active.call(component.vm, true)
    
    // Wait for nextTick to complete (as the watcher uses nextTick internally)
    await component.vm.$nextTick()
    
    expect(component.vm.modal).toBe(mockModalRef)
  })

  it('active watcher should set modal to undefined when active is false', async () => {
    const mockModalRef = { focus: vi.fn(), show: vi.fn() }
    component.vm.$refs.modalRef = mockModalRef
    
    // Set initial state - modal should have a value
    component.vm.modal = mockModalRef
    
    // Directly call the watcher function with false
    component.vm.$options.watch.active.call(component.vm, false)
    
    // Wait for nextTick to complete (as the watcher uses nextTick internally)
    await component.vm.$nextTick()
    
    expect(component.vm.modal).toBeUndefined()
  })

  // Test cases for disableEanUpcAddBtn function
  describe('disableEanUpcAddBtn', () => {
    beforeEach(() => {
      component.vm.eanUpc = [
        { value: '123456789012', isValid: true },
        { value: '', isValid: true },
        { value: '987654321098', isValid: false }
      ]
      component.vm.isEanUpcLoading = false
    })

    it('should return false when eanUpc has value, is valid, and not loading', () => {
      const result = component.vm.disableEanUpcAddBtn(component.vm.eanUpc, 0)
      expect(result).toBe(false)
    })

    it('should return true when eanUpc value is empty', () => {
      const result = component.vm.disableEanUpcAddBtn(component.vm.eanUpc, 1)
      expect(result).toBe(true)
    })

    it('should return true when eanUpc value is null', () => {
      component.vm.eanUpc[0].value = null
      const result = component.vm.disableEanUpcAddBtn(component.vm.eanUpc, 0)
      expect(result).toBe(true)
    })

    it('should return true when eanUpc value is undefined', () => {
      component.vm.eanUpc[0].value = undefined
      const result = component.vm.disableEanUpcAddBtn(component.vm.eanUpc, 0)
      expect(result).toBe(true)
    })

    it('should return true when eanUpc isValid is false', () => {
      const result = component.vm.disableEanUpcAddBtn(component.vm.eanUpc, 2)
      expect(result).toBe(true)
    })

    it('should return true when isEanUpcLoading is true', () => {
      component.vm.isEanUpcLoading = true
      const result = component.vm.disableEanUpcAddBtn(component.vm.eanUpc, 0)
      expect(result).toBe(true)
    })

    it('should return true when multiple conditions are true (empty value and invalid)', () => {
      component.vm.eanUpc[1].isValid = false
      const result = component.vm.disableEanUpcAddBtn(component.vm.eanUpc, 1)
      expect(result).toBe(true)
    })

    it('should return true when all conditions are true (empty value, invalid, and loading)', () => {
      component.vm.eanUpc[1].isValid = false
      component.vm.isEanUpcLoading = true
      const result = component.vm.disableEanUpcAddBtn(component.vm.eanUpc, 1)
      expect(result).toBe(true)
    })

    it('should handle edge case with whitespace-only value', () => {
      component.vm.eanUpc[0].value = '   '
      const result = component.vm.disableEanUpcAddBtn(component.vm.eanUpc, 0)
      expect(result).toBe(false) // whitespace is truthy in JavaScript
    })

    it('should handle edge case with zero as value', () => {
      component.vm.eanUpc[0].value = 0
      const result = component.vm.disableEanUpcAddBtn(component.vm.eanUpc, 0)
      expect(result).toBe(true) // 0 is falsy in JavaScript
    })
  })
})
