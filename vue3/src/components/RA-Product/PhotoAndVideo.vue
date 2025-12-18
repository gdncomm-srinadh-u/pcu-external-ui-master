<template>
  <div id="photo-and-video" class="photo__and_video">
    <VideoTrim
      v-if="showVideoEditPopup"
      :original-video="uploadedVideo"
      :video-configuration="videoConfigurationInfo"
      :active-lang="getLanguageKey"
      :key="reloadVideoTrimCounter"
      @saveProcessedVideo="saveProcessedVideo"
      @cancelVideoTrim="toggleVideoEditPopup"
    />
    <video-preview-popup
      v-if="isVideoPreviewOpen"
      :thumbnailUrl="thumbnailUrl"
      :videoUrl="previewVideo"
      @close-video-preview-popup="toggleVideoPreviewPopup"/>
    <div class="photo__and_video_section">
      <div class="photo__and_video_section_heading">
        <BliIconSiImage fill="#797f85" class="upload__icon"/>
        {{$t('ra_product.photo_and_video')}}
      </div>
      <div class="photo__and_video_section_content">
        <div id="commonImageSection">
          <BliBanner v-if="!validator.commonImages.isValid" size="small" status="error" full-width class="error__banner">
            {{$t('ra_product.min_1_photo_msg')}}
          </BliBanner>
          <div class="common__photos">
            <div class="common__photos_label">
              <div class="common__photos_label_heading">
                <Component v-if="isNeedRevision('commonImage')"
                  :is="isRevised('commonImage') ? 'BliIconSiCircleCheck' : 'BliIconSiAlert'"
                  :fill="isRevised('commonImage') ? '#1f912e' : '#e93c3c'"/>
                <div>{{$t('ra_product.common_photo_heading')}}<span class="asterisk">*</span></div>
              </div>
              <div class="common__photos_label_subtext">
                <div>
                  {{$t('ra_product.common_photo_subtext1')}}
                </div>
                <div>
                  {{$t('ra_product.common_photo_subtext2')}}
                </div>
              </div>
              <div class="photo__guidelines" @click="toggleWatermarkPopup()">
                <BliIconSiNotes fill="#006DEA" height="16" width="16"/>
                <div class="photo__guidelines_text">{{$t('ra_product.view_photo_guideline')}}</div>
              </div>
            </div>
            <div v-if="pageName!=='flow1' && pageName!=='flow2' && !getItemSkuInfo.productEditable" class="common__photos_upload">
              <div v-for="index in maxCommonImages" :key="index" class="common__photos_upload_container">
                <div v-if="commonGalleryImages[index - 1]" class="image__container" @click="openUploadImagePopup(index-1)">
                  <img :src="commonGalleryImages[index - 1].locationPath ? getImageUrl(commonGalleryImages[index - 1])
                    : commonGalleryImages[index - 1].src" class="image__box" alt=""/>
                  <div v-if="commonGalleryImages[index - 1].mainImages" class="main__img main__img_shared">
                    <BliIconSiImage fill="rgba(0, 114, 255, 1)" class="main__img_shared_icon"/>
                  </div>
                  <div class="image__overlay align__center image__box">
                    <span>{{$t('ra_product.edit_photo')}}</span>
                  </div>
                </div>
              </div>
            </div>
            <div v-else class="common__photos_upload" :class="{'active': dragImg}">
              <div v-for="index in maxCommonImages" :key="index" class="common__photos_upload_container">
                <div v-if="commonGalleryImages[index - 1]" class="image__container" @click="openUploadImagePopup(index-1)">
                  <img :src="commonGalleryImages[index - 1].locationPath ? getImageUrl(commonGalleryImages[index - 1])
                    : commonGalleryImages[index - 1].src" class="image__box" alt=""/>
                  <div v-if="commonGalleryImages[index - 1].mainImages" class="main__img">
                    <BliIconSiImage fill="rgba(0, 114, 255, 1)" height="16px" width="16px" class="main__img_icon"/>
                  </div>
                  <div class="image__overlay align__center image__box">
                    <span>{{$t('ra_product.edit_photo')}}</span>
                  </div>
                </div>
                <div v-else class="image__upload_box image__box" :class="{'image__upload_error' : index === 1 && !validator.commonImages.isValid}"
                  @drop.stop.prevent="handleDrop($event)"
                  @dragover.stop.prevent="allowDrop"
                  @dragleave="handleLeave">
                  <input type="file"
                    :accept="allowedImageTypes" multiple
                    :id="`upload-img-files-${index}`"
                    @change="uploadImage($event)">
                  <label :for="`upload-img-files-${index}`" class="image__upload_box_label">
                    <div class="image__upload_box_label_icon">
                      <BliIconSiUpload fill="rgba(25, 34, 42, 0.4)" width="18" height="18"/>
                    </div>
                    <div class="image__upload_box_label_text">{{$t('ra_product.upload')}}</div>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div id="urlField" class="video__section">
          <div class="video__section_label">
            {{$t('ra_product.video')}}
          </div>
          <div class="url__field">
            <div v-if="getFeatureSwitchData?.enableVideoUpload && getUserDetails?.customFields?.isProductVideoActivated" class="url__field_selection" >
              <BliRadio
                v-model="selectedVideoType"
                value="youtubeUrl"
                :disabled="isNeedCorrection || (pageName === 'edit' && !getItemSkuInfo.productEditable)"
                @update:modelValue="resetPreviouslySelectedValue"
              >
                <span>{{ $t('ra_product.url_placeholder') }}</span>
              </BliRadio>
              <BliRadio
                v-model="selectedVideoType"
                value="uploadVideo"
                :disabled="isNeedCorrection || (pageName === 'edit' && !getItemSkuInfo.productEditable)"
                @update:modelValue="resetPreviouslySelectedValue"
              >
                <span>{{ $t('ra_product.upload_video.video_upload') }}</span>
              </BliRadio>
            </div>
            <BliField
              v-if="selectedVideoType === 'youtubeUrl'"
              prominence="secondary"
              size="small"
              :clearable="false"
              :error="!validator.url.isValid || (isNeedRevision('url') && !isRevised('url'))"
              :success="isRevised('url')"
              :help-text-status="!validator.url.isValid ? 'error': ''">
              <BliTextField
                :placeholder="$t('ra_product.url_placeholder')"
                v-model="validator.url.value"
                @update:modelValue="validateUrl()"
                @keyup="validateYoutubeUrl()">
              </BliTextField>
              <template v-if="!validator.url.isValid" #help-text>
                {{$t('error-messages.invalid-url')}}
              </template>
              <template v-else #help-text>
                {{$t('ra_product.youtube_msg')}}
              </template>
            </BliField>
            <div v-else class="upload__video">
              <div>
                <div
                  v-if="!previewVideo"
                  class="image__upload_box upload__video_section"
                  :class="{'image__upload_error': Object.values(videoValidations).some(validation => !validation.isValid)}"
                >
                  <span @click="resetVideoData()">
                    <BliIconSiCircleCross
                      v-if="Object.values(videoValidations).some(validation => !validation.isValid)"
                      fill="#E93C3C"
                      class="upload__video_section_error_icon"/>
                  </span>
                  <input
                    ref="videoUpload"
                    type="file"
                    id="video-upload"
                    :accept="videoConfigurationInfo.TYPE"
                    @change="uploadVideo"
                  >
                  <label
                    v-if="!previewVideo"
                    for="video-upload"
                    class="image__upload_box_label upload__video_section_label"
                  >
                    <div v-if="!Object.values(videoValidations).some(validation => !validation.isValid)">
                      <div class="image__upload_box_label_icon">
                        <BliIconSiUpload fill="rgba(25, 34, 42, 0.4)" width="18" height="18"/>
                      </div>
                      <div class="image__upload_box_label_text">{{$t('ra_product.upload_video.video_upload')}}</div>
                    </div>
                    <div v-else>
                      <img
                        :src="$imgPath.noVideoImage"
                        class="no__video"
                        alt="no-video"
                        width="115px"
                        height="115px"
                      />
                      <BliIconSiReload
                        fill="#FFFFFF"
                        class="no__video_reload_icon"
                        width="18"
                        height="18"
                      />
                    </div>
                  </label>
                </div>
                <div v-if="previewVideo" class="video__preview">
                  <span v-if="!(isNeedCorrection || (pageName === 'edit' && !getItemSkuInfo.productEditable))" @click="removeVideo()">
                    <BliIconSiCircleCross
                      fill="#797F85"
                      class="video__preview_close_icon"/>
                  </span>
                  <video
                    @click="toggleVideoPreviewPopup"
                    :poster="thumbnailUrl"
                  >
                    <source
                      :src="previewVideo"
                      type="video/mp4"
                    >
                    Your browser does not support the video tag.
                  </video>
                  <span @click="toggleVideoPreviewPopup">
                    <BliIconSiMediaPlay fill="#FFFFFF" class="video__preview_play_icon"/>
                  </span>
                </div>
              </div>
              <div class="upload__video_text">
                <ul>
                  <li
                    class="upload__video_text_list"
                    :class="{'upload__video_text_list_error': !videoValidations['MAX_RESOLUTION'].isValid}"
                  >
                    {{ $t(`ra_product.upload_video.${videoValidations['MAX_RESOLUTION'].text}`, {minResolution: videoConfigurationInfo.MIN_RESOLUTION, maxResolution: videoConfigurationInfo.MAX_RESOLUTION}) }}
                  </li>
                   <li
                    class="upload__video_text_list"
                    :class="{'upload__video_text_list_error': !videoValidations['FORMAT'].isValid}"
                  >
                    {{ $t(`ra_product.upload_video.${videoValidations['FORMAT'].text}`, {type: videoConfigurationInfo.TYPE.split('/')[1]?.toUpperCase()}) }}
                  </li>
                  <li
                    class="upload__video_text_list"
                  >
                    {{ $t('ra_product.upload_video.video_ratio') }}
                  </li>
                  <li
                    class="upload__video_text_list"
                    :class="{'upload__video_text_list_error': !videoValidations['DURATION'].isValid}"
                  >
                    {{ $t(`ra_product.upload_video.${videoValidations['DURATION'].text}`, {minDuration: videoConfigurationInfo.MIN_DURATION, maxDuration: videoConfigurationInfo.MAX_DURATION}) }}
                  </li>
                   <li
                    class="upload__video_text_list"
                    :class="{'upload__video_text_list_error': !videoValidations['MAX_FILE_SIZE'].isValid}"
                  >
                    {{ $t(`ra_product.upload_video.max_file_size`, {maxSize: videoConfigurationInfo.MAX_FILE_SIZE}) }}
                  </li>
                  <li
                    class="upload__video_text_list"
                    :class="{'upload__video_text_list_error': !videoValidations['PROCESS_IMAGE'].isValid}"
                  >
                    {{ $t(`ra_product.upload_video.${videoValidations['PROCESS_IMAGE'].text}`) }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div v-if="showVideoPreview" class="video">
            <div class="video__play">
              <iframe class="player" :src="getYouTubeUrl(validator.url.value)" title=""></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import shared from './js/photo-and-video'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss" scoped>
@import '@/assets/css/sass/components/_productUpload.scss';
.photo__and_video {
  display: flex;
  &_section {
    background: $white;
    margin: 18px;
    margin-left: 0;
    padding: 25px 25px 24px 24px;
    width: $pdp-new-width;
    border: 1px solid $light-border-grey;
    border-radius: 16px;
    &_heading {
      @include font-semibold(2, 100);
      color: $sticky-tab-color;
      margin-bottom: 13px;
      .upload__icon {
        vertical-align: middle;
        margin-right: 8px;
      }
    }
    .image__upload_error {
      border: 1px solid $red;
    }
    &_content {
      .error__banner {
        margin-bottom: 16px;
      }
      .common__photos {
        display: grid;
        grid-template-columns: 291px auto;
        &_label {
          width: 251px;
          @include font-semibold(0, 100);
          color: $sticky-tab-color;
          &_heading {
            display: flex;
            column-gap: 10px;
            .asterisk {
              color: $red-1;
            }
          }
          &_subtext {
            @include font-normal(-2, 100);
            color: $gray-1;
            margin: 8px 0;
            line-height: 18px;
            display: flex;
            flex-direction: column;
            row-gap: 16px;
          }
          span {
            color: $red;
          }
        }
        &_upload {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          row-gap: 12px;
          width: 100%;
          max-width: 378px;
          border: solid 1px transparent;
          &.active {
            background-color: $duck-egg-blue;
            border: solid 1px $silver-ten;
          }
          &_container {
            .image__box {
              width: 82px;
              height: 82px;
              background: $background-grey;
              input[type="file"] {
                display: none;
              }
            }
            img.image__box {
              border: 1px solid $light-border-grey;
              border-radius: 8px;
              object-fit: contain;
              background-color: transparent;
            }
            .image__container {
              cursor: pointer;
              position: relative;
              width: 82px;
              height: 82px;
              &:hover > .image__overlay {
                opacity: 1;
                @include font-semibold(-2, 100);
                background: $breadcrumb-color;
              }
              .main__img {
                position: absolute;
                top: 4px;
                right: 4px;
                background-color: $endeavor;
                border-radius: 2px;
                height: 16px;
                width: 18px;
                &_icon {
                  margin: 0 0 6px 1px;
                }
                &_shared {
                  top: 3px;
                  right: 3px;
                  &_icon {
                    position: relative;
                    left: 1px;
                    width: 16px;
                    height: 16px;
                  }
                }
              }
            }
          }
        }
      }
      .video__section {
        display: grid;
        grid-template-columns: 291px auto;
        margin-top: 14px;
        &_label {
          width: 251px;
          @include font-semibold(0, 100);
          color: $sticky-tab-color;
        }
        .url__field {
          width: 656px;
          margin-left: 9px;
          &_need_revision {
            border-color: $turmeric-yellow;
          }
          &_selection {
            display: flex;
            column-gap: 10px;
            padding-bottom: 5px;
          }
        }
        .upload__video {
          display: flex;
          column-gap: 16px;
          &_section {
            width: 120px;
            height: 120px;
            background: $background-grey;
            cursor: pointer;
            position: relative;
            &_error_icon {
              position: absolute;
              right: -10px;
              top: -12px;
              background: $white;
              border-radius: 50%;
              z-index: 1;
            }
            &_label {
              width: 100%;
              height: 100%;
              text-align: center;
              justify-content: center;
              margin-top: unset;
              .no__video {
                position: relative;
                &_reload_icon {
                  position: absolute;
                  top: 50px;
                  right: 50px;
                  background: $black-60;
                }
              }
            }
            &_error {
              border: 1px dashed $red;
            }
            input[type="file"] {
              display: none;
            }
          }
          &_text {
            width: 518px;
            background: $background-grey;
            padding: 2px 16px;
            padding-left: 24px;
            border-radius: 8px;
            color: $gray-modal;
            &_list {
              line-height: 18px;
              &_error {
                color: $cherry-red;
              }
            }
          }
          .video__preview {
            position: relative;
            border-radius: 8px;
            margin-top: 10px;
            video {
              width: 118px;
              height: 118px;
              border: 1px solid $light-border-grey;
              border-radius: 8px;
            }
            &_close_icon {
              position: absolute;
              top: -10px;
              right: -12px;
              border-radius: 50%;
              background: $white;
              cursor: pointer;
            }
            &_play_icon {
              position: absolute;
              top: 40%;
              left: 40%;
              cursor: pointer;
              background: $black-60;
              border-radius: 50%;
              padding: 4px;
              width: 26px;
              height: 26px;
            }
          }
        }
        .video {
          margin-top: 16px;
          &__play {
            margin-left: 299px;
            .player {
              width: 374px;
              height: 211px;
              border-radius: 8px;
            }
          }
        }
      }
    }
  }
  &_ticker {
    width: 288px;
    margin-top: 18px;
    .heading {
      @include font-semibold(-2, 100);
      color: $sticky-tab-color;
    }
    .list {
      @include font-normal(-2, 100);
      color: $breadcrumb-color;
      padding-left: 10px;
      margin-left: 12px;
      li {
        list-style-type: disc;
        span {
          color: $cerulean;
          cursor: pointer;
        }
      }
    }
  }
  .photo__guidelines {
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 4px;
    background: $selected-background-color;
    border-radius: 4px;
    &_text {
      @include font-semibold(-2, 100);
      color: $blue-2;
      padding-bottom: 2px;
    }
  }
}
</style>
