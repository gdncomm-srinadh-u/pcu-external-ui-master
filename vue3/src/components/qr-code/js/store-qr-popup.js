import { mapState } from 'pinia'
import { useCommonStore } from '@vue3/store/module/common-store'

import StoreQrPopupStep1 from '@vue3/components/qr-code/StoreQrPopupStep1'
import StoreQrPopupTemplate from '@vue3/components/qr-code/StoreQrPopupTemplate'
import commonActions from '@vue3/utils/common-actions'
import raProductConstants from '@vue3/app-constants/ra-product-constants'
import promoteStoreConstants from '@vue3/app-constants/qr-code-constants.js'

import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliPaginationInput from '@blibli/blue.pagination/dist/pagination/blue/PaginationInput'

export default {
  name: 'storeQrPopup',
  data () {
    return {
      step: 1,
      selectedPickupPointType: 'SPECIFIC',
      pageParams: {
        page: 0,
        size: 20
      },
      sizes: promoteStoreConstants.storeQrsizes,
      templateInfoObj: {},
      selectedPickupPointsObj: {},
      pickupPointApiSuccess: false,
      selectedPickupPointFilterData: null,
      currentPage: 1,
      requestBody: {}
    }
  },
  created () {
    this.init()
  },
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner', 'getPickupPointList', 'getFbbPickupPointList']),
    getCountsBasedOnTab () {
      if (this.selectedPickupPointFilterData && this.selectedPickupPointFilterData.selectedTab === 1) {
        return this.getFbbPickupPointList
      } else {
        return this.getPickupPointList
      }
    },
    getTotalPages () {
      return Math.ceil(this.getCountsBasedOnTab.metadata.totalItems / this.getCountsBasedOnTab.metadata.size) 
    }
  },
  methods: {
    init () {
      this.fetchPickupPointDetails()
    },
    closeStoreQr (data) {
      this.$emit('closeStoreQr', data, 'STORE')
    },
    primaryAction () {
      if (this.step === 1) {
        this.step++
      } else {
        const data = {
          allStores: this.selectedPickupPointType,
          templateInfoObj: this.templateInfoObj,
          pickupPointObject: this.selectedPickupPointsObj,
          selectedProductQrType: this.selectedPickupPointType === 'ALL_PRODUCTS' ? 'ALLPRODUCTS' : 'STORE'
        }
        this.closeStoreQr(data)
      }
    },
    secondaryAction () {
      if (this.step === 1) {
        this.closeStoreQr()
      } else {
        this.step--
      }
    },
    selectPickupPointType (type) {
      this.selectedPickupPointFilterData = null
      if (type === 'SPECIFIC') {
        this.currentPage = 1
        this.fetchPickupPointDetails()
      }
      this.selectedPickupPointType = type
    },
    selectedPickupPoints (ppData) {
      this.selectedPickupPointsObj = ppData
    },
    fetchPickupPointDetails (selectedPickupPointData, actionType) {
      this.requestBody = JSON.parse(JSON.stringify(raProductConstants.pickupPointRequestBody))
      this.requestBody['businessPartnerCode'] = this.getBusinessPartner.businessPartnerCode
      this.requestBody['defaultAddress'] = null
      this.requestBody['fbbActivated'] = commonActions.isFbbSeller() ? false : null
      this.requestBody['cncActivated'] = null
      if (selectedPickupPointData) {
        this.selectedPickupPointFilterData = selectedPickupPointData
        if (!actionType || actionType !== 'pageChange') {
          this.currentPage = 1
        }
        this.requestBody['keyword'] = selectedPickupPointData.ppSearchValue
        if (selectedPickupPointData.cncFilter && selectedPickupPointData.cncFilter.length && selectedPickupPointData.cncFilter[0].value) {
          this.requestBody['cncActivated'] = selectedPickupPointData.cncFilter[0].value
        } else {
          this.requestBody['cncActivated'] = null
        }
        if (commonActions.isFbbSeller()) {
          this.requestBody['fbbActivated'] = selectedPickupPointData.selectedTab === 1
        }
      }
      if (isNaN(this.currentPage)) {
        this.currentPage = 1
      }
      this.pageParams.page = this.currentPage - 1
      useCommonStore().mutateTextLoader(true)
      useCommonStore().getPickupPointDetails({
        requestBody: this.requestBody,
        params: this.pageParams,
        successCB: this.getPickupPointDetailsSuccess,
        errorCB: this.getPickupPointDetailsFailure,
        vm: this
      })
    },
    updatePaginationData () {
      this.fetchPickupPointDetails(this.selectedPickupPointFilterData, 'pageChange')
    },
    getPickupPointDetailsSuccess () {
      useCommonStore().mutateTextLoader(false)
      this.pickupPointApiSuccess = true
    },
    getPickupPointDetailsFailure () {
      useCommonStore().mutateTextLoader(false)
      this.pickupPointApiSuccess = false
    },
    selectTemplate (templateData) {
      this.templateInfoObj.isDarkTheme = templateData.selectedDisplayMode
      this.templateInfoObj.qrPerPage = templateData.selectedPerPage
      this.templateInfoObj.templateSize = templateData.selectedSize
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody,
    BliModalFooter,
    BliButton,
    StoreQrPopupStep1,
    StoreQrPopupTemplate,
    BliPagination,
    BliPaginationInput
  }
}
