import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

import productConstants from '@vue3/app-constants/ra-product-constants'
import commonActions from '@vue3/utils/common-actions.js'

import BliIconSiLocationWarehouse from '@blibli/blue-dls-library-icon/dist/LocationWarehouse'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'

export default {
  name: 'storeFulfillmentView',
  props: ['pickupPointDetailsByPPCodes'],
  data () {
    return {
      pickupPointObj: productConstants.pickupPoints,
      pickupPointOptions: [],
      pickUpPointDetails: {}
    }
  },
  created () {
    this.init()
  },
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner']),
    ...mapState(productDetailStore, ['getItemSkuInfo']),

    isInstoreSeller () {
      return commonActions.isInstoreSwitchEnabled()
    }
  },
  methods: {
    init () {
      // conditions for cnc, shipping, fbb, instore have to be added
      this.getPickUpPointData()
      for (const key in this.pickupPointObj) {
        if (this.pickupPointObj[key].isShown) {
          this.pickupPointOptions.push(this.pickupPointObj[key])
        }
      }
    },
    getPickUpPointData () {
      let pickUpPointData
      if (productDetailStore().getItemSkuInfo.pickupPointCodes?.length === 1 && this.pickupPointDetailsByPPCodes.length) {
        pickUpPointData = this.pickupPointDetailsByPPCodes.filter(item => item.code === productDetailStore().getItemSkuInfo.pickupPointCodes[0])
        this.pickUpPointDetails = pickUpPointData[0] || {}
      } else {
        this.pickUpPointDetails = {}
      }
    },
    isShowInstoreOption (key) {
      return (!this.isInstoreSeller || key !== 'ra_product.instore_label')
    }
  },
  components: {
    BliTooltip,
    BliIconSiLocationWarehouse,
    BliIconSiCircleInfo,
    BliBadge
  }
}
