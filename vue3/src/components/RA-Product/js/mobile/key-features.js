// import { BliModal } from '@blibli/blue-internal/dist/components/modal'
// import { BliHeader } from '@blibli/blue-internal/dist/add-ons/header'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import sanitize from '@vue3/directives/sanitize'
import validationObj from '@vue3/app-constants/validation-object'
import calculateProductScoring from '@vue3/utils/product-scoring/calculate-product-score-service'
import productDetailSectionService from '@vue3/utils/RA-Utils/product-detail-section-service.js'
import BliToast from '@blibli/blue.toast/dist/toast/blue/toast-index'

export default {
  name: 'KeyFeatures',
  props: ['isNeedCorrection', 'vendorNeedCorrectionData'],
  data () {
    return {
      visibleModal: true,
      isDlsDialogBoxOpen: false,
      dialogData: {},
      validator: {
        usp: {}
      },
      mobileValidator: {
        usp: {}
      }
    }
  },
  created () {
    this.generateValidator()
  },
  mounted () {
    this.init()
  },
  methods: {
    init () {
      if (this.mobileValidator.usp.value && this.$refs && this.$refs.usp) {
        this.$refs.usp.value = this.mobileValidator.usp.value
      }
    },
    generateValidator () {
      this.validator.usp = validationObj.nonMandatoryFieldObj.productData.usp
      this.mobileValidator.usp = JSON.parse(JSON.stringify(this.validator.usp))
    },
    goToPreviousPage () {
      this.dialogData = {
        type: 'alert',
        title: this.$t('ra_product.back_to_previous_page'),
        text: this.$t('ra_product.back_to_previous_page_text'),
        cancelButtonText: this.$t('ra_product.stay_on_this_page'),
        confirmButtonText: this.$t('ra_product.back_to_previous_page'),
        confirmAction: this.closeDialogBox
      }
      this.isDlsDialogBoxOpen = true
    },
    closeDialogBox (data) {
      this.isDlsDialogBoxOpen = false
      if (data.type === 'confirm') {
        this.goToBackPage()
      }
    },
    goToBackPage () {
      this.$emit('closeMobileKeyFeatures')
    },
    saveKeyFeatures () {
      if (this.mobileValidator.usp.isValid) {
        this.calculateProductScore('usp', this.mobileValidator.usp.value)
        validationObj.nonMandatoryFieldObj.productData.usp = this.mobileValidator.usp
        this.goToBackPage()
      } else {
        BliToast.open({
          text: this.$t('add-new-product.max-charachters'),
          status: 'error'})
      }
    },
    calculateProductScore (fieldName, fieldVal) {
      calculateProductScoring.generateProductScore(fieldName, fieldVal)
    },
    isNeedRevision (fieldName) {
      return productDetailSectionService.isNeedRevision(fieldName, this.isNeedCorrection, this.vendorNeedCorrectionData)
    },
    isRevised (fieldName) {
      return productDetailSectionService.isRevised(fieldName, this.isNeedCorrection, this.vendorNeedCorrectionData)
    },
    madeCorrectionToFields (field) {
      productDetailSectionService.madeCorrectionToFields(field, this.isNeedCorrection, this.vendorNeedCorrectionData, this)
    },
    validateData (name) {
      productDetailSectionService.validateData(name, this.mobileValidator)
    },
    focusUspField () {
      productDetailSectionService.focusUspField(this, this.mobileValidator)
    },
    blurUspField () {
      productDetailSectionService.blurUspField(this, this.mobileValidator)
    },
    keyUpUspField (event) {
      productDetailSectionService.keyUpUspField(event, this, this.mobileValidator)
    },
    onPasteUspField (evt) {
      productDetailSectionService.onPasteUspField(evt, this, this.mobileValidator)
    },
    typeInTextarea (newText, el = document.activeElement) {
      productDetailSectionService.typeInTextarea(newText, el)
    },
    checkUspLength () {
      return productDetailSectionService.checkUspLength(this.mobileValidator)
    },
    resize () {
      const element = this.$refs['usp']
      element.style.height = '18px'
      element.style.height = `${element.scrollHeight}px`
    }
  },
  directives: {
    sanitize
  },
  components: {
    // BliModal,
    // BliHeader,
    DlsDialogBox
  }
}
