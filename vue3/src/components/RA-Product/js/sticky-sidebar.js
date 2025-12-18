import { mapState } from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import commonActions from '@vue3/utils/common-actions'
import validationObject from '@vue3/app-constants/validation-object'

export default {
  name: 'StickySidebar',
  props: ['tabsOptionList', 'activeTab'],
  data () {
    return {
      activeEle: this.activeTab || this.tabsOptionList[0].sectionId,
      allElemPos: [],
      tabsOption: []
    }
  },
  computed: {
    ...mapState(flow1Store, ['getSelectedCatCode', 'getIsDuplicateProduct']),
    ...mapState(useCommonStore, ['getBusinessPartner', 'getFeatureSwitchData']),
    ...mapState(productDetailStore, ['getItemSkuInfo']),
    checkBundlingEligible () {
      return commonActions.checkBundlingEligible()
    }
  },
  methods: {
    isDistributionPPSelected () {
      const isRanchMarketEnabled = commonActions.isRanchMarketEnabled()
      const hasDistributionPickupPoints = validationObject.pickupPointIds.some(obj => obj.distribution)
      const hasDistributionInfo = !!this.getItemSkuInfo?.distributionInfoResponse?.productName && !this.getIsDuplicateProduct
      // instead of calling this method isDistributionSectionVisible which is running to infinite loop, doing the same action here, which will get execute only in add DPP in Create or edit
      if (isRanchMarketEnabled && hasDistributionPickupPoints && !this.isTabsOptionHasDistributionSectionObj()) {
        const distributionTab = {key: 'ranch_market.distribution_info', sectionId: 'distribution-section'}
        this.tabsOption.splice(this.tabsOption.length - 1, 0, distributionTab)
      }
      return isRanchMarketEnabled && (hasDistributionPickupPoints || hasDistributionInfo)
    },
    isDistributionSectionVisible () {
      if (this.isDistributionPPSelected() && !this.isTabsOptionHasDistributionSectionObj()) {
        const distributionTab = {key: 'ranch_market.distribution_info', sectionId: 'distribution-section'}
        this.tabsOption.splice(this.tabsOption.length - 1, 0, distributionTab)
      } else if (!this.isDistributionPPSelected() && this.isTabsOptionHasDistributionSectionObj()) {
        this.tabsOption = this.tabsOption.filter(tablist => tablist.key !== 'ranch_market.distribution_info')
      }
    },
    isTabsOptionHasDistributionSectionObj () {
      return this.tabsOption.some(obj => obj.key === 'ranch_market.distribution_info' && obj.sectionId === 'distribution-section')
    },
    scrollToSection (sectionId, index) {
      if (this.getSelectedCatCode) {
        this.$emit('scrollReference', sectionId)
        window.removeEventListener('scroll', this.handleScroll)
        this.activeEle = this.tabsOption[index].sectionId
        this.$emit('activeTabChanged', this.activeEle)
        setTimeout(() => {
          window.addEventListener('scroll', this.handleScroll)
        }, 800)
      }
    },
    handleScroll () {
      this.getAllElemPos()
      const closest = this.allElemPos.reduce((prev, curr) => (Math.abs(curr - 88) < Math.abs(prev - 88) ? curr : prev))
      const index = this.allElemPos.indexOf(closest)
      this.activeEle = this.tabsOption[index].sectionId
      this.$emit('activeTabChanged', this.activeEle)
    },
    getAllElemPos () {
      this.allElemPos = []
      this.tabsOption.forEach(elem => {
        const element = elem.sectionId ? document.getElementById(elem.sectionId) : null
        this.allElemPos.push(element ? element.getBoundingClientRect().top : undefined)
      })
    }
  },
  mounted () {
    window.addEventListener('scroll', this.handleScroll)
  },
  unmounted () {
    window.removeEventListener('scroll', this.handleScroll)
  },
  created () {
    if (this.checkBundlingEligible && this.$route.query.bundleProduct) {
      this.tabsOption = this.tabsOptionList.filter(tablist => tablist.key !== 'ra_product.product-info')
    } else {
      this.tabsOption = this.tabsOptionList.filter(tablist => tablist.key !== 'bundle_product.product_heading')
    }
    this.isDistributionSectionVisible()
    // Restore active tab if valid
    if (this.activeTab && this.tabsOption.some(tab => tab.sectionId === this.activeTab)) {
      this.activeEle = this.activeTab
    }
  }
}
