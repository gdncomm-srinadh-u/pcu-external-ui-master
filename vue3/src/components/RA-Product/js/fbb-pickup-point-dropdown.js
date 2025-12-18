import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'

import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliLists from '@blibli/blue.lists/dist/lists/blue/Lists'
import BliList from '@blibli/blue.lists/dist/lists/blue/List'
import BliSearchBar from '@blibli/blue.search-bar/dist/search-bar/blue/SearchBar'
import BliTextField from '@blibli/blue.text-field/dist/text-field/blue/TextField'


import commonConstants from '@vue3/app-constants/common-constants'
import commonActions from '@vue3/utils/common-actions'
import raProductConstants from '@vue3/app-constants/ra-product-constants'
import validationObject from '@vue3/app-constants/validation-object'

export default {
  name: 'FbbPickupPointDropdown',
  props: ['index', 'selectedPickupPointCode', 'fbbPickupPointDetails', 'selectedDefaultPickupPointCode',
    'selectedRadioIndex', 'pickupPointDetailsByPPCodes', 'pageName', 'dropdownActive', 'modalContainerRef'],
  data () {
    return {
      selectedPickupName: '',
      address: '',
      callOnDebounce: '',
      allFbbPickupPoints: [],
      dropdownActiveNew: this.dropdownActive,
      searchText: ''
    }
  },
  watch: {
    getFbbPickupPointList () {
      this.allFbbPickupPoints = JSON.parse(JSON.stringify(this.getFbbPickupPointList))
      if (validationObject.productItems.length > 1 && this.selectedRadioIndex === 1) {
        this.allFbbPickupPoints.content.unshift({name: 'No FBB', code: 'No FBB'})
      }
    },
    pickupPointDetailsByPPCodes () {
      this.updateDropdownSelection()
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getFbbPickupPointList'])
  },
  created () {
    this.allFbbPickupPoints = JSON.parse(JSON.stringify(this.getFbbPickupPointList))
    if (validationObject.productItems.length > 1 && this.selectedRadioIndex === 1) {
      this.allFbbPickupPoints.content.unshift({name: 'No FBB', code: 'No FBB'})
    }
    this.callOnDebounce = commonActions.debounce(this.searchPickupPoint, 300)
    this.updateDropdownSelection()
  },
  methods: {
    updateDropdownSelection () {
      if (this.selectedPickupPointCode[this.index]) {
        this.selectedPickupName = this.selectedPickupPointCode[this.index].pickupPointName
        this.getPickupPointFromCode()
      }
    },
    getPickupPointFromCode () {
      let matchedLocation
      if (this.pageName !== 'edit') {
        matchedLocation = useCommonStore().getFbbPickupPointList.content.find(location => location.code === this.selectedPickupPointCode[this.index].pickupPointId)
      } else {
        matchedLocation = this.pickupPointDetailsByPPCodes.find(item => item.code === this.selectedPickupPointCode[this.index].pickupPointId)
      }
      if (matchedLocation) {
        this.selectedPickupName = matchedLocation.name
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
    },
    selectPickupPoint (pickupPoint) {
      this.formPickupAddress(pickupPoint)
      let itemSku = null
      if (this.fbbPickupPointDetails.content.length) {
        itemSku = this.fbbPickupPointDetails.content[this.index].itemSku
      }
      this.$emit('update-pickup-point', {
        pickupPoint,
        itemSku,
        index: this.index,
        isMarkedDefault: false
      })
    },
    searchPickupPoint (searchKey) {
      const requestBody = this.formPickupPointRequestBody(searchKey)
      const params = JSON.parse(JSON.stringify(raProductConstants.pickupPointParams))
      this.$emit('get-pickup-point-info', {requestBody, params, callType: 'dropDownCall'})
    },
    getUpdatedPickupPointsOnscroll () {
      const requestBody = this.formPickupPointRequestBody()
      const params = JSON.parse(JSON.stringify(raProductConstants.pickupPointParams))
      if ((useCommonStore().getFbbPickupPointList.metadata.page + 1) < Math.ceil(useCommonStore().getFbbPickupPointList.metadata.totalItems / useCommonStore().getFbbPickupPointList.metadata.size)) {
        params.page = this.getFbbPickupPointList.metadata.page + 1
        this.$emit('get-pickup-point-info', {requestBody, params, callType: 'dropDownCall', isAppend: true})
      }
    },
    formPickupPointRequestBody (searchKey = '') {
      const requestBody = JSON.parse(JSON.stringify(raProductConstants.pickupPointRequestBody))
      requestBody.keyword = searchKey
      return requestBody
    },
    checkDropdownStatus () {
      const dropdownRef = "devDropdownFloat" + this.index
      this.$emit('change-dropdown-status', !!this.$refs[dropdownRef].active, this.index)
    }
  },
  components: {
    BliDropdown,
    BliDropdownTrigger,
    BliList,
    BliLists,
    BliSearchBar,
    BliTextField
  }
}
