import i18n from '@vue3/i18n'
import {mapActions, mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import accessibility from '@vue3/directives/accessibility'
import digitsonly from '@vue3/directives/digits-only'
import commonService from '@vue3/utils/common-service.js'
import commonActions from '@vue3/utils/common-actions'
import validationObject from '@vue3/app-constants/validation-object.js'
import calculateProductScoring from '@vue3/utils/product-scoring/calculate-product-score-service'
import productDetailsService from '@vue3/utils/RA-Utils/product-details-service'
import commonConstants from '@vue3/app-constants/common-constants'

import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'

export default {
  name: 'PriceStockOtherInfo',
  props: ['variantList', 'searchText', 'pageName', 'isArchived', 'startVariantIndex', 'previousPageRemainingPP'],
  data () {
    return {
      currentLanguage: null,
      focusInput: '',
      validUpcCounter: 0,
      validator: [],
      variantListData: [],
      callOnDebounce: ''
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getFeatureSwitchData', 'getBusinessPartner']),
    isMultiPickupPoint () {
      return commonActions.isContainsMultiPickupPoint(this.validator)
    },
    isAllNewlyAddedItems () {
      return this.variantListData.every(item => item.newlyAddedItem)
    },
    isFbbSeller () {
      return commonActions.isFbbSeller()
    },
    isRanchMarketEnabled () {
      return commonActions.isRanchMarketEnabled()
    },
    eanUpcAllowedCharactersLimit () {
      return commonActions.getEanUpcAllowedCharactersLimitInfoMsg()
    }
  },
  created () {
    this.callOnDebounce = commonActions.debounce(this.checkEanUpcAlreadyExistsWithinSeller, 600)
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
    }
    this.validateEanUpc(true)
  },
  methods: {
    ...mapActions(productDetailStore, ['getUpcStatus']),
    checkEanUpcAlreadyExistsWithinSeller (validationObjIndex) {
      const upcCodeObj = this.validator[validationObjIndex].upcCode
      if (upcCodeObj.value && !upcCodeObj.isReused && upcCodeObj.isValid && this.validator[validationObjIndex].upcCode.value !== this.variantListData[validationObjIndex - this.startVariantIndex].upcCode.value) {
        let reqBody = {
          merchantCode: this.getBusinessPartner.businessPartnerCode,
          upcCodes: [this.validator[validationObjIndex]['upcCode'].value]
        }
        this.getUpcStatus({
          reqBody,
          successCB: (response) => this.checkEanUpcAlreadyExistsWithinSellerSuccess(response, validationObjIndex),
          errorCB: (error) => this.checkEanUpcAlreadyExistsWithinSellerFailure(error, validationObjIndex)
         }
        )
      } else {
        this.validator[validationObjIndex].upcCode.isExistsWithinSeller = false
      }
    },
    checkEanUpcAlreadyExistsWithinSellerSuccess (response, validationObjIndex) {
      this.validator[validationObjIndex].upcCode.isExistsWithinSeller = response.body.content[0].exists
    },
    checkEanUpcAlreadyExistsWithinSellerFailure (error, validationObjIndex) {
      this.validator[validationObjIndex].upcCode.isExistsWithinSeller = false
      commonActions.showDLSToaster(this, 'danger', error.body.errorMessage)
    },
    checkEanUpc (indexPos, i) {
      const upcCodeObj = this.validator[i].upcCode
      const valueLengthArray = commonActions.getEanUpcAllowedCharactersLimit()
      if (valueLengthArray.includes(upcCodeObj.value.toString().length) && /^(\s*|\d+)$/.test(upcCodeObj.value)) {
        upcCodeObj.isValid = true
        if (upcCodeObj.value.toString().length === 0) {
          upcCodeObj.isReused = false
        } else {
          if (upcCodeObj.value in indexPos) {
            upcCodeObj.isReused = true
          } else {
            indexPos[upcCodeObj.value] = i
            upcCodeObj.isReused = false
          }
        }
      } else {
        upcCodeObj.isValid = false
        upcCodeObj.isReused = false
      }
      if (upcCodeObj.isValid && !upcCodeObj.isReused && upcCodeObj.value) {
        this.validUpcCounter++
      }
    },
    validateEanUpc (isBoolean, validationObjIndex = undefined) {
      const indexPos = {}
      this.validUpcCounter = 0
      for (let i = 0; i < this.validator.length; i++) {
        this.checkEanUpc(indexPos, i)
      }
      if (validationObjIndex !== undefined && this.getFeatureSwitchData.eanUpcValidationFeatureSwitch && (this.getBusinessPartner.company.offlineToOnlineFlag || this.getBusinessPartner.company.cncActivated) ) {
        this.callOnDebounce(validationObjIndex)
      }
      if (isBoolean) {
        this.calculateEanupcScore()
      }
    },
    calculateEanupcScore () {
      calculateProductScoring.generateProductScore('eanupc', {'validUpcCounter': this.validUpcCounter, 'totalVariants': this.validator.length})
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
    isL5Disabled (pickupPointCode) {
      return commonActions.isL5Disabled(pickupPointCode)
    },
    isDistributionL5 (index, startVariantIndex, ppIndex) {
      // only when switch is on, distribution can be true
      return commonActions.isDistributionL5(this.pageName, this.validator[index+startVariantIndex]?.pickupPoints[ppIndex]?.distribution)
    }
  },
  directives: {
    'digits-only': digitsonly,
    accessibility
  },
  components: {
    BliTooltip,
    BliIconSiCircleInfo,
    BliField,
    BliTextField,
    BliButton,
    BliEmptyState,
    BliBanner,
    BliBadge
  }
}
