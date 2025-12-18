import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'

import CategoryAttrService from '@vue3/utils/category-attribute-service.js'
import { createTestingPinia } from '@pinia/testing'
import { flow1Store } from '@vue3/store/module/flow1-store'
import validationObj from '@vue3/app-constants/validation-object'
import distributionObj from '@vue3/app-constants/distribution-object'
import { useCommonStore } from '@vue3/store/module/common-store'

const callBack = vi.fn()
const updateAttrValues = vi.fn()

// Mock SessionService
vi.mock('@vue3/utils/session-storage-service', () => ({
  default: {
    initilizeSession: vi.fn()
  }
}))

// Mock commonService
vi.mock('@vue3/utils/common-service.js', () => ({
  default: {
    init: vi.fn()
  }
}))

import SessionService from '@vue3/utils/session-storage-service'
import commonService from '@vue3/utils/common-service.js'

describe('category-attribute-service.js', () => {
  let component
  beforeEach(() => {
    component = shallowMount(CategoryAttrService, {
      mocks: {
        preventDefault: () => false
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    vitest.clearAllMocks()
    
    // Reset state
    validationObj.productItems = []
    distributionObj.distributionData.distributionItemMap = {}
    flow1Store().mutateVariantList([])
    flow1Store().mutateSelectedAttrValues({})
    flow1Store().mutateSelectedColorFamily({})
    useCommonStore().mutateFeatureSwitchData({})
    sessionStorage.clear()
  })

  it('for init function', () => {
    flow1Store().mutateIsExistingProduct(true)
    flow1Store().mutateIsDuplicateProduct(true)
    CategoryAttrService.init(callBack, updateAttrValues, false, {})
  })

  it('should NOT clear variant list and distribution data when isEditWithSwitchOn is true (line 73 else condition)', () => {
    const mockVariantList = [{ id: 1, name: 'variant1' }]
    const mockDistributionMap = { item1: { sku: 'SKU1' } }
    const mockSelectedAttrValues = { size: 'large' }
    const mockSelectedColorFamily = { color: 'red' }
    
    // Set up conditions for isEditWithSwitchOn to be true
    // Set productItems first
    validationObj.productItems = [{ id: 1 }]
    
    // Set feature switch data - this replaces the entire object
    // Use the same store instance pattern that init() uses
    const commonStore = useCommonStore()
    commonStore.mutateFeatureSwitchData({
      brandAndCategoryEditFromExternalEnabled: true
    })
    
    // Verify the store state is set correctly immediately after mutation
    const storedFeatureSwitchData = commonStore.getFeatureSwitchData
    expect(storedFeatureSwitchData).toBeDefined()
    expect(storedFeatureSwitchData).not.toEqual({})
    expect(storedFeatureSwitchData.brandAndCategoryEditFromExternalEnabled).toBe(true)
    
    // Verify the condition will be true before calling init
    // This mimics the exact condition check in line 70: useCommonStore().getFeatureSwitchData?.brandAndCategoryEditFromExternalEnabled && validationObj.productItems?.length > 0
    // Use a fresh store instance to match what init() does - Pinia stores are singletons, so this should return the same instance
    const freshStoreInstance = useCommonStore()
    const switchDataFromFreshInstance = freshStoreInstance.getFeatureSwitchData
    const productItemsLength = validationObj.productItems?.length
    
    // Verify each part of the condition separately
    expect(switchDataFromFreshInstance).toBeDefined()
    expect(switchDataFromFreshInstance).not.toEqual({})
    expect(switchDataFromFreshInstance.brandAndCategoryEditFromExternalEnabled).toBe(true)
    expect(productItemsLength).toBeGreaterThan(0)
    
    // Now verify the combined condition exactly as it appears in line 70
    const isEditWithSwitchOnBeforeInit = switchDataFromFreshInstance?.brandAndCategoryEditFromExternalEnabled && productItemsLength > 0
    expect(isEditWithSwitchOnBeforeInit).toBe(true)
    
    // Set initial values
    flow1Store().mutateVariantList(mockVariantList)
    distributionObj.distributionData.distributionItemMap = mockDistributionMap
    flow1Store().mutateSelectedAttrValues(mockSelectedAttrValues)
    flow1Store().mutateSelectedColorFamily(mockSelectedColorFamily)
    
    // Spy on store mutations BEFORE calling init
    // We need to track calls that happen during init, not before
    const mutateVariantListSpy = vi.spyOn(flow1Store(), 'mutateVariantList')
    const mutateSelectedAttrValuesSpy = vi.spyOn(flow1Store(), 'mutateSelectedAttrValues')
    const mutateSelectedColorFamilySpy = vi.spyOn(flow1Store(), 'mutateSelectedColorFamily')
    
    // Clear any calls made during setup
    mutateVariantListSpy.mockClear()
    mutateSelectedAttrValuesSpy.mockClear()
    mutateSelectedColorFamilySpy.mockClear()
    
    // Now call init - the condition should be true, so these shouldn't be called with empty values
    CategoryAttrService.init(callBack, updateAttrValues, false, {})
    
    // Should NOT have cleared these values when isEditWithSwitchOn is true
    // Check that they were NOT called with empty values
    const variantListCalls = mutateVariantListSpy.mock.calls.filter(call => JSON.stringify(call[0]) === JSON.stringify([]))
    const selectedAttrValuesCalls = mutateSelectedAttrValuesSpy.mock.calls.filter(call => JSON.stringify(call[0]) === JSON.stringify({}))
    const selectedColorFamilyCalls = mutateSelectedColorFamilySpy.mock.calls.filter(call => JSON.stringify(call[0]) === JSON.stringify({}))
    
    expect(variantListCalls.length).toBe(0)
    expect(selectedAttrValuesCalls.length).toBe(0)
    expect(selectedColorFamilyCalls.length).toBe(0)
    
    // Distribution map should remain unchanged
    expect(distributionObj.distributionData.distributionItemMap).toEqual(mockDistributionMap)
    
    // Should still clear sessionStorage and call SessionService
    expect(sessionStorage.length).toBe(0)
    expect(SessionService.initilizeSession).toHaveBeenCalled()
    
    // Restore spies
    mutateVariantListSpy.mockRestore()
    mutateSelectedAttrValuesSpy.mockRestore()
    mutateSelectedColorFamilySpy.mockRestore()
  })

  it('should clear variant list and distribution data when isEditWithSwitchOn is false (line 73 if condition)', () => {
    const mockVariantList = [{ id: 1, name: 'variant1' }]
    const mockDistributionMap = { item1: { sku: 'SKU1' } }
    const mockSelectedAttrValues = { size: 'large' }
    const mockSelectedColorFamily = { color: 'red' }
    
    // Set up conditions for isEditWithSwitchOn to be false
    useCommonStore().mutateFeatureSwitchData({
      brandAndCategoryEditFromExternalEnabled: false
    })
    validationObj.productItems = []
    
    // Set initial values
    flow1Store().mutateVariantList(mockVariantList)
    distributionObj.distributionData.distributionItemMap = mockDistributionMap
    flow1Store().mutateSelectedAttrValues(mockSelectedAttrValues)
    flow1Store().mutateSelectedColorFamily(mockSelectedColorFamily)
    
    // Spy on store mutations after setting initial values
    const mutateVariantListSpy = vi.spyOn(flow1Store(), 'mutateVariantList')
    const mutateSelectedAttrValuesSpy = vi.spyOn(flow1Store(), 'mutateSelectedAttrValues')
    const mutateSelectedColorFamilySpy = vi.spyOn(flow1Store(), 'mutateSelectedColorFamily')
    
    // Clear the spy call history from initial setup
    mutateVariantListSpy.mockClear()
    mutateSelectedAttrValuesSpy.mockClear()
    mutateSelectedColorFamilySpy.mockClear()
    
    CategoryAttrService.init(callBack, updateAttrValues, false, {})
    
    // Should have cleared these values when isEditWithSwitchOn is false
    expect(mutateVariantListSpy).toHaveBeenCalledWith([])
    expect(mutateSelectedAttrValuesSpy).toHaveBeenCalledWith({})
    expect(mutateSelectedColorFamilySpy).toHaveBeenCalledWith({})
    
    // Distribution map should be cleared
    expect(distributionObj.distributionData.distributionItemMap).toEqual({})
    
    // Should clear sessionStorage and call SessionService
    expect(sessionStorage.length).toBe(0)
    expect(SessionService.initilizeSession).toHaveBeenCalled()
  })

  it('should clear values when feature switch is enabled but productItems is empty (line 70 condition false)', () => {
    const mockVariantList = [{ id: 1 }]
    const mockDistributionMap = { item1: {} }
    
    // Feature switch enabled but productItems empty
    useCommonStore().mutateFeatureSwitchData({
      brandAndCategoryEditFromExternalEnabled: true
    })
    validationObj.productItems = []
    
    flow1Store().mutateVariantList(mockVariantList)
    distributionObj.distributionData.distributionItemMap = mockDistributionMap
    
    // Spy on store mutations after setting initial values
    const mutateVariantListSpy = vi.spyOn(flow1Store(), 'mutateVariantList')
    mutateVariantListSpy.mockClear()
    
    CategoryAttrService.init(callBack, updateAttrValues, false, {})
    
    // Should clear because productItems.length is 0
    expect(mutateVariantListSpy).toHaveBeenCalledWith([])
    expect(distributionObj.distributionData.distributionItemMap).toEqual({})
  })

  it('should clear values when productItems exist but feature switch is disabled (line 70 condition false)', () => {
    const mockVariantList = [{ id: 1 }]
    const mockDistributionMap = { item1: {} }
    
    // Feature switch disabled but productItems exist
    useCommonStore().mutateFeatureSwitchData({
      brandAndCategoryEditFromExternalEnabled: false
    })
    validationObj.productItems = [{ id: 1 }]
    
    flow1Store().mutateVariantList(mockVariantList)
    distributionObj.distributionData.distributionItemMap = mockDistributionMap
    
    // Spy on store mutations after setting initial values
    const mutateVariantListSpy = vi.spyOn(flow1Store(), 'mutateVariantList')
    mutateVariantListSpy.mockClear()
    
    CategoryAttrService.init(callBack, updateAttrValues, false, {})
    
    // Should clear because feature switch is disabled
    expect(mutateVariantListSpy).toHaveBeenCalledWith([])
    expect(distributionObj.distributionData.distributionItemMap).toEqual({})
  })
})
