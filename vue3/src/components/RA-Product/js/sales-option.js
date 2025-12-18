import BliIconSiStoreFavorite from '@blibli/blue-dls-library-icon/dist/StoreFavorite'
import BliSwitch from '@blibli/blue.switch/dist/switch/blue/Switch'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'

import validationObj from '@vue3/app-constants/validation-object'
import commonAction from '@vue3/utils/common-actions'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'

export default {
  name: 'SalesOption',
  props: ['disableB2c'],
  data () {
    return {
      validator: {},
      isDlsDialogBoxOpen: false
    }
  },
  computed: {
    isBfbSeller () {
      return commonAction.isB2bSeller()
    },
    isInstoreSeller () {
      return commonAction.isInstoreSwitchEnabled()
    }
  },
  created () {
    this.validator = validationObj.salesOption
  },
  methods: {
    toggleBlibli () {
      const allDimensionFieldsFilled =  !validationObj.productDimension.length.value ||
        !validationObj.productDimension.width.value || !validationObj.productDimension.height.value ||
        !validationObj.productDimension.weight.value
      const isMandatoryAttrPresentAndNoValue = Object.values(validationObj.productSpecification).some(spec => !spec.value)
      if (this.isInstoreSeller && this.validator.b2cActivated && (isMandatoryAttrPresentAndNoValue || !validationObj.productData.description.value || allDimensionFieldsFilled)) {
        this.isDlsDialogBoxOpen = true
        this.dialogData = {
          type: 'alert',
          title: this.$t('ra_product.sell_this_product_in_blibli'),
          text: this.$t('ra_product.mandatory_fields'),
          cancelButtonText: this.$t('product-listing.dialog_property.CANCEL'),
          confirmButtonText: this.$t('add-new-product.free-sample-continue'),
          confirmAction: this.closeDialogBox
        }
      } else {
        this.emitB2cFlag()
      }
    },
    emitInstoreFlag () {
      this.checkIfAllSalesOptionAreOff()
      this.$emit('instore', this.validator.instore)
    },
    emitB2cFlag() {
      this.checkIfAllSalesOptionAreOff()
      this.$emit('b2cActivated', this.validator.b2cActivated)
    },
    checkIfAllSalesOptionAreOff () {
      if (this.isInstoreSeller && !this.validator.instore && !this.validator.b2cActivated) {
        commonAction.showDLSToaster(this, 'danger', this.$t('instore.sales_option_error_toaster'))
      }
    },
    closeDialogBox (data) {
      this.isDlsDialogBoxOpen = false
      if (data.type === 'confirm') {
        this.emitB2cFlag()
      }
      else {
        this.validator.b2cActivated = !this.validator.b2cActivated
      }
    },
    toggleB2b () {
      this.$emit('b2bActivated', this.validator.b2bActivated)
    }
  },
  components: {
    BliIconSiStoreFavorite,
    BliSwitch,
    BliTooltip,
    BliIconSiCircleInfo,
    DlsDialogBox
  }
}
