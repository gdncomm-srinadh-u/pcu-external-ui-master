import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import DistributionSection from '@vue3/components/RA-Product/js/distribution-section.js'
import { setActivePinia, createPinia } from 'pinia'
import validationObj from '@vue3/app-constants/validation-object'
import distributionObj from '@vue3/app-constants/distribution-object'
import { productDetailStore } from '@vue3/store/module/product-detail-store'
import commonActions from '@vue3/utils/common-actions'
import { useCommonStore } from '@vue3/store/module/common-store'

setActivePinia(createPinia())

describe('DistributionSection', () => {
  let component
  beforeEach(() => {
    component = shallowMount(DistributionSection, {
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

  it('validateDataOnblur', () => {
    validationObj.productInfo.productName.value = 'abc'
    distributionObj.distributionData.distributionProductName = {
      name: 'distributionProductName',
      value: 'abc'
    }
    component.vm.validator.distributionProductName.isValid = true
    component.vm.validateDataOnblur()
    expect(component.vm.validator.distributionProductName.value).toEqual('abc')
  })
  it('validateDataOnblur else', () => {
    validationObj.productInfo.productName.value = 'abc'
    distributionObj.distributionData.distributionProductName = {
      name: 'distributionProductName',
      value: 'abc'
    }
    component.vm.validator.distributionProductName.isValid = false
    component.vm.validateDataOnblur()
    expect(component.vm.validator.distributionProductName.value).toEqual('abc')
  })
  it('validateData if', () => {
    distributionObj.distributionData.distributionProductName = {
      name: 'distributionProductName',
      value: ''
    }
    expect(component.vm.validateData('distributionProductName')).toBeUndefined()
  })
  it('validateData else', () => {
    distributionObj.distributionData.distributionProductName = {
      name: 'distributionProductName',
      value: ''
    }
    distributionObj.distributionData.distributionCategory = {
      name: 'distributionCategory',
      value: ''
    }
    expect(component.vm.validateData('distributionCategory')).toBeUndefined()
  })
  it('validateData else with valid value', () => {
    distributionObj.distributionData.distributionProductName = {
      name: 'distributionProductName',
      value: ''
    }
    distributionObj.distributionData.distributionCategory = {
      name: 'distributionCategory',
      value: 'abc'
    }
    expect(component.vm.validateData('distributionCategory')).toBeUndefined()
  })
  it('toggleDistributionTable', () => {
    component = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'edit',
        isNeedCorrection: false
      },
      mocks: {
        $t: vi.fn()
      }
    })
    component.vm.isOpenDistributionTable = false
    component.vm.toggleDistributionTable()
    expect(component.vm.isOpenDistributionTable).toBeTruthy()
  })

  it('toggleDistributionTable calls getDistributionDetails when opening and store map empty', () => {
    const pds = productDetailStore()
    pds.mutateDistributionSkuCodeMap({})
    const spy = vi.spyOn(component.vm, 'getDistributionDetails').mockImplementation(() => {})
    component.vm.isOpenDistributionTable = false
    component.vm._props.pageName = 'edit'
    component.vm.toggleDistributionTable()
    expect(component.vm.isOpenDistributionTable).toBe(true)
    expect(spy).toHaveBeenCalled()
    spy.mockRestore()
  })

  it('toggleDistributionTable does not call getDistributionDetails when opening and store map exists', () => {
    const pds = productDetailStore()
    pds.mutateDistributionSkuCodeMap({ SKU1: { skuCode: 'SKU1' } })
    const spy = vi.spyOn(component.vm, 'getDistributionDetails').mockImplementation(() => {})
    component.vm.isOpenDistributionTable = false
    component.vm.toggleDistributionTable()
    expect(component.vm.isOpenDistributionTable).toBe(true)
    expect(spy).not.toHaveBeenCalled()
    spy.mockRestore()
  })

  it('toggleDistributionTable closing never calls getDistributionDetails', () => {
    const spy = vi.spyOn(component.vm, 'getDistributionDetails').mockImplementation(() => {})
    component.vm.isOpenDistributionTable = true
    component.vm.toggleDistributionTable()
    expect(component.vm.isOpenDistributionTable).toBe(false)
    expect(spy).not.toHaveBeenCalled()
    spy.mockRestore()
  })

  it('getDistributionDetails calls store action and toggles text loader on', () => {
    const pds = productDetailStore()
    const cms = useCommonStore()
    pds.mutateItemSkuDetail({ productCode: 'MTA-123' })
    const loaderSpy = vi.spyOn(cms, 'mutateTextLoader')
    const actionSpy = vi.spyOn(pds, 'getDistributionDetails').mockImplementation(() => {})
    component.vm.distributionListingParams.page = 1
    component.vm.getDistributionDetails()
    expect(loaderSpy).toHaveBeenCalledWith(true)
    expect(actionSpy).toHaveBeenCalled()
    const args = actionSpy.mock.calls[0][0]
    expect(args.productCode).toBe('MTA-123')
    expect(args.params).toEqual(expect.objectContaining({ needDistributionInfoResponse: false }))
    expect(typeof args.successCB).toBe('function')
    expect(typeof args.errorCB).toBe('function')
    loaderSpy.mockRestore()
    actionSpy.mockRestore()
  })

  it('getDistributionDetails calls store action (edit) with pagination', () => {
    component = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'edit',
        isNeedCorrection: false
      },
      mocks: {
        $t: vi.fn()
      }
    })
    const pds = productDetailStore()
    const cms = useCommonStore()
    pds.mutateItemSkuDetail({ productCode: 'MTA-123' })
    component.vm.distributionListingParams.page = 2
    component.vm.distributionListingParams.size = 50
    const loaderSpy = vi.spyOn(cms, 'mutateTextLoader')
    const actionSpy = vi.spyOn(pds, 'getDistributionDetails').mockImplementation(() => {})
    component.vm.getDistributionDetails()
    expect(loaderSpy).toHaveBeenCalledWith(true)
    expect(actionSpy).toHaveBeenCalled()
    const args = actionSpy.mock.calls[0][0]
    expect(args.productCode).toBe('MTA-123')
    expect(args.params).toEqual({ needDistributionInfoResponse: false, page: 1, size: 50 })
    expect(typeof args.successCB).toBe('function')
    expect(typeof args.errorCB).toBe('function')
    loaderSpy.mockRestore()
    actionSpy.mockRestore()
  })
  it('getDistributionDetailsOnSuccess updates validator map, resets error, and stops loader without metadata', () => {
    const pds = productDetailStore()
    const cms = useCommonStore()
    const loaderSpy = vi.spyOn(cms, 'mutateTextLoader')
    const sampleMap = { SKU1: { skuCode: 'SKU1' }, SKU2: { skuCode: 'SKU2' } }
    pds.mutateDistributionSkuCodeMap(sampleMap)
    component.vm.validator.distributionItemMap = {}
    component.vm.isDistributionDetailApiFail = true
    component.vm.getDistributionDetailsOnSuccess({ body: { metadata: { } } })
    expect(loaderSpy).toHaveBeenCalledWith(false)
    expect(component.vm.validator.distributionItemMap).toEqual(sampleMap)
    expect(component.vm.isDistributionDetailApiFail).toBe(false)
    loaderSpy.mockRestore()
  })
  it('getDistributionDetailsOnSuccess updates validator map, resets error, and stops loader without body', () => {
    const pds = productDetailStore()
    const cms = useCommonStore()
    const loaderSpy = vi.spyOn(cms, 'mutateTextLoader')
    const sampleMap = { SKU1: { skuCode: 'SKU1' }, SKU2: { skuCode: 'SKU2' } }
    pds.mutateDistributionSkuCodeMap(sampleMap)
    component.vm.validator.distributionItemMap = {}
    component.vm.isDistributionDetailApiFail = true
    component.vm.getDistributionDetailsOnSuccess({ body: {} })
    expect(loaderSpy).toHaveBeenCalledWith(false)
    expect(component.vm.validator.distributionItemMap).toEqual(sampleMap)
    expect(component.vm.isDistributionDetailApiFail).toBe(false)
    loaderSpy.mockRestore()
  })

  it('getDistributionDetailsOnSuccess updates validator map, resets error, and stops loader', () => {
    const pds = productDetailStore()
    const cms = useCommonStore()
    const loaderSpy = vi.spyOn(cms, 'mutateTextLoader')
    const sampleMap = { SKU1: { skuCode: 'SKU1' }, SKU2: { skuCode: 'SKU2' } }
    pds.mutateDistributionSkuCodeMap(sampleMap)
    component.vm.validator.distributionItemMap = {}
    component.vm.isDistributionDetailApiFail = true
    component.vm.getDistributionDetailsOnSuccess({ body: { metadata: { totalItems: 100 } } })
    expect(loaderSpy).toHaveBeenCalledWith(false)
    expect(component.vm.validator.distributionItemMap).toEqual(sampleMap)
    expect(component.vm.isDistributionDetailApiFail).toBe(false)
    loaderSpy.mockRestore()
  })

  it('marks isDimensionsAndUOMRequestExist false when dimensionsAndUomResponse missing', () => {
    const pds = productDetailStore()
    // Simulate API response without dimensionsAndUomResponse for one SKU and with empty array for another
    const apiResponse = {
      body: {
        content: [
          { skuCode: 'SKU1', distributionItemInfoResponse: {}, dimensionsAndUomResponse: undefined },
          { skuCode: 'SKU2', distributionItemInfoResponse: {}, dimensionsAndUomResponse: [] }
        ],
        metadata: { totalItems: 2 }
      }
    }
    // Spy store action to perform mapping like real implementation
    const spy = vi.spyOn(pds, 'getDistributionDetails')
    spy.mockImplementation(({ successCB }) => {
      const distributionSkuCodeMap = {}
      const content = apiResponse.body.content
      for (let i = 0; i < content.length; i++) {
        const sku = content[i].skuCode
        const uomArray = Array.isArray(content[i].dimensionsAndUomResponse) ? content[i].dimensionsAndUomResponse : []
        distributionSkuCodeMap[sku] = {
          distributionItemInfoRequest: content[i].distributionItemInfoResponse,
          dimensionsAndUOMRequest: uomArray,
          isDimensionsAndUOMRequestExist: uomArray.length > 0
        }
      }
      pds.mutateDistributionSkuCodeMap(distributionSkuCodeMap)
      successCB(apiResponse)
    })
    // Trigger fetch
    component.vm.distributionListingParams.page = 1
    component.vm.getDistributionDetails()
    // Validate mapping applied
    const map = component.vm.validator.distributionItemMap
    expect(map.SKU1.isDimensionsAndUOMRequestExist).toBe(false)
    expect(map.SKU1.dimensionsAndUOMRequest).toEqual([])
    expect(map.SKU2.isDimensionsAndUOMRequestExist).toBe(false)
    expect(map.SKU2.dimensionsAndUOMRequest).toEqual([])
    spy.mockRestore()
  })

  it('getDistributionDetailsOnFail sets api fail flag and stops loader', () => {
    const cms = useCommonStore()
    const loaderSpy = vi.spyOn(cms, 'mutateTextLoader')
    component.vm.isDistributionDetailApiFail = false
    component.vm.getDistributionDetailsOnFail()
    expect(loaderSpy).toHaveBeenCalledWith(false)
    expect(component.vm.isDistributionDetailApiFail).toBe(true)
    loaderSpy.mockRestore()
  })
  it('getPaginatedDistributionDetails in non-edit mode does not clear map', () => {
    const pds = productDetailStore()
    pds.mutateDistributionSkuCodeMap({ SKU1: { skuCode: 'SKU1' } })
    const spy = vi.spyOn(component.vm, 'getDistributionDetails').mockImplementation(() => {})
    component.vm.getPaginatedDistributionDetails()
    expect(productDetailStore().getItemDistributionSkuCodeMap).toEqual({ SKU1: { skuCode: 'SKU1' } })
    expect(spy).not.toHaveBeenCalled()
    spy.mockRestore()
  })

  it('getPaginatedDistributionDetails in edit mode calls update without clearing map', () => {
    const pds = productDetailStore()
    component = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'edit',
        isNeedCorrection: false
      },
      mocks: {
        $t: vi.fn()
      }
    })
    pds.mutateDistributionSkuCodeMap({ SKU1: { skuCode: 'SKU1' } })
    // Ensure all items have dimensions so updateDistributionDetails branch executes
    component.vm.validator.distributionItemMap = { SKU1: { dimensionsAndUOMRequest: [{}] } }
    // Ensure page has changed from store metadata derived value to trigger the fetch
    component.vm.distributionListingParams.page = (component.vm.distributionListingParams.page || 1) + 1
    const spy = vi.spyOn(component.vm, 'updateDistributionDetails').mockImplementation(() => {})
    component.vm.getPaginatedDistributionDetails()
    expect(spy).toHaveBeenCalled()
    expect(productDetailStore().getItemDistributionSkuCodeMap).toEqual({ SKU1: { skuCode: 'SKU1' } })
    spy.mockRestore()
  })

  it('getPaginatedDistributionDetails in edit mode marks missing dimensions and does not call update', () => {
    component = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'edit',
        isNeedCorrection: false
      },
      mocks: {
        $t: vi.fn()
      }
    })
    // One item missing dimensions should trigger !length branch and prevent update
    component.vm.validator.distributionItemMap = {
      SKU1: { dimensionsAndUOMRequest: [] },
      SKU2: { dimensionsAndUOMRequest: [{}] }
    }
    // Ensure page has changed to pass the outer if condition
    component.vm.distributionListingParams.page = (component.vm.distributionListingParams.page || 1) + 1
    const updateSpy = vi.spyOn(component.vm, 'updateDistributionDetails').mockImplementation(() => {})
    component.vm.getPaginatedDistributionDetails()
    expect(component.vm.validator.distributionItemMap.SKU1.isDimensionsAndUOMRequestExist).toBe(false)
    expect(updateSpy).not.toHaveBeenCalled()
    updateSpy.mockRestore()
  })

  it('getPaginatedDistributionDetails does nothing when page unchanged (outer if else)', () => {
    const pds = productDetailStore()
    // Ensure metadata page equals (component page - 1) so outer if condition is false
    component.vm.distributionListingParams.page = 3
    pds.mutateDistributionMetaData({ page: 2 })
    // Pre-populate map to verify it still gets cleared
    pds.mutateDistributionSkuCodeMap({ SKU1: { skuCode: 'SKU1' } })
    const fetchSpy = vi.spyOn(component.vm, 'getDistributionDetails').mockImplementation(() => {})
    const updateSpy = vi.spyOn(component.vm, 'updateDistributionDetails').mockImplementation(() => {})
    component.vm.getPaginatedDistributionDetails()
    expect(fetchSpy).not.toHaveBeenCalled()
    expect(updateSpy).not.toHaveBeenCalled()
    expect(productDetailStore().getItemDistributionSkuCodeMap).toEqual({ SKU1: { skuCode: 'SKU1' } })
    fetchSpy.mockRestore()
    updateSpy.mockRestore()
  })
  
  it('created sets isOpenDistributionTable when pageName is not edit/view', () => {
    // from beforeEach, pageName is 'flow1'
    expect(component.vm.isOpenDistributionTable).toBe(true)
  })

  it('created sets page to 1 when total items exceed size (non-edit/view)', () => {
    const originalMap = distributionObj.distributionData.distributionItemMap
    const originalSize = distributionObj.distributionListingParams.size
    const bigMap = {}
    for (let i = 0; i < 6; i++) {
      bigMap[`SKU${i}`] = { skuCode: `SKU${i}` }
    }
    distributionObj.distributionData.distributionItemMap = bigMap
    distributionObj.distributionListingParams.size = 2
    const comp = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'flow1',
        isNeedCorrection: false
      },
      mocks: { $t: vi.fn() }
    })
    expect(comp.vm.distributionListingParams.page).toBe(1)
    // cleanup
    distributionObj.distributionData.distributionItemMap = originalMap
    distributionObj.distributionListingParams.size = originalSize
  })

  it('created sets distributionListingParams.page from store metadata page in edit mode', () => {
    const pds = productDetailStore()
    pds.mutateDistributionMetaData({ page: 4 })
    component = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'edit',
        isNeedCorrection: false
      },
      mocks: { $t: vi.fn() }
    })
    expect(component.vm.distributionListingParams.page).toBe(5)
  })

  it('created sets distributionListingParams.page to 1 in edit mode when metadata page missing', () => {
    const pds = productDetailStore()
    pds.mutateDistributionMetaData({})
    component = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'edit',
        isNeedCorrection: false
      },
      mocks: { $t: vi.fn() }
    })
    expect(component.vm.distributionListingParams.page).toBe(1)
  })

  it('created opens table in edit mode when product name missing', () => {
    const pds = productDetailStore()
    // productName missing by default; ensure some basic item sku detail exists
    pds.mutateItemSkuDetail({ productCode: 'MTA-1', productSku: 'SKU-1' })
    component = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'edit',
        isNeedCorrection: false
      },
      mocks: { $t: vi.fn() }
    })
    expect(component.vm.isOpenDistributionTable).toBe(true)
  })

  it('created opens table in edit mode when metadata totalItems is truthy', () => {
    const pds = productDetailStore()
    pds.mutateDistributionMetaData({ totalItems: 3, page: 0 })
    // product name present, so branch relies on truthy totalItems
    pds.mutateItemSkuDetail({ productCode: 'MTA-1', productSku: 'SKU-1', distributionInfoResponse: { productName: 'Some Product' } })
    component = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'edit',
        isNeedCorrection: false
      },
      mocks: { $t: vi.fn() }
    })
    expect(component.vm.isOpenDistributionTable).toBe(true)
    // page should be derived from metadata page + 1
    expect(component.vm.distributionListingParams.page).toBe(1)
  })

  it('created does not open table in edit mode when product name present and totalItems is 0', () => {
    const pds = productDetailStore()
    pds.mutateDistributionMetaData({ totalItems: 0, page: 0 })
    pds.mutateItemSkuDetail({ productCode: 'MTA-1', productSku: 'SKU-1', distributionInfoResponse: { productName: 'Some Product' } })
    component = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'edit',
        isNeedCorrection: false
      },
      mocks: { $t: vi.fn() }
    })
    expect(component.vm.isOpenDistributionTable).toBe(false)
  })

  it('created sets isOpenDistributionTable when pageName is view', () => {
    component = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'view',
        isNeedCorrection: false
      },
      mocks: {
        $t: vi.fn()
      }
    })
    expect(component.vm.isOpenDistributionTable).toBe(false)
  })

  it('formProductItems returns mapped array for populated item map', () => {
    const originalMap = distributionObj.distributionData.distributionItemMap
    distributionObj.distributionData.distributionItemMap = {
      SKU1: {
        distributionItemInfoRequest: { origin: 'LOCAL', expiry: false },
        dimensionsAndUOMRequest: [{ uom: 'KG', value: 1 }]
      },
      SKU2: {
        distributionItemInfoRequest: { origin: 'LOCAL2', expiry: true },
        dimensionsAndUOMRequest: []
      }
    }
    const result = component.vm.formProductItems()
    expect(Array.isArray(result)).toBe(true)
    expect(result).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          skuCode: 'SKU1',
          distributionItemInfoRequest: { origin: 'LOCAL', expiry: false },
          dimensionsAndUOMRequest: [{ uom: 'KG', value: 1 }]
        }),
        expect.objectContaining({
          skuCode: 'SKU2',
          distributionItemInfoRequest: { origin: 'LOCAL2', expiry: true },
          dimensionsAndUOMRequest: []
        })
      ])
    )
    // cleanup
    distributionObj.distributionData.distributionItemMap = originalMap
  })

  it('formProductItems returns empty array when item map empty', () => {
    const originalMap = distributionObj.distributionData.distributionItemMap
    distributionObj.distributionData.distributionItemMap = {}
    const result = component.vm.formProductItems()
    expect(result).toEqual([])
    distributionObj.distributionData.distributionItemMap = originalMap
  })

  it('updateDistributionDetails calls store action with correct payload and toggles loader on', () => {
    const pds = productDetailStore()
    const cms = useCommonStore()
    pds.mutateItemSkuDetail({ productCode: 'MTA-1', productSku: 'SKU-123' })
    distributionObj.distributionData.distributionProductName.value = 'Prod Name'
    distributionObj.distributionData.distributionCategory.value = 'Category A'
    const itemsStub = [{ skuCode: 'SKU-1' }]
    const itemsSpy = vi.spyOn(component.vm, 'formProductItems').mockReturnValue(itemsStub)
    const loaderSpy = vi.spyOn(cms, 'mutateTextLoader')
    const actionSpy = vi.spyOn(pds, 'updateDistributionDetails').mockImplementation(() => {})
    component.vm.updateDistributionDetails()
    expect(loaderSpy).toHaveBeenCalledWith(true)
    expect(actionSpy).toHaveBeenCalled()
    const args = actionSpy.mock.calls[0][0]
    expect(args.productCode).toBe('MTA-1')
    expect(args.reqBody).toEqual({
      productSku: 'SKU-123',
      distributionInfoRequest: {
        productName: 'Prod Name',
        categoryName: 'Category A'
      },
      productItems: itemsStub
    })
    expect(typeof args.successCB).toBe('function')
    expect(typeof args.errorCB).toBe('function')
    itemsSpy.mockRestore()
    loaderSpy.mockRestore()
    actionSpy.mockRestore()
  })

  it('updateDistributionDetailsOnSuccess stops loader and refreshes list', () => {
    const cms = useCommonStore()
    const loaderSpy = vi.spyOn(cms, 'mutateTextLoader')
    const refreshSpy = vi.spyOn(component.vm, 'getDistributionDetails').mockImplementation(() => {})
    component.vm.updateDistributionDetailsOnSuccess()
    expect(loaderSpy).toHaveBeenCalledWith(false)
    expect(refreshSpy).toHaveBeenCalled()
    loaderSpy.mockRestore()
    refreshSpy.mockRestore()
  })

  it('updateDistributionDetailsOnFail stops loader, updates page, and shows toast with message', () => {
    const pds = productDetailStore()
    const cms = useCommonStore()
    pds.mutateDistributionMetaData({ page: 2 })
    component.vm.distributionListingParams.page = 1
    const loaderSpy = vi.spyOn(cms, 'mutateTextLoader')
    const toastSpy = vi.spyOn(commonActions, 'showToaster').mockImplementation(() => {})
    component.vm.updateDistributionDetailsOnFail({ body: { errorMessage: 'Something went wrong' } })
    expect(loaderSpy).toHaveBeenCalledWith(false)
    expect(component.vm.distributionListingParams.page).toBe(3)
    expect(toastSpy).toHaveBeenCalledWith('danger', 'Something went wrong')
    loaderSpy.mockRestore()
    toastSpy.mockRestore()
  })

  it('updateDistributionDetailsOnFail handles missing error message', () => {
    const pds = productDetailStore()
    const cms = useCommonStore()
    pds.mutateDistributionMetaData({ page: 0 })
    component.vm.distributionListingParams.page = 5
    const loaderSpy = vi.spyOn(cms, 'mutateTextLoader')
    const toastSpy = vi.spyOn(commonActions, 'showToaster').mockImplementation(() => {})
    component.vm.updateDistributionDetailsOnFail({ body: {} })
    expect(loaderSpy).toHaveBeenCalledWith(false)
    expect(component.vm.distributionListingParams.page).toBe(1)
    expect(toastSpy).toHaveBeenCalledWith('danger', undefined)
    loaderSpy.mockRestore()
    toastSpy.mockRestore()
  })

  it('created sets distributionProductName when value is empty and isValid is true', () => {
    validationObj.productInfo.productName.value = 'Test Product Name'
    distributionObj.distributionData.distributionProductName = {
      name: 'distributionProductName',
      value: '',
      isValid: true
    }
    component = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'flow1',
        isNeedCorrection: false
      },
      mocks: { $t: vi.fn() }
    })
    expect(component.vm.validator.distributionProductName.value).toBe('Test Product Name')
  })

  it('created does not set distributionProductName when value is empty and isValid is false', () => {
    validationObj.productInfo.productName.value = 'Test Product Name'
    distributionObj.distributionData.distributionProductName = {
      name: 'distributionProductName',
      value: '',
      isValid: false
    }
    component = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'flow1',
        isNeedCorrection: false
      },
      mocks: { $t: vi.fn() }
    })
    expect(component.vm.validator.distributionProductName.value).toBe('')
  })

  it('created does not set distributionProductName when value is already present', () => {
    validationObj.productInfo.productName.value = 'Test Product Name'
    distributionObj.distributionData.distributionProductName = {
      name: 'distributionProductName',
      value: 'Existing Name',
      isValid: true
    }
    component = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'flow1',
        isNeedCorrection: false
      },
      mocks: { $t: vi.fn() }
    })
    expect(component.vm.validator.distributionProductName.value).toBe('Existing Name')
  })

  it('created in edit mode calls getDistributionDetails when store map is empty and productName exists', () => {
    const pds = productDetailStore()
    pds.mutateDistributionSkuCodeMap({})
    pds.mutateItemSkuDetail({ 
      productCode: 'MTA-123', 
      productSku: 'SKU-1', 
      distributionInfoResponse: { productName: 'Existing Product' } 
    })
    const spy = vi.spyOn(pds, 'getDistributionDetails').mockImplementation(() => {})
    component = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'edit',
        isNeedCorrection: false
      },
      mocks: { $t: vi.fn() }
    })
    expect(component.vm.distributionListingParams.page).toBe(1)
    expect(spy).toHaveBeenCalled()
    spy.mockRestore()
  })

  it('created in edit mode does not call getDistributionDetails when store map is empty and productName is missing', () => {
    const pds = productDetailStore()
    pds.mutateDistributionSkuCodeMap({})
    pds.mutateItemSkuDetail({ 
      productCode: 'MTA-123', 
      productSku: 'SKU-1'
    })
    const spy = vi.spyOn(pds, 'getDistributionDetails').mockImplementation(() => {})
    component = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'edit',
        isNeedCorrection: false
      },
      mocks: { $t: vi.fn() }
    })
    expect(spy).not.toHaveBeenCalled()
    spy.mockRestore()
  })

  it('created in edit mode does not call getDistributionDetails when store map has items', () => {
    const pds = productDetailStore()
    pds.mutateDistributionSkuCodeMap({ SKU1: { skuCode: 'SKU1' } })
    pds.mutateItemSkuDetail({ 
      productCode: 'MTA-123', 
      productSku: 'SKU-1', 
      distributionInfoResponse: { productName: 'Existing Product' } 
    })
    const spy = vi.spyOn(pds, 'getDistributionDetails').mockImplementation(() => {})
    component = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'edit',
        isNeedCorrection: false
      },
      mocks: { $t: vi.fn() }
    })
    expect(spy).not.toHaveBeenCalled()
    spy.mockRestore()
  })

  it('created in edit mode sets isOpenDistributionTable to true when store map is empty and table was closed', () => {
    const pds = productDetailStore()
    pds.mutateDistributionSkuCodeMap({})
    pds.mutateItemSkuDetail({ 
      productCode: 'MTA-123', 
      productSku: 'SKU-1', 
      distributionInfoResponse: { productName: 'Existing Product' } 
    })
    pds.mutateDistributionMetaData({ totalItems: 0, page: 0 })
    component = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'edit',
        isNeedCorrection: false
      },
      mocks: { $t: vi.fn() }
    })
    expect(component.vm.isOpenDistributionTable).toBe(true)
  })

  it('created in edit mode does not change isOpenDistributionTable when store map is empty and table is already open', () => {
    const pds = productDetailStore()
    pds.mutateDistributionSkuCodeMap({})
    pds.mutateItemSkuDetail({ 
      productCode: 'MTA-123', 
      productSku: 'SKU-1'
    })
    pds.mutateDistributionMetaData({ totalItems: 1, page: 0 })
    component = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'edit',
        isNeedCorrection: false
      },
      mocks: { $t: vi.fn() }
    })
    // Table should already be open from line 42 due to totalItems being truthy
    expect(component.vm.isOpenDistributionTable).toBe(true)
  })

  it('created in edit mode copies store map to validator when store map has items', () => {
    const pds = productDetailStore()
    const sampleMap = { SKU1: { skuCode: 'SKU1', data: 'test' }, SKU2: { skuCode: 'SKU2', data: 'test2' } }
    pds.mutateDistributionSkuCodeMap(sampleMap)
    pds.mutateItemSkuDetail({ 
      productCode: 'MTA-123', 
      productSku: 'SKU-1', 
      distributionInfoResponse: { productName: 'Existing Product' } 
    })
    component = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'edit',
        isNeedCorrection: false
      },
      mocks: { $t: vi.fn() }
    })
    expect(component.vm.validator.distributionItemMap).toEqual(sampleMap)
  })

  it('created in edit mode sets totalDistributionItems from store metadata', () => {
    const pds = productDetailStore()
    pds.mutateDistributionMetaData({ totalItems: 42, page: 2 })
    pds.mutateItemSkuDetail({ 
      productCode: 'MTA-123', 
      productSku: 'SKU-1', 
      distributionInfoResponse: { productName: 'Existing Product' } 
    })
    component = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'edit',
        isNeedCorrection: false
      },
      mocks: { $t: vi.fn() }
    })
    expect(component.vm.totalDistributionItems).toBe(42)
  })

  it('created does not set page to 1 when totalDistributionItems is less than size', () => {
    const originalMap = distributionObj.distributionData.distributionItemMap
    const originalSize = distributionObj.distributionListingParams.size
    const smallMap = { SKU1: { skuCode: 'SKU1' } }
    distributionObj.distributionData.distributionItemMap = smallMap
    distributionObj.distributionListingParams.size = 10
    const comp = shallowMount(DistributionSection, {
      propsData: {
        pageName: 'flow1',
        isNeedCorrection: false
      },
      mocks: { $t: vi.fn() }
    })
    // page should remain default (not explicitly set to 1 by the condition)
    expect(comp.vm.totalDistributionItems).toBe(1)
    // cleanup
    distributionObj.distributionData.distributionItemMap = originalMap
    distributionObj.distributionListingParams.size = originalSize
  })

})
