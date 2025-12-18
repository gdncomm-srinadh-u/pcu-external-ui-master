import { mapState } from 'pinia'
import { useCommonStore } from '@vue3/store/module/common-store'
import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'

export default {
  name: 'SellerPenaltyErrorPopup',
  props: {
    cancelBtnText: {
      type: String,
      default: 'seller_penalty.check_product_list'
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getSellerPenaltyData'])
  },
  methods: {
    navigateToPenaltyPage () {
      window.open(this.getSellerPenaltyData.tickerAction.url, '_blank')
    },
    closeSellerPenaltyErrorPopup () {
      this.$emit('close-seller-penalty-popup')
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliButton
  }
}