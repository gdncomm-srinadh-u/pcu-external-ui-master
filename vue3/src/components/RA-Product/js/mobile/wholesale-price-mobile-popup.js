import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'

export default {
  name: 'WholesalePriceMobilePopup',
  props: ['itemData'],
  data () {
    return {
      visibleModal: true
    }
  },
  methods: {
    getWholesalePrice (sellingPrice, discount) {
      return Math.round(sellingPrice - ((discount / 100) * sellingPrice))
    },
    closeWholesaleDetails () {
      this.$emit('closeWholesalePopup')
    }
  },
  components: {
    BliModal,
    BliModalBody,
    BliModalHeader,
    BliBadge
  }
}
