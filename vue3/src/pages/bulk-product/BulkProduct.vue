<template>
  <div>
    <bulk-product-tabs/>
    <router-view class="container main__container"/>
    <screen-loader-with-text v-if="showTextLoader"
      :imagePath="$imgPath.bouncingBoxLoader"/>
  </div>
</template>

<script>
import {mapState} from 'pinia'
import {useCommonStore} from '@vue3/store/module/common-store'

import ScreenLoaderWithText from '@vue3/components/common/ScreenLoaderWithText'
import BulkProductTabs from '@vue3/components/add-bulk-product/BulkProductTabs'

export default {
  name: 'BulkProduct',
  computed: {
    ...mapState(useCommonStore, ['showTextLoader']),
  },
  components: {
    ScreenLoaderWithText,
    BulkProductTabs
  }
}
</script>

<style lang="scss" scoped>
.main__container {
  max-width: 1200px;
  padding: 24px 0;
}
</style>
