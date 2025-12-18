import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import {refreshDataLayer, pushToDataLayer, getOriginScreen, getComponentName} from "@vue3/utils/tracker.js"
import {useRoute} from "vue-router"

import RightPanelSectionInfo from '@vue3/components/add-bulk-product/RightPanelSectionInfo'
import RightPanelSectionTicker from '@vue3/components/add-bulk-product/RightPanelSectionTicker'
import BulkUploadSection from '@vue3/components/add-bulk-product/BulkUploadSection'
import commonActions from '@vue3/utils/common-actions.js'
import commonConstants from '@vue3/app-constants/common-constants'

import BliEmptyState from '@blibli/blue.empty-state/dist/empty-state/blue/EmptyState'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'

export default {
  name: 'UploadTemplate',
  data () {
    return {
      route: null
    }
  },
  computed: {
    ...mapState(useCommonStore, ['getFeatureSwitchData']),
    isMaximumLimitReached () {
      return commonActions.isMaximumProductLimitReached()
    }
  },
  beforeMount () {
    this.route = useRoute()
  },
  methods: {
    openListingPage () {
      this.$router.push({name: 'activeDefaultPage'})
    },
    openOfficialStore () {
      window.open(commonConstants.officialStoreUrl, '_blank')
    },
    trackUserAction(eventType, actionType) {
      const originScreen = getOriginScreen(this.route)
      if (!originScreen) {
        return
      }
      refreshDataLayer()
      pushToDataLayer({
        event: eventType,
        params: {
          origin_screen: originScreen,
          component: getComponentName(this.route),
          cp1: actionType,
        },
      })
    },
  },
  components: {
    RightPanelSectionInfo,
    RightPanelSectionTicker,
    BulkUploadSection,
    BliEmptyState,
    BliButton
  }
}