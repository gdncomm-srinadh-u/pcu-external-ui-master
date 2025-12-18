import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'

import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliPaginationInput from '@blibli/blue.pagination/dist/pagination/blue/PaginationInput'

import TableComponent from '@vue3/components/product-listing/table/Table'
import FilterComponent from '@vue3/components/product-listing/filters/Filters'
import productListingRequestObj from '@vue3/app-constants/product-listing-request-obj'
import commonActions from '@vue3/utils/common-actions'

export default {
  name: 'RejectedProducts',
  data () {
    return {
      filters: [],
      actions: ['history', 'reActivate', 'reason'],
      sortingColumns: ['submit_date', 'rejected_date'],
      columns: ['product_name', 'category', 'submit_date', 'rejected_date', 'initiator'],
      options: ['brand'],
      requestBody: productListingRequestObj.inActiveListingRequestObj,
      params: {},
      searchData: {},
      selectedItemSku: [],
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
    this.setDefaultRequestData()
  },
  computed: {
    ...mapState(productListingStore, ['getInactiveProductList']),
    ...mapState(useCommonStore, ['getBusinessPartner']),

    numberOfPages () {
      const { totalItems, size } = this.getInactiveProductList.metadata
      return Math.ceil(totalItems / size)
    }
  },
  methods: {
    getPaginatedData (pageNumber) {
      if (pageNumber - 1 >= 0) {
        this.fetchInActiveProducts(pageNumber - 1)
      }
    },
    setDefaultRequestData () {
      const {requestBody, params} = { ...productListingRequestObj.inActiveListingRequestObj }
      this.requestBody = {...requestBody}
      this.requestBody['pickupPointCodes'] = commonActions.isPPAccessFeatureAndMultiPickupEnabled() && !commonActions.isPickupPointThresholdReached() ? useCommonStore().getUserDetails?.pickupPoints : []
      this.params = {...params}
      this.fetchInActiveProducts(0)
    },
    fetchInActiveProducts (page) {
      this.params['type'] = 'Rejected'
      this.params['page'] = page
      this.useCommonStores.mutateTextLoader(true)
      productListingStore().fetchInActiveProducts({requestBody: this.requestBody, params: this.params, successCB: this.fetchInActiveProductsSuccess})
    },
    fetchInActiveProductsSuccess() {
      this.useCommonStores.mutateTextLoader(false)
      window.scrollTo(0, 0)
    },
    tableActions (actionData) {
      this.selectedItemSku = []
      if (actionData.type === 'sortBy') {
        this.sortByColumn(actionData.data)
      }
    },
    sortByColumn (columnName) {
      if (this.requestBody.orderBy === columnName) {
        this.requestBody.sortBy = (this.requestBody.sortBy === 'ASC') ? 'DESC' : 'ASC'
      } else {
        this.requestBody.orderBy = columnName
      }
      this.fetchInActiveProducts(0)
    }
  },
  unmounted () {
    productListingStore().mutateResetInactiveProductListing()
  },
  components: {
    FilterComponent,
    TableComponent,
    BliPagination,
    BliPaginationInput
  }
}
