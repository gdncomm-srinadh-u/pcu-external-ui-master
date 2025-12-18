import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {qrCodeStore} from '@vue3/store/module/qrcode-store.js'
import {productAssemblyStore} from '@vue3/store/module/product-assembly.store.js'

import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'

import {childSkuListingParams, childSkuListingPayload} from '@vue3/app-constants/bundling-constant'
import commonActions from '@vue3/utils/common-actions'
import L3ProductListing from'@vue3/components/product-assembly/L3ProductListing'
import BundlePopupFilters from '@vue3/components/product-assembly/BundlePopupFilters.vue'

export default {
  name: 'ProductSelectionPopup',
  props: ['requestListDetails', 'previousSelectedProductListMap'],
  data () {
    return {
      visibleModal: true,
      l3ListingResponse: {},
      l3ListingParams: JSON.parse(JSON.stringify(childSkuListingParams)),
      l3ListingPayload: JSON.parse(JSON.stringify(childSkuListingPayload)),
      updateL3ListingKey: 0,
      selectedProductsListMap: {},
      isFiltersSelected: false
    }
  },
  created () {
    this.l3ListingPayload.tradingProduct = commonActions.checkBundlingEligible()
    this.selectedProductsListMap = JSON.parse(JSON.stringify(this.previousSelectedProductListMap))
    this.getProductListing()
  },
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner', 'getFeatureSwitchData'])
  },
  methods: {
    getProductListing () {
      useCommonStore().mutateTextLoader(true)
      this.l3ListingPayload.bundlingProduct = true
      this.l3ListingPayload.tradingProduct = null
      qrCodeStore().getProductQrL3Listing({
        params: this.l3ListingParams,
        payload: this.l3ListingPayload,
        successCB: this.getProductQrL3ListingSuccess,
        vm: this
      })
    },
    getProductQrL3ListingSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.l3ListingResponse = JSON.parse(JSON.stringify(response.body))
      const listResponse = JSON.parse(JSON.stringify(this.l3ListingResponse.content))
      for (let i = 0; i < listResponse.length; i++) {
        for (let productSku in this.selectedProductsListMap) {
          if (listResponse[i].productSku === productSku) {
            listResponse[i].isSelected = true
          }
        }
      }
      this.l3ListingResponse.content = JSON.parse(JSON.stringify(listResponse))
      ++this.updateL3ListingKey
    },
    updateL3listing (response, childSkuListingPayload) {
      this.l3ListingPayload = childSkuListingPayload
      this.l3ListingResponse = JSON.parse(JSON.stringify(response))
      ++this.updateL3ListingKey
    },
    getPaginatedData (page) {
      this.l3ListingParams.page = page - 1
      this.getProductListing()
    },
    updateSelectedProducts (selectedItemList) {
      this.selectedProductsListMap = selectedItemList
      this.$emit('update-selected-products', this.selectedProductsListMap)
    },
    getRecipeForSelectedProducts () {
      useCommonStore().mutateTextLoader(true)
      productAssemblyStore().getItemRecipeDetailsByItemSku({
        params: {fetchBundleRecipe: true},
        requestBody: this.getSelectedItemSkuList(),
        successCB: this.getRecipeForSelectedProductsSuccess,
        vm: this
      })
    },
    getRecipeForSelectedProductsSuccess () {
      useCommonStore().mutateTextLoader(false)
      this.closePopup()
    },
    getSelectedItemSkuList () {
      const itemSkuList = new Set()
      for (let productSku in this.selectedProductsListMap) {
        for (let itemSkuPpCode in this.selectedProductsListMap[productSku])
        itemSkuList.add(this.selectedProductsListMap[productSku][itemSkuPpCode].itemSku)
      }
      return [...itemSkuList]
    },
    closePopup() {
      this.visibleModal = false
      this.$emit('close-popup')
    },
    filtersSelected (isFiltersApplied) {
      this.isFiltersSelected = isFiltersApplied
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliPagination,
    BliButton,
    L3ProductListing,
    BundlePopupFilters,
    BliEmptyState
  }
}