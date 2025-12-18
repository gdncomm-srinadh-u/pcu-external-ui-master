<template>
  <div id="crop-photo-popup">
    <BliModal :active="visibleModal">
      <BliModalHeader @close="closeCropPopup">
        <template #title>{{$t('ra_product.edit_photo')}}</template>
      </BliModalHeader>
      <BliModalBody class="crop__photo_popup">
        <div class="crop__photo_popup_container">
          <div class="crop__photo_popup_container_preview">
            <div>{{ $t('ra_product.crop_preview') }}</div>
            <div class="crop__photo_popup_preview_img">
              <img :src="cropImg" alt="cropped img"/>
            </div>
          </div>
          <div class="crop__photo_popup_croparea">
            <cropper
              ref="cropper"
              :src="imgArrDetails[previewImgIndex].src"
              :stencil-props="{
                aspectRatio: 1/1,
              }"
              @change="croppedImgResult"/>
          </div>
        </div>
      </BliModalBody>
      <BliModalFooter>
        <BliButton prominence="tertiary" @click="closeCropPopup()">
          {{$t('ra_product.back_btn')}}
        </BliButton>
        <BliButton prominence="primary" @click="saveImages()">
          {{$t('ra_product.continue_btn')}}
        </BliButton>
      </BliModalFooter>
    </BliModal>
  </div>
</template>
<script>
import shared from './js/crop-photo-popup.js'
export default Object.assign({}, shared)
</script>
<style type="text/css" lang="scss" scoped>
.crop__photo_popup {
  background-color: $silver-one;
  &_preview_img {
    width: 160px;
    height: 160px;
    background-color: $white;
    img {
      width: 160px;
      height: 160px;
    }
  }
  &_container {
    display: flex;
    flex-direction: row;
    column-gap: 24px;
    padding-top: 16px;
    &_preview {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
  }
  &_croparea {
    max-width: 340px;
    max-height: 300px;
  }
}
</style>
