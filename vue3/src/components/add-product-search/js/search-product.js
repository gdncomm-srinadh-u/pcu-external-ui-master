import {mapState} from 'pinia'
import {searchStore} from '@vue3/store/module/search-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow2Store} from '@vue3/store/module/flow2-store'
import {refreshDataLayer, pushToDataLayer, getOriginScreen, getComponentName} from "@vue3/utils/tracker.js"
import {useRoute} from "vue-router"

import commonActions from '@vue3/utils/common-actions.js'
import searchProduct from '@vue3/utils/search-product.js'
import sanitize from '@vue3/directives/sanitize.js'
import formTrackerData from '@vue3/utils/form-trackers-data.js'

import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliSearchBar from '@blibli/blue.search-bar/dist/search-bar/blue/SearchBar'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'

export default {
  name: 'SearchProduct',
  data () {
    return {
      showCatDropdown: false,
      searchKeyword: '',
      categoryCodesArr: [],
      categoryListCopy: {},
      isSearchAll: false,
      isUpcCode: false,
      route: null
    }
  },
  computed: {
    ...mapState(searchStore, ['getCategorySuggestionList', 'selectedFilters', 'searchedProductList', 'getCategoryTotalCount']),
    ...mapState(useCommonStore, ['getFeatureSwitchData', 'getAddProductId', 'getCreateProductId', 'getLanguageKey']),

    showSearchSuggestions () {
      return this.selectedFilters.categoryId
    },
    showCategoryTree () {
      return Object.keys(this.getCategorySuggestionList).length || this.getCategorySuggestionList.length
    }
  },
  mounted () {
    this.trackUserAction('upload_using_excel', 'button_impression')
    this.trackUserAction('add_product', 'button_impression')
  },
  beforeMount () {
    this.route = useRoute()
  },
  methods: {
    convertToNumberFormat (num) {
      return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    },
    getCategorySuggestionsByKeyword () {
      this.searchKeyword = this.$sanitize(this.searchKeyword)
      if (this.searchKeyword) {
        searchStore().mutateSearchString(this.searchKeyword)
        this.showCatDropdown = !this.showCatDropdown
        this.isSearchAll = !this.showCatDropdown
        this.checkIsUpcCodeOrNot()
        this.getCategoryList()
        formTrackerData.masterSearch('search-by-single-enter-hit', 'search-bar-click',
          'search', null,
          [{'id': '', 'cd_1': '', 'cd_2': this.isUpcCode, 'cd_3': this.getAddProductId}])
      }
    },
    getCategoryList () {
      useCommonStore().mutatePageNumber(1)
      if (this.searchKeyword) {
        searchStore().mutateSearchString(this.searchKeyword)
        useCommonStore().mutateTextLoader(true)
        searchStore().getCategorySuggestions({
          requestParams: {
            keyword: this.searchKeyword
          },
          success: this.callOnSuggestionSuccess,
          failure: commonActions.callOnFail
        })
      }
    },
    callOnSuggestionSuccess () {
      this.categoryListCopy = commonActions.createCopyOfObj(this.getCategorySuggestionList)
      useCommonStore().mutateTextLoader(false)
      if (this.isSearchAll) {
        searchProduct.setCategoryFilters({
          keyword: this.searchKeyword,
          categoryId: 'all',
          categoryList: this.categoryListCopy
        })
        searchStore().mutateSearchedProductList([])
        if (Object.keys(this.categoryListCopy).length) {
          this.isSearchAll = false
          searchProduct.getProductListByCategory(this.searchKeyword, null, this.categoryListCopy, {
            page: 0,
            size: 10
          })
        }
        formTrackerData.masterSearch('search-all-click', 'search-all', 'search', null, [{'id': '', 'cd_1': '', 'cd_2': this.isUpcCode, 'cd_3': this.getAddProductId}])
      }
    },
    getProductListByCategory (category, categoryCode) {
      this.trackUserAction(this.searchKeyword, 'button_click', 'search_bar', category, categoryCode)
      this.checkIsUpcCodeOrNot()
      this.showCatDropdown = false
      const categoryList = {}
      categoryList[category] = this.categoryListCopy[category]
      searchProduct.setCategoryFilters({
        keyword: this.searchKeyword,
        categoryId: this.categoryListCopy[category].id,
        categoryList
      })
      searchStore().mutateSearchedProductList([])
      searchProduct.getProductListByCategory(this.searchKeyword, category, categoryList, {
        page: 0,
        size: 10
      })
      formTrackerData.masterSearch('search-category-recommendations-click', 'search-result-click', 'category-search', null,
        [{'id': categoryCode,
          'cd_1': category,
          'cd_2': this.isUpcCode,
          'cd_3': this.getAddProductId}])
    },
    goToAddNewPage () {
      commonActions.generateCreateProductId()
      formTrackerData.masterSearch('f1-s0-create-product-from-search-recommendation', 'flow1', 'step0', 'create-product-from-search-recommendation',
        [{'id': '',
          'cd_1': '',
          'cd_2': this.isUpcCode,
          'cd_3': this.getAddProductId,
          'cd_4': this.getCreateProductId}])
          searchStore().mutateIsSearchPageVisited(true)
      if (this.isUpcCode) {
        this.$router.push({ name: 'CreateNewProduct' })
      } else {
        this.$router.push({ name: 'CreateNewProduct', query: { productName: this.selectedFilters.keyword.trim() } })
      }
    },
    goToBulkUpload () {
      formTrackerData.addBulkProduct('bulk-upload-using-excel', 'bulk-upload', 'search', 'add-bulk-product-from-upload-excel', [{'id': '', 'cd_3': this.getAddProductId}])
      if (!this.getFeatureSwitchData.unifiedBulkUploadSwitch) {
        this.$router.push({ name: 'All', query: {'add-bulk-product': true} })
        location.reload()
      } else {
        this.$router.push({name: 'uploadTemplate'})
      }
    },
    trackUserAction (actionType, event='button_click', component='add_product_search_page', cp2='', cp3='') {
      const originScreen = getOriginScreen(this.route)
      if (!originScreen) {
        return
      }
      refreshDataLayer();
      const params = {
        origin_screen: originScreen,
        component: component,
        cp1: actionType
      }
      if (cp2) {
        params.cp2 = cp2
        params.cp3 = cp3
      }
      pushToDataLayer({
        event,
        params
      })
    },
    checkIsUpcCodeOrNot () {
      this.isUpcCode = searchProduct.checkIsUpcCodeOrNot(this.searchKeyword)
      flow2Store().mutateIsUpcCodeFlag(this.isUpcCode)
    }
  },
  watch: {
    searchKeyword (newValue) {
      if (newValue !== this.selectedFilters.keyword) {
        this.showCatDropdown = false
      }
    }
  },
  directives: {
    sanitize
  },
  components: {
    BliEmptyState,
    BliButton,
    BliSearchBar,
    BliTextField
  }
}
