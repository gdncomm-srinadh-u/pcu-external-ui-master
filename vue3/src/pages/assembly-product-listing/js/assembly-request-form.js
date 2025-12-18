import {mapState} from 'pinia'

import {productAssemblyStore} from '@vue3/store/module/product-assembly.store.js'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import {useCommonStore} from '@vue3/store/module/common-store'

import BliButton from '@blibli/blue.button/dist/button/blue/Button'

import BundleListingHeader from '@vue3/components/product-assembly/BundleListingHeader'
import AssemblyRequestList from '@vue3/components/product-assembly/AssemblyRequestList'
import ProductSelectionPopup from  '@vue3/components/product-assembly/ProductSelectionPopup'
import MassUploadPopup from '@vue3/components/product-assembly/MassUploadPopup'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import commonAction from '@vue3/utils/common-actions.js'


export default {
  name: 'AssemblyRequestForm',
  data () {
    return {
      isOpenSelectProductPopup: false,
      columnHeadings: [],
      itemRecipeDetails: {
        content: [],
        metadata: {}
      },
      updateAssemblyListCount: 0,
      dialogData: {},
      isDialogBoxOpen: false,
      itemListForBundleAction: {},
      isOpenMassUploadPopup: false,
      selectedProductListMap: {}
    }
  },
  watch: {
    getItemRecipeDetails () {
      this.itemRecipeDetails = JSON.parse(JSON.stringify(this.getItemRecipeDetails))
    }
  },
  created () {
    this.itemRecipeDetails = JSON.parse(JSON.stringify(this.getItemRecipeDetails))
    this.getWarehouseList()
  },
  setup() {
    const useCommonStores = useCommonStore()
    
    return {
      useCommonStores
    }
  },
  computed: {
    ...mapState(productAssemblyStore, ['getItemRecipeDetails']),
    ...mapState(useCommonStore, ['getUserDetails', 'getFeatureSwitchData']),

    getListDetailsBasedOnCurrentRoute () {
      if (this.$route.name === 'assemblyRequestForm') {
        return {
          columnHeadings: ['product_info', 'quantity', 'warehouse', 'warehouse_stock', 'stock_quota', 'physical_bundle'],
          requestType: 'ASSEMBLY_REQUEST'
        }
      } else if (this.$route.name === 'disassemblyRequestForm') {
        return {
          columnHeadings: ['product_info', 'quantity', 'warehouse', 'available_stock', 'cogs', 'disassembled_stock'],
          requestType: 'DISASSEMBLY_REQUEST'
        }
      } else {
        return {
          columnHeadings: [],
          requestType: 'TRANSFER_REQUEST'
        }
      }
    }
  },
  methods: {
    toggleSelectProductPopup () {
      this.isOpenSelectProductPopup = !this.isOpenSelectProductPopup
    },
    getWarehouseList () {
      this.useCommonStores.mutateTextLoader(true)
      productAssemblyStore().getWarehouseLocationList({
        vm: this
      })
    },
    validateAssemblyOrDisassemblyRequest () {
      this.itemRecipeDetails.content = this.itemRecipeDetails.content.map((item, index) => {
        if (!item.warehouseCode) {
          item.warehouseErrorPresent = true
        }
        if (!item.stockQuota && this.getListDetailsBasedOnCurrentRoute.requestType !== 'TRANSFER_REQUEST') {
          item.quotaErrorPresent = true
        }
        if (this.getListDetailsBasedOnCurrentRoute.requestType === 'DISASSEMBLY_REQUEST') {
          let cogsPercent = 0
          for (let i = 0; i < item.bundleRecipeList.length; i++) {
            cogsPercent = cogsPercent + parseInt(item.bundleRecipeList[i].cogsPercent || 0)
          }
          if (cogsPercent != 100) {
            item.openAccordionList = [index]
            item.cogsErrorPresent = true
          }
        }
        return item
      })
      return this.itemRecipeDetails.content.some(item => item.warehouseErrorPresent || item.quotaErrorPresent || item.cogsErrorPresent || item.stockQuota > this.getFeatureSwitchData.maxStockLimit)
    },
    deleteSelectedProduct (deletedItemDetail) {
      const deletedIndex = this.itemRecipeDetails.content.findIndex(item => item.itemSku === deletedItemDetail.itemSku)
      this.itemRecipeDetails.content.splice(deletedIndex, 1)
      const itemDetails = this.selectedProductListMap[deletedItemDetail.productSku]
      for (let item in itemDetails) {
        if (itemDetails[item].itemSku === deletedItemDetail.itemSku) {
          if (Object.keys(itemDetails).length === 1) {
            delete this.selectedProductListMap[deletedItemDetail.productSku]
          } else {
            delete this.selectedProductListMap[deletedItemDetail.productSku][`${itemDetails[item].itemSku}_${itemDetails[item].ppCode}`]
          }
        }
      }
      ++this.updateAssemblyListCount
    },
    updateAssemblyListDetails (assemblyList) {
      this.itemRecipeDetails.content = JSON.parse(JSON.stringify(assemblyList))
    },
    async createAssemblyOrDisassembly () {
      const isInValid = await this.validateAssemblyOrDisassemblyRequest()
      if (isInValid) {
        ++this.updateAssemblyListCount
        return
      } else {
        const title = this.getListDetailsBasedOnCurrentRoute.requestType === 'DISASSEMBLY_REQUEST' ?
          this.$t('product_assembly.disassembly_request_warning_popup_title') : this.$t('product_assembly.assembly_request_warning_popup_title')
        const text = this.getListDetailsBasedOnCurrentRoute.requestType === 'DISASSEMBLY_REQUEST' ?
        this.$t('product_assembly.disassembly_request_warning_popup_text') : this.$t('product_assembly.assembly_request_warning_popup_text')
        this.dialogData = {
          title,
          text,
          type: 'alert',
          cancelButtonText: this.$t('product-listing.cancel'),
          confirmButtonText: this.$t('product_assembly.submit'),
          confirmAction: this.closeDialogBox
        }
        this.isDialogBoxOpen = true
      }
    },
    closeDialogBox (data) {
      this.isDialogBoxOpen = false
      if (data.type === 'confirm') {
        const requestDetail = this.getListDetailsBasedOnCurrentRoute
        this.useCommonStores.mutateTextLoader(true)
        productAssemblyStore().createBundleRequest({
          requestType: requestDetail.requestType,
          payload: this.getCreateAssemblyReqBody(),
          successCB: this.createAssemblyRequestSuccess,
          vm: this
        })
      }
    },
    createAssemblyRequestSuccess () {
      this.useCommonStores.mutateTextLoader(false)
      let routeName = 'assemblyListing'
      let toasterMessage = 'assembly_request_submitted'
      if (this.getListDetailsBasedOnCurrentRoute.requestType === 'DISASSEMBLY_REQUEST') {
        routeName = 'disassemblyListing'
        toasterMessage = 'disassembly_request_submitted'
      }
      this.$router.push({name: routeName})
      commonAction.showDLSToaster(this, 'success', this.$t(`product_assembly.${toasterMessage}`))
    },
    getCreateAssemblyReqBody () {
      const reqBody = []
      for (let i = 0; i < this.itemRecipeDetails.content.length; i++) {
        const {productSku, itemSku, itemCode, itemName, stockQuota, physicalBundle, warehouseCode, bundleRecipeList} = this.itemRecipeDetails.content[i]
        const bundleRecipe = bundleRecipeList.map(item => {
          return {
            itemSku: item.itemSku,
            itemCode: item.itemCode,
            itemName: item.itemName,
            quantity: item.quantity,
            cogsPercent: parseInt(item.cogsPercent, 10) || 0
          }
        })
        reqBody.push({
          productSku,
          itemSku,
          itemCode,
          itemName,
          stockQuota,
          physicalBundle: physicalBundle || false,
          bundleRecipe,
          warehouseCode,
          merchantCode : this.getUserDetails?.mode?.code,
          merchantType : this.getUserDetails?.customFields?.commissionType
        })
      }
      return {value: [...reqBody]}
    },
    updateSelectedProdForAssembly (selectedProductListMap) {
      this.selectedProductListMap = selectedProductListMap
    },
    checkBulkProcessInQueue () {
      this.useCommonStores.mutateTextLoader(true)
      productListingStore().checkBulkProcessInQueue({
        params: {bulkProcessType: this.getListDetailsBasedOnCurrentRoute.requestType},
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
    AssemblyRequestList,
    ProductSelectionPopup,
    BundleListingHeader,
    DlsDialogBox,
    MassUploadPopup,
    BliButton
  }
}
