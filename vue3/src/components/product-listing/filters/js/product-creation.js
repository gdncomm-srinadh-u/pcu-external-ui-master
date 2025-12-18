import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'

import { refreshDataLayer, pushToDataLayer, getOriginScreen, getComponentName} from "@vue3/utils/tracker.js"
import { useRoute } from "vue-router"

import ClickOutside from '@vue3/directives/click-outside.js'
import FailedUploadProductPopup from '@vue3/components/common/FailedUploadProductPopup'
import accessibility from '@vue3/directives/accessibility'
import commonActions from '@vue3/utils/common-actions'
import ProductLimitTooltip from '@vue3/components/product-listing/components/ProductLimitTooltip'

import BliButtonDropdown from '@blibli/blue.button-dropdown/dist/button-dropdown/blue/ButtonDropdown'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'

export default {
  name: 'ProductCreation',
  data () {
    return {
      openList: false,
      showManageProduct: false,
      openFailedUploadProductPopup: false,
      isBulkProduct: false,
      route: null
    }
  },
  directives: {
    'click-outside': ClickOutside,
    accessibility
  },
  created () {
    useCommonStore().mutateMerchantCode(commonActions.getDataFromCookie('Blibli-Extras-MerchantId'))
    this.checkManageProductOption()
  },
  mounted() {
    this.route = useRoute()
    this.trackUserAction('button_impression')
  },
  computed: {
    ...mapState(useCommonStore, ['getUserDetails', 'getBusinessPartner', 'getFeatureSwitchData', 'getAddProductId', 'getUserAccessibilities', 'getTrackerUniqueId']),
    checkBundlingEligible () {
      return commonActions.checkBundlingEligible()
    },
    isMaximumProductLimitReached () {
      return commonActions.isMaximumProductLimitReached()
    },
    isSellerHavingPenalty () {
      return commonActions.isSellerHavingPenalty()
    }
  },
  methods: {
    trackUserAction (event) {
      if (!this.getTrackerUniqueId) {
        const uniqueId = commonActions.generateRandomUniqueId()
        useCommonStore().mutateTrackerUniqueId(uniqueId)
      }
      if (this.checkAddProductAccess() === 'WRITE' && !this.isMaximumProductLimitReached) {
        const originScreen = getOriginScreen(this.route)
        if (!originScreen) {
          return
        }
        refreshDataLayer()
        pushToDataLayer({
          event,
          params: {
            origin_screen: originScreen,
            component: getComponentName(this.route),
            cp1: 'add_product',
            cp5: this.getTrackerUniqueId
          },
        })
      }
    },
    clickOnAddProduct () {
      if (this.showManageProduct || this.checkBundlingEligible) {
        this.openDropDown()
      } else if (this.checkAddProductAccess()) {
        this.redirectToSingleProductCreation()
      } else {
        // no action
      }
    },
    checkAddProductAccess () {
      return this.getUserAccessibilities?.get('STORE_PRODUCT_PRODUCT-CREATION_SINGLE-CREATION') || this.getUserAccessibilities?.get('STORE_PRODUCT_PRODUCT-CREATION_BULK-CREATION')
    },
    openDropDown () {
      this.openList = !this.openList
    },
    checkManageProductOption () {
      const productMenu = useCommonStore().getUserDetails.menus?.find(menu => (menu.code === 'PRODUCT'))
      for (let i = 0; i < productMenu?.subs.length; i++) {
        if (productMenu.subs[i].code === 'PRODUCT-FBB') {
          this.showManageProduct = false
          break
        }
      }
    },
    closeDropDOwn () {
      this.openList = false
    },
    redirectToSingleProductCreation () {
      if (commonActions.showCannotUploadProductPopUp()) {
        this.openFailedUploadProductPopup = true
      } else {
        this.trackUserAction('button_click')
        this.$router.push({name: 'CreateNewProduct', params: {isInternalNavigation: true}})
      }
    },
    redirectToBundleProductCreation () {
      this.trackUserAction('button_click')
      this.$router.push({name: 'CreateNewProduct', query: {bundleProduct: true}})
    },
    redirectToManageProduct () {
      this.$router.push('/external/manage-product')
    },
    closePopUp () {
      this.isBulkProduct = false
    },
    closeFailedUploadProductPopUp () {
      this.openFailedUploadProductPopup = false
    }
  },
  components: {
    FailedUploadProductPopup,
    BliBadge,
    BliButton,
    BliLists,
    BliList,
    BliButtonDropdown,
    BliTooltip,
    ProductLimitTooltip
  }
}
