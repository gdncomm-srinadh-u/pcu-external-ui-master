import {mapState} from 'pinia'

import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {flow1Store} from '@vue3/store/module/flow1-store'
import {useCommonStore} from '@vue3/store/module/common-store'

import validationObj from '@vue3/app-constants/validation-object'
import commonActions from '@vue3/utils/common-actions.js'
import SizeChart from '@blibli/catalog.size-chart-ui-lib/dist/components/size-chart/SizeChart'

import BliTabs from '@blibli/blue.tabs/dist/tabs/blue/Tabs'
import BliTab from '@blibli/blue.tabs/dist/tabs/blue/Tab'
import BliIconSiProductCreate from '@blibli/blue-dls-library-icon/dist/ProductCreate'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'
import BliButton from '@blibli/blue.button/dist/button/blue/Button'
import BliIconSiAi from '@blibli/blue-dls-library-icon/dist/Ai'

export default {
  name: 'productDetailsView',
  props: ['showSeeMore'],
  data () {
    return {
      selectedTab: 0,
      tabs: [{
        name: 'product-detail.description',
        value: 'Description',
        device: 'web/mobile'
      }, {
        name: 'product-detail.specification',
        value: 'Specification',
        device: 'web/mobile'
      }, {
        name: 'ra_product.key_features',
        value: 'Key Features',
        device: 'mobile'
      }],
      componentHeight: 0,
      specificationAttributes: [],
      openPreviewPopup: false
    }
  },
  created () {
    if (commonActions.getDeviceTypeForPdpView() === 'Web') {
      this.tabs.splice(this.tabs.length - 1, 1)
    }
  },
  mounted () {
    this.setDataBasedOnDeviceType()
  },
  computed: {
    ...mapState(productDetailStore, ['getItemSkuInfo']),
    ...mapState(flow1Store,['getCategoryData', 'getSizeChartCatImg']),
    ...mapState(useCommonStore,['getFeatureSwitchData']),
    checkSizeAttrPresent () {
      return (this.getCategoryData.categoryAttributes || []).find(item => item.sizeAttribute)
    }
  },
  methods: {
    getComponentHeight () {
      setTimeout(() => {
        if (document.getElementById('tabs-wpr')) {
          this.componentHeight = document.getElementById('tabs-wpr').offsetHeight
        }
      }, 50)
    },
    tabClick (selectedTab) {
      this.selectedTab = selectedTab
      if (commonActions.getDeviceTypeForPdpView() !== 'Web') {
        this.getComponentHeight()
      }
    },
    getAttributes () {
      if (productDetailStore().getItemSkuInfo && productDetailStore().getItemSkuInfo.attributes) {
        this.specificationAttributes = this.getItemSkuInfo.attributes.filter(item => item.attributeName !== 'Brand' && !item.variantCreation)
      }
    },
    getProductDescription () {
      const description = validationObj.productData.description.value;
      return description || '-'
    },
    openProductDetails () {
      this.$emit('openProductDetails')
    },
    checkUspLength () {
      const uspValue = productDetailStore().getItemSkuInfo.uniqueSellingPoint?.replace(/[^\x20-\x7E]+/g, ' ').replace(/\r\n|\n|\r/gm, ' ').replace(/ +/ig, ' ').trim()
      return uspValue?.length
    },
    setDataBasedOnDeviceType () {
      if (commonActions.getDeviceTypeForPdpView() !== 'Web') {
        this.getComponentHeight()
      }
      this.getAttributes()
    },
    toggleSizeChartPreviewPopup () {
      this.openPreviewPopup = !this.openPreviewPopup
    }
  },
  components: {
    SizeChart,
    BliTabs,
    BliTab,
    BliIconSiProductCreate,
    BliBadge,
    BliButton,
    BliIconSiAi
  }
}
