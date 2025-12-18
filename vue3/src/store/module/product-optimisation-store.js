import { defineStore } from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'

import productOptimisationService from '@vue3/api/product-optimisation-service'
import commonAction from '@vue3/utils/common-actions'

export const productOptimisationStore = defineStore('productOptimisationStore', {
  state: () => ({
    productOptimiseCounts: 0,
    suggestionsToptimiseProduct: []
  }),
  getters: {
    getProductOptimiseCounts: state => state.productOptimiseCounts,
    getSuggestionsToOptimiseProduct: state => state.suggestionsToptimiseProduct
  },
  actions: {
    mutateProductOptimisationCounts(data) {
      this.productOptimiseCounts = data
    },
    mutateSuggestionsToOptimiseProduct (data) {
      this.suggestionsToptimiseProduct = data
    },
    getProductOptimisationList ({params, requestBody, successCB, vm, isInitialCall}) {
      productOptimisationService.getProductOptimisationData(params, requestBody,
        response => {
          successCB && successCB(response.body, isInitialCall)
        }, error => {
          commonAction.apiFailureDLSToaster(error, vm)
        }
      )
    },
    getOptimiseProductCount(vm) {
      productOptimisationService.getOptimiseProductCount(
        response => {
          this.mutateProductOptimisationCounts(response.body.value.productCount)
        }, error => {
          commonAction.apiFailureDLSToaster(error, vm)
        }
      )
    },
    updateProductOptimisationStatus ({requestBody, vm}) {
      return new Promise((resolve, reject) => {
        productOptimisationService.updateProductStatus(requestBody,
        (response) => {
            resolve(response.body.value)
          }, error => {
            commonAction.apiFailureDLSToaster(error, vm)
            reject(error)
          }
        )
      })
    },
    getProductOptimiseSuggestions ({params, vm}) {
      return new Promise((resolve, reject) => {
        productOptimisationService.getProductOptimiseSuggestions(params,
          response => {
            this.mutateSuggestionsToOptimiseProduct(response.body.content)
            resolve(response.body.content)
          }, error => {
            commonAction.apiFailureDLSToaster(error, vm)
            reject(error)
          }
        )
      })
    },
    updateSuggestionFeedback({requestBody, successCB, vm}) {
      productOptimisationService.updateSuggestionFeedbackData(requestBody,
        () => {
          useCommonStore().mutateTextLoader(false)
          successCB(requestBody?.suggestionFeedback[0]?.feedbackType)
        }, error => {
          commonAction.apiFailureDLSToaster(error, vm)
        })
    }
  }
})
