import { mapState } from 'pinia'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {useCommonStore} from '@vue3/store/module/common-store'

import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliHeaderSimple from '@blibli/blue.header-simple/dist/header-simple/blue/HeaderSimple'
import BliIconSiSearch from '@blibli/blue-dls-library-icon/dist/Search'
import BliIconSiLocation from '@blibli/blue-dls-library-icon/dist/Location'

import VariantSearchPage from '@vue3/components/RA-Product/mobile/VariantSearchPage'
import commonConstants from '@vue3/app-constants/common-constants.js'
import commonServiceAllDevices from '@vue3/utils/RA-Utils/common-service-all-devices.js'
import commonActions from '@vue3/utils/common-actions.js'

export default {
  name: 'PriceStockScheduleMobileView',
  props: ['variantData', 'isNeedCorrection'],
  data () {
    return {
      openSearchPage: false,
      l5ListRequest: {},
      variantItemMap: commonActions.deepCopyObjOrArray(this.variantData),
      pageNumber: 1
    }
  },
  computed: {
    ...mapState(productDetailStore, ['getL5Variants', 'getItemSkuInfo']),
    ...mapState(useCommonStore, ['getBusinessPartner', 'isMultiMode', 'isMode', 'getFeatureSwitchData']),
    checkMultiPickupEnabled () {
      return commonActions.checkMultiPickupEnabled()
    }
  },
  methods: {
    formateDate (longValue) {
      return commonActions.formateDate(longValue)
    },
    openVariantSearchPage () {
      this.$router.push({query: {...this.$route.query, subSection: 'price-stock-search-page'}})
      this.openSearchPage = true
    },
    closeSearchPage () {
      this.$router.go(-1)
      this.openSearchPage = false
    },
    gotoPage (pageNumber) {
      const l5Listrequest = {
        businessPartnerCode: this.getBusinessPartner.businessPartnerCode,
        needCorrection: this.isNeedCorrection,
        productCode: this.getItemSkuInfo.productCode,
        productSku: this.getItemSkuInfo.productSku,
        keyword: ''
      }
      const reqParam = {
        page: pageNumber - 1,
        size: commonConstants.l5PageSize
      }
      useCommonStore().mutateTextLoader(true)
      productDetailStore().getProductItemPickupPoint({
        params: reqParam,
        reqBody: l5Listrequest,
        successCB: this.callOnProductItemPickupPointSuccess,
        vm: this
      })
    },
    callOnProductItemPickupPointSuccess () {
      useCommonStore().mutateTextLoader(false)
      this.variantItemMap = {}
      this.variantItemMap = commonServiceAllDevices.getVariantList(this.variantItemMap)
    }
  },
  components: {
    BliModal,
    BliHeaderSimple,
    VariantSearchPage,
    BliPagination,
    BliModalBody,
    BliIconSiSearch,
    BliIconSiLocation
  }
}
