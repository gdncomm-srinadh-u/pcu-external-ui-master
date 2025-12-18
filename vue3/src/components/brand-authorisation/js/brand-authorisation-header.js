import BliTabs from '@blibli/blue.tabs/dist/tabs/blue/Tabs'
import BliTab from '@blibli/blue.tabs/dist/tabs/blue/Tab'

import { brandAuthorisationTabList } from '@vue3/app-constants/brand-authorisation-constants'

export default {
  name: 'BrandAuthorisationHeader',
  data () {
    return {
      tabsList: brandAuthorisationTabList,
      selectedTab: 1
    }
  },
  created () {
    this.changeCurrentTab()
  },
  methods: {
    tabClick (selectedTabIndex) {
      this.selectedTab = selectedTabIndex
      this.$router.push({name: this.tabsList[selectedTabIndex].name})
    },
    changeCurrentTab () {
      const currentPathList = this.$router.currentRoute._value.path.split('/')
      if (currentPathList.includes('in-review')) {
        this.selectedTab = 1
      } else if (currentPathList.includes('authorised-brands')) {
        this.selectedTab = 2
      } else {
        this.selectedTab = 3
      }
    }
  },
  components: {
    BliTabs,
    BliTab
  }
}