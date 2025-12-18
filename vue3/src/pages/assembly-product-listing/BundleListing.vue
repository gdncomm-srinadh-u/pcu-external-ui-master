<template>
  <div id="bundle-listing" class="bundle__listing">
    <screen-loader-with-text v-if="showTextLoader"
      :imagePath="$imgPath.bouncingBoxLoader"/>
    <router-view></router-view>
  </div>
</template>

<style type="text/css" lang="scss" scoped>
  .bundle__listing {
    min-height: calc(100vh - 150px);
  }
</style>
<script src="./js/bundle-listing.js"></script>
