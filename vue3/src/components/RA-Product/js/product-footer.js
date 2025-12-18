import {mapState} from 'pinia'

import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliIconSiUpload from '@blibli/blue-dls-library-icon/dist/Upload'
import BliIconSiOpenNew from '@blibli/blue-dls-library-icon/dist/OpenNew'
import BliIconSiTime from '@blibli/blue-dls-library-icon/dist/Time'
import BliIconSiCopy from '@blibli/blue-dls-library-icon/dist/Copy'
import BliIconSiEdit from '@blibli/blue-dls-library-icon/dist/Edit'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'

import allStepsValidation from '@vue3/utils/all-steps-validations-service'
import commonConstants from '@vue3/app-constants/common-constants'
import validationObj from '@vue3/app-constants/validation-object'
import commonActions from '@vue3/utils/common-actions.js'

import {flow1Store} from '@vue3/store/module/flow1-store'
import {flow2Store} from '@vue3/store/module/flow2-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import {refreshDataLayer, pushToDataLayer, getOriginScreen, getComponentName} from '@vue3/utils/tracker.js'
import { useRoute } from 'vue-router'
import CancelPopup from '@vue3/components/RA-Product/CancelPopup'
import ProductHistory from '@vue3/components/product-listing/components/ProductHistory'

export default {
  name: 'ProductFooter',
  props: ['pageName', 'isArchived', 'isNeedCorrection', 'isValidPickupPoints'],
  data () {
    return {
      openCancelPopUp: false,
      isHidden: false,
      openProductHistory: false,
      isBundleProduct: false,
      historyProductData: {},
      route: null
    }
  },
  mounted() {
    this.route = useRoute()
  },
  computed: {
    ...mapState(flow1Store, ['getIsExistingProduct']),
    ...mapState(flow2Store, ['getOriginalProductData']),
    ...mapState(productDetailStore, ['getItemSkuInfo']),
    ...mapState(useCommonStore, ['getFeatureSwitchData', 'getTrackerUniqueId']),
    checkBundlingEligible () {
      return commonActions.checkBundlingEligible()
    },
    isMaximumProductLimitReached () {
      return commonActions.isMaximumProductLimitReached()
    },
    isInstoreSeller () {
      return commonActions.isInstoreSwitchEnabled()
    },
    isSellerHavingPenalty () {
      return commonActions.isSellerHavingPenalty()
    }
  },
  created () {
    if (this.checkBundlingEligible && this.$route.query.bundleProduct) {
      this.isBundleProduct = true
      validationObj.bundleProduct = true
    }
  },
  methods: {
    pushTrackerEvent(action) {
      const origin_screen = getOriginScreen(this.route)
      if (origin_screen) {
        refreshDataLayer()
        pushToDataLayer( {
          event: "button_click",
          params: {
            origin_screen: origin_screen,
            component: getComponentName(this.route),
            cp1: action,
            cp5: this.getTrackerUniqueId
            }
          })
      }
    },
    toggleCancelPopup (action) {
      this.openCancelPopUp = !this.openCancelPopUp
      if (action === 'cancel') {
        this.pushTrackerEvent('cancel')
        this.$router.push({name: 'all'})
      }
    },
    cancelForViewAndEdit () {
      if (this.pageName === 'view') {
        if (this.$route.name === 'archiveDetailPage') {
          this.$router.push({name: 'ArchivedProducts'})
        } else if (this.$route.query.productOptimisation){
          this.$router.push({name: 'ProductOptimisation'})
        } else {
          this.$router.push({name: 'all'})
        }
      } else if (this.pageName === 'edit') {
        // Resetting product item L4 list data related to bundling
        productDetailStore().mutateProductItemL4List({content: [], metadata: {}})
        if (this.$route.name === 'needCorrectionDetailPage') {
          this.$router.push({name: 'NeedCorrection'})
        } else {
          this.$emit('isPageEditCancel', !this.isPageEdit)
        }
      } else {
        this.$router.push({name: 'all'})
        this.pushTrackerEvent('cancel')
      }
    },
    editProduct () {
      this.$emit('isPageEdit', this.isPageEdit)
    },
    disablePreviewBtn () {
      let urlArray = window.location.href.split('/')
      urlArray = urlArray[urlArray.length - 1].split('?')
      return !(this.getIsExistingProduct || urlArray.includes('CreateDuplicateProduct'))
    },
    emitHistoryOpenStatus () {
      this.$emit('is-history-open', this.openProductHistory)
    },
    historyPopUp () {
      this.historyProductData['productName'] = this.getItemSkuInfo.productName 
      this.historyProductData['productSku'] = this.getItemSkuInfo.productSku
      this.openProductHistory = true
      this.emitHistoryOpenStatus()
    },
    closeHistoryPopUp () {
      this.openProductHistory = false
      this.emitHistoryOpenStatus()
    },
    getVariantErrorTabPageDetails (data) {
      this.$emit('price-stock-error', data)
    },
    async validateData () {
      this.pushTrackerEvent('submit')  
      let isValidPP = this.isValidPickupPoints
      if (!this.isValidPickupPoints && Object.keys(validationObj.fbbPickupPointIds).length) {
        isValidPP = true
      }
      if (this.isInstoreSeller && (!validationObj.salesOption.instore && !validationObj.salesOption.b2cActivated)) {
        commonActions.showDLSToaster(this, 'danger', this.$t('instore.sales_option_error_toaster'))
        window.scrollTo(0, 0)
        return
      }
      const validationResult = await allStepsValidation.triggerValidations(this.getVariantErrorTabPageDetails, isValidPP, this.pageName, this.isNeedCorrection, this.route, this)
      if (validationResult.isNoErrorPresent) {
        this.$emit('create-update-product-request', this.pageName)
      } else {
        this.$emit('error-present-product-request', this.pageName, validationResult.errorSection)
      }
    },
    saveProduct () {
      if (this.isArchived) {
        this.$emit('save-price-stock-variants-info')
      } else {
        this.validateData()
      }
    },
    redirectToCopyProduct () {
      if (this.getItemSkuInfo.bundleProduct) {
        this.$router.push({name: 'CreateDuplicateProduct', query: {productSKU: this.getItemSkuInfo.productSku, bundleProduct: true}})
      } else {
        this.$router.push({name: 'CreateDuplicateProduct', query: {productSKU: this.getItemSkuInfo.productSku}})
      }
    },
    goToSeoulPage () {
      let url = this.getItemSkuInfo.productDetailPageLink
      if (this.getIsExistingProduct) {
        const productCode = this.getOriginalProductData.productCode
        url = `${commonConstants.productURL}${productCode.replace('-', '.').concat('.htm')}`
      }
      window.open(url, '_target')
    }
  },
  components: {
    BliButton,
    BliIconSiUpload,
    BliIconSiOpenNew,
    BliIconSiTime,
    BliIconSiCopy,
    BliIconSiEdit,
    BliTooltip,
    CancelPopup,
    ProductHistory
  }
}
