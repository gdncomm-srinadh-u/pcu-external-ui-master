import { mapState } from 'pinia'
import { useCommonStore } from '@vue3/store/module/common-store'
import { qrCodeStore } from '@vue3/store/module/qrcode-store'
import ProductQrPopup from '@vue3/components/qr-code/ProductQrPopup'
import promoteStore from '@vue3/app-constants/qr-code-constants.js'
import StoreQrPopup from '@vue3/components/qr-code/StoreQrPopup'
import commonActions from '@vue3/utils/common-actions.js'

import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'

export default {
  name: 'PromoteStoreHome',
  data () {
    return {
      locationPath: window.origin,
      tutorialInfo: promoteStore.tutorialInfo,
      title: '',
      action: '',
      qrCodeObj: promoteStore.qrPopupObject,
      downloadQrRequest: promoteStore.downloadStoreProductQrRequest,
      sweetAlertObj: {},
      showCustomSweetAlert: false,
      showStoreQr: false,
      showProductQr: false,
      bulkQrInProgress: false
    }
  },
  setup() {
    const useCommonStores = useCommonStore()
    
    return {
      useCommonStores
    }
  },
  mounted () {
    this.init()
  },
  created () {
  },
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner']),
  },
  methods: {
    init () {
      this.qrGenerateAccessible()
    },
    toggleQrPopup (type) {
      if (type === 'STORE') {
        this.showStoreQr = !this.showStoreQr
      } else {
        this.showProductQr = !this.showProductQr
      }
      if (this.showStoreQr || this.showProductQr) {
        qrCodeStore().mutateQrGenerationType(type)
      }
    },
    callDownloadQrOrTogglePopUp (data, type) {
      if (type === 'BULK' && data) {
        this.callBulkUploadQr(data)
      } else if (data) {
        this.callDownloadQr(data, type)
      } else {
        this.toggleQrPopup(type)
      }
    },
    getProductDetailsRequestList (selectedItems, showPrice) {
      const productDetailsRequestList = []
      for (const i in selectedItems) {
        const { productSku, productName = '', itemData = {}, totalItemsCount = 0 } = selectedItems[i]
        if (Object.keys(itemData).length && totalItemsCount > Object.keys(itemData).length) {
          for (const key in itemData) {
            const { itemSku, itemName } = itemData[key]
            productDetailsRequestList.push(JSON.parse(JSON.stringify({
              productName,
              itemSku,
              itemName,
              pickupPointCode: itemData[key].ppCode,
              pickupPointName: itemData[key].ppCodeName,
              productPrice: showPrice ? itemData[key].offerPrice?.toString() : undefined
            })))
          }
        } else {
          productDetailsRequestList.push(JSON.parse(JSON.stringify({productSku, itemName: productName})))
        }
      }
      return productDetailsRequestList
    },
    allStoreCheck (allStoreValue) {
      return allStoreValue === 'ALL'
    },
    getPickUpPoints (pickupPointData) {
      const productDetailsRequestList = []
      if (pickupPointData) {
        for (const i in pickupPointData) {
          productDetailsRequestList.push(
            {
              pickupPointCode: pickupPointData[i].code,
              pickupPointName: pickupPointData[i].name
            }
          )
        }
      }
      return productDetailsRequestList
    },
    getDetailRequestListForProductStore (type, data) {
      if (type === 'STORE') {
        return this.allStoreCheck(data.allStores) ? [] : this.getPickUpPoints(data.pickupPointObject)
      } else {
        return this.getProductDetailsRequestList(data.selectedProducts, data.showPrice)
      }
    },
    downloadQrRequestBody (type, data) {
      return {
        allStores: this.allStoreCheck(data.allStores),
        productDetailsRequestList: type === 'bulk' ? [] : this.getDetailRequestListForProductStore(type, data),
        qrGenerationType: promoteStore.qrtypeRequestMap[data.selectedProductQrType],
        isDarkTheme: data.templateInfoObj?.isDarkTheme,
        qrPerPage: data.templateInfoObj?.qrPerPage,
        templateSize: data.templateInfoObj?.templateSize,
        printPrice: data.showPrice || false,
        cncActivated: this.getBusinessPartner.company.cncActivated ? data.cncActivated || false : false
      }
    },
    callDownloadQr (data, type) {
      useCommonStore().mutateTextLoader(true)
      this.downloadQrRequest = this.downloadQrRequestBody(type, data)
      qrCodeStore().downloadStoreProductQR({
        data: this.downloadQrRequest,
        successCB: this.downloadUploadQrSuccess,
        vm: this
      })
      this.toggleQrPopup(type)
    },
    downloadUploadQrSuccess () {
      useCommonStore().mutateTextLoader(false)
      commonActions.showDLSToaster(this, 'success', this.$t('promote-store.download_store_qr_success'))
      this.qrGenerateAccessible()
    },
    callBulkUploadQr (data) {
      useCommonStore().mutateTextLoader(true)
      this.downloadQrRequest = this.downloadQrRequestBody('bulk', data)
      qrCodeStore().getUploadBulkProductQr({
        fileData: data.file,
        payload: this.downloadQrRequest,
        successCB: this.downloadUploadQrSuccess,
        vm: this
      })
      this.toggleQrPopup('PRODUCT')
    },
    qrGenerateAccessible () {
      this.useCommonStores.mutateTextLoader(true)
      qrCodeStore().getQrGenerateAccessible({
        successCB: this.callOnQrGenerateAccessibleSuccess,
        vm: this
      })
    },
    callOnQrGenerateAccessibleSuccess (res) {
      this.useCommonStores.mutateTextLoader(false)
      this.bulkQrInProgress = res.body.value
    }
  },
  components: {
    BliButton,
    BliTooltip,
    ProductQrPopup,
    StoreQrPopup
  }
}