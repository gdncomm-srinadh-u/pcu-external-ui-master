import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'

import commonActions from '@vue3/utils/common-actions'
import productListingUtils from '@vue3/utils/product-listing-utils'
import MobileTooltip from '@vue3/components/RA-Product/mobile/MobileTooltip'
import ReservedStockPopUp from '@vue3/components/common/ReservedStockPopUp'
import PromoPopupMobile from '@vue3/components/RA-Product/mobile/PromoPopupMobile'
import WholesalePopup from '@vue3/components/RA-Product/mobile/WholesalePriceMobilePopup'
import ProductStatusLabel from '@vue3/components/common/ProductStatusLabel'

import BliIconSiImage from '@blibli/blue-dls-library-icon/dist/Image'
import BliIconSiDiscount from '@blibli/blue-dls-library-icon/dist/Discount'
import BliIconSiLocation from '@blibli/blue-dls-library-icon/dist/Location'
import BliIconSiAlert from '@blibli/blue-dls-library-icon/dist/Alert'
import BliIconSiCircleCheck from '@blibli/blue-dls-library-icon/dist/CircleCheck'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliIconSiChevronRight from '@blibli/blue-dls-library-icon/dist/ChevronRight'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'

export default{
  name: 'VariantSectionMppOff',
  props: ['item', 'index'],
  data () {
    return {
      showTooltip: false,
      isOpenReservedStockPopup: false,
      tooltip: {
        message: '',
        title: ''
      },
      showPromoPopup: false,
      selectedL5Data: {},
      showWholesalePopup: false
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner', 'getFeatureSwitchData']),
    isWarehouseMerchant () {
      return (this.getBusinessPartner.company && this.getBusinessPartner.company.inventoryFulfillment === 'BL')
    },
    isFbbSeller () {
      return commonActions.isFbbSeller()
    }
  },
  methods: {
    checkMultiPickupEnabled () {
      return commonActions.checkMultiPickupEnabled()
    },
    getScheduleInfo (viewConfigs) {
      const defaultConfig = viewConfigs.find(item => item.channelId === 'DEFAULT')
      if (defaultConfig.buyableSchedule?.startDateTime || defaultConfig.discoverableSchedule?.startDateTime) {
        return commonActions.formScheduleInfo(defaultConfig.buyableSchedule, defaultConfig.discoverableSchedule)
      }
    },
    getMainImage (imageList) {
      let mainImage = imageList.filter(img => img.mainImages)
      if (!mainImage.length) {
        mainImage = [imageList[0]]
      }
      return commonActions.getImgPath(mainImage[0].locationPath, mainImage[0].activeLocation)
    },
    getPromoName (itemData) {
      const isOnGoingPromo = productListingUtils.getIsOngoingPromo(itemData)
      const isRegisteredPromo = productListingUtils.getIsRegisteredPromo(itemData)
      if (isOnGoingPromo && isRegisteredPromo) {
        return {message: 'campaign_promo.ongoing-upcoming-promo-details'}
      } else if (isOnGoingPromo) {
        return {message: 'campaign_promo.ongoing-promo-details'}
      } else if (isRegisteredPromo) {
        return {message: 'campaign_promo.upcoming-promo-details'}
      } else {
        // do nothing
        return {message: ''}
      }
    },
    getFormattedPrice (price) {
      return commonActions.getConvertedPrice(price)
    },
    getTooltipMessage (value) {
      this.showTooltip = true
      this.tooltip = {
        message: '',
        title: ''
      }
      switch (value) {
        case 'warehouseStock': {
          this.tooltip.title = 'product-detail.warehouse-stock'
          this.tooltip.message = 'product-listing.warehouse-stock-info'
          break
        }
        case 'minStock': {
          this.tooltip.title = 'ra_product.stock_reminder'
          this.tooltip.message = 'add-existing-product.product-data.minimum-stock-tooltip'
          break
        }
        case 'upcCode': {
          this.tooltip.message = 'add-new-product.upc-length-info'
          this.tooltip.title = 'add-new-product.rules_mobile'
          break
        }
        case 'promoWarning': {
          this.tooltip.message = 'promote-store.promo-warning-message'
          break
        }
        default:
          break
      }
    },
    closeTooltip () {
      this.showTooltip = false
      this.tooltipMessage = ''
      this.tooltipTitle = ''
    },
    openReservedStockPopup (itemData) {
      this.reservedStockObj = {
        itemSku: itemData.itemSku,
        isWareHouse: itemData.isWareHouse,
        pickUpPointCode: itemData.pickUpPointCode
      }
      this.isOpenReservedStockPopup = true
    },
    closeReservedPopUp () {
      this.isOpenReservedStockPopup = false
    },
    calculateDiscount (prices) {
      return Math.round(100 * ((prices.price - prices.salePrice) / prices.price))
    },
    togglePromoPopup (data) {
      if (!this.showPromoPopup) {
        this.selectedL5Data = data
        this.$router.push({query: {...this.$route.query, subSection: 'promo-details-popup'}})
      } else {
        this.$router.go(-1)
      }
      this.showPromoPopup = !this.showPromoPopup
    },
    toggleWholesalePopup (data) {
      if (!this.showWholesalePopup) {
        this.selectedL5Data = data
        this.$router.push({query: {...this.$route.query, subSection: 'wholesale-details-popup'}})
      } else {
        this.$router.go(-1)
      }
      this.showWholesalePopup = !this.showWholesalePopup
    }
  },
  components: {
    MobileTooltip,
    ReservedStockPopUp,
    PromoPopupMobile,
    WholesalePopup,
    ProductStatusLabel,
    BliIconSiImage,
    BliIconSiAlert,
    BliIconSiCircleCheck,
    BliIconSiCircleInfo,
    BliIconSiChevronRight,
    BliBadge,
    BliIconSiLocation,
    BliIconSiDiscount
  }
}
