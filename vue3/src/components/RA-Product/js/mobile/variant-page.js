import { mapState } from 'pinia'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {useCommonStore} from '@vue3/store/module/common-store'

import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliHeaderSimple from '@blibli/blue.header-simple/dist/header-simple/blue/HeaderSimple'
import BliIconSiSearch from '@blibli/blue-dls-library-icon/dist/Search'

import VariantSectionMppOff from '@vue3/components/RA-Product/mobile/VariantSectionMPPOff'
import VariantSectionMppOn from '@vue3/components/RA-Product/mobile/VariantSectionMPPOn'
import VariantSearchPage from '@vue3/components/RA-Product/mobile/VariantSearchPage'
import commonConstants from '@vue3/app-constants/common-constants.js'
import commonServiceAllDevices from '@vue3/utils/RA-Utils/common-service-all-devices.js'
import commonActions from '@vue3/utils/common-actions.js'

export default {
  name: 'VariantPage',
  props: ['variantData', 'isNeedCorrection'],
  data () {
    return {
      visibleModal: true,
      openSearchPage: false,
      l5ListRequest: {},
      variantItemMap: commonActions.deepCopyObjOrArray(this.variantData),
      pageNumber: 1
    }
  },
  computed: {
    ...mapState(productDetailStore, ['getL5Variants', 'getItemSkuInfo']),
    ...mapState(useCommonStore, ['getBusinessPartner'])
  },
  methods: {
    getDeviceType () {
      return commonActions.getDeviceTypeForPdpView()
    },
    checkMultiPickupEnabled () {
      return commonActions.checkMultiPickupEnabled()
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
    },
    editVariantSection () {
      if (commonActions.getDeviceTypeForPdpView() === 'MTA Android') {
        window.SellerAndroidProductWebInterface.goToEditProductPriceAndStock(this.getItemSkuInfo.productSku)
      } else if (commonActions.getDeviceTypeForPdpView() === 'MTA iOS') {
        window.webkit.messageHandlers.goToEditProductPriceAndStock.postMessage(this.getItemSkuInfo.productSku)
      } else {
        // do nothing
      }
    }
  },
  components: {
    VariantSectionMppOff,
    VariantSectionMppOn,
    BliModal,
    BliHeaderSimple,
    VariantSearchPage,
    BliPagination,
    BliButton,
    BliModalBody,
    BliIconSiSearch
  }
}
