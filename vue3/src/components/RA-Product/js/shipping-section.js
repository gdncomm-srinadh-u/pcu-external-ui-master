import {mapState} from 'pinia'
import validationObject from '@vue3/app-constants/validation-object.js'
import commonAction from '@vue3/utils/common-actions'
import commonConstants from '@vue3/app-constants/common-constants'
import productFieldTracker from '@vue3/utils/product-field-tracker.js'
import preOrder from '@vue3/components/RA-Product/PreOrder'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'
import allStepsValidation from '@vue3/utils/all-steps-validations-service'

import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliRadio from '@blibli/blue.radio/dist/radio/blue/Radio'
import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'
import BliSwitch from '@blibli/blue.switch/dist/switch/blue/Switch'
import BliIconSiUspFastDelivery from '@blibli/blue-dls-library-icon/dist/UspFastDelivery'
import BliIconSiChevronDown from '@blibli/blue-dls-library-icon/dist/ChevronDown'
import BliIconSiChevronUp from '@blibli/blue-dls-library-icon/dist/ChevronUp'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'

import {flow1Store} from '@vue3/store/module/flow1-store'
import {flow2Store} from '@vue3/store/module/flow2-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {useCommonStore} from '@vue3/store/module/common-store'

export default {
  name: 'shippingSection',
  props: ['categoryCode', 'logisticsData', 'isNeedCorrection', 'vendorNeedCorrectionData', 'activeFlow', 'defaultShippingConfig',
    'selectedPickupPoints', 'freeSampleFlag', 'noPinPointPickupPoint', 'pageName', 'toggleShippingBopis', 'updateShippingHeading'],
  data () {
    return {
      validationObj: validationObject.productDimension,
      shippingType: validationObject.shipping.productType,
      callOnDebounce: '',
      shippingRulesURL: commonConstants.shippingSettingPageUrl,
      logistics: JSON.parse(JSON.stringify(this.logisticsData || {})),
      preOrderData: {},
      preOrderTutorial: commonConstants.preOrderTutorialUrl,
      isValidPickupPoint: true,
      visibleModal: true,
      isDlsDialogBoxOpen: false,
      dialogData: {},
      disableField: false,
      shippingTypeHeading: JSON.parse(JSON.stringify(commonConstants.shippingTypeHeading)),
      dimensionUpperLimit: commonConstants.dimensionUpperLimit,
      weightUpperLimt: commonConstants.weightUpperLimt,
      disableBopis: false,
      previouslySelectedShippingType: {},
      validator: validationObject.shipping,
      isShippingSectionCollapse: false 
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getUserDetails', 'getBusinessPartner', 'getFeatureSwitchData', 'getLogisticProducts',
      'getCreateProductId', 'getFbbPickupPointList']),
    ...mapState(flow1Store, ['getIsExistingProduct', 'getIsDuplicateProduct']),
    ...mapState(flow2Store, ['getOriginalProductData']),
    ...mapState(productDetailStore, ['getItemSkuInfo', 'getIsProductSync']),
    ...mapState(useCommonStore, ['isMultiMode']),

    isSelectedShippingTypePresent () {
      return this.shippingTypeHeading.some(item => item.productType === this.shippingType.value)
    },
    isSellerBopisIneligible() {
      return (commonAction.isSellerBopisIneligible())
    },
    isBopisTypeSelectedInEdit() {
      return this.pageName === 'edit' && this.getItemSkuInfo.productType === 3
    },
    isSellerBopisEligible () {
      return (commonAction.isSellerBopisEligible())
    }
  },
  watch: {
    selectedPickupPoints: {
      handler () {
        this.isValidPickupPoint = true
        this.checkPinPoints()
      },
      deep: true,
      immediate: true
    },
    freeSampleFlag () {
      if (this.freeSampleFlag) {
        this.resetPreOrderData()
        this.preOrderData.isPreOrder = false
      }
    },
    toggleShippingBopis () {
      this.disableBopis = this.defaultShippingConfig.cnc.value
    },
    updateShippingHeading () {
      this.shippingTypeHeading = JSON.parse(JSON.stringify(commonConstants.shippingTypeHeading))
      this.updateShippingTypeHeading()
    }
  },
  created () {
    this.callOnDebounce = commonAction.debounce(this.calculateShippingWeight, 300)
    this.preOrderData = validationObject.preOrderSection
    validationObject.preOrderSection = this.preOrderData
    validationObject.productDimension = this.validationObj
    validationObject.shipping = this.validator
    this.previouslySelectedShippingType = JSON.parse(JSON.stringify(this.shippingType))
    if (commonAction.getDeviceType() !== 'Web') {
      this.logistics = JSON.parse(JSON.stringify(validationObject.nonMandatoryFieldObj.shipping.productItemLogistics))
      this.validationObj = JSON.parse(JSON.stringify(validationObject.productDimension))
      this.shippingType = JSON.parse(JSON.stringify(validationObject.shipping.productType))
    } else {
      validationObject.nonMandatoryFieldObj.shipping.productItemLogistics = this.logistics
    }
    if (!this.getItemSkuInfo.productEditable) {
      this.disableField = !(!this.getIsProductSync && (!this.getItemSkuInfo.disableUnSync || this.isMultiMode))
    }
    this.updateShippingTypeHeading()
    this.updateShippingType()
    this.collapseShippingDetails()
    if(this.isShippingSectionCollapse) {
      useCommonStore().mutateShowPreorderQuota(commonAction.showPreorderQuota(this.preOrderData, this.pageName))
    }
  },
  methods: {
    isShowErrorOnDimensions () {
      return !this.isShippingCollapsed()
    },
    isPureInstoreProduct () {
      return commonAction.isInstoreSwitchEnabled() && validationObject.salesOption.instore && !validationObject.salesOption.b2cActivated
    },
    isShippingCollapsed () {
      const anyDimensionFieldsFilled =  validationObject.productDimension.length.value ||
        validationObject.productDimension.width.value || validationObject.productDimension.height.value ||
        validationObject.productDimension.weight.value 
      return this.isPureInstoreProduct() && !anyDimensionFieldsFilled
    },
    collapseShippingDetails () {
      this.isShippingSectionCollapse = this.isShippingCollapsed()
    },
    isNeedRevision (fieldName) {
      return this.isNeedCorrection && this.vendorNeedCorrectionData.vendorErrorFields.includes(fieldName)
    },
    isRevised (fieldName) {
      return this.isNeedCorrection && this.vendorNeedCorrectionData.merchantModifiedFields.includes(fieldName)
    },
    madeCorrectionToFields (field) {
      if (this.isNeedCorrection && this.vendorNeedCorrectionData.vendorErrorFields.includes(field)) {
        this.$emit('made-correction-to-fields', field)
      }
    },
    showLogistics () {
      const checkSkuExclusionFeatureSwitch = this.getFeatureSwitchData && this.getFeatureSwitchData.skuExclusionFeatureSwitch
      const checkCncSelected = this.defaultShippingConfig.cnc.value && this.getBusinessPartner.company.cncActivated
      let isCncOnAndShippingOff = true
      const isMerchantTcOrTd = this.getUserDetails && this.getUserDetails.customFields &&
        !(this.getUserDetails.customFields.commissionType === 'TD' || this.getUserDetails.customFields.commissionType === 'TC')
      if (commonAction.checkMultiPickupEnabled()) {
        isCncOnAndShippingOff = !(checkCncSelected && !this.defaultShippingConfig.regular.value) || !this.getBusinessPartner.company.cncActivated
      }
      return this.shippingType.value === 1 && checkSkuExclusionFeatureSwitch && isCncOnAndShippingOff && isMerchantTcOrTd
    },
    updateShippingType () {
      if (!this.isSelectedShippingTypePresent && this.pageName !== 'flow1') {
        validationObject.shipping.productType.value = null
      }
      this.shippingType = validationObject.shipping.productType
    },
    updateShippingTypeHeading () {
      if ((!this.isBopisTypeSelectedInEdit && this.isSellerBopisIneligible) || !useCommonStore().getBusinessPartner.bopisFlag) {
        this.shippingTypeHeading = this.shippingTypeHeading.filter(item => item.productType !== 3)
      }
      if (!useCommonStore().getBusinessPartner.bigProductFlag) {
        this.shippingTypeHeading = this.shippingTypeHeading.filter(item => item.productType !== 2)
      }
    },
    selectShippingType () {
      validationObject.shipping.productType.isValid = true
      if (this.isSellerBopisIneligible && this.isBopisTypeSelectedInEdit && this.previouslySelectedShippingType.value === 3 ) {
        this.showChangeShippingWarning()
      }
      if (this.getFeatureSwitchData.bopisCNCRestrictionFeatureSwitch) {
        this.$emit('update-cnc-toggle')
      }
    },
    async validateDimensions (key) {
      if (key !== 'shippingWeight') {
        this.validationObj[key].isValid = !!parseFloat(this.validationObj[key].value) &&
          this.validationObj[key].value <= (key !== 'weight' ? this.dimensionUpperLimit : this.weightUpperLimt)
        let isAllDimensionsFilled = true
        await this.$nextTick()
        for (const key in this.validationObj) {
          if (key !== 'shippingWeight' && !parseFloat(this.validationObj[key].value)) {
            isAllDimensionsFilled = false
            break
          }
        }
        if (isAllDimensionsFilled) {
          this.callOnDebounce()
        } else {
          this.validationObj['shippingWeight'].value = 0
        }
        this.madeCorrectionToFields('packageDimension')
      }
    },
    calculateShippingWeight () {
      if (this.validationObj['length'].value && this.validationObj['width'].value && this.validationObj['height'].value && this.validationObj['weight'].value) {
        useCommonStore().mutateTextLoader(true)
        flow1Store().generateShippingWeight({
          categoryCode: this.categoryCode,
          params: {length: this.validationObj['length'].value,
            width: this.validationObj['width'].value,
            height: this.validationObj['height'].value,
            weight: commonAction.convertScientificNumberToNumber(this.validationObj['weight'].value / 1000)},
          success: this.generateShippingWeightSuccess
        })
      }
    },
    generateShippingWeightSuccess (shippingWeight) {
      useCommonStore().mutateTextLoader(false)
      this.validationObj['shippingWeight'].value = shippingWeight
      this.validationObj['shippingWeight'].isValid = Boolean(shippingWeight)
    },
    updateLogistics () {
      if (commonAction.getDeviceType() === 'Web') {
        validationObject.nonMandatoryFieldObj.shipping.productItemLogistics = this.logistics
      }
    },
    getNeedRevisionPrdOrNot () {
      if (this.getIsExistingProduct) {
        return !(this.getIsDuplicateProduct || this.getOriginalProductData)
      }
      return false
    },
    updatePreOrderValidationObj (preOrderData) {
      this.preOrderData = preOrderData
      useCommonStore().mutateShowPreorderQuota(commonAction.showPreorderQuota(this.preOrderData, this.pageName))
    },
    checkAllowedKeys (event, key) {
      this.validationObj[key].value = this.validateFloatingNumber(event, this.validationObj[key].value + '')
    },
    validateFloatingNumber (event, dimension) {
      // this will allow only numbers and single dot, if rgx satisfy then it will return the value else null
      //\d* matches zero or more digits. \d{0,3} matches zero to three digits.
      const rgx = /^\d*\.?\d{0,3}$/
      const rgxResult = dimension.match(rgx)
      return rgxResult ? rgxResult[0] : this.validateFloatingNumberAllowedKeys(event, dimension)
    },
    validateFloatingNumberAllowedKeys (event, dimension) {
      if (event.key === '.' || ((event.keyCode < 48 || event.keyCode > 57) && event.keyCode !== 46)) {
        return (dimension === 'null' || isNaN(dimension)) ? 0 : dimension.slice(0, dimension.length - 1)
      } else {
        return Math.round(dimension * 1000) / 1000
      }
    },
    roundOfNumber (key) {
      this.validationObj[key].value = Math.round(this.validationObj[key].value * 1000) / 1000
      const dimensionValue = this.validationObj[key].value || ''
      productFieldTracker.trackFieldBlur(key, dimensionValue)
    },
    resetPreOrderData () {
      if (!this.preOrderData.isPreOrder) {
        this.preOrderData = {
          name: 'preOrder',
          preOrderType: commonAction.showPreOrderInfo() ? 'DATE': '',
          value: '',
          isPreOrder: false,
          isValid: true,
          isSelected: true,
          isInRange: true
        }
      } else {
        this.preOrderData.preOrderType = ''
      }
      if (commonAction.getDeviceType() === 'Web') {
        validationObject.preOrderSection = this.preOrderData
      }
      useCommonStore().mutateShowPreorderQuota(false)
    },
    checkPinPoints () {
      const pickupPointsWithPinPoint = this.selectedPickupPoints.filter(item => (item.geolocation && item.geolocation.placeId) ||
      (item.geoLocationWebResponse && item.geoLocationWebResponse.placeId))
      if (pickupPointsWithPinPoint.length !== this.selectedPickupPoints.length) {
        this.isValidPickupPoint = false
      }
    },
    checkMultiPickupPointEnabled () {
      return (this.getFeatureSwitchData.multiPickupPointEnabled && (this.getBusinessPartner.company.cncActivated || (this.getBusinessPartner.multiDefaultAddressFlag &&
        this.getBusinessPartner.company.merchantType === 'CM'))) || commonAction.isMppForWHEnabled()
    },
    checkLatLong (requiredLongLat) {
      if (this.checkMultiPickupPointEnabled()) {
        return !this.isValidPickupPoint && requiredLongLat
      } else {
        return this.noPinPointPickupPoint && requiredLongLat
      }
    },
    showChangeShippingWarning () {
      this.dialogData = {
        type: 'alert',
        title: this.$t('bopis_restriction.change_shipping_type_title'),
        text: this.$t('bopis_restriction.change_shipping_type_text'),
        cancelButtonText: this.$t('bopis_restriction.cancel'),
        confirmButtonText: this.$t('bopis_restriction.change'),
        confirmAction: this.closeDialogBox
      }
      this.isDlsDialogBoxOpen = true
    },
    closeDialogBox (data) {
      this.isDlsDialogBoxOpen = false
      if (data.type === 'cancel') {
        validationObject.shipping.productType.value = this.previouslySelectedShippingType.value
        this.shippingType.value = this.previouslySelectedShippingType.value
      } else {
        this.previouslySelectedShippingType.value = validationObject.shipping.productType.value
      }
    },
    saveProductShipping () {
      validationObject.productDimension = this.validationObj
      validationObject.shipping.productType = this.shippingType
      validationObject.nonMandatoryFieldObj.shipping.productItemLogistics = this.logistics
      const validationResult = allStepsValidation.dimensionSectionValidations(this.pageName, this)
      if (!validationResult) {
        this.$emit('closeProductShipppingSection')
      }
    },
    toggleShippingSection () {
      this.isShippingSectionCollapse = !this.isShippingSectionCollapse
    },
    scrollToPriceStockForPoStock () {
      this.$emit('scrollToPriceStockForPoStock')
    }
  },
  components: {
    BliField,
    BliTextField,
    BliBanner,
    BliRadio,
    BliCheckbox,
    BliSwitch,
    BliIconSiUspFastDelivery,
    BliIconSiChevronDown,
    BliIconSiChevronUp,
    BliTooltip,
    preOrder,
    DlsDialogBox
  }
}
