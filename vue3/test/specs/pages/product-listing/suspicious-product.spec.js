import { vitest, expect, vi } from 'vitest'
import { shallowMount } from '@blibli/migration-vue-test-utils'
import SuspiciousProducts from '@vue3/pages/product-listing/active-product-listing/js/suspicious-products.js'
import { createTestingPinia } from '@pinia/testing'
import { setActivePinia, createPinia } from 'pinia'

vi.mock('@vue3/api/product-listing-service', () => ({
  getSuspiciousProductList: vi.fn((params, successCB, errorCB) => {
    successCB({
      data: {
        content: [{
          id: null,
          storeId: null,
          createdDate: 1579727522928,
          version: 2
        }],
        metadata: {
          page: 0,
          size: 50,
          totalItems: 0
        }
      }
    })
    errorCB({ body: { errorMessage: 'some error' } })
  }),
  getStockCounts: vi.fn(({data, params}, successCB, errorCB) => {
    successCB({
      body: {
        success: true
      }
    })
    errorCB({ body: { errorMessage: 'some error' } })
  }),
  submitEvidence: vi.fn((requestBody, successCB, errorCB = () => {}) => {
    successCB({
      body: {
        success: true
      }
    })
    errorCB({ body: { errorMessage: 'some error' } })
  }),
  uploadEvidenceFile: vi.fn((params, successCB, errorCB = () => {}) => {
    successCB({
      body: {
        "success": true,
        "requestId": "kishore.shiyam@mailinator.com-3815426c-f4f8-4055-bf18-6db874d0e194",
        "value": {evidenceFilePath: '/somefile.pdg'}
      }
    })
    errorCB({ body: { errorCode:'ERR-PBP-100108', errorMessage: 'some error' }})
  })
}))

vi.mock('@vue3/api/external-service.js', () => ({
  getBusinessPartner: vi.fn((success, errorHandler) =>
    success({
      body: {
        'success': true,
        'requestId': 'jasicka.i.kusuma@gdn-commerce.com--5724676969936169875',
        'value': {
          'businessPartnerCode': 'TOQ-15120',
          'businessPartnerType': '1',
          'businessPartnerName': 'Toko Seoul Delay - CM 1',
          'id': '581ae487d912711904dd0b8a'
        }
      }
    })
  )
}))

describe('SuspiciousProducts', () => {
  setActivePinia(createPinia())
  let component
  beforeEach(() => {
    component = shallowMount(SuspiciousProducts, {
      global: {
        plugins: [
          createTestingPinia()
        ]
      },
      mocks: {
        $t: vi.fn()
      }
    })
    vitest.resetModules()
    vitest.clearAllMocks()
  })
  it('getSuspiciousProductsList', () => {
     expect(component.vm.getSuspiciousProductsList()).toBeUndefined()
  })
  it('getPaginatedData', () => {
    component.vm.getPaginatedData(0)
    component.vm.getPaginatedData(1)
    expect(component.vm.params.page).toEqual(0)
  })
  it('tableActions', () => {
    component.vm.isSubmitEvidencePopup = true
    component.vm.tableActions({type: 'uploadEvidence'})
    expect(component.vm.isSubmitEvidencePopup).toBeFalsy()
    component.vm.isSubmitEvidencePopup = true
    component.vm.tableActions({type: 'seeEvidence', data: {evidenceUrl: "'http://hello.png', 'http:somefile'", evidenceFilePath: "'somefile.pdf', 'somefile2.pdf'"}})
    expect(component.vm.isSubmitEvidencePopup).toBeTruthy()
    component.vm.params.sortOrder = 'asc'
    component.vm.tableActions({type: 'sorting'})
    expect(component.vm.isSubmitEvidencePopup).toBeTruthy()
    component.vm.params.sortOrder = 'desc'
    component.vm.tableActions({type: 'sorting'})
    expect(component.vm.isSubmitEvidencePopup).toBeTruthy()
  })
  it('tableActions else', () => {
    component.vm.isSubmitEvidencePopup = true
    component.vm.tableActions({type: 'uploadEvidence'})
    expect(component.vm.isSubmitEvidencePopup).toBeFalsy()
    component.vm.isSubmitEvidencePopup = true
    component.vm.tableActions({type: 'seeEvidence', data: {evidenceUrl: "", evidenceFilePath: ""}})
    expect(component.vm.isSubmitEvidencePopup).toBeTruthy()
    component.vm.params.sortOrder = 'asc'
    component.vm.tableActions({type: 'sorting'})
    expect(component.vm.isSubmitEvidencePopup).toBeTruthy()
    component.vm.params.sortOrder = 'desc'
    component.vm.tableActions({type: 'sorting'})
    expect(component.vm.isSubmitEvidencePopup).toBeTruthy()
  })
  it('toggleSubmitEvidencePopup with evidence submit as true', () => {
      component.vm.isSubmitEvidencePopup = true
      component.vm.toggleSubmitEvidencePopup({isEvidenceSubmit: true})
      expect(component.vm.isSubmitEvidencePopup).toBeFalsy()
  })
   it('toggleSubmitEvidencePopup without data', () => {
    component.vm.isSubmitEvidencePopup = true
    component.vm.toggleSubmitEvidencePopup()
    expect(component.vm.isSubmitEvidencePopup).toBeFalsy()
  })
  it('submitEvidence without evidence file', () => {
    expect(component.vm.submitEvidence({type: 'confirm', data: {evidenceFile: [], submitRequest: {evidenceFilePath: []}}})).toBeUndefined()
  })
  it('submitEvidence without evidence file', () => {
    expect(component.vm.submitEvidence({type: 'confirm', data: {evidenceFile: [{file: {name: 'somefile.pdf'}}], submitRequest: {evidenceFilePath: []}}})).toBeUndefined()
  })
  it('submitEvidence without evidence file with type cancel', () => {
    expect(component.vm.submitEvidence({type: 'cancel', data: {evidenceFile: {file: {name: 'somefile.pdf'}}, submitRequest: {evidenceFilePath: []}}})).toBeUndefined()
  })

  it('callOnUploadEvidenceSuccess', () => {
    expect(component.vm.callOnUploadEvidenceSuccess({filePath: 'somefile.pdf'}, {submitRequest: {evidenceFilePath: []}, evidenceFile: [{file: {data: 'something'}}]})).toBeUndefined()
  })
  it('callOnUploadEvidenceSuccess with less count', () => {
    expect(component.vm.callOnUploadEvidenceSuccess({filePath: 'somefile.pdf'}, {submitRequest: {evidenceFilePath: []}, evidenceFile: []})).toBeUndefined()
  })

  it('callOnSubmitEvidenceSuccess', () => {
    expect(component.vm.callOnSubmitEvidenceSuccess()).toBeUndefined()
  })
})
  