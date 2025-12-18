<template>
  <div id="photo-gallery-popup" class="photo__gallery_popup">
    <BliModal :active="visibleModal" width="medium">
      <crop-photo-popup v-if="isCropPhotoOpen" :imgArrDetails="getSelectedImgList()"
        :previewImgIndex="previewImgIndex"
        @close-crop-popup="toggleCropPhotoPopup"/>
      <BliModalHeader @close="closeGalleryPopup()">
        <template #title>
          <div class="photo__gallery_popup_heading">
            <div v-if="galleryPopupData.isCommonGallery"> {{$t('ra_product.edit_photo')}} </div>
            <div v-else>
              <div>{{$t('add-bulk-product.upload-image')}}</div>
              <div class="subheading"> {{$t('ra_product.variant_specific_photo')}} </div>
            </div>
          </div>
        </template>
      </BliModalHeader>
      <BliModalBody class="photo__gallery_popup_body">
        <div v-if="!galleryPopupData.isCommonGallery" class="photo__gallery_popup_variant_heading">
          <div v-if="!isCropPhotoOpen">
            <span :class="{'cheveron__disabled': !imgArrDetails.index}"
              @click="saveImages(false, imgArrDetails.index, imgArrDetails.index-1)">
              <BliIconSiChevronLeft v-if="imgArrDetails.variantImages.length>1" fill="#006DEA" class="cheveron"/>
            </span>
            {{validator[imgArrDetails.index].generatedItemName}}
            <span :class="{'cheveron__disabled': imgArrDetails.index === validator.length - 1 || imgArrDetails.index === 49}"
              @click="saveImages(false, imgArrDetails.index, imgArrDetails.index+1)">
              <BliIconSiChevronRight v-if="imgArrDetails.variantImages.length>1" fill="#006DEA" class="cheveron"/>
            </span>
          </div>
        </div>
        <template #addition>
          <!-- default view of upload image popup -->
          <div class="photo__gallery_popup_content" :class="{'height__style': galleryPopupData.isCommonGallery}">
            <div class="preview__section">
              <div class="preview__section_guidelines">
                <div><BliIconSiCircleInfo fill="#797F85"/></div>
                <div class="preview__section_guidelines_wpr">
                  <div class="heading">{{$t('ra_product.about_photo_guideline')}}</div>
                  <ul class="list">
                    <li>{{$t('ra_product.photo_guidelines.rule_1')}}</li>
                    <li>{{$t('ra_product.photo_guidelines.rule_2')}}</li>
                    <li>{{$t('ra_product.photo_guidelines.rule_3')}}</li>
                    <li>
                      {{$t('ra_product.photo_guidelines.rule_1a')}}
                      <span @click="toggleWatermarkPopup()">{{$t('ra_product.photo_guidelines.rule_4a')}}</span>
                      {{$t('ra_product.photo_guidelines.rule_4b')}}
                    </li>
                  </ul>
                </div>
              </div>
              <div class="preview__section_img">
                <div class="preview__section_img_card" :key="updateImagePreview">
                  <div v-if="previewImg" class="img__container">
                    <img :src="previewImg.src || getImageUrl(previewImg)" alt=""/>
                    <div v-if="pageName!=='flow1' && pageName!=='flow2' && !getItemSkuInfo.productEditable"></div>
                    <div v-else class="img__container_options">
                      <div class="options img__container_options_mainimage" @click="updateMainImage()">
                        <span class="tooltip__style">
                          <BliTooltip position="bottom-left">
                            <template #label>
                              <div class="option__wpr" :class="{'main__image_preview': previewImg.mainImages}">
                                <BliIconSiImage width="16" height="16"
                                  :fill="previewImg.mainImages ? 'rgba(25, 34, 42, 0.2)' : '#006DEA'" class="align__center"/>
                              </div>
                            </template>
                            <template #content>{{$t('ra_product.set_main_photo')}}</template>
                          </BliTooltip>
                        </span>
                      </div>
                      <div v-if="previewVariantImages || galleryPopupData.isCommonGallery" class="options img__container_options_crop"
                        @click="toggleCropPhotoPopup()">
                        <span class="tooltip__style">
                          <BliTooltip position="bottom-left">
                            <template #label>
                              <div class="option__wpr"><BliIconSiCrop width="16" height="16" fill="#006DEA" class="align__center"/></div>
                            </template>
                            <template #content>{{$t('ra_product.crop_photo')}}</template>
                          </BliTooltip>
                        </span>
                      </div>
                      <div v-if="previewVariantImages|| galleryPopupData.isCommonGallery" class="options img__container_options_delete"
                        @click="deleteImage()">
                        <span class="tooltip__style">
                          <BliTooltip position="bottom-left">
                            <template #label>
                              <div class="option__wpr"><BliIconSiDelete width="16" height="16" fill="#006DEA" class="align__center"/></div>
                            </template>
                            <template #content>{{$t('ra_product.delete_photo')}}</template>
                          </BliTooltip>
                        </span>
                      </div>
                    </div>
                  </div>
                  <BliIconSiImage v-else fill="#006DEA" class="no__image_icon align__center"/>
                </div>
              </div>
            </div>
            <div class="image__section">
              <div v-if="!galleryPopupData.isCommonGallery" class="variant__images">
                <BliBanner status="alert" full-width v-if="isNeedCorrection
                  && ((vendorNeedCorrectionMap[variantItemSku] && vendorNeedCorrectionMap[variantItemSku].vendorNotes)
                    || (vendorNeedCorrectionData.imageReason && vendorNeedCorrectionData.imageReason.length))">
                  <span v-if="vendorNeedCorrectionMap[variantItemSku] && vendorNeedCorrectionMap[variantItemSku].vendorNotes">
                    <span v-for="(note, index) in vendorNeedCorrectionMap[variantItemSku].vendorNotes" :key="index">
                      {{$te(`need_correction.${note}`)? $t(`need_correction.${note}`) : note }}{{vendorNeedCorrectionMap[variantItemSku].vendorNotes.length-1 !== index ? ', ' : ''}}
                    </span>
                  </span>
                  <span v-else-if="vendorNeedCorrectionData.imageReason">
                    <span v-for="(note, index) in vendorNeedCorrectionData.imageReason" :key="index">
                      {{$te(`need_correction.${note}`) ? $t(`need_correction.${note}`) : note }}{{vendorNeedCorrectionData.imageReason.length-1 !== index ? ', ' : ''}}
                    </span>
                  </span>
                </BliBanner>
                <div class="variant__images_heading">{{$t('ra_product.variant_photo')}}</div>
                <image-list :key="updateImageListKeys"
                  :pageName="pageName"
                  :isUploadAllowed="true"
                  :imgArray="getVariantImages"
                  :selectedImgIndex="previewImgIndex"
                  :isVariantImages="true"
                  :isNeedCorrection="isNeedCorrection"
                  :previewImages="previewVariantImages"
                  @updload-img-success="uploadImgSuccess"
                  @upload-img-failure="uploadImgFailure"
                  @update-preview-img="updatePreviewImg"/>
              </div>
            </div>
            <div class="image__section">
              <div class="common__images">
                <BliBanner v-if="isNeedRevision('commonImage')" status="alert" full-width>
                  <span v-if="vendorNeedCorrectionData.commonImageReason">
                    <span v-for="(note, index) in vendorNeedCorrectionData.commonImageReason" :key="index">
                      {{$te(`need_correction.${note}`) ? $t(`need_correction.${note}`) : note }}{{vendorNeedCorrectionData.commonImageReason.length-1 !== index ? ', ' : ''}}
                    </span>
                  </span>
                </BliBanner>
                <div class="common__images_heading">{{$t('ra_product.common_photo')}}</div>
                <div v-if="galleryPopupData.isCommonGallery" class="common__images_subtext">
                  {{$t('ra_product.common_gallery_subtext')}}
                </div>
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
            </div>
          </div>
        </template>
      </BliModalBody>
      <BliModalFooter>
        <div v-if="pageName!=='flow1' && pageName!=='flow2' && !getItemSkuInfo.productEditable">
          <BliButton prominence="primary" color="common" outline @click="closeGalleryPopup()" class="cancel__btn">{{$t('product-listing.ok')}}</BliButton>
        </div>
        <div v-else>
          <BliButton prominence="tertiary" color="common" outline @click="closeGalleryPopup()" class="cancel__btn">{{$t('ra_product.cancel_btn')}}</BliButton>
          <BliButton prominence="primary" color="common" :disabled="isCropPhotoOpen" @click="saveImages(true, imgArrDetails.index)">{{$t('ra_product.save_btn')}}</BliButton>
        </div>
      </BliModalFooter>
    </BliModal>
  </div>
