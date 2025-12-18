import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'

import ProductDataMobile from '@vue3/components/RA-Product/mobile/ProductDataMobile'

export default {
  name: 'ProductDataFullView',
  data () {
    return {
      visibleModal: true
    }
  },
  methods: {
    closeProductDetails () {
      this.$emit('closeProductDetails')
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    ProductDataMobile
  }
}
