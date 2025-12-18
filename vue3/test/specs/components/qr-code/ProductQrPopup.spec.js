import {shallowMount} from '@blibli/migration-vue-test-utils'
import ProductQrPopup from '@vue3/components/qr-code/js/product-qr-popup.js'
import promoteStore from '@vue3/api/qr-code-service'
import { useCommonStore } from '@vue3/store/module/common-store'
import { qrCodeStore } from '@vue3/store/module/qrcode-store'
import { createTestingPinia } from '@pinia/testing'
import i18n from '@vue3/i18n'
import { vitest, vi } from 'vitest'


document.cookie = document.cookie = 'Static-Base-Url="https://static-uatb.gdn-app.com"'

describe('product-qr-popup.js', () => {
  let component
  global.open = vitest.fn()
  beforeEach(() => {
    component = shallowMount(ProductQrPopup, {
      mocks: {
        $router: [],
        $t: vitest.fn(),
        $toast: {
          open: vitest.fn()
        }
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
    useCommonStore().mutateFeatureSwitchData({qrSelectionThreshold: 1})

  })

  afterEach(() => {
    component.destroy()
  })

  it('closeProductQr', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    const data = {selectAll: true}
    component.vm.closeProductQr(data, 'PRODUCT')
    expect(spy).toHaveBeenCalledWith('closeProductQr', {selectAll: true}, 'PRODUCT')
  })

  it('closeProductQr BULK', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    const data = {selectAll: true}
    component.vm.isBulkQr = true
    component.vm.closeProductQr(data, 'BULK')
    expect(spy).toHaveBeenCalledWith('closeProductQr', {selectAll: true}, 'BULK')
  })

  it('primaryAction', () => {
    const spy = vi.spyOn(component.vm, 'closeProductQr')
    component.vm.step = 1
    component.vm.primaryAction()
    expect(component.vm.step).toBe(2)
    component.vm.step = 2
    component.vm.primaryAction()
    expect(component.vm.step).toBe(3)
    component.vm.step = 3
    component.vm.isBulkQr = true
    component.vm.primaryAction()
    expect(spy).toHaveBeenCalled()
  })

  it('primaryAction', () => {
    const spy = vi.spyOn(component.vm, 'closeProductQr')
    component.vm.step = 1
    component.vm.primaryAction()
    expect(component.vm.step).toBe(2)
    component.vm.step = 2
    component.vm.primaryAction()
    expect(component.vm.step).toBe(3)
    component.vm.step = 3
    component.vm.primaryAction()
    expect(spy).toHaveBeenCalled()
  })

  it('secondaryAction', () => {
    const spy = vi.spyOn(component.vm, 'closeProductQr')
    component.vm.step = 1
    component.vm.secondaryAction()
    expect(spy).toHaveBeenCalled()
    component.vm.step = 2
    component.vm.secondaryAction()
    expect(component.vm.step).toBe(1)
    component.vm.step = 3
    component.vm.secondaryAction()
    expect(component.vm.step).toBe(2)
  })

  it('selectedProductQROption', () => {
    component.vm.selectedProductQROption(true)
    expect(component.vm.isBulkQr).toBe(true)
  })

  it('getProductLevelData', () => {
    const params = {page: 0, size: 10}
    const request = {}
    promoteStore.getProductQrL3Listing = vi.fn((params, payload, successCB, errorCB, vm) =>
      successCB({body: {
        'success': false,
        'metadata': {
          totalItems: 0
        }
      }})
    )
    qrCodeStore().getProductQrL3Listing({
      params,
      request,
      successCB: vi.fn(),
      errorCB: vi.fn(),
      successCB: vi.fn(),
      errorCB: vi.fn(),
      vm: component.vm
    })
    expect(component.vm.getProductLevelData(0)).toBeUndefined()
  })
  it('getProductLevelData', () => {
    const params = {page: 0, size: 10}
    const request = {}
    promoteStore.getProductQrL3Listing = vi.fn((params, payload, successHandler, errorHandler) =>
      errorHandler({body: {
        'success': false,
        'metadata': {
          totalItems: 0
        }
      }})
    )
    qrCodeStore().getProductQrL3Listing({
      params,
      request,
      successCB: vi.fn(),
      errorCB: vi.fn(),
      successCB: vi.fn(),
      errorCB: vi.fn(),
      vm: component.vm
    })
    component.vm.currentPage = 1
    expect(component.vm.getProductLevelData(0)).toBeUndefined()
  })
  it('getVariantData', () => {
    component.vm.productTableData = {
      content: [{itemSku: 'abc'}]
    }
    component.vm.selectedProductQrType = 'VARIANT'
    const params = { productSku: 'TEB-1' }
    promoteStore.getProductQrL4Listing = vi.fn((params, successHandler, errorHandler) =>
      errorHandler({body: {
        'success': false,
        'metadata': {
          totalItems: 0
        }
      }})
    )
    qrCodeStore().getProductQrL4Listing( {
      params,
      successCB: vi.fn(),
      successCB: vi.fn(),
      vm: component.vm
    })
    
    expect(component.vm.getVariantData({productSku: 'TEB-1', index: 0})).toBeUndefined()
  })
  it('getVariantData', () => {
    component.vm.productTableData = {
      content: [{itemSku: 'abc'}]
    }
    component.vm.selectedProductQrType = 'VARIANT'
    const params = { productSku: 'TEB-1' }
    promoteStore.getProductQrL4Listing = vi.fn((params, successHandler, errorHandler) =>
      successHandler({body: {
        'success': false,
        'metadata': {
          totalItems: 0
        }
      }})
    )
    qrCodeStore().getProductQrL4Listing({
      params,
      successCB: vi.fn(),
      successCB: vi.fn(),
      vm: component.vm
    })
    expect(component.vm.getVariantData({productSku: 'TEB-1', index: 0})).toBeUndefined()
  })
  it('getVariantData', () => {
    component.vm.productTableData = {
      content: [{itemSku: 'abc'}]
    }
    component.vm.selectedProductQrType = 'PICKUPPOINT'
    const params = { productSku: 'TEB-1' }
    promoteStore.getProductQrL5Listing = vi.fn((params, successHandler, errorHandler) =>
      successHandler({body: {
        'success': false,
        'metadata': {
          totalItems: 0
        }
      }})
    )
    qrCodeStore().getProductQrL4Listing({
      params,
      successCB: vi.fn(),
      successCB: vi.fn(),
      vm: component.vm
    })
    expect(component.vm.getVariantData({productSku: 'TEB-1', index: 0})).toBeUndefined()
  })
  it('getVariantData', () => {
    component.vm.productTableData = {
      content: [{itemSku: 'abc'}]
    }
    component.vm.selectedProductQrType = 'PICKUPPOINT'
    const params = { productSku: 'TEB-1' }
    promoteStore.getProductQrL5Listing = vi.fn((params, successHandler, errorHandler) =>
      errorHandler({body: {
        'success': false,
        'metadata': {
          totalItems: 0
        }
      }})
    )
    qrCodeStore().getProductQrL5Listing( {
      params,
      successCB: vi.fn(),
      successCB: vi.fn(),
      vm: component.vm
    })
    expect(component.vm.getVariantData({productSku: 'TEB-1', index: 0})).toBeUndefined()
  })
  it('getVariantData', () => {
    let businessPartnerDetail = {
      company: {
        cncActivated: true
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartnerDetail)
    component.vm.productTableData = {
      content: [{itemSku: 'abc'}]
    }
    component.vm.selectedProductQrType = 'PICKUPPOINT'
    const params = { productSku: 'TEB-1' }
    promoteStore.getProductQrL5Listing = vi.fn((params, successHandler, errorHandler) =>
      errorHandler({body: {
        'success': false,
        'metadata': {
          totalItems: 0
        }
      }})
    )
    qrCodeStore().getProductQrL5Listing( {
      params,
      successCB: vi.fn(),
      successCB: vi.fn(),
      vm: component.vm
    })
    expect(component.vm.getVariantData({productSku: 'TEB-1', index: 0})).toBeUndefined()
  })
  it('getVariantData', () => {
    component.vm.productTableData = {
      content: [{itemSku: 'abc', itemData: [{itemSku: 'abc'}]}]
    }
    expect(component.vm.getVariantData({productSku: 'TEB-1', index: 0})).toBeUndefined()
  })

  it('setL3Request', () => {
    expect(component.vm.setL3Request({selectedProductQrOption: 'VARIANT'}, 'selectedProductQrOption')).toBeUndefined()
  })
  it('setL3Request', () => {
    expect(component.vm.setL3Request({cncActivated: {value: 'C&C'}}, 'cncActivated')).toBeUndefined()
  })
  it('setL3Request', () => {
    expect(component.vm.setL3Request({categoryCodes: ['cc1']}, 'categoryCodes')).toBeUndefined()
  })
  it('setL3Request', () => {
    expect(component.vm.setL3Request({categoryCodes: ['all']}, 'categoryCodes')).toBeUndefined()
  })
  it('setL3Request', () => {
    expect(component.vm.setL3Request({page: 0}, 'page')).toBeUndefined()
  })
  it('setL3Request', () => {
    component.vm.selectedProductQrType = 'PICKUPPOINT'
    expect(component.vm.setL3Request({page: 0}, 'page')).toBeUndefined()
  })
  it('setL3Request', () => {
    component.vm.selectedProductQrType = 'VARIANT'
    expect(component.vm.setL3Request({page: 0}, 'page')).toBeUndefined()
  })
  it('setL3Request', () => {
    expect(component.vm.setL3Request({abc: ['cc1']}, 'abc')).toBeUndefined()
  })
  it('setL3Request searchKeyword', () => {
    expect(component.vm.setL3Request({searchKey: 'test'}, 'searchKey')).toBeUndefined()
  })
  it('setL3Request', () => {
    expect(component.vm.setL3Request({pickupPointCodes: ['PP-10001']}, 'pickupPointCodes')).toBeUndefined()
  })
  it('setL3Request', () => {
    component.vm.isBulkQr = true
    expect(component.vm.setL3Request({selectedProductQrOption: 'VARIANT'}, 'selectedProductQrOption')).toBeUndefined()
  })
  it('uploadedFile', () => {
    component.vm.uploadedFile('test_file.xlsx')
    expect(component.vm.uploadFile).toEqual('test_file.xlsx')
  })

  it('selectTemplate', () => {
    const templateObj = {
      selectedDisplayMode: true,
      selectedPerPage: 1,
      selectedSize: 'A1'
    }
    component.vm.selectTemplate(templateObj)
    expect(component.vm.templateInfoObj.isDarkTheme).toBe(true)
  })
  it('selectAllVariantItems', () => {
    component.vm.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        itemData: {
          'ABC-1234-0001-0001': {
            itemSku: 'ABC-1234-0001-0001'
          }
        }
      }
    }
    const items = [{
      productSku: 'ABC-1234-0001',
      itemSku: 'ABC-1234-0001-0001'
    }]
    component.vm.selectAllVariantItems(items)
    expect(component.vm.selectedProducts).toEqual({})
  })
  it('selectAllVariantItems', () => {
    component.vm.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        itemData: {
          'ABC-1234-0001-0001': {
            itemSku: 'ABC-1234-0001-0001'
          }
        }
      }
    }
    const items = [{
      productSku: 'ABC-1234-0001',
      itemSku: 'ABC-1234-0001-0002'
    }]
    component.vm.selectAllVariantItems(items)
    expect(component.vm.selectedProducts).toEqual({'ABC-1234-0001': {
      productSku: 'ABC-1234-0001',
      totalItemsCount: 1,
      itemData: {
        'ABC-1234-0001-0001': {
          itemSku: 'ABC-1234-0001-0001'
        },
        'ABC-1234-0001-0002': {
          itemSku: 'ABC-1234-0001-0002',
          productSku: 'ABC-1234-0001'
        }
      }
    }})
  })

  it('selectItem', () => {
    component.vm.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        itemData: {
          'ABC-1234-0001-0001': {
            itemSku: 'ABC-1234-0001-0001'
          }
        }
      }
    }
    const item = {
      productSku: 'ABC-1234-0001',
      itemSku: 'ABC-1234-0001-0001'
    }
    component.vm.selectItem(item)
    expect(component.vm.selectedProducts).toEqual({})
  })

  it('selectItem', () => {
    component.vm.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        itemData: {
          'ABC-1234-0001-0001_PP-0001': {
            productSku: 'ABC-1234-0001',
            itemSku: 'ABC-1234-0001-0001',
            ppCode: 'PP-0001',
            ppCodeName: 'PP-0001'
          },
          'ABC-1234-0001-0001_PP-0002': {
            productSku: 'ABC-1234-0001',
            itemSku: 'ABC-1234-0001-0001',
            ppCode: 'PP-0001',
            ppCodeName: 'PP-0001'
          }
        }
      }
    }
    const item = {
      productSku: 'ABC-1234-0001',
      itemSku: 'ABC-1234-0001-0001',
      ppCode: 'PP-0002',
      ppCodeName: 'PP-0002'
    }
    component.vm.selectedProductQrType = 'PICKUPPOINT'
    component.vm.selectItem(item)
    expect(component.vm.selectedProducts).toEqual({
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        itemData: {
          'ABC-1234-0001-0001_PP-0001': {
            productSku: 'ABC-1234-0001',
            itemSku: 'ABC-1234-0001-0001',
            ppCode: 'PP-0001',
            ppCodeName: 'PP-0001'
          }
        }
      }
    })
  })

  it('selectItem', () => {
    component.vm.selectedProducts = {}
    const item = {
      productSku: 'ABC-1234-0001',
      itemSku: 'ABC-1234-0001-0001',
      ppCode: 'PP-0001',
      ppCodeName: 'PP-0001'
    }
    component.vm.selectedProductQrType = 'PICKUPPOINT'
    component.vm.selectItem(item)
    expect(component.vm.selectedProducts).toEqual({
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        itemSku: 'ABC-1234-0001-0001',
        ppCode: 'PP-0001',
        ppCodeName: 'PP-0001',
        itemData: {
          'ABC-1234-0001-0001_PP-0001': {
            productSku: 'ABC-1234-0001',
            itemSku: 'ABC-1234-0001-0001',
            ppCode: 'PP-0001',
            ppCodeName: 'PP-0001',
            itemData: {}
          }
        }
      }
    })
  })

  it('selectProduct', () => {
    component.vm.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001'
      }
    }
    component.vm.selectProduct({productSku: 'ABC-1234-0001'}, 0)
    expect(component.vm.selectedProducts).toEqual({})
  })

  it('selectProduct', () => {
    component.vm.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001'
      }
    }
    component.vm.selectProduct({productSku: 'ABC-1234-0002'}, 2)
    expect(component.vm.selectedProducts).toEqual({
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001'
      },
      'ABC-1234-0002': {
        productSku: 'ABC-1234-0002',
        totalItemsCount: 2,
        itemData: {}
      }
    })
  })

  it('selectAllProducts VARIANT', () => {
    component.vm.productTableData.content = [{
      productSku: 'ABC-1234-0001'
    }, {
      productSku: 'ABC-1234-0002'
    }]
    component.vm.selectedProducts = {}
    component.vm.selectedProductQrType = 'VARIANT'
    component.vm.selectAllProducts()
    expect(component.vm.selectedProducts).toEqual({
      'ABC-1234-0001': {
        'itemData': {},
        'productSku': 'ABC-1234-0001'
      }
    })
  })

  it('selectAllProducts', () => {
    component.vm.productTableData.content = [{
      productSku: 'ABC-1234-0001'
    }, {
      productSku: 'ABC-1234-0002'
    }]
    component.vm.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        itemData: {}
      },
      'ABC-1234-0002': {
        productSku: 'ABC-1234-0002',
        itemData: {}
      }
    }
    component.vm.selectedProductQrType = 'PRODUCT'
    expect(component.vm.selectAllProducts()).toBeUndefined()
  })

  it('setDataForMultiselectForL4', () => {
    component.vm.productTableData.content = [{
      productSku: 'ABC-1234-0001'
    }, {
      productSku: 'ABC-1234-0002'
    }]
    component.vm.selectedProducts = {
      'ABC-1234-0003': {
        productSku: 'ABC-1234-0001',
        itemData: {}
      },
      'ABC-1234-0004': {
        productSku: 'ABC-1234-0002',
        itemData: {}
      }
    }
    expect(component.vm.setDataForMultiselectForL4()).toBeUndefined()
  })

  it('getVariantDataSuccess', () => {
    const response = {
      body: {
        content: [{
          itemSku: 'ABC-1234-0001-0001',
          productSku: 'ABC-1234-0001'
        }, {
          itemSku: 'ABC-1234-0001-0002',
          productSku: 'ABC-1234-0001'
        }]
      }
    }
    component.vm.selectedProducts = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        itemData: {}
      }
    }
    component.vm.productTableData.content = [{
      productSku: 'ABC-1234-0001',
      itemData: {}
    }, {
      productSku: 'ABC-1234-0002',
      itemData: {}
    }]
    component.vm.getVariantDataSuccess(response, 0)
  })
  it('getCncActivatedForL3Req', () => {
    let businessPartnerDetail = {
      company: {
        cncActivated: true
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartnerDetail)
    component.vm.selectedProductQrType = 'PICKUPPOINT'
    component.vm.cncActivatedFlag = true
    expect(component.vm.getCncActivatedForL3Req()).toBe(true)
  })
  it('getCncActivatedForL3Req', () => {
    component.vm.selectedProductQrType = 'PICKUPPOINT'
    let businessPartnerDetail = {
      company: {
        cncActivated: true
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartnerDetail)
    component.vm.cncActivatedFlag = false
    expect(component.vm.getCncActivatedForL3Req()).toBe(null)
  })
  it('getCncActivatedForL3Req', () => {
    component.vm.selectedProductQrType = 'VARIANT'
    let businessPartnerDetail = {
      company: {
        cncActivated: true
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartnerDetail)
    expect(component.vm.getCncActivatedForL3Req()).toBe(null)
  })
  it('getCncActivatedForL3Req', () => {
    let businessPartnerDetail = {
      company: {
        cncActivated: false
      }
    }
    useCommonStore().mutateBusinessPartner(businessPartnerDetail)
    expect(component.vm.getCncActivatedForL3Req()).toBe(false)
  })
  it('setL3Request', () => {
    component.vm.isBulkQr = true
    expect(component.vm.setL3Request({selectedProductQrOption: 'VARIANT'}, 'selectedProductQrOption')).toBeUndefined()
  })
  it('maxSelectionThresholdReached', () => {
    component.vm.maxSelectionThresholdReached(true)
    expect(component.vm.maxSelectedProductThreshold).toEqual(true)
  })
  it('resetFilters', () => {
    component.vm.resetFilters()
    expect(component.vm.l3Request.searchKey).toBe('')
  })

  it('secondaryAction step3', () => {
    component.vm.step = 3
    component.vm.isBulkQr = true
    component.vm.secondaryAction()
    expect(component.vm.step).toBe(2)
  })

  it('getPaginatedData', () => {
    const spy = vi.spyOn(component.vm, 'setL3Request')
    component.vm.getPaginatedData(1)
    expect(spy).toHaveBeenCalledWith({ page: 0 }, 'page')
  })

  it('getPaginatedData', () => {
    const spy = vi.spyOn(component.vm, 'setL3Request')
    component.vm.getPaginatedData(NaN)
    expect(spy).toHaveBeenCalledWith({ page: 0 }, 'page')
  })

  it('getTotalPages', () => {
    component.vm.productTableData = {
      metadata: {
        totalItems : 22,
        size : 10
      }
    } 
    expect(component.vm.getTotalPages).toBe(3)
  })
})
