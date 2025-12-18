import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'

import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
import BliModalFooter from '@blibli/blue.modal/dist/modal/blue/ModalFooter'
import BliBanner from '@blibli/blue.banner/dist/banner/blue/Banner'
import BliSearchBar from '@blibli/blue.search-bar/dist/search-bar/blue/SearchBar'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'
import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'
import BliPagination from '@blibli/blue.pagination/dist/pagination/blue/Pagination'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'

import raProductConstants from '@vue3/app-constants/ra-product-constants'
import commonActions from '@vue3/utils/common-actions.js'
import commonConstants from '@vue3/app-constants/common-constants.js'

export default {
  name: 'UserPicPickupPointPopup',
  data () {
    return {
      pickupPointList: {},
      visibleModal: true,
      ppSearchKeyword: '',
      showMinimumLengthText: false,
      currentPickupPoints: {},
      selectAll: true,
      callOnDebounce: '',
      pickUpPointThreshold: commonConstants.PICKUP_POINT_THRESHOLD
    }
  },
  props: ['selectedPickupPoints'],
  created () {
    this.init()
  },
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner']),
    noOfSelectedItems () {
      return Object.keys(this.currentPickupPoints).length
    },
    isLimitReached () {
      this.pickUpPointThreshold = parseInt(useCommonStore().getFeatureSwitchData.userPicPickupPointCodeThreshold)
      return Object.keys(this.currentPickupPoints).length >= this.pickUpPointThreshold
    },
    isPPAccessFeatureAndMultiPickupEnabled () {
      return commonActions.isPPAccessFeatureAndMultiPickupEnabled()
    },
    isRanchMarketEnabled () {
      return commonActions.isRanchMarketEnabled()
    }
  },
  methods: {
    init () {
      this.getPickupPointsList()
      this.currentPickupPoints = JSON.parse(JSON.stringify(this.selectedPickupPoints))
      this.callOnDebounce = commonActions.debounce(this.handleSearch, 1000)
      if (Object.keys(this.currentPickupPoints).length !== 0) {
        this.selectAll = false
      }
    },
    handleSearch () {
      if (this.ppSearchKeyword.length === 0) {
        this.showMinimumLengthText = false
        this.getPickupPointsList()
      } else if (this.ppSearchKeyword.length < 3) {
        this.showMinimumLengthText = true
      } else {
        this.showMinimumLengthText = false
        this.getPickupPointsList(0, this.ppSearchKeyword)
      }
    },
    getPpForRequest () {
      let pickupPointArr = []
      if (this.isPPAccessFeatureAndMultiPickupEnabled) {
        pickupPointArr = useCommonStore().getUserDetails?.pickupPoints
      }
      return pickupPointArr
    },
    getPickupPointsList (page = 0, searchString = '') {
      const requestBody = JSON.parse(JSON.stringify(raProductConstants.pickupPointRequestBody))
      requestBody['businessPartnerCode'] = this.getBusinessPartner.businessPartnerCode
      requestBody['keyword'] = searchString
      requestBody['pickupPointCodes'] = this.getPpForRequest()
      const params = {
        page,
        size: 10
      }
      useCommonStore().mutateTextLoader(true)
      useCommonStore().getPickupPointDetails({
        requestBody,
        params: params,
        successCB: this.getPickupPointDetailsSuccess,
        vm: this
      })
    },
    getPickupPointDetailsSuccess (response) {
      useCommonStore().mutateTextLoader(false)
      this.pickupPointList = response
    },
    getPaginatedData (pageNo) {
      this.getPickupPointsList(pageNo - 1, this.ppSearchKeyword)
    },
    closePopUp () {
      this.visibleModal = false
      this.$emit('close')
    },
    toggleCheckBox (item) {
      if (this.currentPickupPoints[item.code]) {
        delete this.currentPickupPoints[item.code]
      } else {
        this.currentPickupPoints[item.code] = item
      }
      this.currentPickupPoints = JSON.parse(JSON.stringify(this.currentPickupPoints))
      this.selectAll = Object.keys(this.currentPickupPoints).length === 0
    },
    getPickuppointSelectedStatus (ppCode) {
      return !!this.currentPickupPoints[ppCode]
    },
    clickApply () {
      this.$emit('savePickupPoints', this.currentPickupPoints)
      this.closePopUp()
    },
    toggleSelectAll () {
      if (this.selectAll) {
        this.currentPickupPoints = {}
      }
    }
  },
  components: {
    BliModal,
    BliModalHeader,
    BliModalFooter,
    BliModalBody,
    BliBanner,
    BliSearchBar,
    BliTextField,
    BliCheckbox,
    BliPagination,
    BliButton,
    BliBadge
  }
}
