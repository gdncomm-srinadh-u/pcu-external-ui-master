import { mapState } from 'pinia'

import commonActions from '@vue3/utils/common-actions'
import {useCommonStore} from '@vue3/store/module/common-store'
import { brandAuthorisationStore } from '@vue3/store/module/brand-authorisation-store'

import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'

export default {
  name: 'BrandAuthView',
  props: ['brandData'],
  data () {
    return {
      isBrandAuthInReview: false
    }
  },
  computed : {
    ...mapState(useCommonStore, ['getBusinessPartner']),
    showReason () {
      return this.brandData.status === 'NEED_REVISION' || this.brandData.status === 'REJECTED'
    }
  },
  created () {
    if (!this.showReason && this.brandData.status !== 'IN_REVIEW') {
      this.init()
    } else {
      this.isBrandAuthInReview = true
    }
  },
  methods: {
    convertDate (date) {
      return commonActions.formateDate(date, false)
    },
    getBrandStatus (status) {
      return commonActions.getStatusData(status)
    },
    editBrandAuthDetail () {
      this.$router.push({
        name: 'BrandAuthDetail',
        query: {
          id: this.$route.query.id,
          isEdit: true,
          pageName: this.$route.query.pageName,
          status: this.brandData.status
        }
      })
      this.$emit('change-to-edit')
    },
    getDocument (doc) {
      return doc.length ?
        `${commonActions.getStaticImgURL()}/xbulk-assets/${this.brandData.brandCode}/${this.getBusinessPartner.businessPartnerCode}/${doc}`
        : ''
    },
    init () {
      brandAuthorisationStore().checkIfBrandAuthAlreadyRequested({
        brandCode: this.brandData.brandCode,
        sellerCode: this.getBusinessPartner.businessPartnerCode,
        edited: true,
        successCB: this.callOnIsValidRequestSuccess,
        vm: this,
        brandName: this.brandData.brandName
      })
    },
    callOnIsValidRequestSuccess (value) {
      this.isBrandAuthInReview = value
    },
    showIprNo (status) {
      return ['IN_REVIEW','NEED_REVISION', 'REJECTED', 'UPCOMING'].includes(status)
    }
  },
  components: {
    BliBadge,
    BliButton,
    BliTooltip,
    BliIconSiCircleInfo
  }
}