import validationObject from '@vue3/app-constants/validation-object.js'

import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliTimePicker from '@blibli/blue.time-picker/dist/time-picker/blue/TimePicker'
import BliTimePickerTray from '@blibli/blue.time-picker/dist/time-picker/blue/TimePickerTray'
import BliTimePickerTrigger from '@blibli/blue.time-picker/dist/time-picker/blue/TimePickerTrigger'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'

export default {
  props: ['startVariantIndex', 'index', 'pickupPointIndex', 'previousPageRemainingPP', 'schedule', 
    'timeType', 'isL5Disabled', 'errorText', 'label', 'parentContainer', 'isDistributionPP'],
  data() {
    return {
      active: false,
    }
  },
  created() {
    this.validator = validationObject.productItems
  },
  mounted () {
    this.$nextTick( () => {
      this.floatParentContainer = this.parentContainer
    })
  },
  watch: {
    active: {
      deep:true,
      handler(e) {
        if (this.floatParentContainer) {
          if (e) {
            this.parentContainer.style.overflow = 'hidden'
            return document.body.style.overflow = 'hidden'
          }
          this.parentContainer.style.overflow = 'auto'
          return document.body.style.overflow = 'auto'
        }
      }
    }
  },
  methods: {
    closeTimePicker() {
      this.active = false
    },
    updateTimeValue() {
      this.$emit('updateTimeValue')
    }
  },
  components: {
    BliDropdown,
    BliTimePicker,
    BliTimePickerTray,
    BliTimePickerTrigger,
    BliTooltip
  }
}