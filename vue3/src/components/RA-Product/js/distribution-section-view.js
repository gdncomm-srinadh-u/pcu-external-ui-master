import {mapState} from 'pinia'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {useCommonStore} from '@vue3/store/module/common-store'

import BliIconSiOrder from '@blibli/blue-dls-library-icon/dist/Order'
import BliIconSiChevronUp from '@blibli/blue-dls-library-icon/dist/ChevronUp'
import BliIconSiChevronDown from '@blibli/blue-dls-library-icon/dist/ChevronDown'
import BliTable from '@blibli/blue.table/dist/table/blue/Table'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliIconSiCircleCheck from '@blibli/blue-dls-library-icon/dist/CircleCheck'
import BliIconSiCircleCross from '@blibli/blue-dls-library-icon/dist/CircleCross'
import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'

import distributionObj from '@vue3/app-constants/distribution-object'
import UomPopupView from '@vue3/components/RA-Product/UomPopupView'

export default {
  name: 'DistributionSectionView',
  data () {
    return {
      isDistributionTableVisible: false,
      distributionTableHeader: ['variant', 'omnichannel_sku', 'expiry', 'origin', 'uom_and_ean_upc'],
      distributionDetails: {},
      distributionDetailsMetaData: {},
      isUomPopupViewOpen: false,
      distributionListingParams: JSON.parse(JSON.stringify(distributionObj.distributionListingParams)),
      getDistributionDetailApiFail: false,
      uomDetails: []
    }
  },
  computed: {
    ...mapState(productDetailStore, ['getItemSkuInfo', 'getItemDistributionSkuCodeMap', 'getItemBasicDetailsByProductSkuItemCodeMap'])
  },
  methods: {
    toggleDistributionTableView () {
      this.isDistributionTableVisible = !this.isDistributionTableVisible
      // added getter check, to aviod the API call even when data is there
      if (this.isDistributionTableVisible && !Object.keys(this.getItemDistributionSkuCodeMap).length) {
        this.getDistributionDetails()
      }
    },
    getDistributionDetailsOnSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.getDistributionDetailApiFail = false
      this.distributionDetails = JSON.parse(JSON.stringify(this.getItemDistributionSkuCodeMap))
      this.distributionDetailsMetaData = JSON.parse(JSON.stringify(response?.body?.metadata))
    },
    getDistributionDetailsOnFail () {
      useCommonStore().mutateTextLoader(false)
      this.getDistributionDetailApiFail = true
    },
    toggleUomViewPopup (uomData=[]) {
      this.isUomPopupViewOpen = !this.isUomPopupViewOpen
      this.uomDetails = uomData
    },
    getTotalEanUpc (uomData) {
      return (uomData || []).reduce((sum, item) => sum + item.upcEanList.length, 0)
    },
    getDistributionDetails () {
      useCommonStore().mutateTextLoader(true)
      productDetailStore().getDistributionDetails({
        productCode: this.getItemSkuInfo.productCode,
        params: {
          needDistributionInfoResponse: false,
          page: this.distributionListingParams.page,
          size: this.distributionListingParams.size
        },
        successCB: this.getDistributionDetailsOnSuccess,
        errorCB: this.getDistributionDetailsOnFail
      })
    },
    getPaginatedDistributionDetails (page) {
      if (page !== this.distributionDetailsMetaData.page + 1) {
        this.distributionListingParams.page = page - 1
        this.getDistributionDetails()
      }
    }
  },
  components: {
    BliIconSiOrder,
    BliIconSiChevronUp,
    BliIconSiChevronDown,
    BliTable,
    BliTooltip,
    BliIconSiCircleInfo,
    BliIconSiCircleCheck,
    BliIconSiCircleCross,
    BliPagination,
    BliButton,
    UomPopupView
  }
}
