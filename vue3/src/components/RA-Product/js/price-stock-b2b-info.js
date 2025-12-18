import i18n from '@vue3/i18n'
import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'

import digitsonly from '@vue3/directives/digits-only'
import commonService from '@vue3/utils/common-service.js'
import commonActions from '@vue3/utils/common-actions'
import validationObject from '@vue3/app-constants/validation-object.js'
import productDetailsService from '@vue3/utils/RA-Utils/product-details-service'
import ProductStatus from '@vue3/components/common/ProductStatus'

import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliSwitch from '@blibli/blue.switch/dist/switch/blue/Switch'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'

export default {
  name: 'PriceStockB2bInfo',
  props: ['variantList', 'searchText', 'pageName', 'isArchived', 'startVariantIndex', 'previousPageRemainingPP',
    'isB2bActivated'],
  data () {
    return {
      currentLanguage: null,
      focusInput: '',
      validator: [],
      variantListData: [],
      b2bActivated: this.isB2bActivated
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getMinimumPrice', 'getBusinessPartner', 'isMultiMode', 'isMode', 'getFeatureSwitchData']),
    isMultiPickupPoint () {
      return commonActions.isContainsMultiPickupPoint(this.validator)
    },
    isAllNewlyAddedItems () {
      return this.variantListData.every(item => item.newlyAddedItem)
    },
    isFbbSeller () {
      return commonActions.isFbbSeller()
    },
    isPureB2bSeller () {
      return commonActions.isPureB2bSeller()
    },
    isB2bSeller () {
      return commonActions.isB2bSeller()
    }
  },
  created () {
    this.currentLanguage = i18n
    this.variantListData = this.variantList
    if (commonActions.getDeviceType() === 'Web') {
      this.validator = validationObject.productItems
    } else {
      this.validator = validationObject.mobileProductItems
    }
    if (this.pageName !== 'edit') {
      // apply search filter
      this.validator = this.validator.filter(commonService.filterVariantsByText, this)
    } else {
      this.changePricesToCurrency()
    }
  },
  watch : {
    isB2bActivated () {
      this.b2bActivated = this.isB2bActivated
    }
  },
  methods: {
    changePricesToCurrency () {
      for (let i = 0; i < this.variantListData.length; i++) {
        for (let j = 0; j < this.variantListData[i].pickupPoints.length; j++) {
          this.convertToLangPrice(i, j)
        }
      }
    },
    validateB2bPrice (variantListDataIndex, variantListDataPickupPointIndex) {
      const index = this.getValidatorIndex(variantListDataIndex)
      const pickupPointIndex = this.getValidatorPickupPointIndex(variantListDataIndex, variantListDataPickupPointIndex)
      const ppData = this.validator[index]['pickupPoints'][pickupPointIndex]
      ppData['b2bPrice'].error = ''
      const b2bPrice = commonService.getNumericPrice(ppData['b2bPrice'].value)
      if (b2bPrice < this.getMinimumPrice) {
        ppData['b2bPrice'].error = 'wholesale-section.min-price-error'
      }
    },
    changeToBasePrice (variantListDataIndex, variantListDataPickupPointIndex) {
      const index = this.getValidatorIndex(variantListDataIndex)
      const pickupPointIndex = this.getValidatorPickupPointIndex(variantListDataIndex, variantListDataPickupPointIndex)
      const basePriceValue = this.validator[index]['pickupPoints'][pickupPointIndex]['b2bPrice'].value || ''
      let value = basePriceValue.toString()
      if (value.includes(',') || value.includes('.')) {
        value = value.replace(/[,/.]/g, '')
        this.validator[index]['pickupPoints'][pickupPointIndex]['b2bPrice'].value = value
      }
    },
    convertToLangPrice (variantListDataIndex, variantListDataPickupPointIndex) {
      const index = this.getValidatorIndex(variantListDataIndex)
      const pickupPointIndex = this.getValidatorPickupPointIndex(variantListDataIndex, variantListDataPickupPointIndex)
      let value = this.validator[index]['pickupPoints'][pickupPointIndex]['b2bPrice'].value
      value = commonService.getNumericPrice(value)
      this.validator[index]['pickupPoints'][pickupPointIndex]['b2bPrice'].value = commonService.getPrice(value)
    },
    updateProductItems (variantListDataIndex, variantListDataPickupPointIndex) {
      const index = variantListDataIndex + this.startVariantIndex
      let pickupPointIndex
      if (variantListDataPickupPointIndex !== undefined) {
        pickupPointIndex = variantListDataIndex === 0 ? variantListDataPickupPointIndex + this.previousPageRemainingPP : variantListDataPickupPointIndex
      }
      productDetailsService.mutateValidatorItem(this.validator, index, pickupPointIndex)
    },
    copyPrice (type, variantIndex, pickupPointIndex) {
      this.$emit('copy-price', {type, variantIndex, pickupPointIndex})
    },
    copyToAll (type, variantIndex, pickupPointIndex) {
      this.$emit('copy-to-all', {type, variantIndex, pickupPointIndex})
    },
    getValidatorPickupPointIndex (variantListDataIndex, variantListDataPickupPointIndex) {
      if (variantListDataIndex === 0) {
        return variantListDataPickupPointIndex + this.previousPageRemainingPP
      } else {
        return variantListDataPickupPointIndex
      }
    },
    getValidatorIndex (index) {
      if (index !== undefined) {
        return index + this.startVariantIndex
      } else {
        return index
      }
    },
    updateBuyableFlags (data, variantListDataIndex, variantListDataPickupPointIndex) {
      const index = this.getValidatorIndex(variantListDataIndex)
      const pickupPointIndex = this.getValidatorPickupPointIndex(variantListDataIndex, variantListDataPickupPointIndex)
      this.validator[index]['pickupPoints'][pickupPointIndex]['b2bDisplay'] = data.display
      this.validator[index]['pickupPoints'][pickupPointIndex]['b2bBuyable'] = data.buyable
    },
    isL5Disabled (pickupPointCode) {
      return commonActions.isL5Disabled(pickupPointCode)
    },
    isDistributionL5 (index, startVariantIndex, ppIndex) {
      return commonActions.isDistributionL5(this.pageName, this.validator[index+startVariantIndex]?.pickupPoints[ppIndex]?.distribution)
    }
  },
  directives: {
    'digits-only': digitsonly
  },
  components: {
    ProductStatus,
    BliTooltip,
    BliIconSiCircleInfo,
    BliField,
    BliTextField,
    BliSwitch,
    BliButton,
    BliEmptyState
  }
}
