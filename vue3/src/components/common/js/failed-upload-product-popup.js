import { mapState } from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'

import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'

export default {
  name: 'FailedUploadProductPopup',
  props: ['isOnListingPage'],
  computed: {
    ...mapState(useCommonStore, ['getUserDetails'])
  },
  methods: {
    redirectOnAction (selectedAction) {
      if (selectedAction === 'later') {
        if (!this.isOnListingPage) {
          window.location.href = `${window.location.origin}/dashboard/`
        } else {
          this.$emit('closePopUp')
        }
      } else if (selectedAction === 'completePickupPoint') {
        if (!this.getUserDetails.customFields['onboardingSteps'].includes('PICKUP-POINT')) {
          window.location.href = `${window.location.origin}/store/address/create`
        } else if (!this.getUserDetails.customFields['onboardingSteps'].includes('PAYMENT-AND-LEGAL')) {
          window.location.href = `${window.location.origin}/store/payment-legal`
        } else {
          // no-action
        }
      } else {
        // no action
      }
    }
  },
  components: {
    BliModal,
    BliModalBody,
    BliModalHeader,
    BliModalFooter,
    BliButton
  }
}
