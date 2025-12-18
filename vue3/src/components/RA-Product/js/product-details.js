import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {productOptimisationStore} from '@vue3/store/module/product-optimisation-store'

import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliIconSiProductCreate from '@blibli/blue-dls-library-icon/dist/ProductCreate'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextArea from '@blibli/blue.text-area/dist/text-area/blue/TextArea'
import BliIconSiAlert from '@blibli/blue-dls-library-icon/dist/Alert'
import BliIconSiCircleCheck from '@blibli/blue-dls-library-icon/dist/CircleCheck'
import BliIconSiNotes from '@blibli/blue-dls-library-icon/dist/Notes'
import BliIconSiChevronDown from '@blibli/blue-dls-library-icon/dist/ChevronDown'
import BliIconSiChevronUp from '@blibli/blue-dls-library-icon/dist/ChevronUp'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliIconSiLike from '@blibli/blue-dls-library-icon/dist/Like'
import BliIconSiDislike from '@blibli/blue-dls-library-icon/dist/Dislike'

import SizeChart from '@vue3/components/RA-Product/SizeChartInfo'
import ProductSpecification from '@vue3/components/RA-Product/ProductSpecification'
import ProductSpecificationMobile from '@vue3/components/RA-Product/mobile/ProductSpecificationMobile'
import Editor from '@tinymce/tinymce-vue'
import validationObj from '@vue3/app-constants/validation-object'
import calculateProductScoring from '@vue3/utils/product-scoring/calculate-product-score-service'
import productFieldTracker from '@vue3/utils/product-field-tracker.js'
import SectionLoader from '@vue3/components/common/SectionLoader'
import commonActions from '@vue3/utils/common-actions.js'
import commonConstants from '@vue3/app-constants/common-constants'
import sanitize from '@vue3/directives/sanitize.js'
import ContentGuidelines from '@vue3/components/RA-Product/ContentGuideLinesPopup'
import KeyFeatures from '@vue3/components/RA-Product/mobile/KeyFeatures'
import productDetailSectionService from '@vue3/utils/RA-Utils/product-detail-section-service.js'
import allStepsValidation from '@vue3/utils/all-steps-validations-service'
import RestrictedKeywordWarningPopup from '@vue3/components/RA-Product/RestrictedKeywordWarningPopup'
import VueScript2 from 'vue-script2'
import SizeChartSection from '@vue3/components/RA-Product/SizeChartSection'
import SuggestionFeedback from '@vue3/components/product-optimisation/SuggestionFeedback'

