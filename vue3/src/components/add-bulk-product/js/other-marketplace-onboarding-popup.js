import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'

export default {
  name: 'OtherMarketPlaceOnboardingPopup',
  data() {
    return {
      visibleModal: true
    }
  },
  methods: {
    closePopup() {
      this.visibleModal = false
      this.$emit('close-other-marketplace-onboarding-popup')
    },
    redirectToOtherMarketplace () {
      this.$router.push({ name: 'uploadFromMarketplace' })
      this.closePopup()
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