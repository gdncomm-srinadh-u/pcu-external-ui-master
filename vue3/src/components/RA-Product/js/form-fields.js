import {mapState} from 'pinia'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {useCommonStore} from '@vue3/store/module/common-store'

import i18n from '@vue3/i18n'
import validationObj from '@vue3/app-constants/validation-object'
import validationService from '@vue3/utils/validation-service'
import calculateProductScoring from '@vue3/utils/product-scoring/calculate-product-score-service'
import commonAction from '@vue3/utils/common-actions'

import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliIconSiCircleCheck from '@blibli/blue-dls-library-icon/dist/CircleCheck'
import BliIconSiAlert from '@blibli/blue-dls-library-icon/dist/Alert'
import BliIconSiAi from '@blibli/blue-dls-library-icon/dist/Ai'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'

export default {
  name: 'FormFields',
  props: ['name',
    'mandatory',
    'eleType',
    'label',
    'options',
    'step',
    'errorMsg',
    'validationFun',
    'maxlength',
    'labelEnglish',
    'nonMandatoryValidations',
    'basicView',
    'labelClass',
    'isNeedRevision',
    'isRevised',
    'pageName',
    'dsExtraction'
  ],
  data () {
    return {
      mobileValidator: {},
      validator: {},
      currentLang: '',
      selectedAttrVal: [],
      selectedAttrValMobile: {
        text: '',
        value: ''
      }
    }
  },
  watch: {
    getUndoOptionState (newVal, oldVal) {
      if (oldVal.clicked && !newVal.clicked) {
        this.generateValidator()
      }
    }
  },
  created () {
    this.currentLang = i18n
    this.generateValidator()
    this.beforePageLoad()
  },
  mounted () {
    this.init()
  },
  computed: {
    ...mapState(flow1Store,['getIsDuplicateProduct', 'getUndoOptionState', 'getProductSpecificationAttributes', 'getSelectedCatName']),
    ...mapState(useCommonStore, ['getLanguageKey', 'getFeatureSwitchData'])
  },
  methods: {
    beforePageLoad () {
      this.calculateProductScore(this.name, this.validator.value)
    },
    init () {
      if (this.label === 'Tipe Garansi' && this.validator.value === 'No Warranty') {
        this.$emit('updateWarrentyFlag', true)
      }
    },
    setSelectedAttributeValueDetails (selectedValue) {
      if (this.options && this.options.length) {
        const data = this.options.filter(item => item.value === selectedValue)
        this.selectedAttrVal = data.length ? data[0].value : ''
      }
    },
    generateValidator () {
      if (this.mandatory) {
        this.validator = validationObj[this.step][this.name]
        validationObj[this.step][this.name] = this.validator
        validationObj[this.step][this.name]['labelEnglish'] = this.labelEnglish
      } else {
        this.validator = validationObj['nonMandatoryFieldObj'][this.step][this.name]
        validationObj['nonMandatoryFieldObj'][this.step][this.name] = this.validator
      }
      this.mobileValidator = JSON.parse(JSON.stringify(this.validator))
      this.selectedAttrVal.push(this.validator.value)
      this.selectedAttrValMobile.text = this.mobileValidator.value
    },
    validateByName (selectedOption) {
      if (selectedOption && selectedOption.length) {
        this.checkForNoWarrenty(selectedOption[0], this.label)
        if (commonAction.getDeviceType() === 'Web') {
          this.validator.value = selectedOption[0]
          this.calculateProductScore(this.name, selectedOption[0])
        } else {
          this.mobileValidator.value = selectedOption[0]
        }
      }
      if (this.mandatory || this.nonMandatoryValidations) {
        this.validateData()
      }
      this.$emit('updated-item-data')
      this.$emit('updated-data', this.mobileValidator)
    },
    validateData () {
      if (commonAction.getDeviceType() === 'Web') {
        const validationData =
          validationService.validateFieldData(this.name, this.validator.value, this.validationFun)
        this.validator['isValid'] = validationData['isValid']
      } else {
        const validationData =
          validationService.validateFieldData(this.name, this.mobileValidator.value, this.validationFun)
        this.mobileValidator['isValid'] = validationData['isValid']
      }
    },
    checkForNoWarrenty (selectedOption, attrName) {
      const attrData = this.getProductSpecificationAttributes.filter(item => (item.name === 'Lama Garansi' || item.name === 'Detail Garansi'))
      if (attrName === 'Tipe Garansi' && selectedOption === 'No Warranty') {
        if (attrData.length) {
          this.updateWarrentyValidationData(attrData)
        }
      } else if (attrName === 'Tipe Garansi' && selectedOption !== 'No Warranty') {
        this.$emit('updateWarrentyFlag', false)
      } else {
        // no action
      }
    },
    updateWarrentyValidationData (attrData) {
      for (let attr of attrData) {
        if (validationObj[this.step][attr.id]) {
          validationObj[this.step][attr.id].value = '-'
        } else {
          validationObj['nonMandatoryFieldObj'][this.step][attr.id].value = '-'
        }
      }
      this.$emit('updateWarrentyFlag', true)
    },
    calculateProductScore (fieldName, fieldVal) {
      let scoringLabel = 'otherAttr'
      if (this.basicView) {
        scoringLabel = 'recommendedAttr'
      }
      calculateProductScoring.generateProductScore(scoringLabel, fieldVal, fieldName, this.label)
    }
  },
  components: {
    BliField,
    BliTextField,
    BliDropdown,
    BliDropdownTrigger,
    BliLists,
    BliList,
    BliIconSiCircleCheck,
    BliIconSiAlert,
    BliIconSiAi,
    BliBadge
  }
}
