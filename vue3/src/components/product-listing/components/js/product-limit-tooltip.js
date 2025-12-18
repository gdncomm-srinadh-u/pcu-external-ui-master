import commonConstants from '@vue3/app-constants/common-constants.js'
import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'

export default {
  name: 'ProductLimitTooltip',
  computed: {
    ...mapState(useCommonStore, ['getFeatureSwitchData'])
  },
  methods: {
    openOfficialStore () {
      window.open(commonConstants.officialStoreUrl, '_blank')
    }
  }
}