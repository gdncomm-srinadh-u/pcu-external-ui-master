import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliTable from '@blibli/blue.table/dist/table/blue/Table'

export default {
  name: 'TableDialog',
  props: {
    'tableDialogData': Object
  },
  data () {
    return {
      visibleModal: true
    }
  },
  methods: {
    callOnClick (text) {
      this.tableDialogData.confirmAction({type: text, data: this.tableDialogData.data})
    },
    getTableColumns (columnData) {
      const columnList = []
      columnData.forEach(item => {
        columnList.push(item.value)
      })
      return columnList
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliButton,
    BliTable
  }
}
