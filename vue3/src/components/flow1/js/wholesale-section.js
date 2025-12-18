import { mapState } from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

import validationObj from '@vue3/app-constants/validation-object'
import wholesaleObj from '@vue3/utils/wholesale-validation.js'
import CategoryConfigPopup from '@vue3/components/RA-Product/WholesaleConfigPopup'
import commonConstants from '@vue3/app-constants/common-constants.js'
import commonActions from '@vue3/utils/common-actions.js'

import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliIconSiDelete from '@blibli/blue-dls-library-icon/dist/Delete'
import BliIconSiCirclePlus from '@blibli/blue-dls-library-icon/dist/CirclePlus'
import BliIconSiChevronUp from '@blibli/blue-dls-library-icon/dist/ChevronUp'
import BliIconSiChevronDown from '@blibli/blue-dls-library-icon/dist/ChevronDown'

export default {
  name: 'WholesaleSection',
  props: [
    'sellingPrice',
    'disabledStatus',
    'index',
    'pickupPointIndex',
    'variantIndex',
    'isInfoTickerHide',
    'pageName',
    'variantName',
    'freeSampleValue',
    'priceEditDisabled',
    'wholesalePriceActivated',
    'isOpenWholesaleSection',
    'wholesaleValidator',
    'itemValue',
    'isWholesaleToggleSwitch'
  ],
  data () {
    return {
      showWholesaleSection: false,
      variantList: [],
      validator: this.wholesaleValidator,
      sectionError: '',
      minDiscount: [],
      focusInput: '',
      discountWarning: {show: false, closed: false},
      isOpenConfigPopup: false,
      isWholesalePriceActive: false,
      isWholesalePromoActive: false,
      readAccess: false,
      visibleModal: true,
      updateWholesalePrice: 0
    }
  },
  watch: {
    sellingPrice: {
      handler (newVal, oldVal) {
        if (newVal) {
          for (let index = 0; index <= this.validator.length - 1; index++) {
            this.calculateWholesalePrice(index)
            this.validateField(index, !oldVal)
            ++this.updateWholesalePrice
          }
        }
      },
      immediate: true
    },
    isOpenWholesaleSection: {
      handler (newVal) {
        if (newVal) {
          this.showWholesaleSection = true
        }
      },
      immediate: true
    },
    getIsPromoActive (newVal) {
      if (newVal) {
        this.isWholesalePriceActive = false
        this.isWholesalePromoActive = true
      }
    }
  },
  computed: {
    ...mapState(productDetailStore, ['getItemSkuInfo']),
    ...mapState(useCommonStore, ['getMinimumPrice', 'getUserAccessibilities']),
    ...mapState(flow1Store, ['getCategoryConfig', 'getIsWholesaleConfigEnabled', 'getIsPromoActive']),
    disableAddQuantity () {
      const isRowEmpty = this.validator[this.validator.length - 1].quantity === ''
      return this.validator.length >= commonConstants.maxWholesaleTiering || this.sectionError !== '' || isRowEmpty
    },
    checkAccessiblityBasedOnPageName () {
      return !commonActions.checkAccessiblityBasedOnPageName(this.pageName, 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA')
    }
  },
  created () {
    if (this.itemValue) {
      this.checkAccessibility()
      this.isWholesalePriceActive = this.itemValue.wholesalePriceActivated
      this.isWholesalePromoActive = this.itemValue.wholesalePromoActivated
    }
    if (commonActions.getDeviceType() !== 'Web' && !this.validator.length) {
      this.addTableRow()
    }
  },
  methods: {
    toggleWholesaleSection () {
      this.showWholesaleSection = !this.showWholesaleSection
      if (!this.showWholesaleSection) {
        flow1Store().mutateOpenWholesaleSection(false)
      }
    },
    addTableRow () {
      this.validator.push(JSON.parse(JSON.stringify(validationObj.wholesalePrototypeObj)))
    },
    removeTableRow (index) {
      this.validator.splice(index, 1)
      this.minDiscount.splice(index, 1)
      for (let i = 0; i < this.validator.length; i++) {
        this.validateField(i)
      }
      if (!this.validator.length) {
        this.$emit('wholesale-price-updated')
      }
    },
    cancelWholesaleSection () {
      this.validator.splice(0, this.validator.length)
      this.sectionError = ''
      this.minDiscount = []
      flow1Store().mutateWholesaleErrorArr({index: this.index, boolVal: false})
      this.discountWarning = {
        show: false,
        closed: false
      }
    },
    toggleDiscountWarning (boolVal) {
      wholesaleObj.toggleDiscountWarning(this.discountWarning, this.validator, boolVal)
      this.$emit('show-wholesale-discount-warning', {discountWarning: this.discountWarning, variantIndex: this.variantIndex, pickupPointIndex: this.pickupPointIndex})
    },
    calculateWholesalePrice (index) {
      const salePrice = wholesaleObj.getNumericValue(this.sellingPrice)
      wholesaleObj.calculateWholesalePrice(index, this.validator, salePrice)
    },
    calculateWholesaleDiscount (index) {
      const salePrice = wholesaleObj.getNumericValue(this.sellingPrice)
      wholesaleObj.calculateWholesaleDiscount(index, this.validator, salePrice)
    },
    validateField (index, isEmitNotRequired) {
      // validateField gets called in the beginning because of the watcher on sellingPrice
      const salePrice = wholesaleObj.getNumericValue(this.sellingPrice)
      wholesaleObj.initializeRow(index, this.validator, salePrice)
      if (this.getIsWholesaleConfigEnabled || this.getCategoryConfig !== null) {
        this.minDiscount[index] = wholesaleObj.getMinDiscount(this.validator[index], salePrice)
      }
      wholesaleObj.checkWholesaleValidation(index, this.validator, this.minDiscount)
      this.setSectionError()
      this.toggleDiscountWarning(false)
      wholesaleObj.updateFormat(index, this.validator, true)
      if (!isEmitNotRequired) {
        this.$emit('wholesale-price-updated')
      }
    },
    setSectionError () {
      flow1Store().mutateWholesaleErrorArr({index: this.index, boolVal: false})
      const errors = wholesaleObj.setSectionError(this.validator)
      this.sectionError = errors.sectionError
      if (errors.count > 0) {
        flow1Store().mutateWholesaleErrorArr({index: this.index, boolVal: true})
      }
    },
    toggleConfigPopup () {
      this.isOpenConfigPopup = !this.isOpenConfigPopup
    },
    toggleWholesaleSWitch () {
      this.isWholesalePriceActive = !this.isWholesalePriceActive
      this.$emit('wholesale-price-toggle-value', this.isWholesalePriceActive)
    },
    checkAccessibility () {
      this.readAccess = this.getUserAccessibilities.get('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_VIEW-ONLY') &&
        !this.getUserAccessibilities.get('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA')
    },
    goToPreviousPage () {
      this.$emit('close-wholesale-section')
    }
  },
  components: {
    CategoryConfigPopup,
    BliButton,
    BliField,
    BliTextField,
    BliTooltip,
    BliIconSiDelete,
    BliIconSiCirclePlus,
    BliIconSiChevronUp,
    BliIconSiChevronDown
  }
}
