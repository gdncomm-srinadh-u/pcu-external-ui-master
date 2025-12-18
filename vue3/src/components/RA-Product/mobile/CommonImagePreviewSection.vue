<template>
  <div id="common-image-preview-section">
    <BliCarouselBanner v-if="commonImages && commonImages.length" :content="commonImages" custom-footer-position="100" pagination>
      <template #item="{ item }">
        <div>
          <img class="common__image" draggable="false" :src="getImagePath(item.locationPath, item.activeLocation)" alt="image"/>
        </div>
      </template>
    </BliCarouselBanner>
  </div>
</template>
<script type="text/javascript" src="../js/mobile/common-image-preview-section.js"></script>
<style type="text/css" lang="scss">
.common__image {
  width: 100%;
}
</style>
