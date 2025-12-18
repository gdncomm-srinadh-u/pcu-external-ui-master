import {useCommonStore} from '@vue3/store/module/common-store'
import {productAssemblyStore} from '@vue3/store/module/product-assembly.store.js'

import commonActions from '@vue3/utils/common-actions'
import productAssemblyService from '@vue3/utils/product-assembly-service.js'
import {bundleHistoryPopupParams} from '@vue3/app-constants/bundling-constant'

import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliTable from '@blibli/blue.table/dist/table/blue/Table'
import BliTableHeader from '@blibli/blue.table/dist/table/blue/TableHeader'
import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'

export default {
  name: 'BundleHistoryPopup',
  props: ['requestFormNumber'],
  data () {
    return {
      tableContent: [],
      tableContentMetadata: {},
      titles: [
        {title: this.$t('product_assembly.date'), sortable: true}, 
        {title: this.$t('product_assembly.activity'), sortable: false}, 
        {title: this.$t('product_assembly.description'), sortable: false}, 
        {title: this.$t('product_assembly.approved_by'), sortable: false}],
      historyParams: JSON.parse(JSON.stringify(bundleHistoryPopupParams))
    }
  },
  created () {
    this.getHistoryPopupDetails()
  },
  methods: {
    closePopup () {
      this.$emit('closeHistoryPopup')
    },
    getHistoryPopupDetails () {
      this.historyParams.requestFormNumber = this.requestFormNumber
      useCommonStore().mutateTextLoader(true)
      productAssemblyStore().getproductAssemblyHistory({
        params: this.historyParams,
        successCB: this.callOnProductAssemblyHistorySuccess,
        vm: this
      })
    },
    callOnProductAssemblyHistorySuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.setHistoryTableContent(response.content)
      this.tableContentMetadata = JSON.parse(JSON.stringify(response.pageMetaData))
    },
    setHistoryTableContent (tableContent) {
      const response = JSON.parse(JSON.stringify(tableContent || []))
      this.tableContent = response.map(item => {
        return {
          date: commonActions.formateDate(item['createdDate']),
          activity: productAssemblyService.getBundleRequestStatus(item['activity']),
          description: item['notes'],
          action: item['createdBy']
        }
      })
    },
    getPaginatedData (page) {
      this.historyParams.page = page - 1
      this.getHistoryPopupDetails()
    },
    sortDate (event) {
      if (event.index === 0) {
        this.historyParams.sortOrder = this.historyParams.sortOrder === 'ASC' ? 'DESC' : 'ASC'
        this.getHistoryPopupDetails()
      }
    }
  }, 
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliTable,
    BliTableHeader,
    BliPagination
  }
}
