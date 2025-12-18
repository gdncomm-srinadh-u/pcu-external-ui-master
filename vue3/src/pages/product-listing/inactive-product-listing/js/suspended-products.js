import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'

import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliPaginationInput from '@blibli/blue.pagination/dist/pagination/blue/PaginationInput'

import TableComponent from '@vue3/components/product-listing/table/Table'
import FilterComponent from '@vue3/components/product-listing/filters/Filters'
import productListingRequestObj from '@vue3/app-constants/product-listing-request-obj'
import ProductHistory from '@vue3/components/product-listing/components/ProductHistory'
import commonActions from '@vue3/utils/common-actions'

export default {
  name: 'ArchivedProducts',
  data () {
    return {
      filters: ['search', 'category', 'store'],
      actions: ['history', 'reason'],
      sortingColumns: ['suspend_date'],
      columns: ['product_name', 'category', 'suspend_date', 'action'],
      options: ['brand', 'image'],
      requestBody: productListingRequestObj.activeListingRequestObj,
      params: {},
      searchData: {
        suggestionData: [],
        showSuggestions: true,
        placeholders: {
          search: 'product-listing.search-by-product-name-or-sku',
          pickupPoint: 'product-listing.store-warehouse',
          pickupPointSearch: 'product-listing.search-store-warehouse'
        }
      },
      selectedItemSku: [],
      openProductHistory: false,
      productData: {
        'productName': '',
        'productSKu': ''
      },
      isUpdateElementsHeight: null,
      currentPage: 1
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
    ...mapState(productListingStore, ['getActiveProductList']),
    ...mapState(useCommonStore, ['getBusinessPartner', 'getAllPickupPoints']),

    numberOfPages () {
      const { totalItems, size } = this.getActiveProductList.metadata
      return Math.ceil(totalItems / size)
    }
  },
  methods: {
    getBusinessPartnerSuccess () {
      this.setDefaultRequestData()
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
          this.fetchSuspendedProducts(0, filterData.searchSuccessCB)
          break
        }
        default:
          break
      }
    },
    tableActions (actionData) {
      this.selectedItemSku = []
      switch (actionData.type) {
        case 'history': {
          this.getProductHistory(actionData.data)
          break
        }
        case 'sortBy': {
          this.sortByColumn(actionData.data)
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
        this.fetchSuspendedProducts(pageNumber - 1)
      }
    },
    setDefaultRequestData () {
      const {requestBody, params} = {...productListingRequestObj.activeListingRequestObj}
      this.requestBody = {...requestBody}
      this.params = {...params}
      this.requestBody.archived = null
      this.requestBody.inStock = null
      this.requestBody.suspended = true
      this.requestBody.sortField = 'updatedDate'
      this.requestBody['merchantCode'] = useCommonStore().getBusinessPartner.businessPartnerCode
      this.requestBody['pickupPointCodes'] = commonActions.isPPAccessFeatureAndMultiPickupEnabled() && !commonActions.isPickupPointThresholdReached() ? useCommonStore().getUserDetails?.pickupPoints : []
      this.fetchSuspendedProducts(0)
    },
    fetchSuspendedProducts (page, searchSuccessCB) {
      this.params['type'] = 'Suspended'
      this.params['page'] = page
      this.useCommonStores.mutateTextLoader(true)
      productListingStore().fetchActiveProducts({requestBody: this.requestBody, params: this.params, vm: this, successCB: this.fetchActiveProductsSuccess, searchSuccessCB})
    },
    fetchActiveProductsSuccess() {
      this.useCommonStores.mutateTextLoader(false)
      window.scrollTo(0, 0)
    },
    sortByColumn (columnName) {
      this.requestBody.sortOrder = (this.requestBody.sortOrder === 'ASC') ? 'DESC' : 'ASC'
      this.fetchSuspendedProducts(0)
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
    BliPagination,
    BliPaginationInput,
    ProductHistory
  }
}
