import {mapState} from 'pinia'

import productOptimiseConstant from '@vue3/app-constants/product-optimisation-constant'
import commonAction from '@vue3/utils/common-actions.js'
import commonService from '@vue3/utils/common-service.js'
import commonActions from '@vue3/utils/common-actions'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productOptimisationStore} from '@vue3/store/module/product-optimisation-store'
import {refreshDataLayer, pushToDataLayer, getOriginScreen, getComponentName} from "@vue3/utils/tracker.js"
import { useRoute } from 'vue-router'

import BliIconSiCross from '@blibli/blue-dls-library-icon/dist/Cross'
import BliTable from '@blibli/blue.table/dist/table/blue/Table'
import BliIconSiLike from '@blibli/blue-dls-library-icon/dist/Like'
import BliIconSiDislike from '@blibli/blue-dls-library-icon/dist/Dislike'
import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliPaginationInput from '@blibli/blue.pagination/dist/pagination/blue/PaginationInput'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'

import ProductOptimisationFilters from '@vue3/components/product-listing/filters/ProductOptimisationFilters'
import OptimisationFeedback from '@vue3/components/product-optimisation/OptimisationFeedback'

export default {
  name: 'ProductOptimisationListing',
  data () {
    return {
      bannerData: JSON.parse(JSON.stringify(productOptimiseConstant.productOptimiseBannerData)),
      showBannerContent: true,
      optimisationListRequest: {
        keyword: '',
        category: ''
      },
      optimisationTableTitles: ['PRODUCT_INFO', 'CATEGORY', 'PRODUCT_SCORE','SUGGESTED_DATE', 'SUGGESTIONS', 'ACTION'],
      tableData: {},
      isFeedbackActive: false,
      selectedProduct: {
        sku: '',
        sellerCode: ''
      },
      suggestionFeedbackContent: [],
      pageNumber: 1,
      upvotedFeedbackCount: [],
      downvotedFeedbackCount: [],
      totalFeedbackCount: [],
      errorState: {},
      showOptimisationBannerData: false,
      route: null
    }
  },
  mounted (){
    this.route = useRoute()
  },
  created () {
    this.getProductOptimisations(true)
    this.showOptimisationBanner()
  },
  computed: {
    ...mapState(productOptimisationStore, ['getProductOptimiseCounts']),
    ...mapState(useCommonStore, ['getUserDetails', 'getInternalFeatureSwitchData']),
    isSellerHavingPenalty () {
      return commonActions.isSellerHavingPenalty()
    }
  },
  methods: {
    closeBannerContent () {
      this.showBannerContent = false
    },
    getProductOptimisations (isInitialCall=false) {
      useCommonStore().mutateTextLoader(true)
      productOptimisationStore().getProductOptimisationList({
        params: {page: this.pageNumber - 1, size: productOptimiseConstant.productOptimisationListingSize},
        requestBody: this.optimisationListRequest,
        successCB: this.callOnProductOptimisationListSuccess,
        vm: this,
        isInitialCall
      })
    },
    callOnProductOptimisationListSuccess (response, isInitialCall) {
      useCommonStore().mutateTextLoader(false)
      if (!response.content?.length) {
        if (this.optimisationListRequest?.keyword?.length || this.optimisationListRequest?.categoryCode?.length) {
          this.trackUserAction('button_click', {cp1: this.optimisationListRequest?.categoryCode || null, cp2: this.optimisationListRequest?.keyword || null,  cp3: 'no-product-found', cp4: 0}, 'product-optimisation-filters')
          this.errorState = {
            image: 'brandNotFound',
            title: 'size_chart.empty_size_chart',
            content: 'size_chart.empty_size_chart_description'
          }
        } else if (this.getProductOptimiseCounts) {
          this.errorState = {
            image: 'noOptimisationRequired',
            title: 'search-product.product-not-available',
            content: 'product_optimise.no_product_to_optimise'
          }
        } else {
          this.errorState = {
            image: 'noProductYet',
            title: 'promote-store.no-product-yet',
            content: 'search-product.sub-title',
            button: 'add-new-product.header-title'
          }
        }
      }
      if (isInitialCall && response?.content?.length) {
        this.trackUserAction('button_click', {cp1: 'optimise-products-found', cp2: response.metadata?.totalItems})
      } else if (isInitialCall && !response?.content?.length) {
        this.trackUserAction('button_click', {cp1: 'no-product-yet', cp2: 0})
      } else if (response?.content?.length && (this.optimisationListRequest?.keyword?.length || this.optimisationListRequest?.categoryCode?.length)) {
        this.trackUserAction('button_click', {cp1: this.optimisationListRequest?.categoryCode, cp2: this.optimisationListRequest?.keyword,  cp3: 'product-found', cp4: response.metadata?.totalItems}, 'product-optimisation-filters')
      }
      this.tableData = JSON.parse(JSON.stringify(response))
      this.formSuggestionsData()
    },
    formSuggestionsData () {
      if (this.tableData?.content?.length) {
        for (let i = 0; i < this.tableData.content.length ; i++) {
          this.tableData.content[i]['suggestionsData'] = this.getSuggestions(i)
        }
      }
    },
    getImagePath (image, active) {
      return commonAction.getImgPath(image, active)
    },
    getDate (date) {
      return commonAction.formateDate(date).split(',')[0]
    },
    getSuggestions (index) {
      const suggestionsData = JSON.parse(JSON.stringify(this.tableData.content[index].suggestions))
      const impactList = [... new Set(suggestionsData.map(item => item.impact))]
      let suggestions = {}
      impactList.forEach(item => {
        suggestions[item] = []
        const impactWiseData = suggestionsData.filter(data => data.impact === item)
        impactWiseData.forEach(impactData => {
          suggestions[item].push({
            name: impactData.suggestionType,
            feedbackType: impactData.feedbackType
          })
        })
      })
      this.upvotedFeedbackCount[index] = 0
      this.downvotedFeedbackCount[index] = 0
      this.totalFeedbackCount[index] = 0
      this.updateFeedBackCounts(suggestions, index)
      return suggestions
    },
    updateSuggestionFeedbackContent (isUpvoted, item) {
      this.suggestionFeedbackContent = []
      this.selectedProduct.sku = item.productSku || ''
      this.selectedProduct.sellerCode = item.sellerCode || ''
      item.suggestions?.forEach(suggest => {
        const contetValue = {
          name: suggest.suggestionType,
          liked: item.suggestions.length === 1 ? isUpvoted : false,
          unLiked: item.suggestions.length === 1 ? !isUpvoted : false,
          feedback: ''
        }
        this.suggestionFeedbackContent.push(contetValue)
      })

      this.toggleSuggestionFeedback()
    },
    updateFeedBackCounts (suggestions, index) {
      const suggestionData = JSON.parse(JSON.stringify(suggestions))
      let upvoteCount = 0
      let downVoteCount = 0
      let totalCount = 0
      Object.keys(suggestionData).forEach(item => {
        upvoteCount = upvoteCount + suggestionData[item].filter(suggestion => suggestion.feedbackType).length
        downVoteCount = downVoteCount + suggestionData[item].filter(suggestion => suggestion.feedbackType === false).length
        totalCount = totalCount + suggestionData[item].length
      })
      this.upvotedFeedbackCount[index] = upvoteCount
      this.downvotedFeedbackCount[index] = downVoteCount
      this.totalFeedbackCount[index] = totalCount
    },
    filterCallToUpdateList (filtersData) {
      this.optimisationListRequest = filtersData
      if (this.pageNumber > 1) {
        this.pageNumber = 1
      } else {
        this.getProductOptimisations()
      }
    },
    toggleSuggestionFeedback () {
      this.isFeedbackActive = !this.isFeedbackActive
    },
    submitOptimiseFeedback (suggestionFeedback) {
      const requestBody = {
        productSku: this.selectedProduct.sku,
        suggestionFeedback
      }
      useCommonStore().mutateTextLoader(true)
      productOptimisationStore().updateSuggestionFeedback({
        requestBody,
        successCB: this.callOnFeedBackSuccess,
        vm: this
      })
    },
    callOnFeedBackSuccess () {
      this.toggleSuggestionFeedback()
      commonActions.showDLSToaster(this, 'success', this.$t('product_optimise.feeback_success'))
      this.getProductOptimisations()
    },
    goToPdpPage (item) {
      this.trackUserAction('button_click', {cp1: 'optimize-product', cp2: item.productSku, cp3: item.categoryName, cp4: this.optimisationListRequest?.categoryCode || null, cp5: this.optimisationListRequest?.keyword || null})
      let query = {isEdit: 'true', productOptimisation: 'true'}
      const routeData = this.$router.resolve({ name: 'activeDetailPage',
        params: { productSku : item.productSku },
        query
      })
      window.open(routeData.href, '_blank')
    },
    showOptimisationBanner () {
      const optimisationBannerCheck = commonService.checkUserIdInCookieExists('productOptimisationBanner', useCommonStore().getUserDetails.userId)
      if (!optimisationBannerCheck.isUserExist) {
        this.showOptimisationBannerData = true
        commonService.setValuesInCookie('productOptimisationBanner', (10 * 365 * 24 * 60 * 60), optimisationBannerCheck.userArr, this.getUserDetails.userId)
      }
    },
    trackUserAction(eventType, actions, componentName) {
      const originScreen = getOriginScreen(this.route)
      if (!originScreen) {
        return
      }
      refreshDataLayer()
      const params = {
        origin_screen: originScreen,
        component: componentName || getComponentName(this.route),
        ...actions
      }
      pushToDataLayer({
        event: eventType,
        params
      })
    },
    goToAddProduct () {
      this.$router.push({ name: 'CreateNewProduct' })
    }
  },
  components: {
    BliIconSiCross,
    BliTable,
    BliIconSiLike,
    BliIconSiDislike,
    BliPagination,
    BliPaginationInput,
    BliTooltip,
    BliBanner,
    BliButton,
    BliEmptyState,
    OptimisationFeedback,
    ProductOptimisationFilters
  }
}