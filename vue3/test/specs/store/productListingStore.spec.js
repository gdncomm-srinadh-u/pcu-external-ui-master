import { expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'

import {productListingStore} from '@vue3/store/module/product-listing-store'
import productListService from '@vue3/api/product-listing-service'

vi.mock('@vue3/utils/common-actions', () => ({
  default: {
    showDLSToaster: vi.fn(),
    apiFailureDLSToaster: vi.fn()
  }
}))

describe('product-listing-store.js',() =>{
    beforeEach(() => {
        setActivePinia(createPinia())
    })

    it('getActiveOnboardingStep', () =>{
        const store = productListingStore()
        expect(store.getActiveOnboardingStep).toEqual(1)
    })
    it('mutateOnboardingSteps edge cases', () =>{
        const store = productListingStore()
        expect(store.mutateOnboardingSteps('decrement','listingPageOnboardingStep',1)).toBeUndefined()
    })
    it('setListingPageOnboardingStep edge cases', () => {
        const store = productListingStore()
        expect(store.setListingPageOnboardingStep(-3)).toBeUndefined()
        expect(store.setListingPageOnboardingStep(3)).toBeUndefined()
    })

    it('externalTemplateBulkUploadOtherMarketPlace - success', () => {
        const store = productListingStore()
        const mockSuccessCB = vi.fn()
        const mockErrorCB = vi.fn()
        const mockVm = {
            $t: vi.fn()
        }

        productListService.externalTemplateBulkUploadOtherMarketPlace = vi.fn((reqBody, param, callback, errorHandler) => {
            callback({
                body: {
                    success: true
                }
            })
        })

        store.externalTemplateBulkUploadOtherMarketPlace({
            reqBody: { sales: 'Sales.csv', media: 'Media.csv', basicInfo: 'Basic_Info.csv', shipping: 'Shipping_Info.csv' },
            param: { zipFileName: 'bulkProcessCode.zip', pickupPointCode: 'PP-123', bulkProcessCode: 'BPC-123' },
            successCB: mockSuccessCB,
            errorCB: mockErrorCB,
            vm: mockVm
        })

        expect(productListService.externalTemplateBulkUploadOtherMarketPlace).toHaveBeenCalled()
        expect(mockSuccessCB).toHaveBeenCalled()
        expect(mockErrorCB).not.toHaveBeenCalled()
    })

    it('externalTemplateBulkUploadOtherMarketPlace - error', () => {
        const store = productListingStore()
        const mockSuccessCB = vi.fn()
        const mockErrorCB = vi.fn()
        const mockVm = {
            $t: vi.fn()
        }

        productListService.externalTemplateBulkUploadOtherMarketPlace = vi.fn((reqBody, param, callback, errorHandler) => {
            errorHandler({
                body: {
                    success: false,
                    errorMessage: 'Upload failed'
                }
            })
        })

        store.externalTemplateBulkUploadOtherMarketPlace({
            reqBody: { sales: 'Sales.csv', media: 'Media.csv', basicInfo: 'Basic_Info.csv', shipping: 'Shipping_Info.csv' },
            param: { zipFileName: 'bulkProcessCode.zip', pickupPointCode: '', bulkProcessCode: 'BPC-123' },
            successCB: mockSuccessCB,
            errorCB: mockErrorCB,
            vm: mockVm
        })

        expect(productListService.externalTemplateBulkUploadOtherMarketPlace).toHaveBeenCalled()
        expect(mockSuccessCB).not.toHaveBeenCalled()
        expect(mockErrorCB).toHaveBeenCalled()
    })
})