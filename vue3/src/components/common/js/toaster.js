import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'

import commonActions from '@vue3/utils/common-actions.js'

export default {
  name: 'Toaster',
  props: ['isPromoStore'],
  data () {
    return {
      toasterClass: {
        success: {
          iconClass: 'success',
          bgClass: 'toastWpr__main--success'
        },
        error: {
          iconClass: 'errorIcon',
          bgClass: 'toastWpr__main--danger'
        }
      }
    }
  },
  methods: {
    closeToast () {
      commonActions.resetToaster()
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getToaster']),

    toasterDetails () {
      return this.getToaster
    }
  }
}
