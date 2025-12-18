import commonApi from '@vue3/api/index'
import config from '@vue3/app-constants/api-paths.js'

const sizeChartApi = {
  getSizeChartListing ({requestBody, params}, successCB, errorCB) {
    commonApi.postDataWithParamsViaApi(config.api.path.size_chart.sizechart_list, params, requestBody, successCB, errorCB)
  },
  deleteSizeChart (sizeChartCode, successCB, errorCB) {
    commonApi.deleteDataViaApi(config.api.path.size_chart.delete(sizeChartCode),successCB, errorCB)
  }
}
export default sizeChartApi
