import commonApi from '@vue3/api/index'
import config from '@vue3/app-constants/api-paths.js'
import {qrCodeStore} from '@vue3/store/module/qrcode-store.js'

const promteStore = {
  downloadStoreProductQR (data, callback, errorHandler) {
    commonApi.postDataViaApi(config.api.path.promoteStore.download_product_store_qr, data, callback, errorHandler)
  },
  getProductQrL3Listing (params, payload, callback, errorHandler) {
    commonApi.postDataWithParamsViaApi(config.api.path.promoteStore.getProductQrL3Listing, params, payload, callback, errorHandler)
  },
  getProductQrL4Listing (params, callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.promoteStore.getProductQrL4Listing, callback, errorHandler, params)
  },
  getProductQrL5Listing (params, callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.promoteStore.getProductQrL5Listing, callback, errorHandler, params)
  },
  getQrGenerateAccessible (callback, errorHandler) {
    commonApi.getDataViaApi(config.api.path.promoteStore.qrGenerateAccessible, callback, errorHandler)
  },
  getUploadBulkProductQr (fileData, payload, callback, errorHandler) {
    const formData = new FormData()
    formData.append('manualQRCodeRequest', new Blob([ JSON.stringify(payload) ], {
      type: 'application/json'
    }))
    formData.append('multipartFile', fileData.data)
    commonApi.postImageDataViaApi(config.api.path.promoteStore.uploadBulkProductQr, formData, callback, errorHandler)
  }
}

export default promteStore
