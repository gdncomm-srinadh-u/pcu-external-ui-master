import { defineStore } from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'

import promoteStoreService from '@vue3/api/qr-code-service'
import commonAction from '@vue3/utils/common-actions'

export const qrCodeStore =  defineStore('qrCodeStore', {
  state: () => ({
    categoryMenuParents: {
      name: '',
      id: '',
      code: ''
    },
    mastercategoryTreeData: [],
    qrGenerationType: null
  }),
  actions: {
    mutateCategoryMenuParent ({ name, id, code }) {
      this.categoryMenuParents.name = name
      this.categoryMenuParents.id = id
      this.categoryMenuParents.code = code
    },
    mutateCategoryTreeData (data) {
      this.mastercategoryTreeData = JSON.parse(JSON.stringify(data))
    },
    mutateQrGenerationType (data) {
      this.qrGenerationType = data
    },
    downloadStoreProductQR ({ data, successCB, vm }) {
      promoteStoreService.downloadStoreProductQR(data,
        () => {
          successCB()
        }, () => {
          useCommonStore().mutateTextLoader(false)
          commonAction.showDLSToaster(vm, 'danger', vm.$t('promote-store.download_store_qr_failure'))
        }
      )
    },
    getProductQrL3Listing ({ params, payload, successCB, errorCB, vm }) {
      promoteStoreService.getProductQrL3Listing(
        params,
        payload,
        response => {
          successCB(response)
        }, error => {
          errorCB && errorCB(error)
          commonAction.apiFailureDLSToaster(error, vm)
        }
      )
    },
    getProductQrL4Listing ({ params, successCB, selectedIndex, vm, productSku }) {
      promoteStoreService.getProductQrL4Listing(
        params,
        response => {
          successCB(response, selectedIndex, productSku)
        }, error => {
          commonAction.apiFailureDLSToaster(error, vm)
        }
      )
    },
    getProductQrL5Listing ({ params, successCB, selectedIndex, vm, productSku}) {
      promoteStoreService.getProductQrL5Listing(
        params,
        response => {
          successCB(response, selectedIndex, productSku)
        }, error => {
          commonAction.apiFailureDLSToaster(error, vm)
        }
      )
    },
    getQrGenerateAccessible ({successCB, vm}) {
      promoteStoreService.getQrGenerateAccessible(
        response => {
          successCB(response)
        }, error => {
          commonAction.apiFailureDLSToaster(error, vm)
        }
      )
    },
    getUploadBulkProductQr ({fileData, payload, successCB, vm}) {
      promoteStoreService.getUploadBulkProductQr(
        fileData,
        payload,
        () => {
          successCB()
        }, () => {
          useCommonStore().mutateTextLoader(false)
          commonAction.showDLSToaster(vm, 'danger', vm.$t('promote-store.download_store_qr_failure'))
        }
      )
    }
  },
  getters: {
    categoryMenuParent: state => state.categoryMenuParents,
    categoryTreeData: state => state.mastercategoryTreeData,
    getQrGenerationType: state => state.qrGenerationType
  }
})
