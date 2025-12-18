import digitsonly from '@vue3/directives/digits-only.js'
import validationObj from '@vue3/app-constants/validation-object'
import commonService from '@vue3/utils/common-service.js'
import commonConstants from '@vue3/app-constants/common-constants.js'
import commonActions from '@vue3/utils/common-actions'

import {flow1Store} from '@vue3/store/module/flow1-store'

import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'

export default {
  name: 'calculatorComponent',
  props: {
    getPriceMarginDetail: {
      default: {},
      required: true,
      type: Object
    },
    isCopyToAllRequired: {
      default: true,
      required: false,
      type: Boolean
    }
  },
  data () {
    return {
      visibleModal: true,
      show: false,
      normalPrice: 0,
      blibliCommission: 0,
      sellingPrice: commonService.getNumericPrice(validationObj.productItems[0]?.pickupPoints[0].sellingPrice.value) || 0,
      copyText: '',
      callOnDebounce: ''
    }
  },
  mounted () {
    this.blibliCommissionTypeChecker()
  },
  created () {
    this.callOnDebounce = commonActions.debounce(this.getProfitCalculatorData, 600)
  },
  computed: {
    marginTabUrl() {
      if (this.getPriceMarginDetail.marginType === 'SPECIAL-MARGIN') {
        return commonConstants.specialMarginUrl
      } else {
        return commonConstants.marginUrl
      }
    }
  },
  directives: {
    'digits-only': digitsonly
  },
  methods: {
    copyToClipBoard () {
      try {
        this.copyText = document.getElementById('sellingPrice')?.getElementsByClassName('blu-text-field')[0]
        if (this.copyText) {
          this.copyText.select()
          document.execCommand('copy')
          flow1Store().mutateSellingPrice(this.sellingPrice)
          flow1Store().mutatePasteHereFlag(true)
        }
      } catch (error) {
          console.error('Error by copying price', error)
      }
    },
    copyToAll () {
      if (this.sellingPrice > 0) {
        this.$emit('copyToAll', this.sellingPrice)
      }
    },
    calculateBlibliCommissionAmount() {
      if (this.getPriceMarginDetail.maximumValue && (this.getPriceMarginDetail.commission > this.getPriceMarginDetail.maximumValue)) {
        return this.getPriceMarginDetail.maximumValue
      } else if (this.getPriceMarginDetail.commission && (this.getPriceMarginDetail.commission < this.getPriceMarginDetail.minimumValue)) {
        return this.getPriceMarginDetail.minimumValue
      } else {
        return this.getPriceMarginDetail.commission
      }
    },
    getProfitCalculatorData () {
      const profitMarginRequest = {
        basicProductPrice: parseInt(this.normalPrice),
        sellingPrice: parseInt(this.sellingPrice)
      }
      this.$emit('get-profit-margin', profitMarginRequest)
    },
    calculateMargin () {
      if (this.getPriceMarginDetail.valueType === 'PERCENTAGE' || this.getPriceMarginDetail.valueType === null) {
        this.blibliCommissionPercentage = this.getPriceMarginDetail.value
        this.blibliCommissionAmount = Math.ceil(((this.sellingPrice) * this.blibliCommissionPercentage / 100))
        if (this.getPriceMarginDetail.maximumValue && (this.blibliCommissionAmount > this.getPriceMarginDetail.maximumValue)) {
          this.blibliCommissionAmount = this.getPriceMarginDetail.maximumValue
        }
        if (this.blibliCommissionAmount < this.getPriceMarginDetail.minimumValue) {
          this.blibliCommissionAmount = this.getPriceMarginDetail.minimumValue
        }
        this.marginPrice = this.sellingPrice - Math.ceil(parseInt(this.normalPrice, 10) + parseInt(this.getPriceMarginDetail.transactionFee || 0, 10) + parseInt(this.blibliCommissionAmount, 10))
        this.marginPercentage = (this.marginPrice * 100) / this.normalPrice
      } else if (this.getPriceMarginDetail.valueType === 'AMOUNT') {
        this.calculateSellingPriceIfAmountGiven(this.getPriceMarginDetail.value)
      } else {
        // no action
      }
    },
    calculateSellingPriceIfAmountGiven (price) {
      this.blibliCommissionAmount = price
      this.blibliCommissionPercentage = this.getPriceMarginDetail.value
    },
    blibliCommissionTypeChecker () {
      if (this.getPriceMarginDetail.valueType === 'PERCENTAGE' || this.getPriceMarginDetail.valueType === null) {
        this.blibliCommissionPercentage = this.getPriceMarginDetail.value
      } else if (this.getPriceMarginDetail.valueType === 'AMOUNT') {
        this.blibliCommissionAmount = this.getPriceMarginDetail.value
      } else {
        // no action
      }
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliButton,
    BliField,
    BliTextField,
    BliBanner
  }
}
