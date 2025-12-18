import { mapState } from 'pinia'

import { useCommonStore } from '@vue3/store/module/common-store'
import commonConstants from '@vue3/app-constants/common-constants'

import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliIconSiOpenNew from '@blibli/blue-dls-library-icon/dist/OpenNew'
import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'

export default {
  name: 'pickupPointTable',
  props: ['pickupPointsList', 'selectedPickupPoints', 'maxSelectionLimitReached'],
  data () {
    return {
      pickupPointUrl: commonConstants.pickupPointPageUrl
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner'])
  },
  methods: {
    selectPickupPoint (pickupPoint) {
      this.$emit('selectPickupPoint', pickupPoint)
    },
    getPickupPointSelectedStatus (ppCode) {
      return !!this.selectedPickupPoints[ppCode]
    }
  },
  components: {
    BliCheckbox,
    BliBadge,
    BliIconSiOpenNew,
    BliEmptyState
  }
}
