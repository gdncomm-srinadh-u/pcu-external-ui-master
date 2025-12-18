import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productListingStore} from '@vue3/store/module/product-listing-store'

import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliTable from '@blibli/blue.table/dist/table/blue/Table'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliIconSiCircleInfo from '@blibli/blue-dls-library-icon/dist/CircleInfo'
import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'

import commonActions from '@vue3/utils/common-actions.js'
import raProductConstants from '@vue3/app-constants/ra-product-constants'
import DialogBox from '@vue3/components/common/DialogBox'

export default {
  name: 'PromoPopup',
  props: ['itemData'],
  data () {
    return {
      dialogData: {},
      isOpenDialog: false,
      toggleErrorPopup: false,
      dropDownValue: [],
      dropdownText: '',
      titles: ['promoName', 'promoType', 'promoPeriod', 'promoPrice'],
      sort: false,
      promoData: [],
      promoDetails: [],
      values: JSON.parse(JSON.stringify(raProductConstants.promoDropDownValues))
    }
  },
  created () {
    this.callPromoDetailAPI()
    if (this.getBusinessPartner.company.merchantType === 'TD') {
      this.titles.push('user')
    }
    if (this.getFeatureSwitchData.pwpPromoFilterSwitch) {
      this.values.push({
        promoTypeName: 'purchase_with_purchase',
        promoTypeKey: 'PWP'
      })
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner', 'getFeatureSwitchData'])
  },
  methods: {
    formatDate (data) {
      return `${commonActions.getFormattedDate(data.startDate)} - ${commonActions.getFormattedDate(data.endDate)}`
    },
    formatTime (date) {
      return `${commonActions.getFormattedTime(date)}`
    },
    formRequestData () {
      const requestBody = {
        itemPickupPointId: null,
        promoTypes: JSON.parse(JSON.stringify(this.itemData.promoTypes)),
        itemSku: this.itemData.itemSku,
        pickUpPointCode: this.itemData.pickupPointCode
      }
      if (this.itemData.merchantPromoDiscount && !requestBody.promoTypes.includes('PROMO_DISCOUNT')) {
        requestBody.promoTypes.push('PROMO_DISCOUNT')
      } else if (this.itemData.promoBundling && !requestBody.promoTypes.includes('PROMO_BUNDLING')) {
        requestBody.promoTypes.push('PROMO_BUNDLING')
      } else if ((this.itemData.itemCampaignMapped || this.itemData.itemCampaignActivated) && !requestBody.promoTypes.includes('CAMPAIGN')) {
        requestBody.promoTypes.push('CAMPAIGN')
      } else {
        // do nothing
      }
      const pwpPromoTypes = [
        'PWP_MAIN_PENDING',
        'PWP_MAIN_ACTIVE',
        'PWP_ADDITIONAL_PENDING',
        'PWP_ADDITIONAL_ACTIVE'
      ];
      if (this.getFeatureSwitchData.pwpPromoFilterSwitch && this.itemData.promoBundling && pwpPromoTypes.some(type => this.itemData.activePromoBundlings.includes(type))) {
        requestBody.promoTypes.push('PURCHASE_WITH_PURCHASE')
      }
      return requestBody
    },
    callPromoDetailAPI () {
      useCommonStore().mutateTextLoader(true)
      const requestBody = this.formRequestData()
      productListingStore().getPromoDetailsByPromoType({requestBody, successCB: this.getPromoDetailsSuccess, errorCB: this.getPromoDetailsFailure})
    },
    getPromoDetailsSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.getPromoData(response)
      this.promoDetails = response
    },
    getPromoDetailsFailure () {
      useCommonStore().mutateTextLoader(false)
      this.toggleErrorPopup = true
      this.dialogData = {
        type: 'danger',
        title: this.$t('product-detail.failed-promo-detail'),
        text: this.$t('product-detail.sorry-something-went-wrong'),
        cancelBtnText: this.$t('product-detail.back'),
        confirmBtnText: this.$t('product-detail.try-again'),
        confirmAction: this.confirmActionOnErrorPopup
      }
    },
    closeErrorPopUP () {
      this.toggleErrorPopup = false
    },
    confirmActionOnErrorPopup (response) {
      this.closeErrorPopUP()
      if (response.type !== 'cancel') {
        this.callPromoDetailAPI()
      }
    },
    getPromoData (response) {
      this.promoData = []
      for (let i = 0; i < response.length; i++) {
        this.promoData[i] = {
          promoName: {
            promoName: response[i].promoName,
            promoItemType: response[i].promoItemType,
            promoId: response[i].promoId
          },
          promoType: this.setPromoType(response[i].promoType),
          promoPeriod: {
            startDate: response[i].startDate,
            endDate: response[i].endDate
          },
          promoPrice: {
            price: response[i].campaignFinalPrice ? response[i].campaignFinalPrice : '-',
            needRevision: response[i].needRevision
          },
          user: {
            merchantCode: response[i].merchantCode,
            freePromoCreatedBy: response[i].freePromoCreatedBy
          }
        }
      }
      this.promoData = JSON.parse(JSON.stringify(this.promoData))
    },
    setPromoType (promoType) {
      for (let i = 0; i < this.values.length; i++) {
        if (promoType === this.values[i].promoTypeKey) {
          return this.$t(`ra_product.${this.values[i].promoTypeName}`)
        }
      }
      return null
    },
    getFilterPromoData (dropDownValue) {
      this.promoData = []
      if (dropDownValue.length) {
        const selectedValue = this.values.find(value => value.promoTypeKey === dropDownValue[0])
        this.dropdownText = this.$t(`ra_product.${selectedValue.promoTypeName}`)
      } else {
        this.dropdownText = ''
      }
      for (let i = 0; i < this.promoDetails.length; i++) {
        if (dropDownValue[0] === this.promoDetails[i].promoType) {
          this.promoData.push(this.promoDetails[i])
        }
      }
      this.getPromoData(this.promoData)
    },
    closePromoDetails () {
      this.$emit('closePromoPopup')
    },
    getPromoTypeName (promoTypeName) {
      let promoName = ''
      if (promoTypeName === 'FREE GIFT' || promoTypeName === 'HADIAH GRATIS') {
        promoName = this.$t('campaign_promo.free-gift-label')
      } else if (promoTypeName === 'FREE SAMPLE' || promoTypeName === 'SAMPEL GRATIS') {
        promoName = this.$t('campaign_promo.free-sample-label')
      } else {
        // do nothing
      }
      return promoName
    },
    getPromoType (itemLevelPromo, promoTypeName) {
      if (promoTypeName === 'PWP') {
        return this.getPromoTypeForPWP(itemLevelPromo)
      } else {
        const promoName = this.getPromoTypeName(promoTypeName)
        if (itemLevelPromo.includes('MAIN_PRODUCT') && itemLevelPromo.includes('COMPLEMENTARY')) {
          return `${this.$t('campaign_promo.main-product-label')}+${promoName}`
        } else if (itemLevelPromo.includes('MAIN_PRODUCT')) {
          return this.$t('campaign_promo.main-product-label')
        } else if (itemLevelPromo.includes('COMPLEMENTARY')) {
          return promoName
        } else {
          return ''
        }
      }

    },
    getPromoTypeForPWP (itemLevelPromo) {
      if (itemLevelPromo.includes('MAIN_PRODUCT') && itemLevelPromo.includes('ADDITIONAL_PRODUCT')) {
        return this.$t('campaign_promo.main-complementary-product')
      } else if (itemLevelPromo.includes('MAIN_PRODUCT')) {
        return this.$t('campaign_promo.main-product-label')
      } else if (itemLevelPromo.includes('ADDITIONAL_PRODUCT')) {
        return this.$t('campaign_promo.complementary-product')
      } else {
        return ''
      }
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliBanner,
    BliLists,
    BliList,
    BliDropdown,
    BliDropdownTrigger,
    BliButton,
    BliTable,
    BliBadge,
    BliIconSiCircleInfo,
    BliEmptyState,
    DialogBox
  }
}
