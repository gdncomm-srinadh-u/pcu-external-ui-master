<template>
  <div id="photo-gallery-popup-mobile" class="photo__gallery_mobile">
    <photo-guidelines-tooltip-mobile v-if="openPhotoGuidelinesTooltip"
      @toggle-watermark-popup="toggleWatermarkPopup"
      @closeTooltip="closeTooltip"/>
    <crop-photo-mobile v-if="isCropPhotoOpen" :imgArrDetails="getSelectedImgList()"
      :previewImgIndex="previewImgIndex"
      @close-crop-popup="toggleCropPhotoPopup"/>
    <DlsDialogBox v-if="isDlsDialogBoxOpen" :dialogData="dialogData" @closeDialogBox="closeDialogBox"/>
    <BliModal :bli-active.sync="visibleModal"
       type="fullpage new"
       placement="mobile-left desktop-left"
       @maskClick="visibleModal = false">
      <BliModalContainer class="photo__gallery_mobile_container">
        <BliHeader has-back-button :left-menu="['back']" :right-menu="['info']" :title="$t('ra_product.edit_common_photo')">
          <div @click="triggerAction('back')" slot="back">
            <BliIconArrowLeft />
          </div>
          <div @click="triggerAction('info')" slot="info">
            <BliIconInformation fill="#006DEA"/>
          </div>
        </BliHeader>
        <div class="dev-modal-content b-overflow-y photo__gallery_mobile_container_content">
          <div class="photo__gallery_mobile_container_content_prdname">{{productName}}</div>
          <div class="photo__gallery_mobile_container_content_main_img" @click="updateMainImage()">
            <img v-if="previewImg" :src="previewImg.src || getImageUrl(previewImg)" alt=""/>
            <div v-if="previewImg && previewImg.mainImages" class="photo__gallery_mobile_container_content_main_img_label">
              {{$t('product-detail.main-image')}}
            </div>
          </div>
          <div class="photo__gallery_mobile_container_content_action">
            <div v-if="previewImg && previewImg.mainImages" class="photo__gallery_mobile_container_content_action_main_img">
              <BliIconCheck fill="#9FCE62"/>
              <span class="photo__gallery_mobile_container_content_action_main_img_label">
                {{$t('product-detail.main-image')}}
              </span>
            </div>
            <div v-else class="photo__gallery_mobile_container_content_action_main_img"
              @click="updateMainImage()">
              <BliButton color="info">
                <BliIconPicture class="icon"/>
                {{$t('ra_product.set_main_photo')}}
              </BliButton>
            </div>
            <div class="photo__gallery_mobile_container_content_action_crop"
              @click="toggleCropPhotoPopup()">
              <BliButton color="white"
                class="photo__gallery_mobile_container_content_action_crop_btn">
                <BliIconCrop fill="#006DEA" class="crop__icon"/>
                {{$t('product-detail.crop')}}
              </BliButton>
            </div>
            <div class="photo__gallery_mobile_container_content_action_delete" @click="deleteImage()">
              <BliIconDelete fill="#F04242"/>
            </div>
          </div>
          <br />
        </div>
        <div class="photo__gallery_mobile_container_footer">
          <div class="photo__gallery_mobile_container_footer_count">
            {{$t('ra_product.product_photo_gallery', {'count': imgArrDetails.commonImages.length})}}
          </div>
          <div class="photo__gallery_mobile_container_footer_imgs">
            <image-list :key="updateImageListKeys"
              :pageName="pageName"
              :isUploadAllowed="galleryPopupData.isCommonGallery"
              :imgArray="getCommonImages"
              :selectedImgIndex="previewImgIndex"
              :isVariantImages="false"
              :isNeedCorrection="isNeedCorrection"
              :previewImages="!previewVariantImages"
              @updload-img-success="uploadImgSuccess"
              @upload-img-failure="uploadImgFailure"
              @update-preview-img="updatePreviewImg"/>
          </div>
          <BliButton color="info" class="photo__gallery_mobile_container_footer_save">
            {{$t('product-detail.save')}}
          </BliButton>
        </div>
      </BliModalContainer>
    </BliModal>
  </div>
</template>

<script>
import shared from '../js/photo-gallery-popup.js'
export default Object.assign({}, shared)
</script>
<style type="text/css" lang="scss" scoped>
.photo__gallery_mobile {
  position: relative;
  z-index: 101;
  &_container {
    &_content {
      width: 100%;
      height: 100%;
      overflow-x: hidden;
      overflow-y: scroll;
      &_prdname {
        display: flex;
        justify-content: center;
        @include font-semibold(0, 100);
        color: $breadcrumb-color;
        margin: 16px 16px 0 16px;
      }
      &_main_img {
        width: 84%;
        height: 300px;
        border: 1px solid $light-border-grey;
        border-radius: 8px;
        margin: 12px auto 20px auto;
        position: relative;
        img {
          height: 100%;
          width: 100%;
        }
        &_label {
          position: absolute;
          margin: 12px 13px 0 0;
          top: 0;
          right: 0;
          text-align: center;
          @include font-semibold(-4, 100);
          width: 74px;
          border-radius: 8px;
          color: $white;
          background: $cerulean;
        }
      }
      &_action {
        width: 91%;
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        height: 56px;
        gap: 12px;
        background: $silver-one;
        border-radius: 8px;
        margin: 0 auto;
        &_main_img {
          &_label {
            margin-left: 12px;
            color: $gray-faded;
            margin-right: 35px;
          }
          .icon {
            margin-right: 10px;
          }
        }
        &_crop {
          background: $white;
          border-radius: 4px;
          &_btn {
            width: 84px;
            .crop__icon {
              margin-right: 9px;
            }
          }
        }
        &_delete {
          background: $white;
          width: 32px;
          height: 32px;
          display: flex;
          flex-direction: row;
          justify-content: center;
          align-items: center;
          border-radius: 4px;
        }
      }
    }
    &_footer {
      margin-top: 32px;
      position: sticky;
      bottom: 0;
      width: 100%;
      box-shadow: 0px 2px 12px $black-24;
      border-radius: 8px 8px 0px 0px;
      &_count {
        margin: 12px 0 5px 16px;
        @include font-semibold(-2, 100);
      }
      &_imgs {
        margin-left: 16px;
        display: flex;
        overflow-x: scroll;
      }
      &_save {
        margin: 24px 16px 16px 16px;
        width: 91%;
      }
    }
  }
}
</style>
