import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'

import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliPaginationInput from '@blibli/blue.pagination/dist/pagination/blue/PaginationInput'

import TableComponent from '@vue3/components/product-listing/table/Table'
import FilterComponent from '@vue3/components/product-listing/filters/Filters'
import productListingRequestObj from '@vue3/app-constants/product-listing-request-obj'
import ProductHistory from '@vue3/components/product-listing/components/ProductHistory'
import productListingUtils from '@vue3/utils/product-listing-utils'
import commonActions from '@vue3/utils/common-actions'

export default {
  name: 'ArchivedProducts',
  data () {
    return {
      currentPage: 1,
      filters: ['search', 'category', 'store', 'singleAction'],
      actions: ['history', 'reActivate'],
      options: ['stock', 'image', 'productSku'],
      columns: ['checkbox', 'product_name', 'category', 'normal_price', 'selling_price', 'stock', 'archived_date', 'action', 'product_score'],
      columnsWithWarehouseStock: ['checkbox', 'product_name',
        'category', 'normal_price', 'selling_price', 'stock', 'warehouse_stock',
        'archived_date', 'action', 'product_score'],
      sortingColumns: ['normal_price', 'selling_price', 'archived_date'],
      requestBody: productListingRequestObj.activeListingRequestObj,
      params: {},
      searchData: {
        suggestionData: [],
        showSuggestions: false,
        placeholders: {
          search: 'product-listing.search-by-product-name-or-sku',
          pickupPoint: 'product-listing.store-warehouse',
          pickupPointSearch: 'product-listing.search-store-warehouse'
        }
      },
      tableClass: 'inactive-archive-product',
      tableClassWithWarehouseStock: 'inactive-archive-product-with-warehouse-stock',
      pageActionsData: {
        singleAction: {
          placeHolder: 'product-listing.reactivate_selected',
          name: 'reActivate'
        },
        isProductSelected: false,
        lengthOfSelectedProducts: 0,
        selectedProductName: ''
      },
      openProductHistory: false,
      selectedSku: [],
      selectedProductName: '',
      productData: {},
      isUpdateElementsHeight: null,
      sortReq: {
        normalPrice: 'DESC',
        sellingPrice: 'DESC',
        updatedDate: 'DESC'
      }
    }
  },
  setup() {
    const useCommonStores = useCommonStore()
    
    return {
      useCommonStores
    }
  },
  beforeMount () {
    this.getBusinessPartnerSuccess()
  },
  computed: {
    ...mapState(productListingStore, ['getActiveProductList', 'getIsSyncStockAndProductPermission']),
    ...mapState(useCommonStore, ['getBusinessPartner', 'getSwitchableMode', 'getAllPickupPoints' ]),

    numberOfPages () {
      const { totalItems, size } = this.getActiveProductList.metadata
      return Math.ceil(totalItems / size)
    }
  },
  methods: {
    getBusinessPartnerSuccess () {
      this.setDefaultRequestData()
    },
    getBoxShadowClassName () {
      if (this.getBusinessPartner?.company &&
      this.getBusinessPartner.company?.inventoryFulfillment === 'BL' && this.getActiveProductList?.content?.length) {
        return 'columns9__inactive_box_shadow'
      } else if (!this.getActiveProductList?.content?.length) {
        return 'noresultinactive__box_shadow'
      } else {
        return 'inactive__box_shadow'
      }
    },
    filterActions (filterData) {
      switch (filterData.type) {
        case 'resetFilter': {
          this.currentPage = 1
          this.setDefaultRequestData()
          break
        }
        case 'search': {
          this.currentPage = 1
          this.requestBody = {...this.requestBody, ...filterData.data}
          this.fetchArchivedProducts(filterData.searchSuccessCB, 0)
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
        case 'reActivate': {
          this.productData = actionData.data
          this.reActiveProduct(actionData.data['productSku'])
          break
        }
        case 'checkBoxAction': {
          if (actionData.data.value) {
            this.selectedSku.push(actionData.data.item.productSku)
          } else {
            this.selectedSku.splice(this.selectedSku.indexOf(actionData.data.item.productSku), 1)
          }
          this.selectedProductName = productListingUtils.getProductName(this.selectedSku, this.getActiveProductList.content, 'productSku')
          this.pageActionsData.lengthOfSelectedProducts = this.selectedSku.length
          this.pageActionsData.selectedProductName = this.selectedProductName
          this.pageActionsData.isProductSelected = this.selectedSku.length > 0
          break
        }
        case 'history': {
          this.getProductHistory(actionData.data)
          break
        }
        default:
          break
      }
    },
    getProductHistory ({productSku, productName}) {
      this.productData['productName'] = productName
      this.productData['productSku'] = productSku
      this.openProductHistory = true
    },
    closeHistoryPopUp () {
      this.openProductHistory = false
    },
    getPaginatedData (pageNumber) {
      if (pageNumber - 1 >= 0) {
        this.fetchArchivedProducts('', pageNumber - 1)
      }
    },
    setDefaultRequestData () {
      const {requestBody, params} = { ...productListingRequestObj.activeListingRequestObj }
      this.requestBody = {...requestBody}
      this.params = {...params}
      this.requestBody.archived = true
      this.requestBody.inStock = null
      this.requestBody['merchantCode'] = useCommonStore().getBusinessPartner.businessPartnerCode
      this.requestBody['pickupPointCodes'] = commonActions.isPPAccessFeatureAndMultiPickupEnabled() && !commonActions.isPickupPointThresholdReached() ? useCommonStore().getUserDetails?.pickupPoints : []
      this.fetchArchivedProducts()
    },
    fetchArchivedProducts (searchSuccessCB, page = 0) {
      this.params['page'] = page
      this.selectedSku = []
      this.pageActionsData.isProductSelected = false
      this.useCommonStores.mutateTextLoader(true)
      productListingStore().fetchActiveProducts({requestBody: this.requestBody, params: this.params, vm: this, successCB: this.fetchActiveProductsSuccess, searchSuccessCB})
    },
    fetchActiveProductsSuccess() {
      this.useCommonStores.mutateTextLoader(false)
      window.scrollTo(0, 0)
    },
    reActiveProduct (productSku, isBulk) {
      let reqObj = []
      if (isBulk) {
        reqObj = productSku
      } else {
        reqObj.push(productSku)
      }
      useCommonStore().mutateTextLoader(true)
      productListingStore().archiveProducts({
        requestBody: reqObj,
        params: { doArchive: false },
        successCB: isBulk ? this.callOnReActivateBulkSuccess : this.callOnReActivateSuccess,
        errorCB: this.reActiveProductFailure
      })
    },
    callOnReActivateSuccess () {
      this.showSuccessToasterMessage(`${this.$t('product-listing.re-activate-success-message')} ${this.productData.productName}.`)
    },
    callOnReActivateBulkSuccess () {
      let toastMessage = ''
      if (this.selectedSku.length > 1) {
        toastMessage = `${this.$t('product-listing.re-activate-success-message')} ${this.selectedSku.length} ${this.$t('product-listing.products')}.`
      } else {
        toastMessage = `${this.$t('product-listing.re-activate-success-message')} ${this.selectedProductName}.`
      }
      this.showSuccessToasterMessage(toastMessage)
    },
    reActiveProductFailure (error) {
      useCommonStore().mutateTextLoader(false)
      commonActions.showDLSToaster(this, 'danger', error.body.errorMessage)
    },
    showSuccessToasterMessage (toasterMsg) {
      const toasterObj = {
        type: 'success',
        text: toasterMsg,
        show: true
      }
      this.showToaster(toasterObj)
    },
    showToaster (toasterObj) {
      commonActions.showDLSToaster(this, toasterObj.type, toasterObj.text)
      setTimeout(() => {
        useCommonStore().mutateTextLoader(false)
        this.fetchArchivedProducts()
      }, 5000)
    },
    sortByColumn (columnName) {
      if (this.requestBody.sortField !== columnName) {
        this.requestBody.sortField = columnName
      }
      this.requestBody.sortOrder = (this.sortReq[columnName] === 'ASC') ? 'DESC' : 'ASC'
      this.sortReq[columnName] = this.requestBody.sortOrder
      this.fetchArchivedProducts()
    },
    pageActions (type) {
      if (type === 'reActivate') {
        this.reActivateInBulk()
      }
    },
    reActivateInBulk () {
      this.reActiveProduct(this.selectedSku, true)
    },
    getTableClass () {
      return productListingUtils.getActivePagesClassName('inactive-archive-product')
    },
    updateHeaderAndBoxShadowTop (value) {
      this.isUpdateElementsHeight = value ? 1 : 0
    }
  },
  unmounted () {
    productListingStore().mutateResetInactiveProductListing()
  },
  components: {
    FilterComponent,
    TableComponent,
    ProductHistory,
    BliPagination,
    BliPaginationInput
  }
}
