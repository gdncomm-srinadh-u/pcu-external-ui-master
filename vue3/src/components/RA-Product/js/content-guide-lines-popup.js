import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'

export default {
  name: 'ContentGuideLinesPopup',
  data () {
    return {
      visibleModal: true
    }
  },
  methods: {
    closePopup () {
      this.$emit('close-content-guidelines-popup')
    }
  },
  components: {
    BliButton,
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter
  }
}
