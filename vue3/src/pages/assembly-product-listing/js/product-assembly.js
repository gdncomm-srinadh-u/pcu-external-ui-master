import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productAssemblyStore} from '@vue3/store/module/product-assembly.store.js'

import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliPaginationInput from '@blibli/blue.pagination/dist/pagination/blue/PaginationInput'
import BliTable from '@blibli/blue.table/dist/table/blue/Table'
import BliIconSiMore from '@blibli/blue-dls-library-icon/dist/More'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'

import {bundleListingAction, bundleListingPayload, bundleListingParams} from '@vue3/app-constants/bundling-constant'
import commonActions from '@vue3/utils/common-actions.js'
import productAssemblyService from '@vue3/utils/product-assembly-service.js'
import ClickOutside from '@vue3/directives/click-outside'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import BundleListingHeader from  '@vue3/components/product-assembly/BundleListingHeader'
import BundleListingFilters from '@vue3/components/product-assembly/BundleListingFilters'
import BundleHistoryPopup from '@vue3/components/product-assembly/BundleHistoryPopup'


export default {
  name: 'ProductAssembly',
  data () {
    return {
      productAssemblyTitles: ['request_form_no', 'product_bundle_name', 'category', 'warehouse', 'used_stock', 'created_date', 'confirmed_date', 'status', 'action'],
      transferRequestTitles: ['request_form_no', 'transfer_from', 'warehouse', 'transfer_to', 'transferred_stock', 'created_date', 'confirmed_date', 'status', 'action'],
      tableContent: [],
      tableContentMetadata: {},
      selectedProductIndex: null,
      productAssemblyListingParams: JSON.parse(JSON.stringify(bundleListingParams)),
      productAssemblyRequestData: JSON.parse(JSON.stringify(bundleListingPayload)),
      actions: JSON.parse(JSON.stringify(bundleListingAction)),
      showMoreDropDown: false,
      isDialogBoxOpen: false,
      actionobj: {
        requestFormNumber: 0,
        type: ''
      },
      isBundleHistoryPopupOpen: false,
      listingFilterRequest: {},
      activeActionDropdown: false
    }
  },
  setup() {
    const useCommonStores = useCommonStore()
    
    return {
      useCommonStores
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getUserDetails', 'showTextLoader']),

    getPageNameBasedOnCurrentRoute () {
      if (this.$route.name === 'assemblyListing') {
        return 'ASSEMBLY_REQUEST'
      } else if (this.$route.name === 'disassemblyListing') {
        return 'DISASSEMBLY_REQUEST'
      } else {
        return 'TRANSFER_REQUEST'
      }
    }
  },
  mounted () {
    this.getProductAssemblyListing()
  },
  methods: {
    getProductAssemblyListing () {
      let requestData = { ...this.productAssemblyRequestData,
        merchantCode : this.getUserDetails?.mode?.code,
        type : this.getPageNameBasedOnCurrentRoute,
        status : null,
        startDate: null,
        endDate: null,
        keyword : null
      }
      if (Object.keys(this.listingFilterRequest).length) {
        requestData = this.listingFilterRequest
      }
      this.useCommonStores.mutateTextLoader(true)
      productAssemblyStore().getProductAssemblyListing({
        params: this.productAssemblyListingParams,
        requestBody: requestData,
        successCB: this.callOnProductAssemblyListingSuccess,
        vm: this
      })
    },
    callOnProductAssemblyListingSuccess (response) {
      this.useCommonStores.mutateTextLoader(false)
      this.tableContentMetadata = JSON.parse(JSON.stringify(response.pageMetaData))
      if (this.getPageNameBasedOnCurrentRoute === 'ASSEMBLY_REQUEST' || this.getPageNameBasedOnCurrentRoute === 'DISASSEMBLY_REQUEST') {
        this.setProductAssemblyTableContent(response.content)
      } else {
        this.setTransferRequestTableContent(response.content)
      }
    },
    setProductAssemblyTableContent (tableContent) {
      this.tableContent = tableContent.map(item => {
        return {
          requestFormNumber: item['requestFormNumber'],
          productBundleName: {itemSku : item['itemSku'], itemName: item['itemName'], productSku: item['productSku']},
          categoryName: item['categoryName'],
          warehouseCode: item['warehouseCode'],
          usedStock: item['usedStock'],
          physicalBundle: item['physicalBundle'],
          createdDate: commonActions.formateDate(item['createdDate']),
          confirmedDate: commonActions.formateDate(item['confirmedDate']),
          status: item['status'],
          action: true
        }
      })
    },
    setTransferRequestTableContent (tableContent) {
      this.tableContent = tableContent.map(item => {
        return {
          requestFormNumber: item['requestFormNumber'],
          transferFrom: {itemSku : item['transferFromItemSku'], itemName: item['transferFromItemName'],
            transferFromProductSku: item['transferFromProductSku'], bundleProduct: item['transferFromBundleProduct']},
          warehouseCode: item['warehouseCode'],
          transferTo: {itemSku : item['itemSku'], itemName: item['itemName'], productSku: item['productSku'], bundleProduct: item['bundleProduct']},
          usedStock: item['usedStock'],
          createdDate: commonActions.formateDate(item['createdDate']),
          confirmedDate: commonActions.formateDate(item['confirmedDate']),
          status: item['status'],
          action: true
        }
      })
    },
    updateFilterRequest (filterRequest) {
      this.listingFilterRequest = filterRequest
      this.productAssemblyListingParams.page = 0
      this.getProductAssemblyListing()
    },
    showMoreActionValues (index) {
      this.activeActionDropdown = true
      this.showMoreDropDown = true
      this.selectedProductIndex = index
    },
    hideMoreActionValues () {
      this.activeActionDropdown = false
      this.showMoreDropDown = false
      this.selectedProductIndex = null
    },
    getPaginatedData (page) {
      this.productAssemblyListingParams.page = page - 1
      this.getProductAssemblyListing()
    },
    getRedirectionLink (itemSku, bundleProduct) {
      if (bundleProduct) {
        return `/external/product/detail/active/${itemSku}?bundleProduct=true`
      } else {
        return `/external/product/detail/active/${itemSku}`
      }
    },
    getStatusMessage (status) {
      return productAssemblyService.getBundleRequestStatus(status)
    },
    performAction (actionName, requestFormNumber) {
      if (actionName === 'CANCEL' || actionName === 'RETRY') {
        this.actionobj = {
          requestFormNumber: requestFormNumber,
          type: actionName
        }
        this.dialogData = {
          type: 'alert',
          title: actionName === 'RETRY' ? this.$t('product_assembly.retry_request') : this.$t('product_assembly.cancel_request'),
          text: this.$t('product_assembly.retry_request_text'),
          cancelButtonText: this.$t('product-listing.cancel'),
          confirmButtonText: actionName === 'RETRY' ? this.$t('product_assembly.retry') : this.$t('product_assembly.cancel_request'),
          confirmAction: this.closeDialogBox
        }
        this.isDialogBoxOpen = true
      } else {
        this.actionobj = {
          requestFormNumber: requestFormNumber,
          type: actionName
        }
        this.isBundleHistoryPopupOpen = true
      }
      this.showMoreDropDown = false
    },
    closeDialogBox (data) {
      this.isDialogBoxOpen = false
      if (data.type === 'confirm') {
        productAssemblyStore().getCancelOrRetryRequest({
          params: this.actionobj,
          requestBody: {},
          successCB: this.showSuccessToaster,
          vm: this
        })
      }
    },
    showSuccessToaster () {
      this.getProductAssemblyListing()
      if (this.actionobj.type === 'RETRY') {
        commonActions.showDLSToaster(this, 'success', this.$t('product_assembly.retry_success_toaster'))
      } else {
        commonActions.showDLSToaster(this, 'success', this.$t('product_assembly.cancel_success_toaster'))
      }
    },
    toggleHistoryPopup () {
      this.isBundleHistoryPopupOpen = !this.isBundleHistoryPopupOpen
    },
    disableDropDownValue (status, action) {
      if ((status === 'OPEN' && action === 'RETRY') || ((status === 'SUCCESS' || status === 'CANCELLED' || status === 'COMPLETE' || status === 'REJECTED' || status === 'IN_PROGRESS') && action !== 'HISTORY')) {
        return true
      }
    }
  },
  components: {
    BliTable,
    BliPagination,
    BliPaginationInput,
    BliIconSiMore,
    BliLists,
    BliList,
    BliBadge,
    BliEmptyState,
    BliButton,
    BliDropdown,
    DlsDialogBox,
    BundleHistoryPopup,
    BundleListingHeader,
    BundleListingFilters 
  },
  directives: {
    ClickOutside
  }
}