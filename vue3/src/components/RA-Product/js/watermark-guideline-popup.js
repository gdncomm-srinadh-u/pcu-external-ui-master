import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliIconSiCircleCross from '@blibli/blue-dls-library-icon/dist/CircleCross'
import BliIconSiCircleCheck from '@blibli/blue-dls-library-icon/dist/CircleCheck'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'

export default {
  name: 'WatermarkGuidelinePopup',
  props: ['isMobile'],
  data () {
    return {
      visibleModal: true
    }
  },
  methods: {
    closePopup () {
      this.$emit('close-watermark-popup')
    },
    triggerAction () {
      this.visibleModal = false
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliIconSiCircleCross,
    BliIconSiCircleCheck,
    BliButton
  }
}
