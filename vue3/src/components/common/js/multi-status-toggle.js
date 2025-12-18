import { mapState } from 'pinia'
import { useCommonStore } from '@vue3/store/module/common-store'

import accessibility from '@vue3/directives/accessibility'
import commonActions from '@vue3/utils/common-actions'
import productDetailConstants from '@vue3/app-constants/product-detail-constants.js'
import validationObject from '@vue3/app-constants/validation-object.js'

import BliSwitch from '@blibli/blue.switch/dist/switch/blue/Switch'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'

export default {
  name: 'MultiStatusToggle',
  props: ['configData', 'currentProductStatusData', 'variantIndex', 'pickupPointIndex', 'item', 'pageName', 'shippingConfig',
    'defaultShippingConfig', 'dimensionsMissing', 'disabled', 'cncDisabled', 'cncVisible', 'isShowPureB2bSellerTooltip', 'productType', 'isB2cActivated',
    'distributionPp'],
  computed: {
    ...mapState(useCommonStore, ['getFeatureSwitchData']),
    isAmphiUser () {
      return commonActions.isAmphiUser()
    },
    isShowToolTipWhenB2cFalse() {
      return commonActions.isInstoreSwitchEnabled() && !this.isB2cActivated
    },
    showShippingTooltipContent () {
      return this.showTooltipContent || (this.defaultShippingConfig?.regular.isShown && !this.defaultShippingConfig?.regular.value)
    },
    showTooltipContent () {
      return (this.getFeatureSwitchData.freeSampleWorkflowSwitch && this.item.freeSample) || this.dimensionsMissing || this.isShowPureB2bSellerTooltip ||
        (this.isShowToolTipWhenB2cFalse && this.pageName !== 'PLP') || this.checkAccessiblityBasedOnPageName || this.isDistributionPP
          || this.isDistributionL5InPlpForAmphiUser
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
    this.init()
  },
  methods: {
    init () {
      const { configs, statusName } = commonActions.validateAndSetData({ CNC: this.configData.CNC, DEFAULT: this.configData.DEFAULT })
      if ((this.pageName === 'edit' || this.pageName === 'PLP') && configs) {
        this.$emit('syncStatusToggles', configs, this.variantIndex, this.pickupPointIndex)
      }
      this.$emit('setDropdownStatusName', statusName, this.variantIndex, this.pickupPointIndex)
    },
    toggleChannelFlag (event, channel, trueStateChannel) {
      const { offline, online } = productDetailConstants.configState
      let data = {}
      if (event.target.value === 'true') {
        data = offline;
      } else {
        if (this.isProductStatusDropDown()) {
          data = this.configData[trueStateChannel];
        } else {
          data = online;
        }
      }
      this.$emit('syncStatusToggles', { [channel]: data }, this.variantIndex, this.pickupPointIndex)
      this.$nextTick(() => {
        const { statusName } = commonActions.validateAndSetData(this.configData)
        this.$emit('setDropdownStatusName', statusName, this.variantIndex, this.pickupPointIndex)
      })
      this.$emit('updateStatusChange')
    },
    isBothChannelsOffline () {
      return this.checkChannelStatus(this.configData.DEFAULT, 'offline') && this.checkChannelStatus(this.configData.CNC, 'offline')
    },
    isOnlineDeliveryDisabled () {
      return (this.getFeatureSwitchData.freeSampleWorkflowSwitch && this.item.freeSample) || this.shippingConfig === false
       || this.isL5Disabled() || this.dimensionsMissing
    },
    isL5Disabled () {
      return this.disabled || (this.pageName !=='PLP' && commonActions.isL5Disabled(this.currentProductStatusData.pickupPointId)) || this.isDistributionPP
    },
    checkChannelStatus (config, status) {
       return commonActions.checkChannelStatus(config, status)
    },
    isProductStatusDropDown () {
      return this.isAmphiUser || this.isAnyChannelBuyableOrTeaser(this.currentProductStatusData)
    },
    isAnyChannelBuyableOrTeaser (data) {
      return commonActions.isAnyChannelBuyableOrTeaser(data)
    },
    scrollToTop () {
      const element = document.getElementById('sales-option')
      if (element) {
        window.scrollTo(0, element.offsetTop)
      }
    }
  },
  components: {
    BliSwitch,
    BliBadge,
    BliTooltip
  },
  directives: {
    accessibility
  }
}