<template>
  <div v-if="pageName!=='flow1' && pageName!=='flow2' && !getItemSkuInfo.productEditable"
    class="image__list" :class="{'no__margin': !isUploadAllowed && !imgArray.length}">
    <div v-for="index in maxImageCount" :key="index">
      <div v-if="imgArray[index - 1]" class="image__box" :class="{'active': checkIsImageActive(index)}">
        <img :src="imgArray[index - 1].src || getImageUrl(imgArray[index - 1])" alt="" @click="updatePreviewImg(index - 1)"/>
        <div v-if="imgArray[index - 1].mainImages" class="main__img">
          <BliIconSiImage width="16" height="16" fill="#006DEA"/>
        </div>
      </div>
    </div>
  </div>
  <div v-else id="image-list" class="image__list" :class="{'no__margin': !isUploadAllowed && !imgArray.length, 'active': isUploadAllowed && dragImg}"
    @drop.stop.prevent="isUploadAllowed && handleDrop($event)"
    @dragover.stop.prevent="allowDrop"
    @dragleave="handleLeave">
    <div v-for="index in maxImageCount" :key="index">
      <div v-if="imgArray[index - 1]" class="image__box" :class="{'active': checkIsImageActive(index)}">
        <img :src="imgArray[index - 1].src || getImageUrl(imgArray[index - 1])" alt="" @click="updatePreviewImg(index - 1)"/>
        <div v-if="imgArray[index - 1].mainImages" class="main__img">
          <BliIconSiImage width="16" height="16" fill="#006DEA"/>
        </div>
      </div>
      <div v-else-if="isUploadAllowed && !imgArray[index - 1]"
        class="image__upload_box image__box">
        <input type="file"
          :id="`upload-variant-img-${index}`"
          :accept="allowedImageTypes"
          multiple
          @change="uploadImage($event)">
        <label :for="`upload-variant-img-${index}`" class="image__upload_box_label align__center margin__style">
          <div class="image__upload_box_label_icon">
            <BliIconSiUpload width="18" height="18" fill="rgba(25, 34, 42, 0.4)"/>
          </div>
          <div class="image__upload_box_label_text margin__style">{{$t('ra_product.upload')}}</div>
        </label>
      </div>
    </div>
    <div v-if="!isUploadAllowed && !imgArray.length" class="no__common_images">
      {{$t('ra_product.no_photo_yet')}}
    </div>
  </div>
</template>
<script src="./js/image-list.js"></script>
<style type="text/css" lang="scss" scoped>
@import '@/assets/css/sass/components/_productUpload.scss';
.image__list {
  display: flex;
  margin-top: 12px;
  border: 1px solid transparent;
  border-radius: 8px;
  &.no__margin {
    margin: unset;
  }
  &.active {
    background-color: $duck-egg-blue;
    border: solid 1px $silver-ten;
  }
  .image__box > img {
    border: 1px solid $light-border-grey;
    border-radius: 4px;
    background: $white;
  }
  .image__box, .image__box img {
    width: 54px;
    height: 54px;
    margin: 0 12px 0 0;
    cursor: pointer;
    position: relative;
    &.active > img {
      border: 1px solid $cerulean;
      border-radius: 4px;
    }
    .main__img {
      position: absolute;
      top: 2px;
      right: 2px;
      background-color: $endeavor;
      border-radius: 2px;
      height: 16px;
      width: 16px;
    }
    img {
      border-radius: 4px;
    }
  }
  input[type="file"] {
    display: none;
  }
  .no__common_images {
    background: $light-border-grey;
    text-align: center;
    width: 100%;
    padding: 10px;
    border-radius: 8px;
    margin-top: 10px;
    @include font-semibold(-2, 100);
    color: $breadcrumb-color;
  }
  .margin__style {
    margin-top: unset
  }
}
</style>
