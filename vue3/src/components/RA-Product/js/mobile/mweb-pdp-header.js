import {mapState} from 'pinia'

import {productDetailStore} from '@vue3/store/module/product-detail-store'

import commonConstants from '@vue3/app-constants/common-constants.js'
import commonActions from '@vue3/utils/common-actions.js'

import BliIconSiSearch from '@blibli/blue-dls-library-icon/dist/Search'
import BliIconSiOpenNew from '@blibli/blue-dls-library-icon/dist/OpenNew'
import BliHeaderSimple from '@blibli/blue.header-simple/dist/header-simple/blue/HeaderSimple'

export default {
  name: 'mwebPdpHeader',
  props: ['isBackPresent', 'isSearchPresent', 'isPreviewPresent', 'isEditPresent', 'title'],
  data () {
    return {
      rightMenu: ['newWindow']
    }
  },
  computed: {
    ...mapState(productDetailStore, ['getItemSkuInfo'])
  },
  mounted () {
    if (this.isEditPresent) {
      this.rightMenu.push('edit')
    }
  },
  methods: {
    triggerAction (actionType) {
      switch (actionType) {
        case 'search':
          // add search page redirection
          break
        case 'preview':
          const convertedProductSku = this.getItemSkuInfo?.productSku?.replace(/-/g, '-')
          const previewLink = commonConstants.blibliProductRedirectionUrl + convertedProductSku
          window.open(previewLink, '_blank')
          break
        case 'edit':
          this.redirectToEditpage()
          break
        case 'back':
          this.callBackAction()
          break
        default:
          break
      }
    },
    redirectToEditpage () {
      if (commonActions.getDeviceTypeForPdpView() === 'MTA Android') {
        window.SellerAndroidProductWebInterface.goToEditProduct(this.getItemSkuInfo.productSku)
      } else if (commonActions.getDeviceTypeForPdpView() === 'MTA iOS') {
        window.webkit.messageHandlers.goToEditProduct.postMessage(this.getItemSkuInfo.productSku)
      } else {
        this.$router.push({name: 'activeDetailPageMobile', params: {productSku: this.getItemSkuInfo.productSku}, query: {'isEdit': true}})
      }
    },
    callBackAction () {
      if (commonActions.getDeviceTypeForPdpView() === 'MTA Android') {
        window.SellerAndroidWebInterface.backPressed()
      } else if (commonActions.getDeviceTypeForPdpView() === 'MTA iOS') {
        window.webkit.messageHandlers.onBackPressed.postMessage('')
      } else {
        this.$router.push({name: 'all'})
      }
    }
  },
  components: {
    BliIconSiSearch,
    BliIconSiOpenNew,
    BliHeaderSimple
  }
}
