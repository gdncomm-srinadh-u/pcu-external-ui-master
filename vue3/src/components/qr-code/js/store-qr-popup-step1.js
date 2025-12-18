import QrTypeOptions from '@vue3/components/qr-code/QrTypeOptions'
import QrPickupPoint from '@vue3/components/qr-code/QrPickupPoint'
import promoteStore from '@vue3/app-constants/qr-code-constants.js'

export default {
  name: 'storeQrPopupStep1',
  props: {
    selectedPickupPointType: {
      type: String,
      default: ''
    },
    selectedPickupPointsObj: {
      type: Object,
      default: {}
    },
    pickupPointApiSuccess: {
      type: Boolean,
      default: false
    },
    selectedFilters: {
      type: Object,
      default: {}
    }
  },
  data () {
    return {
      visibleModal: true,
      pickupPointOptions: promoteStore.pickupPointOptionsStore
    }
  },
  methods: {
    selectPickupPointType (type) {
      this.$emit('selectPickupPointType', type)
      this.selectedPickupPoints()
    },
    getPickupPointDetails (storeFilterData) {
      this.$emit('fetchStoreList', storeFilterData)
    },
    selectedPickupPoints (ppData = {}) {
      this.$emit('selectedPickupPoints', ppData)
    }
  },
  components: {
    QrTypeOptions,
    QrPickupPoint
  }
}
