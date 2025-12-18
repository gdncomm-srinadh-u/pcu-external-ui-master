import {useCommonStore} from '@vue3/store/module/common-store'
import {productAssemblyStore} from '@vue3/store/module/product-assembly.store.js'

import commonActions from '@vue3/utils/common-actions'
import ProductListingUtils from '@vue3/utils/product-listing-utils'

import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliUploader from '@blibli/blue.uploader/dist/uploader/blue/Uploader'

export default {
  name: 'MassUploadPopup',
  props: ['requestPageName'],
  data () {
    return {
      showExcelFileError: false,
      file: {
        name: null,
        data: null
      },
      requestType: this.requestPageName.requestType,
      routeName: '',
      errorStates: [{error: false}]
    }
  },
  created () {
    if (this.requestType === 'TRANSFER_REQUEST') {
      this.routeName = 'transferRequestListing'
    } else {
      this.routeName = this.requestType === 'DISASSEMBLY_REQUEST' ? 'disassemblyListing' : 'assemblyListing'
    }
  },
  methods: {
    downloadTemplate () {
      useCommonStore().mutateTextLoader(true)
      productAssemblyStore().downloadExcelTemplate({
        requestType: this.requestType,
        successCB: this.downloadTemplateSuccess,
        vm: this
      })
    },
    getDownloadFileName () {
      if (this.requestType === 'TRANSFER_REQUEST') {
        return 'transfer_request'
      }
      return this.requestType === 'DISASSEMBLY_REQUEST' ? 'disassembly_request' : 'assembly_request'
    },
    downloadTemplateSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      const fileName = this.getDownloadFileName()
      ProductListingUtils.downloadExcelFile(response, `${fileName}_template.xlsx`)
      commonActions.showDLSToaster(this, 'success', this.$t('ra_product.dowload_success_toaster'))
    },
    closeMassUploadPopup () {
      this.uploadFile()
      this.$emit('close-popup')
    },
    chooseFile (uploadedFile) {
      if (Object.values(uploadedFile).length) {
        if (uploadedFile.file) {
          if (this.file.name) {
            this.deleteFile(uploadedFile.file)
          } else {
            this.uploadExcelFile(uploadedFile.file)
          }
        }
      }
    },
    uploadExcelFile (file) {
      if (file) {
        const checkExcelType = file?.name?.split('.')
        if (checkExcelType?.includes('xlsx') && this.checkFileSize(file)) {
          this.showExcelFileError = false
          this.errorStates[0].error = false
          this.file['name'] = file.name
          this.file['data'] = file
        } else {
          this.showExcelFileError = true
          this.errorStates[0].error = true
        }
      }
    },
    checkFileSize (fileData) {
      return Math.round(fileData.size / 1000000) <= 25
    },
    deleteFile (file) {
      this.removeExcelFile()
      this.uploadExcelFile(file)
    },
    removeExcelFile () {
      this.file = {
        name: null,
        data: null
      }
    },
    uploadFile () {
      useCommonStore().mutateTextLoader(true)
      productAssemblyStore().assemblyMassUploadExcel({
        reqBody: this.file,
        requestType: this.requestType,
        successCB: this.callOnTemplateUploadSuccess,
        errorCB: this.callOnTemplateUploadFailure
      })
    },
    callOnTemplateUploadSuccess () {
      useCommonStore().mutateTextLoader(false)
      commonActions.showDLSToaster(this, 'success', this.$t('product_assembly.mass_upload_success'))
      this.$router.push({name: this.routeName})
    },
    callOnTemplateUploadFailure (error) {
      useCommonStore().mutateTextLoader(false)
      commonActions.toasterOnApiFail(error)
      this.$router.push({name: this.routeName})
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliBanner,
    BliButton,
    BliUploader
  }
}
