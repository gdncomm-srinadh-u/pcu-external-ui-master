import commonActions from '@vue3/utils/common-actions'

import BliChips from '@blibli/blue.chips/dist/chips/blue/Chips'
import BliChip from '@blibli/blue.chips/dist/chips/blue/Chip'

export default {
  name: 'subTabComponent',
  data () {
    return {
      sentMailStatus: false,
      openDialog: false,
      dialogData: {},
      activeTab: '',
      selectedTab: ''
    }
  },
  props: {
    stockCounts: {
      type: Object,
      required: true
    },
    subTabItems: {},
    mainTabFilterCount: {}
  },
  mounted () {
    this.selectedTab = this.$route.name
  },
  methods: {
    convertCurrency (counts = 0) {
      return commonActions.convertCurrency(counts)
    },
    tabClick (routeName) {
      this.selectedTab = routeName
      this.$router.push({ name: routeName })
    }
  },
  components: {
    BliChips,
    BliChip
  }
}
