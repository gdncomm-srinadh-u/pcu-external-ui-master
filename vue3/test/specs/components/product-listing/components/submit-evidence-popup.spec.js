import { shallowMount } from '@blibli/migration-vue-test-utils'
import { vitest, expect, vi } from 'vitest'
import SubmitEvidencePopup from '@vue3/components/product-listing/components/js/submit-evidence-popup.js'
import { setActivePinia, createPinia } from 'pinia'

setActivePinia(createPinia())

describe('SubmitEvidencePopup', () => {
  let component
  beforeEach(() => {
    component = shallowMount(SubmitEvidencePopup, {
      mocks: {
        $router: [],
        $t: vi.fn(),
        click: vi.fn()
      },
      propsData: {
        productDetails: {
          productCode: 'MTA-0517665',
          productSku: 'TOQ-15120-00623'
        }
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('closeSubmitEvidencePopup', () => {
    expect(component.vm.closeSubmitEvidencePopup(true)).toBeUndefined()
  })
  it('getImagePath', () => {
    expect(component.vm.getImagePath('someimage.png')).toEqual('/wcsstore/Indraprastha/images/catalog/thumbnail/someimage.png')
  })
  it('openPdpPage', () => {
    expect(component.vm.openPdpPage()).toBeUndefined()
  })
  it('uploadFile with file', () => {
    component.vm.evidenceFile = ['a', 'b','c', 'd', 'e']
    expect(component.vm.uploadFile({file: {name: 'somefile.pdf', size: 262144, type: 'application/pdf'}})).toBeUndefined()
  })
  it('uploadFile with file more file size', () => {
    component.vm.evidenceFile = ['a']
    expect(component.vm.uploadFile({file: {name: 'somefile.zip', size: 26214423432, type: 'application/zip'}})).toBeUndefined()
  })
  it('uploadFile with file differenct format', () => {
    component.vm.evidenceFile = ['a']
    expect(component.vm.uploadFile({file: {name: 'somefile.xlx',size: 1234, type: 'application/xlx'}})).toBeUndefined()
  })
  it('uploadFile with file differenct format', () => {
    component.vm.evidenceFile = ['a']
    expect(component.vm.uploadFile({file: {name: 'somefile.pdf',size: 1234, type: 'application/pdf'}})).toBeUndefined()
  })
  it('uploadFile without file', () => {
    expect(component.vm.uploadFile({})).toBeUndefined()
  })
  it('validateUrl', () => {
    component.vm.validateUrl('sometext', 1)
    expect(component.vm.isValidUrl).toEqual([false])
    component.vm.validateUrl('https://gdncomm.atlassian.net/wiki/spaces/48090', 1)
    expect(component.vm.isValidUrl).toEqual([true])
    component.vm.validateUrl('', 1)
    expect(component.vm.isValidUrl).toEqual([true])
  })
  it('disableSubmitButton', () => {
    component.vm.isValidUrl = [true]
    component.vm.submitRequest.evidenceUrl = ['http://someurl']
    component.vm.evidenceFile = ['somefile']
    expect(component.vm.disableSubmitButton).toBeFalsy()
  })
  it('disableSubmitButton', () => {
    component.vm.isValidUrl = []
    component.vm.submitRequest.evidenceUrl = []
    component.vm.evidenceFile = []
    expect(component.vm.disableSubmitButton).toBeTruthy()
  })
  it('addUrlInput', () => {
    component.vm.addUrlInput()
    expect(component.vm.noOfUrlInput).toEqual(2)
  })
  it('removeUrlInput', () => {
    component.vm.removeUrlInput()
    expect(component.vm.noOfUrlInput).toEqual(0)
  })
})
