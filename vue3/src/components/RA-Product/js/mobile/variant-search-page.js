import { mapState } from 'pinia'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {useCommonStore} from '@vue3/store/module/common-store'

import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliHeaderSimple from '@blibli/blue.header-simple/dist/header-simple/blue/HeaderSimple'
import BliSearchBar from '@blibli/blue.search-bar/dist/search-bar/blue/SearchBar'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliIconSiArrowLeft from '@blibli/blue-dls-library-icon/dist/ArrowLeft'
import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'

import commonConstants from '@vue3/app-constants/common-constants.js'
import commonServiceAllDevices from '@vue3/utils/RA-Utils/common-service-all-devices.js'
import VariantSectionMppOff from '@vue3/components/RA-Product/mobile/VariantSectionMPPOff'
import VariantSectionMppOn from '@vue3/components/RA-Product/mobile/VariantSectionMPPOn'
import ScreenLoaderWithText from '@vue3/components/common/ScreenLoaderWithText'
import commonActions from '@vue3/utils/common-actions.js'

export default {
  name: 'VariantSearchPage',
  props: ['isNeedCorrection'],
  data () {
    return {
      visibleModal: true,
      searchKey: '',
      variantItemMap: {},
      noResultFound: false,
      pageNumber: 0
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner', 'showTextLoader']),
    ...mapState(productDetailStore, ['getItemSkuInfo', 'getL5Variants'])
  },
  methods: {
    resetSearchKey () {
      this.searchKey = ''
      this.searchVariant()
    },
    searchVariant () {
      const l5Listrequest = {
        businessPartnerCode: this.getBusinessPartner.businessPartnerCode,
        needCorrection: this.isNeedCorrection,
        productCode: this.getItemSkuInfo.productCode,
        productSku: this.getItemSkuInfo.productSku,
        keyword: this.searchKey
      }
      const reqParam = {
        page: this.pageNumber,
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
    callOnProductItemPickupPointSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.noResultFound = false
      this.pageNumber = 0
      this.variantItemMap = {}
      if (this.searchKey && response.content.length) {
        this.variantItemMap = commonServiceAllDevices.getVariantList(this.variantItemMap)
      } else if (!response.content.length && this.searchKey.length) {
        this.variantItemMap = {}
        this.noResultFound = true
      } else {
        // do nothing
      }
    },
    gotoPage (pageNumber) {
      this.pageNumber = pageNumber
      this.searchVariant()
    },
    checkMultiPickupEnabled () {
      return commonActions.checkMultiPickupEnabled()
    }
  },
  components: {
    BliHeaderSimple,
    BliModal,
    BliModalBody,
    VariantSectionMppOff,
    VariantSectionMppOn,
    ScreenLoaderWithText,
    BliPagination,
    BliSearchBar,
    BliTextField,
    BliIconSiArrowLeft,
    BliEmptyState
  }
}
