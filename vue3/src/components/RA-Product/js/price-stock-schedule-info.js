import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import commonActions from '@vue3/utils/common-actions'
import validationObject from '@vue3/app-constants/validation-object.js'
import productDetailsService from '@vue3/utils/RA-Utils/product-details-service'
import allStepsValidation from '@vue3/utils/all-steps-validations-service'

import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'

import ScheduleDatePicker from '@vue3/components/common/ScheduleDatePicker'
import ScheduleTimePicker from '@vue3/components/common/ScheduleTimePicker'

export default {
  name: 'PriceStockOtherInfo',
  props: ['variantList', 'searchText', 'pageName', 'isArchived', 'startVariantIndex', 'previousPageRemainingPP'],
  data () {
    return {
      validator: [],
      variantListData: [],
      parentContainer: undefined
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getLanguageKey', 'getFeatureSwitchData']),
    isMultiPickupPoint () {
      return commonActions.isContainsMultiPickupPoint(this.validator)
    },
    isAllNewlyAddedItems () {
      return this.variantListData.every(item => item.newlyAddedItem)
    },
    isFbbSeller () {
      return commonActions.isFbbSeller()
    },
    isAmphiUser () {
      return commonActions.isAmphiUser()
    },
    isRanchMarketEnabled () {
      return commonActions.isRanchMarketEnabled()
    }
  },
  created () {
    this.variantListData = this.variantList
    if (commonActions.getDeviceType() === 'Web') {
      this.validator = validationObject.productItems
    } else {
      this.validator = validationObject.mobileProductItems
    }
  },
  methods: {
    getStatusValue (variantListDataIndex, pickupPointIndex) {
      const index = variantListDataIndex + this.startVariantIndex
      if(this.isStatusNotOfflineAndCnc(variantListDataIndex,pickupPointIndex, true, true)) {
        return 'Online cnc'
      } else if (this.isStatusNotOfflineAndCnc(variantListDataIndex,pickupPointIndex, true, false)) {
        return 'Upcoming cnc'
      } else if (this.isStatusNotOfflineAndCnc(variantListDataIndex,pickupPointIndex, false, true)) {
        return 'Buyable link cnc'
      } else if (this.validator[index]['pickupPoints'][pickupPointIndex].display && this.validator[index]['pickupPoints'][pickupPointIndex].buyable) {
        return 'Online'
      } else if (this.validator[index]['pickupPoints'][pickupPointIndex].display && !this.validator[index]['pickupPoints'][pickupPointIndex].buyable) {
        return 'Upcoming'
      } else if (!this.validator[index]['pickupPoints'][pickupPointIndex].display && this.validator[index]['pickupPoints'][pickupPointIndex].buyable) {
        return 'Buyable link'
      } else {
        return 'Offline'
      }
    },
    isStatusNotOffline (variantListDataIndex, pickupPointIndex) {
      const index = variantListDataIndex + this.startVariantIndex
      return (this.validator[index]['pickupPoints'][pickupPointIndex].display || this.validator[index]['pickupPoints'][pickupPointIndex].buyable)
    },
    isStatusNotOfflineAndCnc (variantListDataIndex, pickupPointIndex, cncDisplay, cncBuyable) {
      const index = variantListDataIndex + this.startVariantIndex
      return (!this.isStatusNotOffline(variantListDataIndex, pickupPointIndex)
        && (this.validator[index]['pickupPoints'][pickupPointIndex].cncDisplay === cncDisplay
        && this.validator[index]['pickupPoints'][pickupPointIndex].cncBuyable ===  cncBuyable))
    },
    isStatusNotOfflineAndShippingOffCncOn (variantListDataIndex, pickupPointIndex) {
      return this.isStatusOnlineUpcomingAndShippingOffCncOn(variantListDataIndex, pickupPointIndex) ||
      this.isStatusNotOfflineAndCnc(variantListDataIndex, pickupPointIndex, true, false)
    },
    isStatusOnlineUpcomingAndShippingOffCncOn (variantListDataIndex, pickupPointIndex) {
      return this.isStatusNotOfflineAndCnc(variantListDataIndex, pickupPointIndex, true, true) ||
      this.isStatusNotOfflineAndCnc(variantListDataIndex, pickupPointIndex, false, true)
    },
    isL5Disabled (pickupPointCode, variantListDataIndex, pickupPointIndex) {
      return commonActions.isL5Disabled(pickupPointCode) || this.isStatusNotOffline(variantListDataIndex, pickupPointIndex)
    },
    isDistributionPP (pickupPointCode) {
      return this.isRanchMarketEnabled && validationObject.pickupPointIds.some((pp) => pp.pickupPointId === pickupPointCode && pp.distribution === true)
    },
    updateProductItems (variantListDataIndex, variantListDataPickupPointIndex) {
      const index = variantListDataIndex + this.startVariantIndex
      let pickupPointIndex
      if (variantListDataPickupPointIndex !== undefined) {
        pickupPointIndex = variantListDataIndex === 0 ? variantListDataPickupPointIndex + this.previousPageRemainingPP : variantListDataPickupPointIndex
        if (Object.values(this.validator[index]['pickupPoints'][pickupPointIndex].discoverableSchedule).every(v => v) && Object.values(this.validator[index]['pickupPoints'][pickupPointIndex].buyableSchedule).every(v => v)) {
          this.validator[index]['pickupPoints'][pickupPointIndex].scheduleRemoval = false
        }
        this.validator[index]['pickupPoints'][pickupPointIndex]['scheduleUpdated'] = true
      }
      productDetailsService.mutateValidatorItem(this.validator, index, pickupPointIndex)
    },
    updateDateValue (event, index, startVariantIndex, ppIndex, schedule, type, typeKey) {
      this.validator[index+startVariantIndex]['pickupPoints'][ppIndex][schedule][type] = commonActions.getSingleDateForCalender(event.start)
      this.validator[index+startVariantIndex]['pickupPoints'][ppIndex][schedule][typeKey] = event.start
      if(this.isStatusNotOfflineAndCnc(index, ppIndex, true, true)) {
        this.validator[index+startVariantIndex]['pickupPoints'][ppIndex]['discoverableSchedule'][type] = commonActions.getSingleDateForCalender(event.start)
        this.validator[index+startVariantIndex]['pickupPoints'][ppIndex]['discoverableSchedule'][typeKey] = event.start     
      }
      this.updateProductItems(index, ppIndex)
      this.validateScheduleData(index+startVariantIndex, ppIndex)
    },
    updateTimeValue (index, startVariantIndex, ppIndex) {
      const variantIndex = index + this.startVariantIndex
      const pickupPointIndex = index === 0 ? ppIndex + this.previousPageRemainingPP : ppIndex
      if(this.isStatusNotOfflineAndCnc(index, ppIndex, true, true)) {
        this.validator[variantIndex]['pickupPoints'][pickupPointIndex].discoverableSchedule.startTime = this.validator[variantIndex]['pickupPoints'][pickupPointIndex].buyableSchedule.startTime
        this.validator[variantIndex]['pickupPoints'][pickupPointIndex].discoverableSchedule.endTime = this.validator[variantIndex]['pickupPoints'][pickupPointIndex].buyableSchedule.endTime
      }
      this.updateProductItems(index, ppIndex)
      this.validateScheduleData(index+startVariantIndex, ppIndex)
    },
    copyPrice (type, variantIndex, pickupPointIndex) {
      this.$emit('copy-price', {type, variantIndex, pickupPointIndex})
    },
    copyToAll (type, variantIndex, pickupPointIndex) {
      this.$emit('copy-to-all', {type, variantIndex, pickupPointIndex})
    },
    isSchedulePresentOnRow (scheduleType, variantIndex, ppIndex) {
      const {startDate, endDate, startTime, endTime} = this.validator[variantIndex]['pickupPoints'][ppIndex][scheduleType] || {}
      return startDate || endDate || startTime || endTime
    },
    removeSchedule(scheduleType, index, startVariantIndex, ppIndex) {
      this.updateProductItems(index, ppIndex)
      const variantIndex = index + startVariantIndex
      this.validator[variantIndex]['pickupPoints'][ppIndex][scheduleType] = {
        startDate: '',
        endDate: '',
        startTime: '',
        endTime: '',
        startDateTime: '',
        endDateTime: '',
      }
      if (this.isStatusNotOfflineAndCnc(index, ppIndex, true, true) || !this.isAmphiUser) {
        this.validator[variantIndex]['pickupPoints'][ppIndex]['discoverableSchedule'] = {
          startDate: '',
          endDate: '',
          startTime: '',
          endTime: '',
          startDateTime: '',
          endDateTime: '',
        }
      }
      const scheduleErrors = this.validator[variantIndex]['pickupPoints'][ppIndex].scheduleErrors
      if (scheduleType === 'discoverableSchedule' && scheduleErrors) {
        scheduleErrors.discoverableStartDate = ''
        scheduleErrors.discoverableEndDate = ''
        scheduleErrors.discoverableStartTime = ''
        scheduleErrors.discoverableEndTime = ''
      } else if (scheduleErrors) {
        scheduleErrors.buyableStartDate = ''
        scheduleErrors.buyableEndDate = ''
        scheduleErrors.buyableStartTime = ''
        scheduleErrors.buyableEndTime = ''
      }
      const isBuyableScheduleNotPresent = Object.values(this.validator[variantIndex]['pickupPoints'][ppIndex].buyableSchedule).filter(v => v).length === 0
      const isDiscoverableScheduleNotPresent = Object.values(this.validator[variantIndex]['pickupPoints'][ppIndex].discoverableSchedule).filter(v => v).length === 0
      if (isBuyableScheduleNotPresent || isDiscoverableScheduleNotPresent) {
        this.validator[variantIndex]['pickupPoints'][ppIndex].scheduleRemoval = true
      }
    },
    validateScheduleData (variantIndex, ppIndex) {
      allStepsValidation.checkScheduleData(variantIndex, ppIndex)
      // when we have status online with shipping off and cnc on
      // in this case we enable buyable and disable discoverable and copy values to discoverable from buyable in that case we should remove errors from discoverable
      if(this.isStatusNotOfflineAndCnc(variantIndex, ppIndex, true, true)) {
        this.validator[variantIndex]['pickupPoints'][ppIndex].scheduleErrors.discoverableEndDate = ''
        this.validator[variantIndex]['pickupPoints'][ppIndex].scheduleErrors.discoverableEndTime = ''
        this.validator[variantIndex]['pickupPoints'][ppIndex].scheduleErrors.discoverableStartDate = ''
        this.validator[variantIndex]['pickupPoints'][ppIndex].scheduleErrors.discoverableStartTime = ''
      }
    },
    isDistributionL5 (index, startVariantIndex, ppIndex) {
      return commonActions.isDistributionL5(this.pageName, this.validator[index+startVariantIndex]?.pickupPoints[ppIndex]?.distribution)
    }
  },
  mounted () {
    this.parentContainer = this.$refs.devContainer
  },
  components: {
    BliBadge,
    BliButton,
    BliEmptyState,
    ScheduleDatePicker,
    ScheduleTimePicker
  }
}
