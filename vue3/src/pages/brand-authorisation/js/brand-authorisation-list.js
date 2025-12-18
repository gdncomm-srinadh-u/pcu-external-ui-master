import {mapState} from 'pinia'

import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliPaginationInput from '@blibli/blue.pagination/dist/pagination/blue/PaginationInput'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliIconSiPlus from '@blibli/blue-dls-library-icon/dist/Plus'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'

import BrandAuthorisationHeader from "@vue3/components/brand-authorisation/BrandAuthorisationHeader"
import BrandAuthorisationFilters from "@vue3/components/brand-authorisation/BrandAuthorisationFilters"
import screenLoaderWithText from '@vue3/components/common/ScreenLoaderWithText'

import { brandAuthorisationStore } from '@vue3/store/module/brand-authorisation-store'
import {useCommonStore} from '@vue3/store/module/common-store'

import commonActions from '@vue3/utils/common-actions.js'

import { 
  brandAuthorisationListRequestBody,
  brandAuthorisationListRequestParams,
  tableTitlesForAuthorisedBrands,
  tableTitlesForInReviewBrands 
} from '@vue3/app-constants/brand-authorisation-constants'

export default {
  name: 'BrandAuthorisationList',
  data () {
    return {
      requestBody: JSON.parse(JSON.stringify(brandAuthorisationListRequestBody)),
      requestParams: JSON.parse(JSON.stringify(brandAuthorisationListRequestParams)),
      titles: this.$route.name === 'in-review' ? tableTitlesForInReviewBrands : tableTitlesForAuthorisedBrands,
      currentPage: 1,
      brandAuthorisationList: {
        content: [],
        metadata: {}
      },
      isBrandAuthCreateEligible: false
    }
  },
  mounted () {
    this.getBrandAuthorisationList()
    this.callBrandAuthEligibiltyApi()
  },
  computed: {
    ...mapState(useCommonStore, ['showTextLoader', 'getBusinessPartner']),
    isBrandsNotPresent () {
      return !this.brandAuthorisationList?.content?.length && !this.showTextLoader
    },
    isFilterSelectedAndNoBrands () {
      return  this.requestBody.status.length > 0 || this.requestBody.keyword.length > 0
    }
  },
  methods: {
    callBrandAuthEligibiltyApi () {
      brandAuthorisationStore().checkBrandAuthCreateEligibilty({
        successCB: this.callOnBrandAuthCreateEligibilitySuccess,
        vm: this
      })
    },
    callOnBrandAuthCreateEligibilitySuccess (response) {
      this.isBrandAuthCreateEligible = response.result
    },
    updateFiltersData (data) {
      this.requestBody.status = data.selectedStatus?.toUpperCase() || ''
      this.requestBody.keyword = data.searchText.trim()
      this.getBrandAuthorisationList()
    },
    getBrandAuthorisationList(page = 0) {
      if (this.$route.name === 'in-review') {
        this.requestBody.tabName = 'UNDER_REVIEW'
      } else if (this.$route.name === 'authorised-brands') {
        this.requestBody.tabName = 'AUTHORIZED_BRAND'
      } else {
        this.requestBody.tabName = 'UPCOMING'
      }
      this.requestBody.sellerCode = this.getBusinessPartner.businessPartnerCode
      this.requestParams.page = page
      useCommonStore().mutateTextLoader(true)
      brandAuthorisationStore().getBrandAuthorisationListing({
        requestBody: this.requestBody,
        params: this.requestParams,
        successCB: this.callOnBrandAuthorisationListSuccess,
        vm: this
      })
    },
    callOnBrandAuthorisationListSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.brandAuthorisationList = response
    },
    getFormattedDate (date) {
      return commonActions.getFormattedDate(date)
    },
    getPaginatedData (pageNumber) {
      const page = pageNumber - 1
      if (page !== this.brandAuthorisationList.metadata.page) {
        this.getBrandAuthorisationList(page)
      }
    },
    getStatusData (status) {
      return commonActions.getStatusData(status)
    },
    goToBrandAuthorisationDetail (id, status) {
      let routeData = this.$router.resolve({name: 'BrandAuthDetail'})
      if (id) {
        routeData = this.$router.resolve({name: 'BrandAuthDetail',query: {id, isEdit: false, pageName: this.$route.name, status}})
      }
      window.open(routeData.href, '_blank')
    }
  },
  components: {
    BrandAuthorisationHeader,
    BrandAuthorisationFilters,
    screenLoaderWithText,
    BliPagination,
    BliPaginationInput,
    BliBadge,
    BliEmptyState,
    BliButton,
    BliIconSiPlus,
    BliBanner,
    BliTooltip
  }
}