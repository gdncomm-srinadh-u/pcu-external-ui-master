<template>
  <div id="photo-and-video" class="photo__and_video">
    <photo-guidelines-tooltip-mobile v-if="openPhotoGuidelinesTooltip"
      @toggle-watermark-popup="toggleWatermarkPopup"
      @closeTooltip="closeTooltip"/>
    <DlsDialogBox v-if="isDlsDialogBoxOpen" :dialogData="dialogData" @closeDialogBox="closeDialogBox"/>
    <BliModal :bli-active.sync="visibleModal" placement="mobile-left desktop-left" type="fullpage new">
      <BliModalContainer class="photo__and_video_container">
        <BliHeader has-back-button :left-menu="['back']" :right-menu="['info']" :title="$t('ra_product.photo_and_video')">
          <div @click="goToPreviousPage()" slot="back">
            <BliIconArrowLeft />
          </div>
          <div @click="openInfoToolTip()" slot="info">
            <BliIconInformation fill="#006DEA"/>
          </div>
        </BliHeader>
        <div class="photo__and_video_content b-overflow-y" :class="{'pointer__events_disable': isDlsDialogBoxOpen}">
          <div class="common__images">
            <div class="common__images_title">{{$t('ra_product.common_photo_heading')}}<span class="asterisk">*</span></div>
            <div class="common__images_subtext">
              <div>
                {{$t('ra_product.common_photo_subtext1')}}
              </div>
              <div>
                {{$t('ra_product.common_photo_subtext2')}}
              </div>
            </div>
            <div class="uploader__wpr">
              <div v-for="index in maxCommonImages" :key="index" class="uploader__wpr_container">
                <div v-if="mobileValidator.commonImages[index - 1]" class="image__container" @click="openUploadImagePopup(index-1)">
                  <img :src="mobileValidator.commonImages[index - 1].locationPath ? getImageUrl(mobileValidator.commonImages[index - 1])
                    : mobileValidator.commonImages[index - 1].src" class="image__box" alt=""/>
                  <div v-if="mobileValidator.commonImages[index - 1].mainImages" class="main__img">
                    <BliLabelInfo class="main__img_label">{{$t('ra_product.main_image')}}</BliLabelInfo>
                  </div>
                </div>
                <div v-else class="image__upload_box image__box" :class="{'image__upload_error' : index === 1 && mobileValidator.showError}">
                  <input type="file"
                    :accept="allowedImageTypes" multiple
                    :id="`upload-img-files-${index}`"
                    @change="uploadImage($event)">
                  <label :for="`upload-img-files-${index}`" class="image__upload_box_label align__center">
                    <div class="image__upload_box_label_icon">
                      <BliIconPicture fill="#006DEA"/>
                    </div>
                    <div>{{$t('ra_product.upload')}}</div>
                  </label>
                </div>
              </div>
            </div>
          </div>
          <div class="section__gap"></div>
          <div id="urlField" class="video__section">
            <div class="video__section_label">
              {{$t('ra_product.video')}}
            </div>
            <div class="url__field">
              <BliField trailing-icon :type="!mobileValidator.url.isValid ? 'danger' : ''">
                <Component v-if="isNeedRevision('url')" slot="trailing-icon"
                  :is="isRevised('url') ? 'BliIconSuccess' : 'BliIconWarning'"
                  :fill="isRevised('url') ? '#9FCE62' : '#F7931E'"/>
                <BliInput
                  :class="{'url__field_need_revision': isNeedRevision('url') && !isRevised('url')}"
                  :placeholder="$t('ra_product.url_placeholder')"
                  v-model="mobileValidator.url.value"
                  @input="validateUrl()"
                  @blur="validateYoutubeUrl()"/>
                <span v-if="!mobileValidator.url.isValid" slot="field-msg">{{$t('error-messages.invalid-url')}}</span>
                <span v-else slot="field-msg">{{$t('ra_product.youtube_msg')}}</span>
              </BliField>
            </div>
            <div v-if="mobileValidator.url.value && mobileValidator.url.isValid" class="video__play">
              <iframe class="player" :src="getYouTubeUrl(mobileValidator.url.value)" title=""></iframe>
            </div>
          </div>
        </div>
        <div class="photo__and_video_footer">
          <div class="photo__and_video_footer_save">
            <BliButton color="info" block
              @click="savePhotoAndVideoMobile()">
              {{$t("ra_product.save_btn")}}
            </BliButton>
          </div>
        </div>
      </BliModalContainer>
    </BliModal>
  </div>
</template>

<script>
import shared from '../js/photo-and-video'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss" scoped>
@import '@/assets/css/sass/components/_productUpload.scss';
.blu .blu-page .photo__and_video_content{
  margin-bottom: 64px;
}
.photo__and_video {
  .pointer__events_disable {
    pointer-events: none;
  }
  &_container {
    overflow: scroll;
  }
  &_content {
    .section__gap {
      height: 8px;
      background-color: $silver-one;
    }
    .common__images {
      background-color: $white;
      padding: 16px;
      padding-bottom: unset;
      margin-bottom: 8px;
      &_title {
        @include font-semibold(0, 100);
      }
      &_subtext {
        @include font-normal(-2, 100);
        color: $breadcrumb-color;
        margin: 8px 0;
        padding-bottom: 16px;
        display: flex;
        flex-direction: column;
        row-gap: 16px;
      }
      .uploader__wpr {
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        &_container {
          .image__box {
            width: 72px;
            height: 72px;
            input[type="file"] {
              display: none;
            }
          }
          .image__container {
            position: relative;
            margin: 0 0 12px 12px;
            &:hover > .image__overlay {
              opacity: 1;
            }
            .main__img {
              position: absolute;
              top: 2px;
              right: 5px;
              &_label {
                @include font-normal(-8, 100);
                color: $white;
              }
            }
          }
          .image__upload_error {
            border: 1px dashed $red;
          }
        }
      }
    }
    .video__section {
      background-color: $white;
      padding: 16px;
      margin-top: 8px;
      &_label {
        @include font-semibold(0, 100);
        color: $sticky-tab-color;
        margin-bottom: 8px;
      }
      .url__field {
        width: 100%;
        &_need_revision {
          border-color: $turmeric-yellow;
        }
      }
      .video__play {
        margin-top: 16px;
        .player {
          width: 100%;
          height: 211px;
          border-radius: 8px;
        }
      }
    }
  }
  .blu-header {
    z-index: unset;
  }
  &_footer {
    background-color: $white;
    box-shadow: 0px 0px 16px -4px $gray-border;
    bottom: 0;
    width: 100%;
    position: fixed;
    z-index: 10;
    &:focus {
      .photo__and_video_content {
        pointer-events: none;
      }
    }
    &_save {
      padding: 16px;
      .blu-btn.b-info {
        margin: unset;
      }
    }
  }
  .asterisk {
    color: $red;
  }
}
</style>
