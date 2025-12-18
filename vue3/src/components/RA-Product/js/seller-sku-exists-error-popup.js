import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliTable from '@blibli/blue.table/dist/table/blue/Table'
import BliTableHeader from '@blibli/blue.table/dist/table/blue/TableHeader'
import BliTableBody from '@blibli/blue.table/dist/table/blue/TableBody'

export default {
  name: 'SellerSkuExistsErrorPopup',
  props: {
    sellerSkuInfo: {
      type: Array,
      default: () => []
    }
  },
  data () {
    return {
      tableHeaders: [{title: 'product-detail.variant_name'}, {title: 'add-new-product.merchant-sku'}]
    }
  },
  methods: {
    closeSellerSkuExistsErrorPopup () {
      this.$emit('close-seller-sku-exists-error-popup')
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliButton,
    BliTable,
    BliTableHeader,
    BliTableBody
  }
}