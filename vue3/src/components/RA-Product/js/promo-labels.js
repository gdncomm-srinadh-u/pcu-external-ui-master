import raProductConstants from '@vue3/app-constants/ra-product-constants'
import productListingUtils from '@vue3/utils/product-listing-utils'

import BliIconSiDiscount from '@blibli/blue-dls-library-icon/dist/Discount'

export default {
  name: 'PromoLabels',
  props: ['skuCode', 'pickupPointCode'],
  data () {
    return {
      itemPickupointMap: null
    }
  },
  created () {
    this.itemPickupointMap = raProductConstants.itemPickuppointObj
  },
  methods: {
    getPromoType () {
      const skuPickupCode = `${this.skuCode}_${this.pickupPointCode}`
      const promoInfo = {
        ongoingPromo: productListingUtils.getIsOngoingPromo(this.itemPickupointMap[skuPickupCode]),
        registeredPromo: productListingUtils.getIsRegisteredPromo(this.itemPickupointMap[skuPickupCode])
      }
      if (promoInfo.ongoingPromo && promoInfo.registeredPromo) {
        return 'ongoing_registed_promo'
      } else if (promoInfo.ongoingPromo) {
        return 'ongoing_promo'
      } else if (promoInfo.registeredPromo) {
        return 'registered_promo'
      } else {
        return null
      }
    },
    sendPromoData () {
      const {itemSku, itemName, promoTypes, merchantPromoDiscount, promoBundling, itemCampaignMapped, itemCampaignActivated, pickupPointCode, activePromoBundlings} =
        this.itemPickupointMap[`${this.skuCode}_${this.pickupPointCode}`]
      this.$emit('open-promo-popup', {itemSku, itemName, promoTypes, merchantPromoDiscount, promoBundling, itemCampaignMapped, itemCampaignActivated, pickupPointCode, activePromoBundlings})
    }
  },
  components: {
    BliIconSiDiscount
  }
}
