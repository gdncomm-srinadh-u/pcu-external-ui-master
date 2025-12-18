import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'

import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliTable from '@blibli/blue.table/dist/table/blue/Table'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'

import commonActions from '@vue3/utils/common-actions'
import productListingConstants from '@vue3/app-constants/product-listing-constants'

export default {
  name: 'ConsignmentFormPopup',
  props: ['itemSku'],
  data () {
    return {
      visibleModal: true,
      requestConsignmentLink: '',
      consignmentTitles: ['createdDate', 'status', 'consignmentCode'],
      consignmentFormList: {
        content: [],
        pageMetaData: {}
      },
      params: JSON.parse(JSON.stringify(productListingConstants.consignmentFormParams))
    }
  },
  created () {
    this.getConsignmentList()
  },
  methods: {
    getConsignmentList () {
      useCommonStore().mutateTextLoader(true)
      productListingStore().getConsignmentDetails({
        itemSku: this.itemSku,
        params: this.params,
        successCB: this.getConsignmentDetailsSuccess,
        vm: this
      })
    },
    getConsignmentDetailsSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.consignmentFormList = JSON.parse(JSON.stringify(response))
    },
    getFormattedDate (date) {
      return `${commonActions.getDateByFormatWithoutTime(date, 'DD/MM/YYYY')} - ${commonActions.getFormattedTime(date)}`
    },
    getFbbConsignmentUrl (consignmentCode) {
      const baseUrl = `${window.location.origin}/fbb/consignment`
      if (consignmentCode) {
        return `${baseUrl}-details/form?documentNumber=${consignmentCode}`
      } else {
        return `${baseUrl}/form`
      }
    },
    closeConsignmentPopup () {
      this.visibleModal = false
      this.$emit('close-consignment-popup')
    },
    getPaginatedData (page) {
      this.params.page = page - 1
      this.getConsignmentList()
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliPagination,
    BliTable,
    BliBadge
  }
}
