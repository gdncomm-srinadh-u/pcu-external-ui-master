
import axios from 'axios'
import MockAdapter from 'axios-mock-adapter'
import addNewProdMock from '@vue3/api-mock/add-new-product-mock'
import commonMock from '@vue3/api-mock/common-mock'
import BulkProduct from '@vue3/api-mock/bulk-product-mock'
// import qrCode from '@vue3/api-mock/qr-code-mock'
import productListingMock from '@vue3/api-mock/product-listing-mock-new'
import productDetailMock from '@vue3/api-mock/product-detail-mock'
import productAssemblyMock from '@vue3/api-mock/product-assembly-mock'
import sizeChartMock from '@vue3/api-mock/size-chart-mock'
import brandAuthorisationMock from '@vue3/api-mock/brand-authorisation-mock'
import productOptimisationMock from '@vue3/api-mock/product-optimisation-mock'
import uploadVideoMock from '@vue3/api-mock/upload-video-mock'

const isMock = process.env.NODE_ENV === 'mock'

const routes = [
  ...addNewProdMock,
  ...BulkProduct,
  ...commonMock,
  ...productListingMock,
  ...productDetailMock,
  ...productAssemblyMock,
  ...sizeChartMock,
  ...brandAuthorisationMock,
  ...productOptimisationMock,
  ...uploadVideoMock
]

const methodMap = {
  GET: 'onGet',
  PUT: 'onPut',
  POST: 'onPost',
  DELETE: 'onDelete'
}

function applyMock (data) {
  const mock = new MockAdapter(axios)
  data.forEach(d => {
    const params = [d.url]
    switch (d.method) {
      case 'GET':
        params.push({ params: d.param_values })
        break
      case 'PUT':
      case 'POST':
        params.push(d.param_values)
        break
    }
    mock[methodMap[d.method]](...params)
      .reply(() => {
        const { url, method, response } = d
        const { code } = response
        const responseStatus = response.status || 'OK'
        console.log(`Request: [${method}] ${url}\n`,
          `Status: ${responseStatus}\n`,
          'Response: ', response)
        return [code || 200, response]
      })
  })
}

isMock && applyMock(routes)

export default routes