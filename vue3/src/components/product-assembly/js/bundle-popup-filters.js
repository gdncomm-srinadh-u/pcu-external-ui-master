import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {qrCodeStore} from '@vue3/store/module/qrcode-store.js'

import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliSearchBar from '@blibli/blue.search-bar/dist/search-bar/blue/SearchBar'
import BliIconSiSearch from '@blibli/blue-dls-library-icon/dist/Search'


import {childSkuListingParams, childSkuListingPayload} from '@vue3/app-constants/bundling-constant'
import commonAction from '@vue3/utils/common-actions.js'
import raProductConstants from '@vue3/app-constants/ra-product-constants'
import CategoryFilter from '@vue3/components/product-listing/filters/CategoryFilter'

export default {
  name: 'BundlePopupFilters',
  props: ['selectedProductsListMap'],
  data () {
    return {
      selectedPickupPoint: [],
      selectedPickupPointName: [],
      l3ListingResponseMap: {},
      childSkuListingPayload: JSON.parse(JSON.stringify(childSkuListingPayload)),
      childSkuListingParams: JSON.parse(JSON.stringify(childSkuListingParams)),
      pickupPointList: [],
      callOnDebounce: '',
      callOnPickupPointDebounce: '',
      updateL3Listing: 0,
      searchText: ''
    }
  },
  created () {
    this.setPickupPointList()
    if (this.isTransferRequestForm) {
      this.callOnDebounce = commonAction.debounce(this.getSearchedProductList, 300)
    } else {
      this.callOnDebounce = commonAction.debounce(this.getL3ProductListing, 300)
    }
    this.callOnPickupPointDebounce = commonAction.debounce(this.setPickupPointList, 300)
  },
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner']),
    showReset () {
      return !!(this.childSkuListingPayload.categoryCodes.length || this.childSkuListingPayload.searchKey.length || this.childSkuListingPayload.pickupPointCodes.length)
    },
    isTransferRequestForm () {
      return this.$router.currentRoute._value.name === 'transferRequestForm'
    }
  },
  methods: {
    getSelectedCategoryCode (data) {
      if (data.selectedCategoryCodes.includes('all')) {
        this.childSkuListingPayload.categoryCodes = []
      } else {
        this.childSkuListingPayload.categoryCodes = data.selectedCategoryCodes
      }
      if (this.isTransferRequestForm) {
        this.getSearchedProductList()
      } else {
        this.getL3ProductListing()
      }
    },
    getSearchedProductList (reset) {
      this.$emit('selected-filters', this.childSkuListingPayload, reset)
    },
    getL3ProductListing () {
      if (this.childSkuListingPayload.searchKey.length || this.childSkuListingPayload.categoryCodes.length ||
        this.childSkuListingPayload.pickupPointCodes.length) {
          this.$emit('filters-selected', true)
      } else {
        this.$emit('filters-selected', false)
      }
      this.childSkuListingPayload.bundlingProduct = this.isTransferRequestForm ? null : true
      this.childSkuListingPayload.tradingProduct = null
      useCommonStore().mutateTextLoader(true)
      qrCodeStore().getProductQrL3Listing({
        params: this.childSkuListingParams,
        payload: this.childSkuListingPayload,
        successCB: this.getL3ProductListingSuccess,
        vm: this
      })
    },
    getL3ProductListingSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.l3ListingResponseMap = JSON.parse(JSON.stringify(response.body))
      for (let i = 0; i < this.l3ListingResponseMap.content.length; i++) {
        for (let productSku in this.selectedProductsListMap) {
          if (this.l3ListingResponseMap.content[i].productSku === productSku) {
            this.l3ListingResponseMap.content[i].isSelected = true
            break
          }
        }
      }
      this.$emit('updateL3ListingResponse', this.l3ListingResponseMap, this.childSkuListingPayload)
      ++this.updateL3Listing
    },
    resetFilterValues () {
      this.childSkuListingPayload = JSON.parse(JSON.stringify(childSkuListingPayload))
      this.selectedPickupPoint = []
      this.selectedPickupPointName = []
      this.searchText=''
      if (this.isTransferRequestForm) {
        this.getSearchedProductList('reset')
      } else {
        this.getL3ProductListing()
      }
    },
    selectPickupPoints (selectedItem) {
      if (!this.childSkuListingPayload.pickupPointCodes.includes(selectedItem.code)) {
        this.childSkuListingPayload.pickupPointCodes.push(selectedItem.code)
        this.selectedPickupPointName.push(selectedItem.name)
      } else {
        const ppIndex = this.childSkuListingPayload.pickupPointCodes.findIndex(ppCode => ppCode === selectedItem.code)
        this.childSkuListingPayload.pickupPointCodes.splice(ppIndex, 1)
        this.selectedPickupPointName.splice(ppIndex, 1)
      }
      this.getL3ProductListing()
    },
    setPickupPointList (searchString = '') {
      const requestBody = JSON.parse(JSON.stringify(raProductConstants.pickupPointRequestBody))
      requestBody['businessPartnerCode'] = this.getBusinessPartner.businessPartnerCode
      requestBody['keyword'] = searchString
      const params = {
        page: 0,
        size: 100
      }
      useCommonStore().mutateTextLoader(true)
      useCommonStore().getPickupPointDetails({
        requestBody,
        params: params,
        successCB: this.getPickupPointDetailsSuccess,
        vm: this
      })
    },
    getPickupPointDetailsSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.pickupPointList = JSON.parse(JSON.stringify(response.content))
    }
  },
  components: {
    CategoryFilter,
    BliDropdown,
    BliDropdownTrigger,
    BliLists,
    BliList,
    BliButton,
    BliField,
    BliTextField,
    BliSearchBar,
    BliIconSiSearch
  }
}