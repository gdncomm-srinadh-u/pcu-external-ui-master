import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'

import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliUploader from '@blibli/blue.uploader/dist/uploader/blue/Uploader'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'


import commonAction from '@vue3/utils/common-actions'


export default {
  name: 'BulkArchive',
  props: ['requestObj'],
  data () {
    return {
      archiveFile: [],
      file: {
        name: null,
        data: null,
        params: null
      },
      downloadExcelPath: ''
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getTemplateDownloadPathMap'])
  },
  created () {
    const staticImagePath = commonAction.getStaticImgURL()
    this.downloadExcelPath = `${staticImagePath}${this.getTemplateDownloadPathMap.ARCHIEVE_TEMPLATE}`
  },
  methods: {
    closeBulkArchive () {
      this.$emit('closeBulkUpload', 'isBulkArchive')
    },
    chooseFile (event) {
      if (event.file) {
        this.file.name = event.file.name
        this.file.data = event.file
      }
    },
    templateBulkArchive () {
      this.$emit('closeBulkUpload', 'isBulkArchive')
      useCommonStore().mutateTextLoader(true)
      productListingStore().templateBulkArchive({
        reqBody: this.file,
        successCB: this.bulkArchiveSuccess,
        errorCB: this.bulkArchiveFailure
      })
    },
    bulkArchiveSuccess (successMsg) {
      commonAction.showDLSToaster(this, 'success', successMsg)
      setTimeout(() => {
        productListingStore().fetchActiveProducts({
          requestBody: this.requestObj.requestBody,
          params: this.requestObj.params,
          vm: this
        })
      }, 5000)
    },
    bulkArchiveFailure (error) {
      useCommonStore().mutateTextLoader(false)
      commonAction.showDLSToaster(this, 'danger', error.body?.errorMessage)
    },
    isPPAccessFeatureAndMultiPickupEnabled () {
      return commonAction.isPPAccessFeatureAndMultiPickupEnabled()
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliUploader,
    BliButton,
    BliBanner
  }
}
