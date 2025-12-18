<template>
<div id="product-listing">
  <main-tab :isMailSent="sentMailStatus" @notifyMerchantCare="notifyMerchantCare"></main-tab>
  <router-view></router-view>
  <screen-loader-with-text v-if="showTextLoader"
    :imagePath="$imgPath.bouncingBoxLoader"/>
  <dls-dialog-box v-if="openDialog"
    :dialogData="dialogData" :buttonWidth="'notify__seller_button'"/>
</div>
</template>

<script src="./js/product-listing.js"></script>

<style lang="scss" scoped>
  #product-listing {
    padding-bottom: 20px;
  }
</style>
