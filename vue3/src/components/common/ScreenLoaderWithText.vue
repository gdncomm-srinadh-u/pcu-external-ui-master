<template>
  <div id="screen-loader" class="screen__loader">
    <img :src="imagePath || $imgPath.bouncingBoxLoader" alt="loader" class="screen__loader_img"/>
    <div v-if="text" class="screen__loader_text">{{$t(text) }}</div>
  </div>
</template>

<style lang="scss" scoped>
  @import '@/assets/css/sass/base/_color.scss';
  .screen__loader {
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
    &_img {
      position: absolute;
      margin: auto;
      top: 0;
      left: 0;
      bottom: 0;
      right: 0;
    }
    &_text {
      position: absolute;
      margin: 0 auto;
      transform: translate(0, 53%);
      width: 150px;
      top: 0;
      left: 0;
      bottom: 0;
      right: 0;
      color: $white;
    }
  }
</style>

<script type="text/javascript" src="./js/screen-loader-with-text.js"></script>
