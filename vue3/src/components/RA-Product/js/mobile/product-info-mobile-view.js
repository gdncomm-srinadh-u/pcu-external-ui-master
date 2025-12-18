import { mapState } from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import {productDetailStore} from '@vue3/store/module/product-detail-store'
import {flow1Store} from '@vue3/store/module/flow1-store'

import SizeChart from '@blibli/catalog.size-chart-ui-lib/dist/components/size-chart/SizeChart'

import BliIconSiAi from '@blibli/blue-dls-library-icon/dist/Ai'
import BliBadge from '@blibli/blue.badge/dist/badge/blue/Badge'

export default {
  name: 'ProductInfoMobileView',
  data () {
    return {
      openPreviewPopup: false
    }
  },
  computed: {
    ...mapState(useCommonStore, ['isMultiMode', 'getLanguageKey', 'getFeatureSwitchData']),
    ...mapState(productDetailStore, ['getItemSkuInfo']),
    ...mapState(flow1Store,['getCategoryData', 'getSizeChartCatImg']),

    checkSizeAttrPresent () {
      return (this.getCategoryData.categoryAttributes || []).find(item => item.sizeAttribute)
    }
  },
  methods: {
    toggleSizeChartPreviewPopup () {
      this.openPreviewPopup = !this.openPreviewPopup
    }
  },
  components: {
    SizeChart,
    BliIconSiAi,
    BliBadge
  }
}
