import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productAssemblyStore} from '@vue3/store/module/product-assembly.store.js'
import {productListingStore} from '@vue3/store/module/product-listing-store'

import BundleListingHeader from '@vue3/components/product-assembly/BundleListingHeader'
import TransferRequestPopup from '@vue3/components/product-assembly/TransferRequestPopup'
import TransferRequestTable from '@vue3/components/product-assembly/TransferRequestTable'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import MassUploadPopup from '@vue3/components/product-assembly/MassUploadPopup'
import commonAction from '@vue3/utils/common-actions.js'

import BliButton from '@blibli/blue.button/dist/button/blue/Button'

export default {
  name: 'TransferRequestForm',
  data () {
    return {
      isOpenTransferRequestPopup: false,
      selectedProducts: {},
      dialogData: {},
      isDialogBoxOpen: false,
      transferredStock: 0,
      availableStockMap: {},
      selectedWarehouseCode: '',
      showErrors: false,
      isOpenMassUploadPopup: false
    }
  },
  setup() {
    const useCommonStores = useCommonStore()
    
    return {
      useCommonStores
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getFeatureSwitchData', 'getBusinessPartner'])
  },
  methods: {
    toggleTransferRequestPopup (data) {
      this.isOpenTransferRequestPopup = !this.isOpenTransferRequestPopup
      if (data) {
        this.selectedProducts = data
      }
    },
    callOnClick (action) {
      if (action === 'cancel') {
        this.$router.push({name: 'transferRequestListing'})
      } else {
        if (!this.selectedWarehouseCode || !this.transferredStock || this.transferredStock > this.getFeatureSwitchData.maxStockLimit) {
          this.showErrors = true
        } else {
          this.dialogData = {
            type: 'alert',
            title: this.$t('product_assembly.transfer_request_warning_popup_title'),
            text: this.$t('product_assembly.transfer_request_warning_popup_text'),
            cancelButtonText: this.$t('product-listing.cancel'),
            confirmButtonText: this.$t('product_assembly.submit'),
            confirmAction: this.closeDialogBox
          }
          this.isDialogBoxOpen = true
        }
      }
    },
    closeDialogBox (data) {
      this.isDialogBoxOpen = false
      if (data.type === 'confirm') {
        const {productSku, itemSku, itemCode, itemName} = this.selectedProducts.selectedProductAtStep2
        const {itemSku: sourceItemSku, itemCode: sourceItemCode, itemName: sourceItemName, productSku: sourceProductSku} = this.selectedProducts.selectedProductAtStep1
        const payload = [{
            productSku,
            itemSku,
            itemCode,
            itemName,
            sourceItemSku,
            sourceItemCode,
            sourceItemName,
            sourceProductSku,
            stockQuota: this.transferredStock,
            merchantCode : this.getBusinessPartner.businessPartnerCode,
            merchantType : this.getBusinessPartner.company.merchantType,
            warehouseCode : this.selectedWarehouseCode
          }]
        this.useCommonStores.mutateTextLoader(true)
        productAssemblyStore().createBundleRequest({
          payload: {value: [...payload]},
          requestType: 'TRANSFER_REQUEST',
          successCB: this.createTransferRequestSuccess,
          vm: this
        })
      }
    },
    createTransferRequestSuccess () {
      this.useCommonStores.mutateTextLoader(false)
      this.$router.push({name: 'transferRequestListing'})
      commonAction.showDLSToaster(this, 'success', this.$t('product_assembly.transfer_request_success_toaster'))
    },
    updateTransferredStock (data) {
      this.transferredStock = data
    },
    updateSelectedWarehouseCode (data) {
      this.selectedWarehouseCode = data
    },
    checkBulkProcessInQueue () {
      this.useCommonStores.mutateTextLoader(true)
      productListingStore().checkBulkProcessInQueue({
        params: {bulkProcessType: 'TRANSFER_REQUEST'},
        successCB: this.checkBulkProcessInQueueSuccess,
        vm: this
      })
    },
    checkBulkProcessInQueueSuccess (response) {
      this.useCommonStores.mutateTextLoader(false)
      if (response.value.bulkUpdateStatusFlag) {
        this.isOpenMassUploadPopup = !this.isOpenMassUploadPopup
      } else {
        commonAction.showDLSToaster(this, 'danger', this.$t(`product_assembly.file_on_progress`))
      }
    }
  },
  components: {
    BundleListingHeader,
    TransferRequestPopup,
    TransferRequestTable,
    DlsDialogBox,
    MassUploadPopup,
    BliButton
  }
}
