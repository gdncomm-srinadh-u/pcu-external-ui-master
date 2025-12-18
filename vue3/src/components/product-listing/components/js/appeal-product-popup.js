import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliField from '@blibli/blue.field/dist/field/blue/Field'
import BliTextArea from '@blibli/blue.text-area/dist/text-area/blue/TextArea'
import BliToast from '@blibli/blue.toast/dist/toast/blue/toast-index'

import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {useCommonStore} from '@vue3/store/module/common-store'
import commonAction from '@vue3/utils/common-actions.js'

export default {
  name: 'AppealProductPopup',
  props: ['appealActionData'],
  data () {
    return {
      appealReason: '',
      maxLimitReached: false
    }
  },
  methods: {
    closeAppealPopup (isAppealSuccess) {
      this.$emit('closeAppealPopup', isAppealSuccess)
    },
    appealProduct () {
      const reqBody = {
        productCode: this.appealActionData.productCode,
        productSku: this.appealActionData.productSku
      }
      if (this.$route.name === 'WaitingForApproval') {
        reqBody.notes = this.appealReason
        useCommonStore().mutateTextLoader(true)
        productDetailStore().appealInProgressProduct({
          reqBody,
          successCB: this.appealProductSuccess,
          errorCB: this.appealProductFailure
        })
      } else {
        reqBody.appealedProduct = true
        reqBody.appealedProductNotes = this.appealReason
        useCommonStore().mutateTextLoader(true)
        productDetailStore().submitToReview({
          data: reqBody,
          successCB: this.appealProductSuccess,
          errorCB: this.appealProductFailure
        })
      }
    },
    appealProductSuccess () {
      useCommonStore().mutateTextLoader(false)
      this.closeAppealPopup(true)
      if (this.$route.name === 'WaitingForApproval') {
        commonAction.showDLSToaster(this, 'success', this.$t('appeal_product.in_process_toast_message'))
      } else {
        const action = {
          text: this.$t('appeal_product.view_product'),
          click: () => {
            this.$router.push({name: 'inprocessDefaultPage'})
          }
        }
        commonAction.showDLSToaster(this, 'success', this.$t('appeal_product.need_revision_toast_message'), action)
      }
    },
    appealProductFailure (error) {
      useCommonStore().mutateTextLoader(false)
      if (error.body?.errorCode === 'ERR-PBP-100108') {
        this.maxLimitReached = true
      } else {
        this.closeAppealPopup(false)
        commonAction.showDLSToaster(this, 'danger', this.$t(error.body?.errorCode) || error.body?.errorMessage)
      }
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliButton,
    BliField,
    BliTextArea,
    BliToast
  }
}