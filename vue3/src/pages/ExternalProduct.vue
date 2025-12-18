<template>
  <div id="external-product-app" class="external-product">
    <router-view :key="$route.params"></router-view>
  </div>
</template>

<style type="text/css" lang="scss" scoped>
  .external-product{
    min-height: calc(100vh - 150px);
  }
</style>
<script src="./js/external-product.js"></script>
