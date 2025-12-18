import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'

import commonConstants from '@vue3/app-constants/common-constants.js'
import ClickOutside from '@vue3/directives/click-outside'
import preOrderInfo from '@vue3/components/RA-Product/PreOrderInfoPopup'
import commonActions from '@vue3/utils/common-actions'

import BliRadio from '@blibli/blue.radio/dist/radio/blue/Radio'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliDatePicker from '@blibli/blue.date-picker/dist/date-picker/blue/DatePicker'
import BliIconSiCalendar from '@blibli/blue-dls-library-icon/dist/Calendar'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'

export default {
  name: 'preOrder',
  props: {
    preOrderData: {
      type: Object,
      required: true
    },
    activeFlow: {
      type: String,
      required: true
    }
  },
  data () {
    return {
      selectedPreOrderOption: '',
      showTypeDropDown: false,
      typeDropdownValues: commonConstants.preOrderOptions,
      selectedDayTypeText: '',
      selectedDayTypeValue: [],
      validator: {},
      selectedDate: undefined,
      weeksOrDaysCount: '',
      existingPreOrderData: {},
      resetType: 'defaultData',
      showPreOrderInfo: false,
      startDate: [],
      endDate: [],
      showDatePicker: false,
      dropdownActive: false
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getLanguageKey']),
    disableProcesingTime () {
      return commonActions.showPreOrderInfo()
    }
  },
  mounted () {
    this.generatePreOrderValidator()
    this.selectedPreOrderOption = this.preOrderData.preOrderType.toLowerCase() === 'week' ? 'days' : this.preOrderData.preOrderType.toLowerCase()
    this.updateDates()
  },
  watch: {
    preOrderData (data) {
      this.validator = data
    }
  },
  methods: {
    generatePreOrderValidator () {
      this.validator = this.preOrderData
      this.init()
    },
    init () {
      if (this.activeFlow === 'pdp' || this.activeFlow === 'needRevision' || this.preOrderData?.value) {
        this.existingPreOrderData = JSON.parse(JSON.stringify(this.preOrderData))
        this.resetType = 'existingData'
      }
      if (this.preOrderData.preOrderType) {
        this.selectTimeOption(this.preOrderData.preOrderType)
      }
    },
    selectTimeOption (selectedType) {
      this.validator.preOrderType = selectedType
      this.validator.isSelected = true
      this.resetPreOrderDataByType(this.resetType)
      if (selectedType === 'DAYS' || selectedType === 'WEEK') {
        this.selectedDayTypeText = selectedType === 'DAYS' ? this.$t('add-new-product.day') : this.$t('add-new-product.week')
      }
      this.sendUpdatedData()
    },
    selectDayType (dateType) {
      this.resetPreOrderDataByType('defaultData')
      this.validator.preOrderType = this.selectedDayTypeValue[0]
      this.selectedDayTypeText = dateType[0] === 'DAYS' ? this.$t('add-new-product.day') : this.$t('add-new-product.week')
      this.validateDaysOrWeeks(this.selectedDayTypeValue[0])
    },
    validateDaysOrWeeks (selectedType) {
      if (selectedType === 'DAYS') {
        this.validator.isInRange = this.validator.value <= 90
      } else if (selectedType === 'WEEK') {
        this.validator.isInRange = this.validator.value <= 13
      } else {
        // do nothing
      }
      this.sendUpdatedData()
    },
    sendUpdatedData () {
      this.$emit('updatedPreOrderData', this.validator)
    },
    toggleDatePicker () {
      this.showDatePicker = !this.showDatePicker
    },
    updateDates () {
      const tomorrow = new Date()
      tomorrow.setDate(tomorrow.getDate() + 1)
      let oneMonthBackDate = new Date()
      oneMonthBackDate.setDate(oneMonthBackDate.getDate() + 90)
      oneMonthBackDate = new Date(oneMonthBackDate)
      this.endDate = [oneMonthBackDate.getDate(), oneMonthBackDate.getMonth() + 1, oneMonthBackDate.getFullYear()]
    },
    updateValidationObj (value) {
      this.validator.value = value.start || value
      this.validator.isValid = !(!this.validator.value)
      this.validateDaysOrWeeks(this.validator.preOrderType)
    },
    resetDataAndValidationFlags () {
      this.validator.isValid = true
      this.validator.isSelected = true
      this.validator.isInRange = true
      this.validator.value = ''
      this.weeksOrDaysCount = ''
      this.selectedDate = undefined
      this.sendUpdatedData()
    },
    resetToExistingPreOrderData () {
      this.validator.isValid = true
      this.validator.isSelected = true
      this.validator.value = this.existingPreOrderData.value
      if (this.existingPreOrderData.preOrderType === 'DAYS' || this.existingPreOrderData.preOrderType === 'WEEK') {
        this.selectedDayTypeValue[0] = this.existingPreOrderData.preOrderType
        // this.selectedDayType.text = this.selectedDayType.value
        this.weeksOrDaysCount = this.existingPreOrderData.value
        this.validateDaysOrWeeks(this.existingPreOrderData.preOrderType)
      } else if (this.existingPreOrderData.preOrderType === 'DATE') {
        this.selectedDate = commonActions.getDateByFormatWithoutTime(this.existingPreOrderData.value, 'YYYY-MM-DD')
        this.validator.isInRange = true
      } else {
        // do nothing
      }
      this.sendUpdatedData()
    },
    resetPreOrderDataByType (resetType) {
      if (resetType === 'existingData' && this.existingPreOrderData.preOrderType === this.validator.preOrderType) {
        this.resetToExistingPreOrderData()
      } else {
        this.resetDataAndValidationFlags()
      }
    },
    togglePreOrderInfo () {
      this.showPreOrderInfo = !this.showPreOrderInfo
    },
    updateValue (event) {
      if (event.start) {
        this.selectedDate = event.start.toLocaleDateString('id-ID')
        this.updateValidationObj(event)
        event.start && this.toggleDatePicker()
      }
    },
    checkAllowedKeys (event) {
      return event.charCode >= 48 && event.charCode <= 57
    },
    resetDate () {
      this.selectedDate = undefined
      this.validator.value = ''
    },
    viewDetailsToScrollToPriceStock () {
      this.$emit('scrollToPriceStockForPoStock')
    }
  },
  components: {
    preOrderInfo,
    BliRadio,
    BliField,
    BliTextField,
    BliDatePicker,
    BliDropdown,
    BliDropdownTrigger,
    BliLists,
    BliList,
    BliIconSiCalendar,
    BliBanner
  },
  directives: {
    ClickOutside
  }
}
