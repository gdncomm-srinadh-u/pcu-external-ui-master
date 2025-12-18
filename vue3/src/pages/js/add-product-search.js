import {mapState} from 'pinia'
import {searchStore} from '@vue3/store/module/search-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow2Store} from '@vue3/store/module/flow2-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {refreshDataLayer, pushToDataLayer, getOriginScreen, getComponentName} from "@vue3/utils/tracker.js"
import {useRoute} from "vue-router"

import SearchProduct from '@vue3/components/add-product-search/SearchProduct'
import searchProductService from '@vue3/utils/search-product.js'
import ProductList from '@vue3/components/add-product-search/ProductList'
import CategoryTree from '@vue3/components/add-product-search/CategoryTree'
import SectionLoader from '@vue3/components/common/SectionLoader'
import commonActions from '@vue3/utils/common-actions'
import Assistant from '@vue3/components/common/Assistant'
import FailedUploadProductPopup from '@vue3/components/common/FailedUploadProductPopup'
import formTrackerData from '@vue3/utils/form-trackers-data.js'
import SessionService from '@vue3/utils/session-storage-service'
import SellerPenaltyErrorPopup from '@vue3/components/common/SellerPenaltyErrorPopup'

export default {
  name: 'AddProductSearch',
  props: ['isInternalNavigation'],
  data () {
    return {
      isUpcCode: false,
      generatedAddProductId: '',
      route: null
    }
  },
  created () {
    commonActions.resetProductData()
    useCommonStore().mutateMerchantCode(commonActions.getDataFromCookie('Blibli-Extras-MerchantId'))
    SessionService.initializeMasterSearchSession()
    this.generatingTrackerId()
  },
  mounted () {
    useCommonStore().mutatePageName('search-prd')
    useCommonStore().mutatePageNumber(1)
    flow2Store().mutateShippingDetails({})
    formTrackerData.masterSearch('load-of-master-search', 'search-bar', 'search', 'add-product', [{'id': '', 'cd_2': '', 'cd_3': this.generatedAddProductId}])
    useCommonStore().mutateTrackerUserId(commonActions.getDataFromCookie('__bwa_user_id'))
    this.getBusinessPartnerDetails()
    flow1Store().mutatePasteHereFlag(false)
    sessionStorage.clear()
    commonActions.resetDialogBox()
    commonActions.resetProductData()
    commonActions.resetScoring()
    this.trackUserAction('button_impression')
  },
  beforeMount () {
    this.route = useRoute()
  },
  computed: {
    ...mapState(searchStore, ['getCategorySuggestionList', 'selectedFilters', 'searchedProductList', 'isProductListLoading']),
    ...mapState(useCommonStore, ['pagesName', 'getAddProductId', 'getCreateProductId', 'getUserDetails', 'getBusinessPartner']),

    showProductList: function () {
      return this.searchedProductList.content.length
    },
    showCategoryTree: function () {
      return Object.keys(this.getCategorySuggestionList).length || this.getCategorySuggestionList.length
    },
    showSellerPenaltyErrorPopup () {
      return commonActions.isSellerHavingPenalty()
    }
  },
  methods: {
    generatingTrackerId () {
      if (this.getAddProductId) {
        this.generatedAddProductId = this.getAddProductId
      } else if (sessionStorage.getItem('addProductId') && sessionStorage.getItem('addProductId') !== 'undefined') {
        useCommonStore().mutateAddProductId(sessionStorage.getItem('addProductId'))
        sessionStorage.removeItem('addProductId')
        this.generatedAddProductId = this.getAddProductId
      } else {
        this.generatedAddProductId = commonActions.generateRandomUniqueId()
        useCommonStore().mutateAddProductId(this.generatedAddProductId)
        if (window.performance.getEntriesByType('navigation')[0].type !== 'reload' && !this.isInternalNavigation) {
          formTrackerData.masterSearch('add-product-from-navigation', 'search-bar', 'search', 'add-product-from-navigation', [{'id': '', 'cd_2': '', 'cd_3': this.generatedAddProductId}])
        }
      }
    },
    goToAddNewPage: function () {
      this.isUpcCode = searchProductService.checkIsUpcCodeOrNot(this.selectedFilters.keyword.trim())
      searchStore().mutateIsSearchPageVisited(true)
      if (this.isUpcCode) {
        this.$router.push({ path: 'CreateNewProduct' })
      } else {
        this.$router.push({ path: 'CreateNewProduct', query: { productName: this.selectedFilters.keyword.trim() } })
      }
      commonActions.generateCreateProductId()
      formTrackerData.masterSearch('f1-s0-create-product-from-navigation', 'flow1', 'step0', 'create-product-from-navigation', [{'id': '', 'cd_2': this.isUpcCode, 'cd_3': this.generatedAddProductId, 'cd_4': this.getCreateProductId}])
    },
    getBusinessPartnerDetails () {
      // this.$store.dispatch('getBusinessPartner', {vm: this})
    },
    showFailedUploadProductPopUp () {
      return commonActions.showCannotUploadProductPopUp()
    },
    redirectToActivePage () {
      this.$router.push({ name: 'activeDefaultPage'})
    },
    trackUserAction (event) {
      const originScreen = getOriginScreen(this.route)
      if (!originScreen) {
        return
      }
      refreshDataLayer();
      pushToDataLayer({
        event,
        params: {
          origin_screen: originScreen,
          component: 'add_product_search_page_add_product',
          cp1: 'create_new_product'
        }
      })
    }
  },
  components: {
    SearchProduct,
    ProductList,
    CategoryTree,
    SectionLoader,
    Assistant,
    FailedUploadProductPopup,
    SellerPenaltyErrorPopup
  }
}
