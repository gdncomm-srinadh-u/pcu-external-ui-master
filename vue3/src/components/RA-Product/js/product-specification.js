import {mapState} from 'pinia'

import {flow1Store} from '@vue3/store/module/flow1-store'

import BliIconSiChevronDown from '@blibli/blue-dls-library-icon/dist/ChevronDown'
import BliIconSiChevronUp from '@blibli/blue-dls-library-icon/dist/ChevronUp'

import FormElement from '@vue3/components/RA-Product/FormFields'
import FormElementMobile from '@vue3/components/RA-Product/mobile/FormFieldsMobile'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import validationObj from '@vue3/app-constants/validation-object'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import allStepsValidation from '@vue3/utils/all-steps-validations-service'
import calculateProductScoring from '@vue3/utils/product-scoring/calculate-product-score-service'

export default {
  name: 'product-specifications',
  props: ['isNeedCorrection', 'vendorNeedCorrectionData', 'pageName'],
  data () {
    return {
      formEleType: {
        PREDEFINED_ATTRIBUTE: 'select',
        DESCRIPTIVE_ATTRIBUTE: 'input'
      },
      basicViewAttributes: [],
      advancedViewAttributes: [],
      showOtherSpecifications: false,
      garansiAttributes: [],
      specificationDataMap: {},
      visibleModal: true,
      isDlsDialogBoxOpen: false,
      dialogData: {},
      specificationSectionKey: 0
    }
  },
  computed: {
    ...mapState(flow1Store,['getProductSpecificationAttributes', 'getAttrAllValues', 'getSelectedCatName', 'getNoWarrantyFlag', 'getCategoryChangeFlag'])
  },
  mounted () {
    const onlyBasicAttributes = []
    const skuValueAttributes = []
    for (let i = 0; i < this.getProductSpecificationAttributes.length; i++) {
      if (this.getProductSpecificationAttributes[i].skuValue) {
        skuValueAttributes.push(this.getProductSpecificationAttributes[i])
      } else if (this.getProductSpecificationAttributes[i].basicView) {
        onlyBasicAttributes.push(this.getProductSpecificationAttributes[i])
      } else {
        this.advancedViewAttributes.push(this.getProductSpecificationAttributes[i])
        this.needCorrection(this.getProductSpecificationAttributes[i]['attributeCode'])
      }
    }
    this.setOtherSpecificationsDisplayForAdvancedAttr()
    this.basicViewAttributes = onlyBasicAttributes.concat(skuValueAttributes)
    if (this.getCategoryChangeFlag || (!this.$route.query.productSKU && this.pageName !== 'edit')) {
      if (productScoringRules.productScoringConsideredRules && productScoringRules.productScoringConsideredRules['RECOMMENDED_ATTRIBUTE_RULE']) {
        productScoringRules.productScoringConsideredRules['RECOMMENDED_ATTRIBUTE_RULE'].attrCount = this.basicViewAttributes.length
        productScoringRules.productScoringConsideredRules['RECOMMENDED_ATTRIBUTE_RULE'].allAttr = JSON.parse(JSON.stringify(this.basicViewAttributes))
      }
      if (productScoringRules.productScoringConsideredRules && productScoringRules.productScoringConsideredRules['REMAINING_ATTRIBUTE_RULE']) {
        productScoringRules.productScoringConsideredRules['REMAINING_ATTRIBUTE_RULE'].attrCount = this.advancedViewAttributes.length
        productScoringRules.productScoringConsideredRules['REMAINING_ATTRIBUTE_RULE'].allAttr = JSON.parse(JSON.stringify(this.advancedViewAttributes))
      }
    }
  },
  methods: {
    displayOtherSpecifications () {
      this.showOtherSpecifications = !this.showOtherSpecifications
    },
    setOtherSpecificationsDisplayForAdvancedAttr () {
      if (this.advancedViewAttributes.some(attribute => attribute.mandatory)) {
        this.showOtherSpecifications = true
      }
    },
    updateWarrentyFlag (warrentyFlag) {
      if (warrentyFlag && !this.garansiAttributes.length) {
        this.garansiAttributes = []
        for (let i = this.basicViewAttributes.length - 1; i >= 0; i--) {
          if (this.basicViewAttributes[i].name === 'Lama Garansi' || this.basicViewAttributes[i].name === 'Detail Garansi') {
            this.garansiAttributes.push(this.basicViewAttributes[i])
            this.basicViewAttributes.splice(i, 1)
          }
          if (this.garansiAttributes.length === 2) {
            break
          }
        }
      } else if (!warrentyFlag) {
        this.basicViewAttributes = this.basicViewAttributes.concat(this.garansiAttributes)
        this.garansiAttributes = []
      } else {
        // no action
      }
    },
    needCorrection (attributeCode) {
      if (!this.isNeedCorrection || this.showOtherSpecifications) {
        return
      }
      const vendorErrorFields = this.vendorNeedCorrectionData.vendorErrorFields
      const merchantModifiedFields = this.vendorNeedCorrectionData.merchantModifiedFields
      if (vendorErrorFields.includes(attributeCode) && !merchantModifiedFields.includes(attributeCode)) {
        // If any advance attribute require correction, will make the section as visible
        this.showOtherSpecifications = true
      }
    },
    isNeedRevision (fieldName) {
      return this.isNeedCorrection && this.vendorNeedCorrectionData.vendorErrorFields.includes(fieldName)
    },
    isRevised (fieldName) {
      return this.isNeedCorrection && this.vendorNeedCorrectionData.merchantModifiedFields.includes(fieldName)
    },
    madeCorrectionToFields (field) {
      if (this.$route.query.productOptimisation) {
        this.$emit('updated-fields-for-optimisation', 'Specification Update')
      }
      if (this.isNeedCorrection && this.vendorNeedCorrectionData.vendorErrorFields.includes(field)) {
        this.$emit('made-correction-to-fields', field)
      }
    },
    updateSpecificationData (value, id, mandatory, name, basicView) {
      this.specificationDataMap[id] = {
        value,
        id,
        mandatory,
        name,
        basicView
      }
    },
    saveSpecificationData () {
      for (const key of Object.keys(this.specificationDataMap)) {
        if (this.specificationDataMap[key].mandatory) {
          validationObj['productSpecification'][key] = this.specificationDataMap[key].value
        } else {
          validationObj['nonMandatoryFieldObj']['productSpecification'][key] = this.specificationDataMap[key].value
        }
        if (this.specificationDataMap[key].basicView) {
          calculateProductScoring.generateProductScore('recommendedAttr',
            this.specificationDataMap[key].value.value, this.specificationDataMap[key].id, this.specificationDataMap[key].name)
        } else {
          calculateProductScoring.generateProductScore('otherAttr',
            this.specificationDataMap[key].value.value, this.specificationDataMap[key].id, this.specificationDataMap[key].name)
        }
      }
      const validationResult = allStepsValidation.specificationSectionValidation(this)
      if (validationResult) {
        this.goToBackPage(validationResult)
      } else {
        this.specificationSectionKey++
      }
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
    goToBackPage (validationResult) {
      this.$emit('closeMobileSpecificationSection', validationResult)
      this.specificationSectionKey++
    }
  },
  components: {
    FormElement,
    FormElementMobile,
    DlsDialogBox,
    BliIconSiChevronDown,
    BliIconSiChevronUp
  }
}
