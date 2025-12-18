import {mapState} from 'pinia'

import {productListingStore} from '@vue3/store/module/product-listing-store'
import {useCommonStore} from '@vue3/store/module/common-store'

import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliPaginationInput from '@blibli/blue.pagination/dist/pagination/blue/PaginationInput'

import TableComponent from '@vue3/components/product-listing/table/Table'
import FilterComponent from '@vue3/components/product-listing/filters/Filters'
import productListingRequestObj from '@vue3/app-constants/product-listing-request-obj'
import productListingUtils from '@vue3/utils/product-listing-utils'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import commonAction from '@vue3/utils/common-actions'
import AppealProductPopup from '@vue3/components/product-listing/components/AppealProductPopup'

export default {
  name: 'NeedCorrectionProducts',
  data () {
    return {
      filters: ['category', 'search'],
      actions: ['correction', 'reason'],
      sortingColumns: ['request_revision_date'],
      columns: ['product_name', 'category', 'request_revision_date', 'initiator', 'action'],
      options: ['brand', 'image', 'reason_productCode'],
      infoColumns: [],
      requestBody: { ...productListingRequestObj.inProcessListingRequestObj },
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
          placeHolder: 'product-listing.mass_delete',
          name: 'delete'
        },
        isProductSelected: false,
        lengthOfSelectedProducts: 0,
        selectedProductName: ''
      },
      selectedItems: [],
      openDialog: false,
      isUpdateElementsHeight: null,
      currentPage: 1,
      openAppealPopup: false,
      resetSearchKey: false,
      appealActionData: {}
    }
  },
  created () {
    if (this.getUserDetails.customFields.commissionType === 'CM') {
      this.columns.unshift('checkbox')
      this.actions.push('delete')
      this.filters.push('singleAction')
    }
    if (useCommonStore().getFeatureSwitchData.appealProductEnable) {
      this.actions.push('appeal')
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
    productListingStore().mutateNeedCorrectionReason('')
  },
  computed: {
    ...mapState(productListingStore, ['getInprocessProductList']),
    ...mapState(useCommonStore, ['getBusinessPartner', 'getUserDetails', 'getCreateProductId', 'getFeatureSwitchData']),

    numberOfPages () {
      const { totalItems, size } = this.getInprocessProductList.metadata
      return Math.ceil(totalItems / size)
    },
    getTableClassName () {
      if (useCommonStore().getUserDetails.customFields.commissionType === 'CM') {
        return 'inprocess-need-correction-product'
      }
      return 'inprocess-need-correction-product-non-cm'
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
          this.currentPage = 1
          this.requestBody.searchKey = filterData.data.keyword
          delete filterData.data['keyword']
          delete filterData.data['promoTypes']
          delete filterData.data['pickupPointCodes']
          this.requestBody = {...this.requestBody, ...filterData.data}
          this.fetchInProcessProducts(filterData.searchSuccessCB, 0)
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
        case 'correction':
          this.needCorrection(actionData.data)
          break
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
        commonAction.showDLSToaster(this, 'error', this.$t('product-listing.appeal_limit_reached'))
      }
    },
    closeAppealPopup (isAppealSuccess) {
      this.openAppealPopup = false
      if (isAppealSuccess) {
        this.resetSearchKey = true
        this.setDefaultRequestData()
      }
    },
    setDefaultRequestData () {
      const {requestBody, params} = { ...productListingRequestObj.inProcessListingRequestObj }
      this.requestBody = {...requestBody}
      this.requestBody['criteria'] = 'NEED_CORRECTION'
      this.params = {...params}
      this.fetchInProcessProducts()
    },
    getPaginatedData (pageNumber) {
      if (pageNumber - 1 >= 0) {
        this.fetchInProcessProducts('', pageNumber - 1)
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
    fetchInProcessProducts (searchSuccessCB, page = 0) {
      this.params['page'] = page
      this.requestBody['orderBy'] = 'submittedDate'
      this.useCommonStores.mutateTextLoader(true)
      productListingStore().getStockCounts({
        filter: 'Active'
      })
      this.selectedItems = []
      this.pageActionsData.isProductSelected = false
      productListingStore().fetchInProcessProducts({requestBody: this.requestBody, params: this.params, successCB: this.fetchInProcessProductsSuccess, searchSuccessCB})
    },
    fetchInProcessProductsSuccess() {
      this.useCommonStores.mutateTextLoader(false)
      this.resetSearchKey = false
      window.scrollTo(0, 0)
    },
    needCorrection (data) {
      let routeData = this.$router.resolve({ name: 'needCorrectionDetailPage', params: { productNeedCorrectionSku: data.productSku } })
      if (data.bundleProduct) {
        window.open(`${routeData.href}?bundleProduct=true`, '_blank')
      } else {
        window.open(routeData.href, '_blank')
      }
    },
    getReasonNotes (notes, value) {
      return notes.split('-')[0].includes(value)
    },
    deleteProduct (data) {
      useCommonStore().mutateTextLoader(true)
      productListingStore().deleteInprocessData({
        requestBody: { productLevel1Ids: data },
        successCB: this.deleteInProcessDataSuccess
      })
    },
    deleteInProcessDataSuccess (response) {
      let postLiveProductCount = 0
      let errorStatusMap;
      let errorProductCodes = []
      if (response?.body && Object.keys(response.body.value).length) {
        postLiveProductCount = response.body.value.postLiveProductCount
        errorStatusMap = response.body.value?.needRevisionDeletionStatus || {}
        errorProductCodes = Object.keys(errorStatusMap)
      }
      if (postLiveProductCount === 0) {
        let toastMessage = ''
        if (this.selectedItems.length > 1) {
          toastMessage = `${this.selectedItems.length}${this.$t('product-listing.delete-need-correction-multiple')}`
        } else {
          toastMessage = `${this.pageActionsData.selectedProductName}${this.$t('product-listing.delete-need-correction-single')}`
        }
        commonAction.showDLSToaster(this, 'success', toastMessage)
        setTimeout(() => {
          useCommonStore().mutateTextLoader(false)
          this.fetchInProcessProducts()
        }, 5000)
      } else {
        useCommonStore().mutateTextLoader(false)
        let toastMessage = ''
        let partOfCampaign, activeOrderHistory
        if (errorProductCodes[0]) {
          ({partOfCampaign, activeOrderHistory} = errorStatusMap[errorProductCodes[0]])
        }
        if (postLiveProductCount === 1 && partOfCampaign) {
          toastMessage = this.$t('product-listing.failed_to_delete_a_product_campaign_error_message', {productName: this.pageActionsData.selectedProductName})
        } else if (postLiveProductCount === 1 && activeOrderHistory) {
          toastMessage = this.$t('product-listing.failed_to_delete_a_product_order_error_message', {productName: this.pageActionsData.selectedProductName})
        } else {
          toastMessage = this.$t('product-listing.failed_to_delete_x_products', {notDeletedProducts: postLiveProductCount})
        }
        commonAction.showDLSToaster(this, 'danger', toastMessage)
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
        // no action
      }
    },
    updateHeaderAndBoxShadowTop (value) {
      this.isUpdateElementsHeight = 0
      if (value) {
        this.isUpdateElementsHeight = 1
      }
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
