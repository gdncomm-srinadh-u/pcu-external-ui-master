import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

import commonActions from '@vue3/utils/common-actions.js'
import ReservedStockPopUp from '@vue3/components/common/ReservedStockPopUp'
import PromoLabels from '@vue3/components/RA-Product/PromoLabels'
import PromoPopup from '@vue3/components/RA-Product/PromoPopup'
import ProductStatusLabel from '@vue3/components/common/ProductStatusLabel'

import BliIconSiImage from '@blibli/blue-dls-library-icon/dist/Image'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliIconSiCircleCheck from '@blibli/blue-dls-library-icon/dist/CircleCheck'
import BliIconSiAlert from '@blibli/blue-dls-library-icon/dist/Alert'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliIconSiLink from '@blibli/blue-dls-library-icon/dist/Link'

export default {
  name: 'PriceStockBasicInfoView',
  props: ['variantListItems'],
  data () {
    return {
      variantList: this.variantListItems,
      isNeedCorrection: false,
      isOpenReservedStockPopup: false,
      reservedStockObj: {},
      isPromoPoupOpen: false,
      promoPopupData: null
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner', 'getFeatureSwitchData', 'getLanguageKey', 'getUserDetails']),
    ...mapState(productDetailStore, ['getL5Variants']),

    isWarehouseMerchant () {
      return (this.getBusinessPartner.company && this.getBusinessPartner.company.inventoryFulfillment === 'BL')
    },
    isFbbSeller () {
      return commonActions.isFbbSeller()
    },
    isRanchMarketEnabled () {
      return commonActions.isRanchMarketEnabled()
    }
  },
  methods: {
    checkMultiPickupEnabled () {
      return commonActions.checkMultiPickupEnabled()
    },
    isL5Disabled (pickupPointCode) {
      return commonActions.isL5Disabled(pickupPointCode)
    },
    getMainImage (images) {
      const mainImg = images.find(img => img.mainImages)
      if (mainImg) {
        return mainImg.src ? mainImg.src : commonActions.getImgPath(mainImg.locationPath, mainImg.activeLocation || mainImg.active)
      }
      return null
    },
    convertCurrency (number) {
      const languageKey = this.getLanguageKey
      if (languageKey === 'en') {
        return new Intl.NumberFormat('EN').format(number)
      } else {
        return new Intl.NumberFormat('IN').format(number)
      }
    },
    openReservedStockPopup (data) {
      this.reservedStockObj = {
        itemSku: data.itemSku,
        isWareHouse: data.isWareHouse,
        pickUpPointCode: data.pickUpPointCode
      }
      this.isOpenReservedStockPopup = true
    },
    closeReservedPopUp () {
      this.isOpenReservedStockPopup = false
    },
    togglePromoPopup (promoPopupData) {
      this.isPromoPoupOpen = !this.isPromoPoupOpen
      if (this.isPromoPoupOpen) {
        this.promoPopupData = promoPopupData
      }
    },
    getFormattedPrice (price) {
      return commonActions.getConvertedPrice(price)
    },
    getStatusValue (viewConfigs) {
      if (viewConfigs.length) {
        const defaultConfig = viewConfigs.find(item => item.channelId === 'DEFAULT')
        if (defaultConfig) {
          if (defaultConfig.buyable && defaultConfig.display) {
            return 'Online'
          } else if (defaultConfig.buyable && !defaultConfig.display) {
            return 'Buyable link'
          } else if (!defaultConfig.buyable && defaultConfig.display) {
            return 'Upcoming'
          } else {
            return 'Offline'
          }
        }
      }
    },
    getScheduleInfo (viewConfigs) {
      const defaultConfig = viewConfigs.find(item => item.channelId === 'DEFAULT')
      if ((defaultConfig.buyableSchedule?.startDateTime || defaultConfig.discoverableSchedule?.startDateTime)) {
        return commonActions.formScheduleInfo(defaultConfig.buyableSchedule, defaultConfig.discoverableSchedule)
      }
    },
    copyToClipboard (pdpUrl) {
      commonActions.copyToClipboard(pdpUrl)
      commonActions.showDLSToaster(this, 'success', this.$t('product-listing.pdp_copied'))
    }
  },
  components: {
    ReservedStockPopUp,
    ProductStatusLabel,
    PromoLabels,
    PromoPopup,
    BliIconSiImage,
    BliIconSiCircleInfo,
    BliIconSiCircleCheck,
    BliIconSiAlert,
    BliBadge,
    BliTooltip,
    BliIconSiLink
  }
}
