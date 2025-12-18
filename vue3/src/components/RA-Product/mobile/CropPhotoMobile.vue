<template>
  <div id="crop-photo-mobile" class="crop__photo_mobile">
    <DlsDialogBox v-if="isDlsDialogBoxOpen" :dialogData="dialogData" @closeDialogBox="closeDialogBox"/>
    <BliModal :bli-active.sync="visibleModal" @maskClick="visibleModal = false"
      type="fullpage new"
      placement="mobile-left desktop-left">
      <BliModalContainer class="crop__photo_mobile_container">
        <BliHeader has-back-button :left-menu="['back']" :title="$t('ra_product.crop_photo')">
          <div @click="goToPreviousPage()" slot="back">
            <BliIconArrowLeft />
          </div>
        </BliHeader>
        <div class="crop__photo_mobile_container_content">
          <div class="crop__photo_mobile_container_content_img">
            <div class="crop__photo_mobile_container_content_img_croparea">
              <vue-cropper
                ref='cropper'
                alt="Source Image"
                :guides="false"
                :view-mode="2"
                :drag-mode="'crop'"
                :auto-crop-area="0.5"
                :background="false"
                :src="imgArrDetails[previewImgIndex].src"
                :crop-box-movable="true"
                :ready="croppedImgResult"
                :cropmove="croppedImgResult"
                :movable="true"
                :zoom="croppedImgResult"
                :aspectRatio="1"
                :initialAspectRatio="1"
                />
            </div>
          </div>
        </div>
        <div class="crop__photo_mobile_container_footer">
          <BliButton color="info" class="crop__photo_mobile_container_footer_save" @click="saveImages()">
            {{$t('add-new-product.save')}}
          </BliButton>
          <BliButton color="white" class="crop__photo_mobile_container_footer_cancel" @click="closeCropPopup()">
            {{$t('add-existing-product.product-data.cancel')}}
          </BliButton>
        </div>
      </BliModalContainer>
    </BliModal>
  </div>
</template>
<script>
import shared from '../js/crop-photo-popup.js'
export default Object.assign({}, shared)
</script>
<style type="text/css" lang="scss" scoped>
.crop__photo_mobile {
  position: relative;
  z-index: 101;
  &_container {
    width: 100%;
    height: 100%;
    &_content {
      height: 78%;
      background: $thumbnail-background;
      &_img {
        position: absolute;
        top: 22.77%;
        bottom: 25.36%;
        &_croparea {
          div {
            border-radius: 8px;
            overflow: hidden;
          }
        }
      }
    }
    &_footer {
      bottom: 0;
      position: fixed;
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 100%;
      &_save {
        width: 92%;
        margin-bottom: 8px;
      }
      &_cancel {
        width: 92%;
        margin-bottom: 16px;
        border: 1px solid #BDBDBD !important;
      }
    }
  }
}
</style>
