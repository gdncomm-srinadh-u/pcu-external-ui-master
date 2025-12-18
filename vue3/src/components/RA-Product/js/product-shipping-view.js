import {mapState} from 'pinia'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

import commonActions from '@vue3/utils/common-actions.js'

import BliIconSiUspFastDelivery from '@blibli/blue-dls-library-icon/dist/UspFastDelivery'

export default {
  name: 'productShippingView',
  props: ['pickupPointDetailsByPPCodes'],
  data () {
    return {
      selectedLogisitcs: [],
      pickUpPointDetails: {}
    }
  },
  computed: {
    ...mapState(productDetailStore, ['getItemSkuInfo']),
    getDimensionsValue() {
      if (!this.getItemSkuInfo?.length) {
        return '-';
      }
      return `(${this.getItemSkuInfo.length}x${this.getItemSkuInfo.width}x${this.getItemSkuInfo.height}) cm, ${this.getItemSkuInfo.shippingWeight} kg`;
    }
  },
  mounted () {
    this.updateSelectedLogisitcs()
    this.setDataBasedOnDeviceType()
  },
  methods: {
    updateSelectedLogisitcs () {
      this.selectedLogisitcs = productDetailStore().getItemSkuInfo.productLevel3Logistics?.filter(item => item.selected)
    },
    getFormatedPreOrderDate (longDate) {
      return commonActions.getDateByFormatWithoutTime(longDate, 'DD/MM/YYYY')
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
    setDataBasedOnDeviceType () {
      if (commonActions.getDeviceTypeForPdpView() !== 'Web') {
        this.getPickUpPointData()
      }
    }
  },
  components: {
    BliIconSiUspFastDelivery
  }
}
