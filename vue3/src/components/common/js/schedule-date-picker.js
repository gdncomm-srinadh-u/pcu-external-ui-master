import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import validationObject from '@vue3/app-constants/validation-object.js'

import BliDatePicker from '@blibli/blue.date-picker/dist/date-picker/blue/DatePicker'
import BliDropdown from '@blibli/blue.dropdown/dist/dropdown/blue/Dropdown'
import BliDropdownTrigger from '@blibli/blue.dropdown/dist/dropdown/blue/DropdownTrigger'
import BliIconSiCalendar from '@blibli/blue-dls-library-icon/dist/Calendar'
import BliTooltip from '@blibli/blue.tooltip/dist/tooltip/blue/Tooltip'

export default {
  props: ['startVariantIndex', 'index', 'pickupPointIndex', 'previousPageRemainingPP', 'schedule', 
    'dateType', 'isL5Disabled', 'errorText', 'selectedDate', 'label', 'parentContainer', 'isDistributionPP'],
  data() {
    return {
      active: false
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getLanguageKey']),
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
  created() {
    this.validator = validationObject.productItems
  },
  mounted () {
    this.$nextTick( () => {
      this.floatParentContainer = this.parentContainer
    })
  },
  methods: {
    closeDatePicker() {
      this.active = false
    },
    updateDateValue(event) {
      this.active = false
      this.$emit('updateDateValue', event)
    }
  },
  components: {
    BliDatePicker,
    BliDropdown,
    BliDropdownTrigger,
    BliIconSiCalendar,
    BliTooltip
  }
}
