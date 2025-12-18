<template>
  <div id="promote-store">
    <router-view></router-view>
    <screen-loader-with-text v-if="showTextLoader"
      :imagePath="$imgPath.bouncingBoxLoader" :text="''"/>
  </div>
</template>

<script>
import { mapState } from 'pinia'
import { useCommonStore } from '@vue3/store/module/common-store'
import ScreenLoaderWithText from '@vue3/components/common/ScreenLoaderWithText'

export default {
  name: 'StorePromote',
  computed: {
    ...mapState(useCommonStore, ['showTextLoader']),
  },
  components: {
    ScreenLoaderWithText
  }
}

</script>
