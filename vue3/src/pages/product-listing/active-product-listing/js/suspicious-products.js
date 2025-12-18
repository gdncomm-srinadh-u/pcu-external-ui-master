import {mapState} from 'pinia'
import TableComponent from '@vue3/components/product-listing/table/Table'
import {productListingStore} from '@vue3/store/module/product-listing-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import submitEvidencePopup from '@vue3/components/product-listing/components/SubmitEvidencePopup'
import seeEvidencePopup from '@vue3/components/product-listing/components/SeeEvidencePopup'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import commonAction from '@vue3/utils/common-actions'

import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliPaginationInput from '@blibli/blue.pagination/dist/pagination/blue/PaginationInput'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'

export default {
  name: 'suspiciousProducts',
  data () {
    return {
      params: {
        'businessPartnerCode': '',
        'page': 0,
        'size': 50,
        'sortOrder': 'asc'
      },
      selectedItems: [],
      sortingColumns: ['reported_date'],
      columns: ['product_name', 'category', 'reported_date', 'reporter', 'action'],
      options: ['brand', 'image', 'evidence_requested_reason', 'evidence_submitted_message'],
      actions: ['see_evidence', 'upload_evidence', 'evidence_requested_reason'],
      currentPage: 1,
      isSubmitEvidencePopup: false,
      productDetails: {},
      dialogData: {},
      openDLSDialog: false,
      isSeeEvidencePopupOpen: false,
      uploadFileCount: 0
    }
  },
  created () {
    this.getSuspiciousProductsList()
  },
  computed: {
    ...mapState(productListingStore, ['suspiciousProductList']),
    ...mapState(useCommonStore, ['getBusinessPartner'])
  },
  methods : {
    getSuspiciousProductsList (page = 0) {
      this.params.page = page
      this.params.businessPartnerCode =  useCommonStore().getBusinessPartner.businessPartnerCode
      useCommonStore().mutateTextLoader(true)
      productListingStore().fetchSuspiciousProducts({
        params: this.params,
        vm: this
      })
    },
    getPaginatedData (pageNumber) {
      if (pageNumber - 1 >= 0) {
        this.getSuspiciousProductsList(pageNumber - 1)
      }
    },
    tableActions (actionData) {
      this.productDetails = commonAction.deepCopyObjOrArray(actionData.data)
      if (actionData.type === 'uploadEvidence') {
       this.toggleSubmitEvidencePopup()
      } else if (actionData.type === 'seeEvidence'){
        this.productDetails.evidenceUrl = this.productDetails.evidenceUrl.length ? this.productDetails.evidenceUrl.split(',') : []
        this.productDetails.evidenceFilePath = this.productDetails.evidenceFilePath.length ? this.productDetails.evidenceFilePath.split(',') : []
        this.toggleSeeEvidencePopup()
      } else {
        this.params.sortOrder = this.params.sortOrder === 'asc' ? 'desc': 'asc'
        this.getSuspiciousProductsList()
      }
    },
    toggleSeeEvidencePopup () {
      this.isSeeEvidencePopupOpen = !this.isSeeEvidencePopupOpen
    },
    toggleSubmitEvidencePopup (data) {
      this.isSubmitEvidencePopup = !this.isSubmitEvidencePopup
      if (data && data.isEvidenceSubmit) {
        this.showSubmitConfirmationPopup(data)
      }
    },
    showSubmitConfirmationPopup(data) {
      this.openDLSDialog = true
      this.dialogData = {
        type: 'alert',
        title: `${this.$t('product-listing.submit-evidence-for-sku', {skuCode: this.productDetails.productSku})}`,
        text: `${this.$t(
          'product-listing.submit-evidence-confirmation-msg'
        )}`,
        cancelButtonText: this.$t('product-listing.dialog_property.CANCEL'),
        confirmButtonText: this.$t('product-listing.bulk_update.submit'),
        confirmAction: this.submitEvidence,
        data
      }
    },
    submitEvidence (details) {
      this.openDLSDialog = false
      if (details.type !== 'cancel') {
        useCommonStore().mutateTextLoader(true)
        if (details?.data?.evidenceFile?.length) {
          details.data.evidenceFile.forEach(item => {
            productListingStore().uploadEvidenceFile({
              params: {
                multipartFile: item,
                keyword: this.productDetails.productSku,
                processFileType: 'EVIDENCE_FILE'
              },
              successCB: this.callOnUploadEvidenceSuccess,
              vm: this,
              data: details.data
            })
          })
        } else {
          this.callEvidenceSubmitAPi(details.data)
        }
      }
    },
    callOnUploadEvidenceSuccess (response, data) {
      ++this.uploadFileCount
      data.submitRequest.evidenceFilePath.push(response.filePath)
      data.submitRequest.productSku = this.productDetails.productSku
      if (this.uploadFileCount === data?.evidenceFile?.length) {
        this.callEvidenceSubmitAPi(data)
      }
    },
    callEvidenceSubmitAPi (data) {
      data.submitRequest.evidenceFilePath = data.submitRequest.evidenceFilePath?.join(',')
      data.submitRequest.evidenceUrl = data.submitRequest.evidenceUrl?.join(',')
      productListingStore().submitEvidence({
        requestBody: data.submitRequest,
        successCB: this.callOnSubmitEvidenceSuccess,
        vm: this
      })
    },
    callOnSubmitEvidenceSuccess () {
      useCommonStore().mutateTextLoader(false)
      commonAction.showDLSToaster(this, 'success', this.$t('product-listing.evidence-submitted'))
      this.getSuspiciousProductsList(0)
    }
  },
  components: {
    TableComponent,
    BliPagination,
    BliPaginationInput,
    BliBanner,
    submitEvidencePopup,
    DlsDialogBox,
    seeEvidencePopup
  }
}