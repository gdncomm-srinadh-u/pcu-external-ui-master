<template>
  <div id="photo-video-mobile-view" class="photo__video_mobile_view">
    <div class="photo__video_mobile_view_wpr">
      <div class="photo__video_mobile_view_wpr_header">
        <div class="photo__video_mobile_view_wpr_header_title">
          {{$t('ra_product.photo_and_video')}}
        </div>
        <div class="photo__video_mobile_view_wpr_header_icon" @click="openPhotoVideoEdit()">
          <BliIconChevronRight fill="rgba(0, 0, 0, 0.38)" class="photo__video_mobile_view_wpr_header_icon_chevron"/>
        </div>
      </div>
      <div class="photo__video_mobile_view_wpr_content">
        <div class="photo__video_mobile_view_wpr_content_section">
          <div class="photo__video_mobile_view_wpr_content_section_photo">
            <div>{{$t('ra_product.product_photos')}}<sup class="asterisk">*</sup></div>
            <div>
              <BliIconSuccess :fill="validator.commonImages.images.length ?
                'rgba(159, 206, 98, 1)' : 'rgba(0, 0, 0, 0.18)'"/>
            </div>
          </div>
          <div class="photo__video_mobile_view_wpr_content_section_url">
            <div>{{$t('ra_product.video')}}</div>
            <div>
              <BliIconSuccess
                :fill="validator.nonMandatoryFieldObj.productData.url.value &&
                  validator.nonMandatoryFieldObj.productData.url.isValid
                  ? 'rgba(159, 206, 98, 1)' : 'rgba(0, 0, 0, 0.18)'"/>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script type="text/javascript" src="../js/mobile/photo-and-video-mobile-view.js"></script>
<style lang="scss" scoped>
  .photo__video_mobile_view {
    margin: 16px;
    &_wpr {
      height: 152px;
      box-shadow: 0px 1px 6px $black-12;
      border-radius: 8px;
      &_header {
        display: flex;
        justify-content: space-between;
        padding: 17px 20px 0 16px;
        &_title {
          @include font-semibold(2, 100);
          color: $black-87;
        }
        &_icon {
          &_chevron {
            height: 20px;
            width: 20px;
          }
        }
      }
      &_content {
        width: 90%;
        height: 80px;
        background: $silver-one;
        border-radius: 8px;
        margin: 16px;
        padding: 16px;
        &_section {
          &_photo {
            display: flex;
            justify-content: space-between;
            @include font-normal(-2, 100);
            color: $breadcrumb-color;
            .asterisk {
              color: $red;
            }
          }
          &_url {
            display: flex;
            justify-content: space-between;
            margin-top: 12px;
            @include font-normal(-2, 100);
            color: $breadcrumb-color;
          }
        }
      }
    }
  }
</style>
