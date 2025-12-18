import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliTable from '@blibli/blue.table/dist/table/blue/Table'
import BliTableHeader from '@blibli/blue.table/dist/table/blue/TableHeader'
import BliTableBody from '@blibli/blue.table/dist/table/blue/TableBody'

export default {
  name: 'wholesalePrcieThreshold',
  props: {
    'tableDialogData': Object
  },
  data () {
    return {
      totalTables: [],
      visibleModal: true
    }
  },
  mounted () {
    this.totalTables = Object.keys(this.tableDialogData.values)
  },
  methods: {
    callOnClick (text) {
      this.tableDialogData.confirmAction({
        type: text,
        data: this.tableDialogData.data
      })
    },
    getTableColumnsList (columnData) {
      const columnList = []
      columnData.forEach(item => {
        columnList.push({title: item.value})
      })
      return columnList
    }
  },
  components: {
    BliButton,
    BliModal,
    BliModalHeader,
    BliModalFooter,
    BliModalBody,
    BliTable,
    BliTableHeader,
    BliTableBody
  }
}
