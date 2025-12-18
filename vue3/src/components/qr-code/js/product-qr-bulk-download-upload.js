import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import promoteStore from '@vue3/app-constants/qr-code-constants.js'
import commonActions from '@vue3/utils/common-actions.js'

import BliIconSiDownload from '@blibli/blue-dls-library-icon/dist/Download'
import BliUploader from '@blibli/blue.uploader/dist/uploader/blue/Uploader'

export default {
  name: 'ProductQrBulkDownloadUpload',
  props: {
    selectedProductQrType: {
      type: String,
      default: ''
    },
    uploadedExcelFile: {
      type: Object,
      default: {}
    }
  },
  data () {
    return {
      productQrDownloadTemplate: promoteStore.productQrDownloadTemplate,
      showExcelFileError: false,
      showExcelFileMaxSizeError: false,
      file: {
        name: '',
        data: null
      },
      refreshUploader: 0
    }
  },
  watch: {
    selectedProductQrType () {
      this.deleteFile()
      this.refreshUploader++
    }
  },
  mounted () {
    this.file = this.uploadedExcelFile
  },
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner']),
  },
  methods: {
    deleteFile () {
      this.file = {
        name: '',
        data: null
      }
      this.showExcelFileError = false
      this.showExcelFileMaxSizeError = false
      this.$emit('uploadedFile', this.file)
    },
    downloadFile () {
      const cncActivated = this.getBusinessPartner.company.cncActivated
      return commonActions.getFilePath(this.selectedProductQrType, cncActivated)
    },
    uploadFile (fileData) {
      const allowedExtensions = /(\.xls|\.xlsx)$/i
      if (allowedExtensions.exec(fileData.file.name)) {
        if (commonActions.checkExcelFileSize(fileData.file.size, promoteStore.bulkMaxSizeInByte)) {
          this.showExcelFileError = false
          this.file.name = fileData.file.name
          this.file.data = fileData.file
          this.$emit('uploadedFile', this.file)
        } else {
          this.showExcelFileMaxSizeError = true
        }
      } else {
        this.showExcelFileError = true
      }
    }
  },
  components: {
    BliIconSiDownload,
    BliUploader
  }
}
