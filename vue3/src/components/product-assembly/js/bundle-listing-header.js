import {mapState} from 'pinia'

import {listingTabs} from '@vue3/app-constants/bundling-constant'
import BreadcrumbsComponent from '@vue3/components/common/BreadcrumbsComponent.vue'
import commonConstants from '@vue3/app-constants/common-constants.js'

import BliTabs from '@blibli/blue.tabs/dist/tabs/blue/Tabs'
import BliTab from '@blibli/blue.tabs/dist/tabs/blue/Tab'

import {useCommonStore} from '@vue3/store/module/common-store'

export default {
  name: 'listingHeader',
  props: ['headerTitle', 'showHeaderTabs'],
  data () {
    return {
      listingTabs,
      selectedTab: 1,
      isBreadcrumbs: false
    }
  },
  computed : {
    ...mapState(useCommonStore, ['getLanguageKey']),

    getBreadcrumbsPath () {
      if (this.$router.currentRoute._value.name === 'assemblyRequestForm') {
        return commonConstants.breadcrumbsRoutePath.assembly
      } else if (this.$router.currentRoute._value.name === 'disassemblyRequestForm') {
        return commonConstants.breadcrumbsRoutePath.disassembly
      } else {
        return commonConstants.breadcrumbsRoutePath.transferRequest
      }
    }
  },
  created () {
    this.showBreadcrumbs ()
    this.changeCurrentTab()
  },
  methods: {
    tabClick (tabIndex) {
      this.selectedTab = tabIndex
      this.$router.push({name: this.listingTabs[tabIndex].routeName})
    },
    changeCurrentTab () {
      const currentPathList = this.$router.currentRoute._value.path.split('/')
      this.selectedTab = currentPathList.includes('assembly') ? 1 : 2
    },
    showBreadcrumbs () {
      const route = ['assemblyRequestForm', 'disassemblyRequestForm', 'transferRequestForm']
      const isRoutePresent = route.includes(this.$router.currentRoute._value.name)
      if (isRoutePresent) {
        this.isBreadcrumbs = true
      }
    }
  },
  components: {
    BliTabs,
    BliTab,
    BreadcrumbsComponent
  }
}
