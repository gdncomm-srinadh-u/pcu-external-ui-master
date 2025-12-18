import {shallowMount} from '@blibli/migration-vue-test-utils'
import PromoteStoreHome from '@vue3/pages/qrCode/js/qr-code-home.js'
import promoteStore from '@vue3/api/qr-code-service'
import { useCommonStore } from '@vue3/store/module/common-store'
import { qrCodeStore } from '@vue3/store/module/qrcode-store'
import { createTestingPinia } from '@pinia/testing'
import i18n from '@vue3/i18n'
import { vi,vitest } from 'vitest'
import mock from '@vue3/api-mock/qr-code-mock.js'
import externalService from '@vue3/api/external-service'


let productListRes = mock['POST /backend/product-external/api/products/getProductsByMerchantAndCategoryCode']


externalService.getBusinessPartner = vi.fn()


describe('promote-store-home.js', () => {
  let component
  global.open = vi.fn()
  beforeEach(() => {
    component = shallowMount(PromoteStoreHome, {
      mocks: {
        $toast: {
          open: vi.fn()
        },
        i18n,
        $t: vi.fn(),
      },
      global: {
        plugins: [
          createTestingPinia({ stubActions: false })
        ]
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  afterEach(() => {
    component.destroy()
  })

  it('compoenent header', () => {
    expect(typeof PromoteStoreHome.components).toBe('object')
  })

  it('callDownloadQrOrTogglePopUp', () => {
    let businessPartner = {
      company: { cncActivated: true }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    component.vm.getBusinessPartner.company.cncActivated = true
    expect(component.vm.callDownloadQrOrTogglePopUp({allStores: false, templateInfoObj: {isDarkTheme: true}})).toBeUndefined()
  })
  it('callDownloadQrOrTogglePopUp', () => {
    expect(component.vm.callDownloadQrOrTogglePopUp(undefined)).toBeUndefined()
  })
  it('callDownloadQrOrTogglePopUp BULK', () => {
    let businessPartner = {
      company: { cncActivated: true }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    expect(component.vm.callDownloadQrOrTogglePopUp({allStores: false, templateInfoObj: {isDarkTheme: true}, file: {name: 'name', data: ''}}, 'BULK')).toBeUndefined()
  })
  it('callDownloadQr', () => {
    let businessPartner = {
      company: { cncActivated: true }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    const request = {allStores: false, templateInfoObj: {isDarkTheme: true}}
    promoteStore.downloadStoreProductQR = vi.fn((vm, successHandler, errorHandler) =>
      successHandler({body: {
        'success': false,
        'metadata': {
          totalItems: 0
        }
      }})
    )
    qrCodeStore().downloadStoreProductQR( {
      data: request,
      successCB: vi.fn(),
      vm: component.vm
    })
    expect(component.vm.callDownloadQr(request)).toBeUndefined()
  })
  it('callDownloadQr', () => {
    let businessPartner = {
      company: { cncActivated: true }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    const request = {allStores: false, templateInfoObj: {isDarkTheme: true}}
    promoteStore.downloadStoreProductQR = vi.fn((vm, successHandler, errorHandler) =>
      errorHandler({body: {
        'success': false,
        'metadata': {
          totalItems: 0
        }
      }})
    )
    qrCodeStore().downloadStoreProductQR( {
      data: request,
      vm: component.vm
    })
    expect(component.vm.callDownloadQr(request)).toBeUndefined()
  })
  it('toggleQrPopup', () => {
    component.vm.toggleQrPopup()
    component.vm.toggleQrPopup('STORE')
    component.vm.showStoreQr = false
    component.vm.showProductQr = true
    component.vm.toggleQrPopup()
    expect(component.vm.showProductQr).toBe(false)
  })
  it('qrGenerateAccessible', () => {
    promoteStore.getQrGenerateAccessible = vi.fn((successCB, errorCB) =>
      successCB({body: {
        'success': true,
        'value': true
      }})
    )
    qrCodeStore().getQrGenerateAccessible( {
      successCB: vi.fn()
    })
    component.vm.qrGenerateAccessible()
  })

  it('qrGenerateAccessible with error', () => {
    promoteStore.getQrGenerateAccessible = vi.fn((successCB, errorCB) =>
      errorCB({body: {
        'success': false,
        'value': false
      }})
    )
    qrCodeStore().getQrGenerateAccessible( {
      vm: component.vm
    })
    component.vm.qrGenerateAccessible()
  })
  it('getPickUpPoints', () => {
    let array = [{'pickupPointCode': 'pp-code', 'pickupPointName': 'pp-name'}]
    expect(component.vm.getPickUpPoints({
      'pp-code': {name: 'pp-name', code: 'pp-code'}
    })).toEqual(array)
  })

  it('downloadQrRequestBody', () => {
    let businessPartner = {
      company: { cncActivated: true }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    qrCodeStore().mutateQrGenerationType('STORE')

    expect(component.vm.downloadQrRequestBody('STORE', {})).toEqual({
      allStores: false,
      printPrice: false,
      productDetailsRequestList: [],
      cncActivated: false,
      qrGenerationType: undefined,
      isDarkTheme: undefined,
      qrPerPage: undefined,
      templateSize: undefined
    })
  })
  it('downloadQrRequestBody', () => {
    let businessPartner = {
      company: { cncActivated: false }
    }
    useCommonStore().mutateBusinessPartner(businessPartner)
    qrCodeStore().mutateQrGenerationType('BULK')
    expect(component.vm.downloadQrRequestBody('bulk', {})).toEqual({
      allStores: false,
      cncActivated: false,
      printPrice: false,
      productDetailsRequestList: [],
      qrGenerationType: undefined,
      isDarkTheme: undefined,
      qrPerPage: undefined,
      templateSize: undefined
    })
  })
  it('callBulkUploadQr', () => {
    promoteStore.getUploadBulkProductQr = vi.fn((params, payload, successCB) =>
      successCB({body: {
        'success': true,
        'value': true
      }})
    )
    const request = {allStores: false, templateInfoObj: {isDarkTheme: true}}
    qrCodeStore().getUploadBulkProductQr( {
      params: {},
      payload: request,
      successCB: vi.fn(),
      vm: component.vm
    })
    expect(component.vm.callBulkUploadQr(request)).toBeUndefined()
  })

  it('callBulkUploadQr', () => {
    promoteStore.getUploadBulkProductQr = vi.fn((params, payload, successCB, errorCB) =>
      errorCB({body: {
        'success': true,
        'value': true
      }})
    )
    const request = {allStores: false, templateInfoObj: {isDarkTheme: true}}
    qrCodeStore().getUploadBulkProductQr( {
      params: {},
      payload: request,
      vm: component.vm
    })
    expect(component.vm.callBulkUploadQr(request)).toBeUndefined()
  })
  it('getDetailRequestListForProductStore', () => {
    expect(component.vm.getDetailRequestListForProductStore('STORE', {allStores: 'ALL'})).toEqual([])
  })
  it('getDetailRequestListForProductStore', () => {
    expect(component.vm.getDetailRequestListForProductStore('STORE', {allStores: false})).toEqual([])
  })
  it('getProductDetailsRequestList', () => {
    expect(component.vm.getProductDetailsRequestList(
      {
        'PS-1': {
          productSku: 'PS-1',
          itemData: {
            'itemSku-1': {
              itemSku: 'itemSku-1',
              itemName: 'itemName',
              offerPrice: 3000
            }
          }
        }}, true
    )).toEqual([{'itemName': '', 'productSku': 'PS-1'}])
  })
  it('getProductDetailsRequestList', () => {
    expect(component.vm.getProductDetailsRequestList(
      {
        'PS-1': {
          productSku: 'PS-1',
          itemData: {
            'itemSku-1': {
              itemSku: 'itemSku-1',
              itemName: 'itemName',
              offerPrice: 3000
            }
          }
        }}, false
    )).toEqual([{'itemName': '', 'productSku': 'PS-1'}])
  })
  it('getProductDetailsRequestList', () => {
    expect(component.vm.getProductDetailsRequestList(
      {'PS-1': {productSku: 'PS-1'}}
    )).toEqual([{productSku: 'PS-1', itemName: ''}])
  })
  it('getProductDetailsRequestList', () => {
    const selectedItems = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        totalItemsCount: 2,
        itemData: {
          'ABC-1234-0001-0001': {
            itemSku: 'ABC-1234-0001-0001',
            itemName: 'test'
          }
        }
      }
    }
    expect(component.vm.getProductDetailsRequestList(selectedItems)).toEqual([{
      itemSku: 'ABC-1234-0001-0001',
      itemName: 'test',
      productName: ''
    }])
  })
  it('getProductDetailsRequestList', () => {
    const selectedItems = {
      'ABC-1234-0001': {
        productSku: 'ABC-1234-0001',
        totalItemsCount: 2,
        itemData: {
          'ABC-1234-0001-0001': {
            itemSku: 'ABC-1234-0001-0001',
            itemName: 'test',
            offerPrice: 123
          }
        }
      }
    }
    expect(component.vm.getProductDetailsRequestList(selectedItems, true)).toEqual([{
      itemSku: 'ABC-1234-0001-0001',
      itemName: 'test',
      productName: '',
      productPrice: '123'
    }])
  })
})
