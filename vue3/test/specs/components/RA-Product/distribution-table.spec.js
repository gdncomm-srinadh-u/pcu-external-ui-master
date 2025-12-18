import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import DistributionTable from '@vue3/components/RA-Product/js/distribution-table.js'
import { setActivePinia, createPinia } from 'pinia'
import distributionObj from '@vue3/app-constants/distribution-object'

setActivePinia(createPinia())


describe('DistributionTable', () => {
  let component
  beforeEach(() => {
    component = shallowMount(DistributionTable, {
      propsData: {
        pageName: 'flow1',
        isNeedCorrection: false
      },
      mocks: {
        $t: vi.fn()
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('created if', () => {
    distributionObj.distributionData.distributionItemMap = {
      1234: {}
    }
    component.vm.distributionItemsMap = {
      1234: {}
    }
    expect(distributionObj.distributionData.distributionItemMap).toEqual({1234: {}})
  })
  it('created else', () => {
    component = shallowMount(DistributionTable, {
      propsData: {
        pageName: 'flow1',
        isNeedCorrection: false
      },
      mocks: {
        $t: vi.fn()
      }
    })
    component.vm.distributionItemsMap = {}
    expect(distributionObj.distributionData.distributionItemMap).toEqual({1234: {}})
  })
  it('toggleUomPopup', () => {
    component.vm.isUomPopupOpen = false
    component.vm.toggleUomPopup({itemName: 'abc', distributionItemInfoRequest: {omniChannelSku: '12345'}})
    expect(component.vm.isUomPopupOpen).toBeTruthy()
  })
  it('toggleUomPopup else', () => {
    component.vm.isUomPopupOpen = true
    component.vm.toggleUomPopup()
    expect(component.vm.isUomPopupOpen).toBeFalsy()
  })
  it('validateUomData should set dimensionsAndUOMRequest for current sku', () => {
    distributionObj.distributionData.distributionItemMap = {
      SKU123: { dimensionsAndUOMRequest: [] }
    }
    component.vm.distributionItemsMap = distributionObj.distributionData.distributionItemMap
    component.vm.skuCode = 'SKU123'
    const newUomData = [
      { unit: 'BOX', length: 10, width: 5, height: 3 },
      { unit: 'EA', length: 1, width: 1, height: 1 }
    ]
    component.vm.validateUomData(newUomData)
    expect(distributionObj.distributionData.distributionItemMap['SKU123'].dimensionsAndUOMRequest).toEqual(newUomData)
  })
  it('created sets distributionDetails from distributionItemsMap when available', () => {
    distributionObj.distributionData.distributionItemMap = {
      SKU_A: { itemName: 'A' },
      SKU_B: { itemName: 'B' }
    }
    const cmp = shallowMount(DistributionTable, {
      propsData: { pageName: 'flow1', isNeedCorrection: false },
      mocks: { $t: vi.fn() }
    })
    expect(cmp.vm.distributionDetails).toEqual([
      { itemName: 'A' },
      { itemName: 'B' }
    ])
    // cleanup
    distributionObj.distributionData.distributionItemMap = {}
  })

  it('toggleUomPopup binds uomData and skuCode based on row input', () => {
    distributionObj.distributionData.distributionItemMap = {
      SKU111: { dimensionsAndUOMRequest: [{ unit: 'EA' }] },
      SKU222: { dimensionsAndUOMRequest: [{ unit: 'BOX' }] }
    }
    const cmp = shallowMount(DistributionTable, {
      propsData: { pageName: 'flow1', isNeedCorrection: false },
      mocks: { $t: vi.fn() }
    })
    cmp.vm.distributionItemsMap = distributionObj.distributionData.distributionItemMap
    const rowIndex = 1
    const rowData = { dimensionsAndUOMRequest: [{ unit: 'BOX' }] }
    cmp.vm.toggleUomPopup(rowData, rowIndex)
    expect(cmp.vm.isUomPopupOpen).toBe(true)
    expect(cmp.vm.uomData).toEqual([{ unit: 'BOX' }])
    expect(cmp.vm.skuCode).toBe('SKU222')
    // toggle close
    cmp.vm.toggleUomPopup()
    expect(cmp.vm.isUomPopupOpen).toBe(false)
    // cleanup
    distributionObj.distributionData.distributionItemMap = {}
  })

  it('toggleUomPopup sets empty uomData when rowData missing', () => {
    const cmp = shallowMount(DistributionTable, {
      propsData: { pageName: 'flow1', isNeedCorrection: false },
      mocks: { $t: vi.fn() }
    })
    cmp.vm.toggleUomPopup()
    expect(cmp.vm.uomData).toEqual([])
  })

  it('updatePaginatedData slices first page based on currentPage and default size', () => {
    const size = distributionObj.distributionListingParams.size
    // prepare 8 items
    const map = {}
    for (let i = 0; i < 8; i++) {
      map[`SKU${i}`] = { itemName: `Item ${i}` }
    }
    distributionObj.distributionData.distributionItemMap = map
    const cmp = shallowMount(DistributionTable, {
      propsData: { pageName: 'flow1', isNeedCorrection: false, currentPage: 1 },
      mocks: { $t: vi.fn() }
    })
    expect(cmp.vm.startIndex).toBe(0)
    const expectedFirstPage = Array.from({ length: Math.min(size, 8) }, (_, idx) => `Item ${idx}`)
    expect(cmp.vm.distributionDetails.map(i => i.itemName)).toEqual(expectedFirstPage)
    // cleanup
    distributionObj.distributionData.distributionItemMap = {}
  })

  it('updatePaginatedData slices second page based on currentPage and default size', () => {
    const size = distributionObj.distributionListingParams.size
    const map = {}
    for (let i = 0; i < 8; i++) {
      map[`SKU${i}`] = { itemName: `Item ${i}` }
    }
    distributionObj.distributionData.distributionItemMap = map
    const cmp = shallowMount(DistributionTable, {
      propsData: { pageName: 'flow1', isNeedCorrection: false, currentPage: 2 },
      mocks: { $t: vi.fn() }
    })
    expect(cmp.vm.startIndex).toBe(size)
    const end = Math.min(8, size * 2)
    const expectedSecondPage = Array.from({ length: end - size }, (_, idx) => `Item ${size + idx}`)
    expect(cmp.vm.distributionDetails.map(i => i.itemName)).toEqual(expectedSecondPage)
    distributionObj.distributionData.distributionItemMap = {}
  })

  it('watch currentPage triggers updatePaginatedData and refreshes slice', async () => {
    const size = distributionObj.distributionListingParams.size
    const map = {}
    for (let i = 0; i < 8; i++) {
      map[`SKU${i}`] = { itemName: `Item ${i}` }
    }
    distributionObj.distributionData.distributionItemMap = map
    const cmp = shallowMount(DistributionTable, {
      propsData: { pageName: 'flow1', isNeedCorrection: false, currentPage: 1 },
      mocks: { $t: vi.fn() }
    })
    expect(cmp.vm.startIndex).toBe(0)
    await cmp.setProps({ currentPage: 2 })
    expect(cmp.vm.startIndex).toBe(size)
    const end = Math.min(8, size * 2)
    const expectedSecondPage = Array.from({ length: end - size }, (_, idx) => `Item ${size + idx}`)
    expect(cmp.vm.distributionDetails.map(i => i.itemName)).toEqual(expectedSecondPage)
    distributionObj.distributionData.distributionItemMap = {}
  })

  it('updatePaginatedData uses non-multiplied index when pageName is edit', () => {
    // prepare 5 items
    const map = {}
    for (let i = 0; i < 5; i++) {
      map[`SKU${i}`] = { itemName: `Item ${i}` }
    }
    distributionObj.distributionData.distributionItemMap = map
    const cmp = shallowMount(DistributionTable, {
      propsData: { pageName: 'edit', isNeedCorrection: false, currentPage: 2 },
      mocks: { $t: vi.fn() }
    })
    // In edit page, startIndex should equal (currentPage - 1)
    expect(cmp.vm.startIndex).toBe(1)
    expect(cmp.vm.distributionDetails.map(i => i.itemName)).toEqual(['Item 1', 'Item 2', 'Item 3', 'Item 4'])
    // cleanup
    distributionObj.distributionData.distributionItemMap = {}
  })

  it('toggleUomPopup uses rowIndex directly when pageName is edit', () => {
    distributionObj.distributionData.distributionItemMap = {
      SKU111: { dimensionsAndUOMRequest: [{ unit: 'EA' }] },
      SKU222: { dimensionsAndUOMRequest: [{ unit: 'BOX' }] }
    }
    const cmp = shallowMount(DistributionTable, {
      propsData: { pageName: 'edit', isNeedCorrection: false, currentPage: 2 },
      mocks: { $t: vi.fn() }
    })
    cmp.vm.distributionItemsMap = distributionObj.distributionData.distributionItemMap
    const rowIndex = 1
    const rowData = { dimensionsAndUOMRequest: [{ unit: 'BOX' }] }
    cmp.vm.toggleUomPopup(rowData, rowIndex)
    expect(cmp.vm.isUomPopupOpen).toBe(true)
    expect(cmp.vm.uomData).toEqual([{ unit: 'BOX' }])
    // For pageName 'edit', skuCode should come from direct rowIndex
    expect(cmp.vm.skuCode).toBe('SKU222')
    // cleanup
    distributionObj.distributionData.distributionItemMap = {}
  })
})
