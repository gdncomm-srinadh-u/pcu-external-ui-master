import {mapState} from 'pinia'

import {useCommonStore} from '@vue3/store/module/common-store'

import ScreenLoaderWithText from '@vue3/components/common/ScreenLoaderWithText'

export default {
  name: 'BundleListing',
  computed: {
    ...mapState(useCommonStore, ['showTextLoader'])
  },
  components: {
    ScreenLoaderWithText
  }
}
