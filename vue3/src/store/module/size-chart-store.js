import { defineStore } from 'pinia'

import sizeChartService from '@vue3/api/size-chart-service'
import commonAction from '@vue3/utils/common-actions'

export const sizeChartStore = defineStore('sizeChartStore', {
  state: () => ({
    sizeChartResponse: {}
  }),
  actions: {
    getSizeChartListing ({requestBody, params, successCB, vm, selectNewlyCreatedSizeChart}) {
      sizeChartService.getSizeChartListing({requestBody, params},
        response => {
          this.sizeChartResponse = response.body
          successCB && successCB(response.body, selectNewlyCreatedSizeChart)
        }, error => {
          commonAction.apiFailureDLSToaster(error, vm)
        }
      )
    },
    deleteSizeChart ({sizeChartCode, successCB, vm}) {
      sizeChartService.deleteSizeChart(
        sizeChartCode,
        response => {
          successCB && successCB()
        }, error => {
          commonAction.apiFailureDLSToaster(error, vm)
        }
      )
    }
  },
  getters: {
    getSizeChartDetails: state => state.sizeChartResponse
  }
})
