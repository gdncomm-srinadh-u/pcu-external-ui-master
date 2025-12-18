
import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'

export default {
  name: 'TooltipComponent',
  props: ['title', 'content'],
  data () {
    return {
      visibleModal: true
    }
  },
  methods: {
    closeTooltip () {
      this.$emit('closeTooltip')
    }
  },
  components: {
    BliModal,
    BliModalBody,
    BliModalHeader
  }
}
