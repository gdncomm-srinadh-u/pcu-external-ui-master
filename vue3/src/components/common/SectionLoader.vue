<template>
  <div class="section--loader">
    <img :src="imagePath.screenLoader" alt="" class="section--loader-img"/>
  </div>
</template>

<style lang="scss" scoped>
  .section--loader {
    width: 100%;
    text-align: center;
    text-align: -webkit-center;
    &-img {
      width: 5%;
      height: auto;
    }
  }
</style>

<script type="text/javascript" src="./js/section-loader.js"></script>
