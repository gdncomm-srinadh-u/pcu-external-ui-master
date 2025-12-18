import {mapState} from 'pinia'

import {productListingStore} from '@vue3/store/module/product-listing-store'
import {useCommonStore} from '@vue3/store/module/common-store'

import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliPaginationInput from '@blibli/blue.pagination/dist/pagination/blue/PaginationInput'

import TableComponent from '@vue3/components/product-listing/table/Table'
import FilterComponent from '@vue3/components/product-listing/filters/Filters'
import productListingRequestObj from '@vue3/app-constants/product-listing-request-obj'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import commonActions from '@vue3/utils/common-actions'
import productListingUtils from '@vue3/utils/product-listing-utils'
import AppealProductPopup from '@vue3/components/product-listing/components/AppealProductPopup'

export default {
  name: 'WaitingForApprovalProducts',
  props: ['triggerSFS', 'isFromCreate'],
  data () {
    return {
      filters: ['category', 'search'],
      actions: ['appeal'],
      sortingColumns: ['submission_date', 'activation_date'],
      columns: ['product_name', 'category', 'submission_date', 'activation_date', 'initiator'],
      options: ['faulty_image_check', 'brand', 'image'],
      infoColumns: [],
      requestBody: {...productListingRequestObj.inProcessListingRequestObj},
      params: {},
      searchData: {
        suggestionData: [],
        showSuggestions: true,
        placeholders: {
          search: 'product-listing.search-by-product-name'
        }
      },
      pageActionsData: {
        singleAction: {
          placeHolder: 'product-listing.delete',
          name: 'delete'
        },
        isProductSelected: false,
        lengthOfSelectedProducts: 0,
        selectedProductName: ''
      },
      selectedItems: [],
      sentMailStatus: false,
      openDialog: false,
      dialogData: {},
      isUpdateElementsHeight: null,
      currentPage: 1,
      openAppealPopup: false,
      appealActionData: {}
    }
  },
  created () {
    if (useCommonStore().getUserDetails?.customFields?.commissionType === 'CM') {
      this.columns.push('checkbox', 'action')
      this.actions.push('delete')
      this.filters.push('singleAction')
    }
    if (this.triggerSFS) {
      // emit SFS event
      commonActions.emitSFSEvent(this, this.isFromCreate ? 'PRODUCT_CREATE' : 'PRODUCT_EDIT')
    }
    if (useCommonStore().getFeatureSwitchData.appealProductEnable) {
      this.columns.push('action')
      this.options.push('showLabelsAtL3')
      this.infoColumns.push('action')
    }
  },
  setup() {
    const useCommonStores = useCommonStore()
    
    return {
      useCommonStores
    }
  },
  beforeMount () {
    this.setDefaultRequestData()
  },
  computed: {
    ...mapState(productListingStore, ['getInprocessProductList']),
    ...mapState(useCommonStore, ['getBusinessPartner', 'getUserDetails', 'getFeatureSwitchData']),
    
    numberOfPages () {
      const { totalItems, size } = this.getInprocessProductList.metadata
      return Math.ceil(totalItems / size)
    },
    getTableClassName () {
      if (this.getUserDetails?.customFields?.commissionType === 'CM') {
        return 'inprocess-waiting-for-approval-product'
      }
      return 'inprocess-waiting-for-approval-product-non-cm'
    }
  },
  methods: {
    filterActions (filterData) {
      switch (filterData.type) {
        case 'resetFilter': {
          this.currentPage = 1
          this.setDefaultRequestData()
          break
        }
        case 'search': {
          this.requestBody.searchKey = filterData.data.keyword
          delete filterData.data['keyword']
          delete filterData.data['promoTypes']
          delete filterData.data['pickupPointCodes']
          this.requestBody = {...this.requestBody, ...filterData.data}
          this.currentPage = 1
          this.fetchInProcessProducts(filterData.searchSuccessCB, this.adjustNotifyMerchantPosition, 0)
          break
        }
        default:
          break
      }
    },
    tableActions (actionData) {
      switch (actionData.type) {
        case 'sortBy':
          this.sortByColumn(actionData.data)
          break
        case 'checkBoxAction': {
          if (actionData.data.value) {
            this.selectedItems.push(actionData.data.item.productLevel1Id)
          } else {
            this.selectedItems.splice(this.selectedItems.indexOf(actionData.data.item.productLevel1Id), 1)
          }
          this.pageActionsData.selectedProductName = productListingUtils.getProductName(this.selectedItems, this.getInprocessProductList.content, 'productLevel1Id')
          this.pageActionsData.lengthOfSelectedProducts = this.selectedItems.length
          this.pageActionsData.isProductSelected = this.selectedItems.length > 0
          break
        }
        case 'appeal':
          this.appealActionData = actionData.data
          this.checkAppealEligiblility()
          break
        case 'delete': {
          this.selectedItems = []
          this.selectedItems.push(actionData.data.productLevel1Id)
          this.pageActionsData.selectedProductName = actionData.data.itemName
          this.openDialog = true
          let dialogMessage = ''
          dialogMessage = `${this.$t('product-listing.delete')} ${this.pageActionsData.selectedProductName} ?`
          this.dialogData = {
            type: 'alert',
            title: dialogMessage,
            text: this.$t('product-listing.delete-text'),
            cancelButtonText: this.$t('product-listing.cancel'),
            confirmButtonText: this.$t('product-listing.delete'),
            confirmAction: this.pageActions,
            data: 'delete'
          }
          break
        }
        default:
          break
      }
    },
    checkAppealEligiblility () {
      productListingStore().checkAppealEligiblility({
        businessPartnerCode: this.getBusinessPartner.businessPartnerCode,
        successCB: this.checkAppealEligiblilitySuccess,
        vm: this
      })
    },
    checkAppealEligiblilitySuccess (response) {
      if (response.eligible) {
        this.openAppealPopup = true
      } else {
        commonActions.showDLSToaster(this, 'error', this.$t('product-listing.appeal_limit_reached'))
      }
    },
    closeAppealPopup (isAppealSuccess) {
      this.openAppealPopup = false
      if (isAppealSuccess) {
        this.fetchInProcessProducts()
      }
    },
    setDefaultRequestData () {
      const {requestBody, params} = { ...productListingRequestObj.inProcessListingRequestObj }
      this.requestBody = {...requestBody}
      this.requestBody['criteria'] = 'IN_PROGRESS'
      this.requestBody['orderBy'] = 'submittedDate'
      this.params = {...params}
      this.fetchInProcessProducts()
    },
    getPaginatedData (pageNumber) {
      if (pageNumber - 1 >= 0) {
        this.fetchInProcessProducts('', '', pageNumber - 1)
      }
    },
    sortByColumn (columnName) {
      if (this.requestBody.orderBy === columnName) {
        this.requestBody.sortBy = (this.requestBody.sortBy === 'ASC') ? 'DESC' : 'ASC'
      } else {
        this.requestBody.orderBy = columnName
      }
      this.fetchInProcessProducts()
    },
    fetchInProcessProducts (searchSuccessCB, adjustNotifyMerchantPosition, page = 0) {
      this.params['page'] = page
      this.useCommonStores.mutateTextLoader(true)
      productListingStore().getStockCounts({
        filter: 'Active'
      })
      this.selectedItems = []
      this.pageActionsData.isProductSelected = false
      productListingStore().fetchInProcessProducts({requestBody: this.requestBody, params: this.params, successCB: this.fetchInProcessProductsSuccess, searchSuccessCB, adjustNotifyMerchantPosition})
    },
    fetchInProcessProductsSuccess() {
      this.useCommonStores.mutateTextLoader(false)
      window.scrollTo(0, 0)
    },
    deleteProduct (data) {
      useCommonStore().mutateTextLoader(true)
      productListingStore().deleteInprocessData({
        requestBody: { productLevel1Ids: data },
        successCB: this.deleteInProcessDataSuccess
      })
    },
    deleteInProcessDataSuccess (response) {
      const postLiveProductCount = response.body.value.postLiveProductCount
      if (postLiveProductCount === 0) {
        let toastMessage = ''
        if (this.selectedItems.length > 1) {
          toastMessage = `${this.selectedItems.length}${this.$t('product-listing.delete-need-correction-multiple')}`
        } else {
          toastMessage = `${this.pageActionsData.selectedProductName}${this.$t('product-listing.delete-need-correction-single')}`
        }
        commonActions.showDLSToaster(this, 'success', toastMessage)
        setTimeout(() => {
          useCommonStore().mutateTextLoader(false)
          this.fetchInProcessProducts()
        }, 5000)
      } else {
        let dialogHeader = ''
        let dialogText = ''
        commonActions.callOnSuccess()
        if (postLiveProductCount > 0 && postLiveProductCount < this.selectedItems.length) {
          dialogHeader = `${this.$t('product-listing.partial-delete-header')}`
          dialogText = `${postLiveProductCount} ${this.$t('product-listing.out-of')} ${this.selectedItems.length} ${this.$t('product-listing.prelive-postlive-delete')}`
        } else if (postLiveProductCount === this.selectedItems.length) {
          dialogHeader = `${this.$t('product-listing.cant-delete')}`
          dialogText = `${this.$t('product-listing.all-postlive-delete')}`
        } else {
          // no action
        }
        this.dialogData = {
          type: 'alert',
          title: dialogHeader,
          text: dialogText,
          confirmButtonText: this.$t('product-listing.refresh'),
          confirmAction: this.refreshPage
        }
        this.openDialog = true
      }
    },
    pageActions (actionData) {
      this.openDialog = false
      if (actionData.type === 'cancel') {
        this.selectedItems.pop()
        this.pageActionsData.selectedProductName = ''
      } else if (actionData === 'delete' || actionData.data === 'delete') {
        this.deleteProduct(this.selectedItems)
      } else {
        // do nothing
      }
    },
    refreshPage () {
      this.fetchInProcessProducts()
      this.openDialog = false
    },
    updateHeaderAndBoxShadowTop (value) {
      this.isUpdateElementsHeight = value ? 1 : 0
    }
  },
  unmounted () {
    productListingStore().mutateResetInProcessProductListing()
  },
  components: {
    FilterComponent,
    TableComponent,
    BliPagination,
    BliPaginationInput,
    DlsDialogBox,
    AppealProductPopup
  }
}
