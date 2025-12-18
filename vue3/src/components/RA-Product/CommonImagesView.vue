<template>
  <div id="common-images-view" class="common__images_view">
    <video-preview-popup
      v-if="isVideoPreviewPopup"
      :thumbnailUrl="getVideoThumbnailUrl(getItemSkuInfo.coverImagePath)"
      :videoUrl="getVideoThumbnailUrl(getItemSkuInfo.videoUrl)"
      @close-video-preview-popup="toggleVideoPreviewPopup"/>
    <div class="title">
      <div><BliIconSiImage fill="rgba(121, 127, 133, 1)"/></div>
      <div class="title__text">{{$t('ra_product.photo_and_video')}}</div>
    </div>
    <div class="info">
      <div class="info__text">
        <div class="info__text_title">{{$t('ra_product.common_photo_heading')}}<span class="asterisk">*</span></div>
        <div class="info__text_subtext">
          <div>
            {{$t('ra_product.common_photo_subtext1')}}
          </div>
          <div>
            {{$t('ra_product.common_photo_subtext2')}}
          </div>
        </div>
      </div>
      <div class="info__image">
        <div v-for="(item, index) in getItemSkuInfo.commonImages" :key="index" class="image__box">
          <img :src="getImageUrl(item)" alt=""/>
          <div v-if="item.mainImages" class="main__img">
            <BliIconSiImage  fill="rgba(0, 114, 255, 1)" width="16" height="16"/>
          </div>
        </div>
      </div>
    </div>
    <div class="video">
      <div class="video__title">{{$t('ra_product.video')}}</div>
      <div v-if="getItemSkuInfo.url" class="video__play">
        <div v-if="validUrlForPreview">
          <iframe width="374" height="315" :src="validUrlForPreview" title=""></iframe>
        </div>
        <div v-else>
          {{getItemSkuInfo.url}}
        </div>
      </div>
      <div v-else-if="getItemSkuInfo.videoUrl" class="video__preview">
        <video
          width="118"
          height="118"
          @click="toggleVideoPreviewPopup"
          :poster="getVideoThumbnailUrl(getItemSkuInfo.coverImagePath)"
        >
          <source
            :src="getVideoThumbnailUrl(getItemSkuInfo.videoUrl)"
            type="video/mp4"
          >
          Your browser does not support the video tag.
        </video>
         <span @click="toggleVideoPreviewPopup">
          <BliIconSiMediaPlay fill="#FFFFFF" class="video__preview_play_icon"/>
        </span>
      </div>
      <div v-else>-</div>
    </div>
  </div>
</template>
<script src="./js/common-images-view.js"></script>

<style lang="scss" scoped>
.common__images_view {
  background: $white;
  padding: 24px;
  border-radius: 16px;
  width: $pdp-new-width;
  margin-top: 24px;
  .asterisk {
    color: $red;
  }
  .title {
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    &__text {
      @include font-semibold(2, 100);
      color: $black-modal;
      margin-left: 8px;
    }
  }
  .info {
    display: flex;
    margin-bottom: 20px;
    &__text {
      word-break: break-word;
      margin-right: 16px;
      width: 251px;
      &_title {
        @include font-semibold(0, 100);
        color: $black-modal;
        margin-bottom: 8px;
      }
      &_subtext {
        @include font-blue3-normal(-2, 100);
        line-height: 18px;
        color: $gray-8;
        display: flex;
        flex-direction: column;
        row-gap: 16px;
      }
    }
    &__image {
      display: flex;
      flex-wrap: wrap;
      width: 385px;
      .image__box {
        position: relative;
      }
      img {
        width: 84px;
        height: 84px;
        margin: 0 12px 12px 0;
        border: 1px solid $light-border-grey;
        border-radius: 8px;
        object-fit: contain;
        background-color: transparent;
      }
      .main__img {
        position: absolute;
        top: 4px;
        right: 16px;
        background-color: $endeavor;
        border-radius: 2px;
        height: 16px;
        width: 16px;
      }
    }
  }
  .video {
    display: flex;
    &__title {
      width: 251px;
      margin-right: 16px;
      @include font-semibold(0, 100);
      color: $black-modal;
    }
    &__play {
      margin-left: 10px;
      iframe {
        width: 374px;
        height: 211px;
        border-radius: 8px;
      }
    }
  }
  .video__preview {
    position: relative;
    border-radius: 8px;
    video {
      border-radius: 8px;
      border: 1px solid $light-border-grey;
    }
    &_play_icon {
      position: absolute;
      top: 40%;
      left: 40%;
      background-color: $breadcrumb-color;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      padding: 4px;
    }
  }
}
</style>
