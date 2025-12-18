import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

import productDetailConstants from '@vue3/app-constants/product-detail-constants.js'
import accessibility from '@vue3/directives/accessibility'
import ClickOutside from '@vue3/directives/click-outside'
import commonActions from '@vue3/utils/common-actions'
import validationObject from '@vue3/app-constants/validation-object.js'

import BliIconSiChevronUp from '@blibli/blue-dls-library-icon/dist/ChevronUp'
import BliIconSiChevronDown from '@blibli/blue-dls-library-icon/dist/ChevronDown'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliSwitch from '@blibli/blue.switch/dist/switch/blue/Switch'

export default {
  name: 'productStatus',
  props: ['configData', 'variantIndex', 'pickupPointIndex', 'currentProductStatusData', 'item', 'pageName', 'shippingConfig', 'containerId', 'width', 'isShowPureB2bSellerTooltip',
    'defaultShippingConfig', 'disabled', 'dimensionsMissing', 'dropDownStatusName', 'isAnyChannelBuyableOrTeaser', 'cncDisabled', 'cncVisible', 'isB2cActivated', 'dropDownType',
    'distributionPp'],
  data () {
    return {
      isDropDownOpen: false,
      dropDownList: productDetailConstants.productStatusData,
      dropDownListForExternalUsers: productDetailConstants.productStatusDataForExternalUsers,
      selectedStatusName: '',
      productStatusData: {},
      statusToggleValue: null
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getFeatureSwitchData', 'isMultiMode', 'isMode']),
    ...mapState(productDetailStore, ['getItemSkuInfo']),

    showTooltipContent () {
      return (this.getFeatureSwitchData.freeSampleWorkflowSwitch && this.item.freeSample) || this.dimensionsMissing || this.isShowPureB2bSellerTooltip ||
        (this.defaultShippingConfig?.regular.isShown && !this.defaultShippingConfig?.regular.value) || (this.pageName !== 'PLP' && this.isShowToolTipWhenB2cFalse) || 
        this.checkAccessiblityBasedOnPageName || this.isDistributionPP || this.isDistributionL5InPlpForAmphiUser
    },
    getPickupPointId () {
      return this.currentProductStatusData.pickupPointId
    },
    isOnlineDeliveryDisabled () {
      return (this.getFeatureSwitchData.freeSampleWorkflowSwitch && this.item.freeSample) || this.shippingConfig === false || this.dimensionsMissing || (this.pageName !== 'PLP' && this.isShowToolTipWhenB2cFalse)
    },
    isShowToolTipWhenB2cFalse() {
      return commonActions.isInstoreSwitchEnabled() && !this.isB2cActivated
    },
    checkAccessiblityBasedOnPageName () {
      let pageName = this.pageName
      if (this.pageName === 'PLP') {
        pageName = 'edit'
      }
      return !commonActions.checkAccessiblityBasedOnPageName(pageName, 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE_CHANGE-DATA')
    },
    isRanchMarketEnabled () {
      return commonActions.isRanchMarketEnabled()
    },
    isDistributionPP () {
      return this.isRanchMarketEnabled && validationObject.pickupPointIds.some((pp) => pp?.pickupPointId === this.currentProductStatusData?.pickupPointId && pp?.distribution === true)
    },
    isDistributionL5InPlpForAmphiUser () {
      return this.isRanchMarketEnabled && commonActions.isDistributionL5ForAmphiUser(this.distributionPp) && this.pageName === 'PLP'
    }

  },
  mounted () {
    this.productStatusData = JSON.parse(JSON.stringify(this.configData || {}))
    this.statusToggleValue = this.productStatusData.buyable && this.productStatusData.display
    this.getSelectedProductName(this.configData || {})
    this.$nextTick(() => {
      // waiting for dropDownStatusName to be set from multistatus toggle
      this.setConfigData()
    })
  },
  methods: {
    toggleDropDown () {
      this.isDropDownOpen = !this.isDropDownOpen
      document.body.click()
      if (this.isDropDownOpen) {
        this.$nextTick(() => {
          const basicInfoContainer = document.getElementById(this.containerId)
          if (basicInfoContainer) {
            const statusList = document.getElementsByClassName('status__list')[0]
            statusList.style.top = `${statusList.offsetTop - basicInfoContainer.scrollTop}px`
            basicInfoContainer.addEventListener('scroll', this.hideDropDown, { once: true })
          }
        })
      }
    },
    hideDropDown () {
      this.isDropDownOpen = false
    },
    getSelectedProductName (data) {
      if (data.buyable && data.display) {
        this.selectedStatusName = 'product-detail.online'
      } else if (!data.buyable && !data.display) {
        this.selectedStatusName = 'product-detail.offline'
      } else if (!data.buyable && data.display) {
        this.selectedStatusName = 'product-detail.teaser'
      } else {
        this.selectedStatusName = 'product-detail.b2b'
      }
    },
    setConfigData () {
      if (!this.dropDownStatusName && this.dropDownType === 'DEFAULT' && (this.pageName === 'edit' || this.pageName === 'PLP')) {
        const { configs } = commonActions.validateAndSetData({ DEFAULT: this.configData, CNC: { display: false, buyable: false }})
        this.$emit('syncStatusToggles', configs, this.variantIndex, this.pickupPointIndex)
      }
    },
    selectStatus (data) {
      const { singleChannel, biChannel } = JSON.parse(JSON.stringify(data))
      this.getSelectedProductName(singleChannel)
      if (this.dropDownType === 'DEFAULT') {
        if (this.isOnlineDeliveryDisabled) {
          biChannel.CNC = biChannel.DEFAULT
          delete biChannel.DEFAULT
        } else if (this.cncDisabled || !this.dropDownStatusName) {
          delete biChannel.CNC
        }
        this.$emit('syncStatusToggles', biChannel, this.variantIndex, this.pickupPointIndex)
        if (this.dropDownStatusName) { // multiStatusToggle component is rendered
          this.$emit('setDropdownStatusName', this.selectedStatusName, this.variantIndex, this.pickupPointIndex)
        }
      } else {
        this.$emit('getUpdatedProductStatus', singleChannel, this.variantIndex)
      }
      this.$emit('updateStatusChange')
      this.toggleDropDown()
    },
    changeStatusForExternalUser (data) {
      this.productStatusData.buyable = this.statusToggleValue
      this.productStatusData.display = this.statusToggleValue
      this.selectStatus({ singleChannel: data })
    },
    isProductStatusDropDown () {
      return (this.isMode('STORE') && this.isMultiMode) || this.isAnyChannelBuyableOrTeaser || ((this.currentProductStatusData?.buyable && !this.currentProductStatusData?.display) || (this.currentProductStatusData?.display && !this.currentProductStatusData?.buyable))
    },
    freeSampleTooltip (item) {
      if (this.getFeatureSwitchData.freeSampleWorkflowSwitch && item.freeSample) {
        this.$emit('show-tooltip', 'statusTooltip')
      }
    },
    isL5Disabled () {
      return this.disabled || (this.pageName !=='PLP' && commonActions.isL5Disabled(this.getPickupPointId)) || this.isDistributionPP
        || this.isDistributionL5InPlpForAmphiUser
    },
    scrollToTop () {
      const element = document.getElementById('sales-option')
      if (element) {
        window.scrollTo(0, element.offsetTop)
      }
    }
  },
  components: {
    BliTooltip,
    BliIconSiChevronUp,
    BliIconSiChevronDown,
    BliSwitch
  },
  directives: {
    accessibility,
    ClickOutside,
  }
}
