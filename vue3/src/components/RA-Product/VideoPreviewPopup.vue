<template>
  <div id="video-preview-popup">
    <BliModal :active="isActive" width="large">
      <BliModalHeader @close="closeVideoPreviewPopup()">
        <template #title>
        {{ $t('ra_product.upload_video.preview_video') }}
        </template>
      </BliModalHeader>
      <BliModalBody class="video__preview_popup">
        <video
          controls
          autoplay
          ref="videoPreview"
          :poster="thumbnailUrl"
        >
          <source :src="videoUrl" type="video/mp4">
          Your browser does not support the video tag.
        </video>
      </BliModalBody>
    </BliModal>
  </div>
</template>

<script src="./js/video-preview-popup.js"></script>

<style type="text/css" lang="scss" scoped>
.video__preview_popup {
  video {
    width: 100%;
    height: auto;
    max-height: 460px;
    object-fit: contain;
    border-radius: 8px;
    &:focus {
      outline: none;
    }
    &:focus-visible {
      outline: none;
    }
  }
}
</style>
