import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'
import SizeChart from '@blibli/catalog.size-chart-ui-lib/dist/components/size-chart/SizeChart'

export default {
  props: ['sizeChartCode'],
  computed: {
    ...mapState(useCommonStore, ['getBusinessPartner', 'getLanguageKey', 'getFeatureSwitchData'])
  },
  mounted() {
    if (!useCommonStore().getFeatureSwitchData?.sizeChartPhase2) {
      this.$router.push({name: 'unauthorized'})
    }
  },
  components: {
    SizeChart
  }
}
