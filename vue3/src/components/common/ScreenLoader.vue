<template>
  <div id="screen-loader" class="screen--loader">
    <img :src="imagePath.screenLoader" alt="" class="screen--loader-img"/>
  </div>
</template>

<style lang="scss" scoped>
  .screen--loader{
    position: fixed;
    z-index: 1000001;
    width: 100%;
    height: 100%;
    background-color: $loader-background;
    margin: auto;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    &-img{
      position: absolute;
      margin: auto;
      top: 0;
      left: 0;
      bottom: 0;
      right: 0;
    }
  }
</style>

<script type="text/javascript" src="./js/screen-loader.js"></script>
