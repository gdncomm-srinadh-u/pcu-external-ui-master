import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliTable from '@blibli/blue.table/dist/table/blue/Table'
import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'

export default {
  name: 'BulkErrorPopup',
  props: ['invalidErrorRowColumnsMap'],
  data () {
    return {
      currentPage: 0,
      pageSize: 50
    }
  },
  computed: {
    paginatedErrors() {
      if (!this.invalidErrorRowColumnsMap || this.invalidErrorRowColumnsMap.length === 0) {
        return []
      }
      const start = this.currentPage * this.pageSize
      return this.invalidErrorRowColumnsMap.slice(start, start + this.pageSize)
    }
  },
  methods: {
    toggleModal () {
      this.$emit('toggle-error-modal')
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliButton,
    BliTable,
    BliPagination
  }
}