import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'

import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliCheckbox from '@blibli/blue.checkbox/dist/checkbox/blue/Checkbox'
import BliSearchBar from '@blibli/blue.search-bar/dist/search-bar/blue/SearchBar'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'


import commonConstants from '@vue3/app-constants/common-constants'
import commonActions from '@vue3/utils/common-actions'
import raProductConstants from '@vue3/app-constants/ra-product-constants'

export default {
  name: 'pickupPointDropdown',
  props: ['readOnly', 'showError', 'showDefaultCheckbox', 'allPickupPointsInfo',
    'index', 'selectedPickupPointCode', 'singlePickupPopupDetails', 'selectedDefaultPickupPointCode',
    'selectedRadioIndex', 'pickupPointDetailsByPPCodes', 'pageName', 'dropdownActive', 'modalContainerRef', 'isDropdownDisabled'],
  data () {
    return {
      selectedPickupName: [],
      selectedPickupCode: '',
      address: '',
      isDefaultAddress: false,
      pickupPointSearchKey: '',
      markDefaultAddress: false,
      defaultPickupPointCode: '',
      checkDefaultCheckbox: false,
      callOnDebounce: '',
      showNoPinPointWarning: false,
      dropdownActiveNew: this.dropdownActive,
      searchText: ''
    }
  },
  computed: {
    ...mapState(productDetailStore, ['getProductsVariants', 'getItemSkuInfo']),
    ...mapState(useCommonStore, ['getFeatureSwitchData', 'getBusinessPartner']),
  },
  created () {
    this.callOnDebounce = commonActions.debounce(this.searchPickupPoint, 300)
    if (this.selectedPickupPointCode[this.index]) {
      this.selectedPickupName[0] = this.selectedPickupPointCode[this.index].pickupPointName
      this.selectedPickupCode = this.selectedPickupPointCode[this.index].pickupPointId
      this.getPickupPointFromCode()
      this.showLogisticWarning(this.selectedPickupPointCode[this.index].pickupPointId)
    }
  },
  methods: {
    getPickupPointFromCode () {
      let matchedLocation
      if (this.pageName !== 'edit') {
        matchedLocation = this.allPickupPointsInfo.content.find(location => location.code === this.selectedPickupPointCode[this.index].pickupPointId)
      } else {
        matchedLocation = this.pickupPointDetailsByPPCodes.find(item => item.code === this.selectedPickupPointCode[this.index].pickupPointId)
      }
      if (matchedLocation) {
        this.selectedPickupName[0] = matchedLocation.name
        this.formPickupAddress(matchedLocation)
      }
    },
    formPickupAddress (location) {
      this.address = ''
      for (const key in commonConstants.addressArray) {
        if (location[commonConstants.addressArray[key]]) {
          this.address += `${location[commonConstants.addressArray[key]]} `
        }
      }
      this.isDefaultAddress = location.defaultAddress
      this.checkDefaultCheckbox = this.isDefaultAddress || this.markDefaultAddress || !!this.selectedDefaultPickupPointCode
      this.defaultPickupPointCode = this.isDefaultAddress ? location.code : this.selectedDefaultPickupPointCode
    },
    selectPickupPoint (pickupPoint) {
      this.selectedPickupCode = pickupPoint.code
      this.selectedPickupName[0] = pickupPoint.name
      this.formPickupAddress(pickupPoint)
      this.updateDefaultAddress(this.checkDefaultCheckbox)
      this.showLogisticWarning(pickupPoint.code)
      let itemSku = null
      if (this.singlePickupPopupDetails.content.length) {
        itemSku = this.singlePickupPopupDetails.content[this.index].itemSku
      }
      this.$emit('update-pickup-point', {
        pickupPoint,
        itemSku,
        index: this.index,
        isMarkedDefault: this.checkDefaultCheckbox
      })
    },

    showLogisticWarning (pickupPointCode) {
      let isShowWarning
      if (this.getFeatureSwitchData.skuExclusionFeatureSwitch) {
        isShowWarning = this.isLocationNotMarked(pickupPointCode)
        this.showNoPinPointWarning = !this.readOnly && isShowWarning
        this.$emit('show-no-pin-point-warning', this.showNoPinPointWarning)
      }
    },
    isLocationNotMarked (pickupPointCode) {
      if (pickupPointCode) {
        const pickupPointInfo = this.allPickupPointsInfo.content.find(location => location.code === pickupPointCode)
        if (pickupPointInfo) {
          return !(pickupPointInfo.geolocation && pickupPointInfo.geolocation.placeId)
        }
      }
      return false
    },
    searchPickupPoint () {
      const reqBody = this.formPickupPointRequestBody()
      reqBody.keyword = this.searchText
      const params = JSON.parse(JSON.stringify(raProductConstants.pickupPointParams))
      this.$emit('get-pickup-point-info', {reqBody, params, callType: 'dropDownCall'})
    },
    getUpdatedPickupPointsOnscroll () {
      const reqBody = this.formPickupPointRequestBody()
      const params = JSON.parse(JSON.stringify(raProductConstants.pickupPointParams))
      if ((this.allPickupPointsInfo.metadata.page + 1) < Math.ceil(this.allPickupPointsInfo.metadata.totalItems / this.allPickupPointsInfo.metadata.size)) {
        params.page = this.allPickupPointsInfo.metadata.page + 1
        this.$emit('get-pickup-point-info', {reqBody, params, callType: 'dropDownCall'})
      }
    },
    formPickupPointRequestBody () {
      const requestBody = JSON.parse(JSON.stringify(raProductConstants.pickupPointRequestBody))
      requestBody.isEdit = true
      return requestBody
    },
    getPinPointPageUrl (code) {
      return commonConstants.editPinPointPageUrl(code)
    },
    updateDefaultAddress (boolVal) {
      if (this.selectedPickupName.length && !this.isDefaultAddress && boolVal) {
        // on click of checkbox
        this.markDefaultAddress = !this.markDefaultAddress
        this.defaultPickupPointCode = this.selectedPickupCode
        this.$emit('update-default-address', this.markDefaultAddress ? this.defaultPickupPointCode : '')
      } else if (!boolVal) {
        // on change of pickup point
        this.defaultPickupPointCode = ''
        this.markDefaultAddress = false
        this.$emit('update-default-address', '')
      } else {
        // no action as checkbox disabled
      }
      this.checkDefaultCheckbox = this.isDefaultAddress || this.markDefaultAddress
    },
    checkDropdownStatus () {
      const dropdownRef = "devDropdownFloat" + this.index
      this.$emit('change-dropdown-status', !!this.$refs[dropdownRef].active, this.index)
    }
  },
  components: {
    BliDropdown,
    BliDropdownTrigger,
    BliCheckbox,
    BliLists,
    BliList,
    BliSearchBar,
    BliTextField
  }
}
