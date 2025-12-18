import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {qrCodeStore} from '@vue3/store/module/qrcode-store'

import CategoryFilter from '@vue3/components/product-listing/filters/CategoryFilter'
import ChildSkuSelectionListing from '@vue3/components/RA-Product/product-bundling/ChildSkuSelectionListing'
import {childSkuListingParams, childSkuListingPayload} from '@vue3/app-constants/bundling-constant'
import commonActions from '@vue3/utils/common-actions.js'

import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliSearchBar from '@blibli/blue.search-bar/dist/search-bar/blue/SearchBar'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'

export default {
  name: 'ChildSkuSelectionPopup',
  props: ['preiviouslySelectedItemMap', 'pageName'],
  data () {
    return {
      visibleModal: true,
      selectedCategories: [],
      searchKey: '',
      l3ListingResponse: {},
      childSkuListingParams: JSON.parse(JSON.stringify(childSkuListingParams)),
      childSkuListingPayload: JSON.parse(JSON.stringify(childSkuListingPayload)),
      updateL3Listing: 0,
      selectedItemMap: this.preiviouslySelectedItemMap,
      callOnDebounce: '',
      isFiltersSelected: false
    }
  },
  created () {
    const bundlingEnabledMerchants = this.getFeatureSwitchData.productBundlingEligibleMerchants ? this.getFeatureSwitchData.productBundlingEligibleMerchants.split(',') : []
    this.childSkuListingPayload.tradingProduct = bundlingEnabledMerchants.includes(this.getBusinessPartner.company.merchantType)
    this.callOnDebounce = commonActions.debounce(this.getProductListing, 600)
    this.getProductListing()
    if (this.pageName === 'edit') {
      flow1Store().getSubcategoryData({
        success: this.getSubcategoryDataSuccess,
        ignoreSubCatId: true
      })
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getFeatureSwitchData', 'getBusinessPartner']),
    getTotalSelectedL4Count () {
      return Object.values(this.selectedItemMap).filter(item => item.isSelected).length
    },
    isAnyProductSelected () {
      return this.selectedItemMap && Object.values(this.selectedItemMap).some(item => item.isSelected)
    }
  },
  methods: {
    getSubcategoryDataSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      response.unshift({activated: true,
        catalog: null,
        categoryCode: 'all',
        childCount: 0,
        id: '23456',
        name: 'Semua',
        nameEnglish: 'All',
        parentCategoryId: null,
        children: [],
        sequence: 0})
      qrCodeStore().mutateCategoryTreeData(response)
    },
    getSelectedCategoryCode (data) {
      this.selectedCategories = data.selectedCategoryCodes
      this.childSkuListingParams.page = 0
      this.getProductListing()
    },
    getProductListing () {
      this.childSkuListingPayload.searchKey = this.searchKey
      this.childSkuListingPayload.categoryCodes = this.selectedCategories
      this.isFiltersSelected =  !!(this.childSkuListingPayload.searchKey || this.childSkuListingPayload.categoryCodes.length)
      useCommonStore().mutateTextLoader(true)
      qrCodeStore().getProductQrL3Listing({
        params: this.childSkuListingParams,
        payload: this.childSkuListingPayload,
        successCB: this.getProductQrL3ListingSuccess,
        vm: this
      })
    },
    getProductQrL3ListingSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.l3ListingResponse = JSON.parse(JSON.stringify(response.body))
      ++this.updateL3Listing
    },
    resetFilters () {
      this.searchKey = ''
      this.selectedCategories = []
      this.getProductListing()
    },
    getPaginatedData (page) {
      this.childSkuListingParams.page = page - 1
      this.getProductListing()
    },
    updateSelectedItemMap (selectedItemMap) {
      this.selectedItemMap = JSON.parse(JSON.stringify(selectedItemMap))
    },
    searchProduct () {
      this.childSkuListingParams.page = 0
      this.getProductListing()
    },
    closeDialog (isSave) {
      this.visibleModal = false
      if (isSave) {
        this.$emit('updateSelectedItemMap', this.selectedItemMap)
      } else {
        this.$emit('close')
      }
    }
  },
  components: {
    CategoryFilter,
    ChildSkuSelectionListing,
    BliBanner,
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliButton,
    BliPagination,
    BliSearchBar,
    BliTextField
  }
}
