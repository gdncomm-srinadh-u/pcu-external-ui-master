import {shallowMount} from '@blibli/migration-vue-test-utils'
import ProductQrPopupStep2 from '@vue3/components/qr-code/js/product-qr-popup-step2.js'
import i18n from '@vue3/i18n'
import { vitest, vi } from 'vitest'


document.cookie = document.cookie = 'Static-Base-Url="https://static-uatb.gdn-app.com"'

describe('product-qr-popup-step2.js', () => {
  let component
  global.open = vitest.fn()
  beforeEach(() => {
    component = shallowMount(ProductQrPopupStep2, {
      mocks: {
        $router: [],
        i18n,
        $t: vitest.fn(),
        $toast: {
          open: vitest.fn()
        }
      },
      propsData: {
        productTableData: {},
        l3ApiSuccess: true,
        selectedProductQrType: '',
        selectedFulfillmentType: [],
        selectedProducts: {},
        isBulkQr: false,
        uploadedExcelFile: {}
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })

  it('getVariantData', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.getVariantData({index: 0})
    expect(spy).toHaveBeenCalledWith('getVariantData', {index: 0})
  })
  it('setL3Request', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.setL3Request(['cc-1'], 'categoryCodes')
    expect(spy).toHaveBeenCalledWith('setL3Request',
      {categoryCodes: ['cc-1'], cncActivated: true, page: 0, pickupPointCodes: [], searchKey: '', selectedProductQrOption: 'PRODUCT'}, 'categoryCodes')
  })
  it('setL3Request', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.setL3Request(1, 'page')
    expect(spy).toHaveBeenCalledWith('setL3Request',
      {'categoryCodes': [], 'cncActivated': true, 'page': 1, 'pickupPointCodes': [], 'searchKey': '', 'selectedProductQrOption': 'PRODUCT'}, 'page')
  })
  it('setL3Request', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.setL3Request('test', 'searchKey')
    expect(spy).toHaveBeenCalledWith('setL3Request',
      {'categoryCodes': [], 'cncActivated': true, 'page': 0, 'pickupPointCodes': [], 'searchKey': 'test', 'selectedProductQrOption': 'PRODUCT'}, 'searchKey')
  })
  it('setL3Request', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.setL3Request(['PP-10010'], 'pickupPointCode')
    expect(spy).toHaveBeenCalledWith('setL3Request',
      {'categoryCodes': [], 'cncActivated': true, 'page': 0, 'pickupPointCode': ['PP-10010'], 'pickupPointCodes': [], 'searchKey': '', 'selectedProductQrOption': 'PRODUCT'}, 'pickupPointCode')
  })
  it('uploadedFile', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.uploadedFile('test_file.xlsx')
    expect(spy).toHaveBeenCalledWith('uploadedFile', 'test_file.xlsx')
  })
  it('selectItem', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.selectItem({productSku: 'ABC-1234', itemSku: 'ABC-1234-0001'}, 2)
    expect(spy).toHaveBeenCalledWith('selectItem', {productSku: 'ABC-1234', itemSku: 'ABC-1234-0001'}, 2)
  })
  it('selectProduct', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.selectProduct({productSku: 'ABC-1234'})
    expect(spy).toHaveBeenCalledWith('selectProduct', {productSku: 'ABC-1234'})
  })
  it('selectAllProducts', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.selectAllProducts()
    expect(spy).toHaveBeenCalledWith('selectAllProducts')
  })
  it('maxSelectionThresholdReached', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.maxSelectionThresholdReached({limit: true})
    expect(spy).toHaveBeenCalledWith('maxSelectionThresholdReached', {limit: true})
  })
  it('resetFilters', () => {
    const spy = vi.spyOn(component.vm, '$emit')
    component.vm.resetFilters()
    expect(spy).toHaveBeenCalledWith('resetFilters')
  })
})