</template>
<script>
import shared from './js/photo-gallery-popup.js'
export default Object.assign({}, shared)
</script>
<style type="text/css" lang="scss" scoped>
@import '@/assets/css/sass/components/_productUpload.scss';
.photo__gallery_popup {
  &_container {
    max-width: 668px;
  }
  &_heading {
    @include font-semibold(2, 100);
    .subheading {
      @include font-normal(-2, 100);
      color: $breadcrumb-color;
      padding-top: 4px;
    }
  }
  &_variant_heading {
    display: flex;
    justify-content: center;
    text-align: center;
    margin-top: 12px;
    .cheveron {
      vertical-align: bottom;
      margin: 0 12px;
      cursor: pointer;
    }
    .cheveron__disabled {
      filter: brightness(0.1);
      opacity: 0.4;
      pointer-events: none;
    }
  }
  &_body {
    background-color: $background-grey;
    padding-bottom: 80px;
  }
  &_content {
    display: flex;
    flex-direction: column;
    row-gap: 12px;
    &.height__style {
      margin: 0 8px 12px 8px;
      max-height: 382px;
    }
    .preview__section {
      display: flex;
      justify-content: space-between;
      background: $white;
      border-radius: 8px;
      height: 256px;
      padding: 8px 8px 8px 16px;
      &_guidelines {
        display: flex;
        &_wpr {
          padding-left: 8px;
          line-height: 18px;
          width: 252px;
          .heading {
            @include font-semibold(-2, 100);
            color: $sticky-tab-color;
          }
          .list {
            @include font-normal(-2, 100);
            color: $breadcrumb-color;
            padding-left: 20px;
            li {
              list-style-type: disc;
              span {
                color: $cerulean;
                cursor: pointer;
              }
            }
          }
        }
      }
      &_img {
        &_card {
          width: 200px;
          height: 200px;
          position: relative;
          border: 1px solid $border-gray;
          border-radius: 8px;
          .img__container {
            position: relative;
            display: flex;
            justify-content: space-around;
            flex-direction: column;
            img {
              width: 198px;
              height: 198px;
              border-radius: 8px;
            }
            &_options {
              position: absolute;
              right: 12px;
              top: 12px;
              div {
                width: 32px;
                height: 32px;
                border-radius: 50%;
                background: $white;
                margin-bottom: 4px;
                cursor: pointer;
                position: relative;
                &:last-child {
                  margin-bottom: unset;
                }
                .tooltip__style {
                  width: max-content;
                }
              }
              .option__wpr {
                border: 1px solid $blue-border;
              }
              .main__image_preview {
                background: $disabled-background-grey;
                cursor: not-allowed;
                border: 1px solid $silver-twelve;
              }
            }
          }
          .no__image_icon {
            width: 50px;
            height: 39px;
          }
        }
      }
    }
    .image__section {
      background: $white;
      border-radius: 8px;
      padding: 8px;
      .variant__images {
        &_heading {
          @include font-semibold(-2, 100);
          color: $sticky-tab-color;
        }
      }
      .common__images {
        &_heading {
          padding-bottom: 2px;
          @include font-semibold(-2, 100);
          color: $breadcrumb-color;
        }
        &_subtext {
          @include font-normal(-4, 100);
          color: $breadcrumb-color;
          width: 328px;
          line-height: 16px;
        }
      }
    }
  }
}
</style>
