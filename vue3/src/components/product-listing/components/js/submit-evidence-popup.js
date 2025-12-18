import commonAction from '@vue3/utils/common-actions'
import productListingConstants from '@vue3/app-constants/product-listing-constants'

import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliIconSiOpenNew from '@blibli/blue-dls-library-icon/dist/OpenNew'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliUploader from '@blibli/blue.uploader/dist/uploader/blue/Uploader'
import BliTextArea from '@blibli/blue.text-area/dist/text-area/blue/TextArea'
import BliIconSiPlus from '@blibli/blue-dls-library-icon/dist/Plus'
import BliIconSiDelete from '@blibli/blue-dls-library-icon/dist/Delete'

export default {
  name: 'submit-evidence-popup',
  props: ['productDetails'],
  data () {
    return {
      visibleModal: true,
      evidenceFile: [],
      submitRequest: {
        productSku: this.productDetails.productSku,
        evidenceFilePath: [],
        evidenceUrl: [],
        notes: ''
      },
      isValidUrl: [],
      showPdfFileMaxSizeError: false,
      showPdfWrongFormatError: false,
      noOfUrlInput: 1,
      maxFileLength: productListingConstants.submitEvidenceMaxFileLength,
      maxFileSize: productListingConstants.maxEvidenceFileSize
    }
  },
  computed: {
    disableSubmitButton () {
      const isValidUrlLength =  this.isValidUrl.filter(item => item).length === this.submitRequest?.evidenceUrl?.length
      const nonEmptyUrls = this.submitRequest.evidenceUrl.filter(item => item)
      return !(isValidUrlLength && (nonEmptyUrls.length|| this.evidenceFile.length))
    }
  },
  methods: {
    closeSubmitEvidencePopup (isEvidenceSubmit) {
      this.submitRequest.evidenceUrl = this.submitRequest.evidenceUrl.filter(item => item)
      this.$emit('close-submit-evidence-popup', {isEvidenceSubmit, evidenceFile: this.evidenceFile, submitRequest: this.submitRequest})
    },
    getImagePath (image) {
      return commonAction.getImgPath(image, true, true)
    },
    openPdpPage (pdpUrl) {
      window.open(pdpUrl, '_blank')
    },
    uploadFile (fileData) {
      const allowedExtensions = productListingConstants.evidenceSubmitFileTypes
      if (Object.values(fileData).length) {
        if (this.evidenceFile.length === this.maxFileLength) {
          commonAction.showToaster('danger', this.$t('product-listing.max-files-error'))
        } else if (!allowedExtensions.exec(Object.values(fileData)[0].name)){
          commonAction.showToaster('danger', this.$t('product-listing.in-valid-format-error'))
        } else if (Object.values(fileData)[0].size > this.maxFileSize) {
          commonAction.showToaster('danger', this.$t('product-listing.max-file-size-error'))
        } else {
          // do nothing
        }
        if (!(allowedExtensions.exec(Object.values(fileData)[0]?.name) &&
          this.evidenceFile.length <= this.maxFileLength &&
          Object.values(fileData)[0]?.size <= this.maxFileSize)) {
          this.evidenceFile.splice(this.evidenceFile.length - 1, 1)
        }
      }
    },
    validateUrl (value, index) {
      this.isValidUrl[index-1] = value ? commonAction.isValidURL(value) : true
    },
    addUrlInput () {
      this.submitRequest.evidenceUrl.push('')
      this.isValidUrl.push(true)
      ++this.noOfUrlInput 
    },
    removeUrlInput (index) {
      this.isValidUrl.splice(index, 1)
      this.submitRequest.evidenceUrl.splice(index, 1)
      --this.noOfUrlInput
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliButton,
    BliBanner,
    BliIconSiOpenNew,
    BliField,
    BliTextField,
    BliUploader,
    BliTextArea,
    BliIconSiPlus,
    BliIconSiDelete
  }
}