export default {
  name: 'product-details',
  props: ['isNeedCorrection', 'vendorNeedCorrectionData', 'pageName'],
  data () {
    return {
      toggleSizeChart: false,
      validator: {
        description: {},
        usp: {}
      },
      attrKey: 0,
      tinyMceOptions: {init_instance_callback: this.toggleEditor, ...commonConstants.tinyMceOptions},
      showPlaceholder: true,
      showTinymceToolbar: false,
      showEditor: false,
      showContentGuideLinesPopup: false,
      openSpecificationSection: false,
      openKeyFeatures: false,
      specificationValidationResult: false,
      keyFeaturesValidationResult: false,
      mandatoryAttributesCheck: false,
      openRestrictedPopup: false,
      restrictedKeywordsFound: [],
      categoryAttributes: [],
      isCollapsed: false,
      isSuggestionFeedbackOpen: false,
      isSuggestionUpvoted: null,
      sizeChartCode: validationObj.sizeChartCode
    }
  },
  watch: {
    getProductSpecificationAttributes: {
      handler () {
        this.attrKey++
      },
      deep: true
    },
    getIsSizeChartError(newValue) {
      if (newValue) {
        this.isCollapsed = false
      }
    }
  },
  computed: {
    ...mapState(flow1Store,['getCategoryData', 'getSelectedCatName', 'getProductSpecificationAttributes', 'getIsSizeChartError']),
    ...mapState(useCommonStore,['getKeywordValidationsList', 'getFeatureSwitchData']),
    ...mapState(productOptimisationStore, ['getSuggestionsToOptimiseProduct']),
    isMandatoryAttrPresent () {
      for (let i = 0; i < this.getProductSpecificationAttributes.length; i++) {
        if (this.getProductSpecificationAttributes[i].mandatory) {
          return true
        }
      }
    },
    isAnyAttributeFilled () {
      const productSpecification = {...validationObj.nonMandatoryFieldObj.productSpecification, ...validationObj.productSpecification}
      for (let attribute in productSpecification) {
        const productSpecificationValue = productSpecification[attribute].value
        if (productSpecificationValue && productSpecificationValue !== '-') {
          return true
        }
      }
    },
    getDescriptionErrorMessage () {
      if (this.validator.description.charCount > this.getFeatureSwitchData.maximumCharactersWithoutFormattingDescription) {
        return 'add-new-product.max-desc-characters'
      } else if (!this.validator.description.value.length && !this.validator.description.isValid) {
        return 'error-messages.must-be-filled'
      } else if (!this.validator.description.isValid && allStepsValidation.validateRestrictedKeywords(this.validator.description.value, 'description')) {
        return 'error-messages.restricted-keyword-error'
      } else {
        return 'add-new-product.product-description-step1'
      }
    },
    getUspErrorMessage () {
      const uspLength = this.checkUspLength()
      if (uspLength > commonConstants.uspLength && !this.validator.usp.isValid) {
        return 'add-new-product.max-charachters'
      } else if (!this.validator.usp.isValid) {
        this.highlightKeyword('USP')
        return 'error-messages.restricted-keyword-error'
      } else {
        return ''
      }
    },
    checkSizeAttrPresent () {
      return (this.getCategoryData.categoryAttributes || []).find(item => item.sizeAttribute)
    }
  },
  created () {
    this.generateValidator()
    this.checkDescriptionValue()
    this.setTinyMceOptionsForMobile()
    this.computeCollapsedBasedOnDetailsFields()
  },
  mounted () {
    this.init()
    this.loadTinyMCEScript()
  },
  methods: {
    getDescriptionCharCount () {
      try {
        this.validator.description.charCount = tinymce.activeEditor.plugins.wordcount.body.getCharacterCountWithoutSpaces()
      } catch (error) {
        console.error(error)
      }
    },
    loadTinyMCEScript () {
      VueScript2.load(commonConstants.tinymceCdnUrl)
      .then(() => {
        this.showEditor = true
      })
    },
    openMobileSpecificationSection () {
      this.openSpecificationSection = true
      this.$router.push({
        query: {
          ...this.$route.query,
          section: 'specifications'
        }
      })
    },
    closeMobileSpecificationSection (validationResult) {
      this.specificationValidationResult = validationResult
      this.openSpecificationSection = false
      this.$router.go(-1)
    },
    setTinyMceOptionsForMobile () {
      if (commonActions.getDeviceType() !== 'Web') {
        this.tinyMceOptions.toolbar = `bold italic underline strikethrough removeformat alignleft aligncenter alignright alignjustify bullist image`
      }
    },
    toggleSizeChartPopUp () {
      this.toggleSizeChart = !this.toggleSizeChart
    },
    checkDescriptionValue () {
      if (this.validator.description.value) {
        this.showPlaceholder = false
      }
    },
    computeCollapsedBasedOnDetailsFields() {
      const isInstoreSeller = this.isPureInstoreProduct()
      const isDescriptionEmpty = !this.validator.description.value
      const isUspEmpty = !this.validator.usp.value
      const isAnyAttributeEmpty = !validationObj.sizeChartName && !this.isAnyAttributeFilled
      if (isInstoreSeller && !this.isMandatoryAttrPresent && this.validator.description.isValid && isDescriptionEmpty && this.validator.usp.isValid && isUspEmpty && isAnyAttributeEmpty) {
        this.isCollapsed = true
      }
    },
    isPureInstoreProduct() {
      return commonActions.isInstoreSwitchEnabled() && validationObj.salesOption.instore && !validationObj.salesOption.b2cActivated
    },
    init () {
      if (this.validator.usp.value && this.$refs && this.$refs.usp) {
        this.$refs.usp.BliField.value = this.validator.usp.value
      }
    },
    generateValidator () {
      this.validator.description = validationObj.productData.description
      validationObj.productData.description = this.validator.description
      this.validator.usp = validationObj.nonMandatoryFieldObj.productData.usp
      validationObj.nonMandatoryFieldObj.productData.usp = this.validator.usp
    },
    hideDescPlaceHolder () {
      this.showPlaceholder = false
      this.showTinymceToolbar = true
      window.tinymce.execCommand('toxFocus', true, 'description')
    },
    checkTextContent () {
      this.showTinymceToolbar = false
      const decoder = document.createElement('div')
      decoder.innerHTML = this.validator.description.value
      this.showPlaceholder = !decoder.textContent.trim() && !decoder.innerHTML.trim()
    },
    checkDescriptionLength () {
      const isInstoreSeller = this.isPureInstoreProduct()
      let value = this.validator.description.value.replace(/<\/?[^>]+(>|$)/g, '')
      value = value.replace(/&nbsp;/g, ' ')
      const isEmpty = !value.replace(/\s/g, '').length
      if (isEmpty) {
        this.validator.description.value = ''
      }
      this.validator.description.isValid = !(this.validator.description.charCount > this.getFeatureSwitchData.maximumCharactersWithoutFormattingDescription || (!isInstoreSeller && isEmpty))
      return this.validator.description.value.length
    },
    validateData (name) {
      productDetailSectionService.validateData(name, this.validator)
      if (this.validator[name].isValid) {
        this.madeCorrectionToFields(name === 'usp' ? 'uniqueSellingPoint' : name)
      }
    },
    pasteHandler (e) {
      commonActions.pasteHandler(e)
    },
    toggleEditor (editor) {
      // this.showEditor = true
      this.getDescriptionCharCount()
      editor.on('blur', () => {
        if (this.validator.description.isValid) {
          this.validator.description.isValid = !allStepsValidation.validateRestrictedKeywords(this.validator.description.value, 'description')
        }
        this.higlightDescRestrictedKeyword()
        this.sanitizeDescription()
        this.checkTextContent()
        this.calculateProductScore('description', this.validator.description.value)
        const descValue = this.validator.description.value || ''
        productFieldTracker.trackFieldBlur('description', descValue)
      })
      editor.on('keyup', () => {
        this.getDescriptionCharCount()
      })
      editor.on('click', () => {
        this.hideDescPlaceHolder()
      })
      editor.on('paste', e => {
        this.pasteHandler(e)
        this.getDescriptionCharCount()
      })
    },
    sanitizeDescription () {
      this.validator.description.value = this.$sanitize(this.validator.description.value)
      // doing this twice, as it's not sanitizing fully at first time
      this.validator.description.value = this.$sanitize(this.validator.description.value)
    },
    calculateProductScore (fieldName, fieldVal) {
      calculateProductScoring.generateProductScore(fieldName, fieldVal)
    },
    focusUspField () {
      productDetailSectionService.focusUspField(this, this.validator)
    },
    blurUspField () {
      productDetailSectionService.blurUspField(this, this.validator)
      this.validator.usp.isValid = this.checkUspLength() <= commonConstants.uspLength
      if (this.validator.usp.isValid) {
        this.validator.usp.isValid = !allStepsValidation.validateRestrictedKeywords(this.validator.usp.value, 'usp')
      }
      this.highlightKeyword('USP')
    },
    keyUpUspField (event) {
      productDetailSectionService.keyUpUspField(event, this, this.validator)
    },
    typeInTextarea (newText, el = document.activeElement) {
      productDetailSectionService.typeInTextarea(newText, el)
    },
    checkUspLength () {
      return productDetailSectionService.checkUspLength(this.validator)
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
    toggleContentGuideLinesPopup () {
      this.showContentGuideLinesPopup = !this.showContentGuideLinesPopup
    },
    openMobileKeyFeatures () {
      this.openKeyFeatures = true
      this.$router.push({
        query: {
          ...this.$route.query,
          section: 'key-features'
        }
      })
    },
    closeMobileKeyFeatures () {
      this.keyFeaturesValidationResult = validationObj.nonMandatoryFieldObj.productData.usp.isValid && validationObj.nonMandatoryFieldObj.productData.usp.value
      this.openKeyFeatures = false
      this.$router.go(-1)
    },
    highlightKeyword (key) {
      const isKeywordPresent = allStepsValidation.validateRestrictedKeywords(this.validator[key.toLowerCase()].value, key.toLowerCase(), 'description')
      const textToBeHighlight = this.getKeywordValidationsList.map(item => item.keyword.replace(commonActions.specialCharRegex, ''))
      if (isKeywordPresent && key === 'DESCRIPTION') {
        for (let i = 0; i < textToBeHighlight.length; i++) {
          this.validator.description.value = this.applyHighlights(textToBeHighlight[i], this.validator.description.value)
        }
      }
      if (key === 'USP' && document.getElementsByClassName('keyword__highlights')[0]) {
        document.getElementsByClassName('keyword__highlights')[0].innerHTML = this.$sanitize(this.validator.usp.value)
        for (let i = 0; i < textToBeHighlight.length; i++) {
          document.getElementsByClassName('keyword__highlights')[0].innerHTML =
            this.applyHighlights(textToBeHighlight[i], document.getElementsByClassName('keyword__highlights')[0].innerHTML)
        }
      }
    },
    applyHighlights (textToBeHighlight, text = '') {
      const highlightRegEx = new RegExp('\\b(' + textToBeHighlight + ')\\b', 'gmi')
      let updatedText = text
        .replace(/\n$/g, '\n\n')
        .replace(highlightRegEx, '<mark>$&</mark>')
      updatedText = updatedText.trim()
      return updatedText
    },
    toggleRestrictedKeywordPopup () {
      this.openRestrictedPopup = !this.openRestrictedPopup
      if (this.openRestrictedPopup) {
        this.restrictedKeywordsFound = commonActions.checkIfRestrcitedKeywordsPresent()
      }
    },
    higlightDescRestrictedKeyword () {
      if (allStepsValidation.validateRestrictedKeywords(this.validator.description.value, 'description')) {
        this.highlightKeyword('DESCRIPTION')
      }
    },
    toggleCollapse() {
      this.isCollapsed = !this.isCollapsed
    },
    toggleFeedbackPopup (data) {
      if(data && data.isSubmit) {
        this.callSuggestionFeedBackApi({notes: data.feedbackValue, feedbackType: false})
      }
      this.isSuggestionFeedbackOpen = !this.isSuggestionFeedbackOpen
    },
    callSuggestionFeedBackApi (data) {
      useCommonStore().mutateTextLoader(true)
      productOptimisationStore().updateSuggestionFeedback({
        requestBody: {
          productSku: this.$route.query.productSKU,
          suggestionFeedback: [{
            suggestionName: '',
            feedbackType: data.feedbackType,
            notes: data.notes
          }]
        },
        successCB: this.callOnFeedBackSuccess,
        vm: this
      })
    },
    callOnFeedBackSuccess (feedbackType) {
      useCommonStore().mutateTextLoader(false)
      commonActions.showDLSToaster(this, 'success', this.$t('product_optimise.feeback_success'))
      this.isSuggestionUpvoted = feedbackType
    },
    upvoteFeedback () {
      this.callSuggestionFeedBackApi({notes: '', feedbackType: true}) 
    },
    updatedFieldsForOptimisation (value) {
      this.$emit('updated-fields-for-optimisation', value)
    },
    showProductOptimisiationBanner () {
      if (this.$route.query.productOptimisation) {
        const findSpecification = this.getProductOptimisationSuggestions()
        this.isSuggestionUpvoted = findSpecification.length && findSpecification[0].feedbackType
        return findSpecification.length > 0
      }
      return false
    },
    getSuggestionsMetaData () {
      const specificationData = this.getProductOptimisationSuggestions()
      let message = ''
      const lengthOfMetaData =  specificationData[0]?.suggestionMetadata?.length
      if (specificationData.length && lengthOfMetaData) {
        specificationData[0].suggestionMetadata.forEach((item, index)=> {
          if (index !== lengthOfMetaData - 1 || lengthOfMetaData === 1) {
            message = message ? `${message}, ${item}`: item
          } else {
            message = `${message} ${this.$t('product-detail.and')} ${item}`
          }
        })
      }
      return message ? `${message}.`: ''
    },
    getProductOptimisationSuggestions () {
      return this.getSuggestionsToOptimiseProduct.filter(item => item.suggestionType === 'Specification Update')
    }
  },
  directives: {
    sanitize
  },
  components: {
    SizeChart,
    Editor,
    SectionLoader,
    ProductSpecification,
    ProductSpecificationMobile,
    BliBanner,
    BliIconSiProductCreate,
    ContentGuidelines,
    KeyFeatures,
    RestrictedKeywordWarningPopup,
    BliField,
    BliTextArea,
    BliIconSiAlert,
    BliIconSiCircleCheck,
    BliIconSiNotes,
    BliIconSiChevronDown,
    BliIconSiChevronUp,
    BliBadge,
    BliIconSiLike,
    BliIconSiDislike,
    SizeChartSection,
    SuggestionFeedback
  }
}
