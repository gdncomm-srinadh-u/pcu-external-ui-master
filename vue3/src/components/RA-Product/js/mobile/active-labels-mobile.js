import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'

import commonConstants from '@vue3/app-constants/common-constants'

export default {
  name: 'ActiveLabelsMobile',
  props: ['activeLabels'],
  data () {
    return {
      visibleModal: true,
      labelsData: {}
    }
  },
  created () {
    commonConstants.promoKeys.push({
      key: 'FREESAMPLE',
      value: 'campaign_promo.free-sample-label',
      helperText: 'product-listing.promo_bundling.have_freesample'
    })
    this.generateLabelsData()
  },
  methods: {
    closeActiveLabelsPopup () {
      this.$emit('closeActiveLabelsPopup')
    },
    generateLabelsData () {
      for (let promoKey of commonConstants.promoKeys) {
        for (let label of this.activeLabels) {
          if (promoKey.key === label) {
            this.labelsData[promoKey.key] = {
              labelText: promoKey.value,
              helperText: promoKey.helperText
            }
          }
        }
      }
    }
  },
  components: {
    BliModal,
    BliModalBody,
    BliModalHeader
  }
}
