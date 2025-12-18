import { defineStore } from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'

import brandAuthorisationService from '@vue3/api/brand-authorisation-service'
import commonAction from '@vue3/utils/common-actions'

export const brandAuthorisationStore = defineStore('brandAuthorisationStore', {
  actions: {
    getBrandAuthorisationListing ({requestBody, params, successCB, vm}) {
      brandAuthorisationService.getBrandAuthorisationList(
        requestBody,
        params,
        response => {
          successCB(response.body)
        }, error => {
          useCommonStore().mutateTextLoader(false)
          commonAction.apiFailureDLSToaster(error, vm)
        }
      )
    },
    checkIfBrandAuthAlreadyRequested ({brandCode, sellerCode, edited, successCB, vm, brandName}) {
      brandAuthorisationService.checkBrandAuthAlreadyRequested(
        brandCode,
        sellerCode,
        edited,
        response => {
          successCB(response.body.value.validBrandAuthRequest, brandName)
        }, error => {
          useCommonStore().mutateTextLoader(false)
          commonAction.apiFailureDLSToaster(error, vm)
        }
      )
    },
    uploadBrandAuthFile ({file, params, successCB, vm, newFileCount}) {
      brandAuthorisationService.uploadBrandAuthFile(
        file,
        params,
        response => {
          successCB(newFileCount)
        }, error => {
          useCommonStore().mutateTextLoader(false)
          commonAction.apiFailureDLSToaster(error, vm)
        }
      )
    },
    submitBrandAuth ({requestBody, successCB, vm}) {
      brandAuthorisationService.submitBrandAuth(
        requestBody,
        response => {
          successCB (response.body)
        },error => {
          useCommonStore().mutateTextLoader(false)
          commonAction.apiFailureDLSToaster(error, vm)
        }
      )
    },
    getBrandAuthDetail ({ params, successCB, vm }) {
      brandAuthorisationService.getBrandAuthDetail(
        params,
        response => {
          successCB(response)
        }, error => {
          useCommonStore().mutateTextLoader(false)
          commonAction.apiFailureDLSToaster(error, vm)
        }
      )
    },
    editBrandAuthDetail ({ requestBody, successCB, vm }) {
      brandAuthorisationService.updateBrandAuthDetails(
        requestBody,
        response => {
          successCB(response)
        }, error => {
          useCommonStore().mutateTextLoader(false)
          commonAction.apiFailureDLSToaster(error, vm)
        }
      )
    },
    checkBrandAuthCreateEligibilty ({ requestBody, successCB, vm }) {
      brandAuthorisationService.checkBrandAuthCreateEligibility(
        response => {
          successCB(response.body.value)
        }, error => {
          commonAction.apiFailureDLSToaster(error, vm)
        }
      )
    }
  }
})
