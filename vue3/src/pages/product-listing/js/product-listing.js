import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'

import mainTab from '@vue3/components/product-listing/tabs/MainTab'
import ScreenLoaderWithText from '@vue3/components/common/ScreenLoaderWithText'
import commonActions from '@vue3/utils/common-actions'
import productScoringRules from '@vue3/app-constants/product-scoring-rules.js'
import DlsDialogBox from '@vue3/components/common/DLSDialogBox'

export default {
  name: 'productListingPage',
  data () {
    return {
      openDialog: false,
      dialogData: {},
      sentMailStatus: false
    }
  },
  mounted () {
    commonActions.resetProductData()
    productScoringRules.totalProductScore = 0
    productListingStore().getSyncStockAndProductPermission()
    useCommonStore().getMinimumPrices({vm: this})
    useCommonStore().mutateTrackerUserId(commonActions.getDataFromCookie('__bwa_user_id'))
  },
  computed: {
  ...mapState(useCommonStore, ['showTextLoader'])
  },
  methods: {
    notifyMerchantCare (sentMailStatus) {
      this.openDialog = true
      if (sentMailStatus) {
        this.dialogData = {
          type: 'alert',
          title: `${this.$t('product-listing.notify-merchant-care')}`,
          text: this.$t('product-listing.merchant-care-msg'),
          cancelButtonText: this.$t('product-listing.cancel'),
          confirmButtonText: this.$t('product-listing.notify-now'),
          confirmAction: this.notificationMerchantCare
        }
      } else {
        this.dialogData = {
          type: 'info',
          title: `${this.$t('product-listing.already-notified')}`,
          text: this.$t('product-listing.already-notified-msg'),
          confirmButtonText: this.$t('product-listing.ok'),
          confirmAction: this.closeNotification
        }
      }
    },
    notificationMerchantCare (data) {
      this.openDialog = false
      if (data.type !== 'cancel') {
        productListingStore().sentMailToMerchantCare({
          successCB: this.callOnMailSentSuccess
        })
      }
    },
    closeNotification () {
      this.openDialog = false
    },
    callOnMailSentSuccess () {
      const message = this.$t('product-listing.merchant-care-toaster-msg')
      commonActions.showDLSToaster(this, 'success', message)
      this.sentMailStatus = true
    }
  },
  components: {
    mainTab,
    ScreenLoaderWithText,
    DlsDialogBox
  }
}
