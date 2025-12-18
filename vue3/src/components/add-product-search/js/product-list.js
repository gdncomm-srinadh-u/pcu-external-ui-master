import {mapState} from 'pinia'
import {searchStore} from '@vue3/store/module/search-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow2Store} from '@vue3/store/module/flow2-store'
import {refreshDataLayer, pushToDataLayer, getOriginScreen, getComponentName} from "@vue3/utils/tracker.js"
import {useRoute} from "vue-router"

import InfiniteScroll from '@vue3/directives/infinte-scroll.js'
import searchProduct from '@vue3/utils/search-product.js'
import SectionLoader from '@vue3/components/common/SectionLoader'
import commonConstants from '@vue3/app-constants/common-constants.js'
import formTrackerData from '@vue3/utils/form-trackers-data.js'
import commonAction from '@vue3/utils/common-actions'

import BliButton from '@blibli/blue.button/dist/button/blue/Button'

export default {
  name: 'ProductList',
  data () {
    return {
      imagePath: '/backend/product-external/api/images/detail',
      currentPage: 0,
      isUpcCode: false,
      route: null,
      commonConstants
    }
  },
  computed: {
    ...mapState(searchStore, ['getCategorySuggestionList', 'selectedFilters', 'searchedProductList', 'isProductListLoading']),
    ...mapState(useCommonStore, ['getFeatureSwitchData', 'getAddProductId', 'getCreateProductId']),
    ...mapState(flow2Store, ['isProductListLoading']),

    productList () {
      return this.searchedProductList.content
    },
    productPageMetaData () {
      return this.searchedProductList.pageMetaData
    }
  },
  beforeMount () {
    this.route = useRoute()
  },
  mounted () {
    this.searchLoadTracker()
  },
  methods: {
    getImgPath (imageObj) {
      const imgObj = imageObj.filter(item => item.mainImages)
      return imgObj[0] && commonAction.getImgPath(imgObj[0].locationPath, true)
    },
    loadMore () {
      const totalPages = Math.ceil(this.productPageMetaData.totalItems / this.productPageMetaData.size)
      if (this.productPageMetaData.page < totalPages - 1) {
        searchStore().mutateProductPageMetaData({
          page: this.productPageMetaData.page + 1,
          size: this.productPageMetaData.totalItems,
          totalItems: this.productPageMetaData.totalItems
        })
        searchProduct.getProductListByCategory(this.selectedFilters.keyword, null, this.getCategorySuggestionList, {
          page: this.productPageMetaData.page,
          size: 10
        }, false)
      }
    },
    routeToAddProduct (productId, productCode, skuCode) {
      flow2Store().mutateEstimatedPriceDetails([])
      flow2Store().mutateProductDetails({})
      flow2Store().mutateItemResponseLength(0)
      flow2Store().mutateIsProductDetails(false)
      if (!this.getCreateProductId) {
        commonAction.generateCreateProductId()
      }
      formTrackerData.masterSearch('f2-sell-this-product', 'flow2', 'step0', 'sell-this-product', [{'id': productCode,
        'cd_1': skuCode,
        'cd_2': this.isUpcCode,
        'cd_3': this.getAddProductId,
        'cd_4': this.getCreateProductId}])
      if (this.getFeatureSwitchData.newFlow2CreationSwitch) {
        this.$router.push({ name: 'CreateExistingProduct', query: {productCode} })
      } else {
        this.$router.push({ name: 'AddExistingProduct', params: {productId} })
      }
    },
    goToAddNewPage () {
      this.isUpcCode = searchProduct.checkIsUpcCodeOrNot(searchStore().selectedFilters.keyword.trim())
      searchStore().mutateIsSearchPageVisited(true)
      if (!this.getCreateProductId) {
        commonAction.generateCreateProductId()
      }
      formTrackerData.masterSearch('f1-s0-create-product-from-below-recommendation', 'flow1',
        'step0', 'create-product-from-below-recommendation', [{'id': '',
          'cd_1': '',
          'cd_2': this.isUpcCode,
          'cd_3': this.getAddProductId,
          'cd_4': this.getCreateProductId}])
      if (this.isUpcCode) {
        this.$router.push({ path: 'CreateNewProduct' })
      } else {
        this.$router.push({ path: 'CreateNewProduct', query: { productName: this.selectedFilters.keyword.trim() } })
      }
    },
    seeProductTracker (productCode, skucode) {
      this.isUpcCode = searchProduct.checkIsUpcCodeOrNot(this.selectedFilters.keyword.trim())
      formTrackerData.masterSearch('f2-see-product', 'flow2', 'step0', 'see-product', [{'id': productCode, 'cd_1': skucode, 'cd_2': this.isUpcCode, 'cd_3': this.getAddProductId}])
    },
    searchLoadTracker () {
      this.isUpcCode = searchProduct.checkIsUpcCodeOrNot(this.selectedFilters.keyword.trim())
    },
    trackUserAction (actionType, itemDetails) {
      const originScreen = getOriginScreen(this.route)
      if (!originScreen) {
        return
      }
      refreshDataLayer();
      pushToDataLayer({
        event: "button_click",
        params: {
          origin_screen: originScreen,
          component: getComponentName(this.route),
          cp1: actionType,
          cp3: itemDetails?.productItemWebResponse?.skuCode,
          cp4: itemDetails?.productItemWebResponse?.upcCode
        },
      })
    }
  },
  directives: {
    'infinite-scroll': InfiniteScroll
  },
  components: {
    SectionLoader,
    BliButton
  }
}
