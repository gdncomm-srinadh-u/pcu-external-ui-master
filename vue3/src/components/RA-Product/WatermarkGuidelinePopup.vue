<template>
  <BliModal id="watermark-guideline-popup" :active="visibleModal" @blur="toggleModal(0)">
    <BliModalHeader @close="closePopup()">
      <template #title>
        {{$t('ra_product.watermark_popup.heading')}}
      </template>
    </BliModalHeader>
    <BliModalBody class="watermark__guideline_popup">
      <div>{{$t('ra_product.watermark_popup.subtext')}}</div>
      <div class="watermark__policies">
        <div class="watermark__policies_header">
          <BliIconSiCircleCross fill="#F04242" width="24" height="24" class="icon"/>{{$t('ra_product.watermark_popup.donts')}}
        </div>
        <ul class="watermark__policies_list">
          <li>{{$t('ra_product.watermark_popup.phone_no')}}</li>
          <li>{{$t('ra_product.watermark_popup.personal_email')}}</li>
          <li>{{$t('ra_product.watermark_popup.personal_address')}}</li>
          <li>{{$t('ra_product.watermark_popup.social_media')}}</li>
          <li>{{$t('ra_product.watermark_popup.cod_sign')}}</li>
        </ul>
        <div class="watermark__policies_imgs" :class="{'watermark__policies_imgs_mobile': isMobile}">
          <img :src="$imgPath.watermarkDonts1" alt=""/>
          <img :src="$imgPath.watermarkDonts2" alt=""/>
        </div>
      </div>
      <div class="watermark__policies">
        <div class="watermark__policies_header">
          <BliIconSiCircleCheck fill="#9FCE62" class="icon"/> {{$t('ra_product.watermark_popup.dos')}}
        </div>
        <ul class="watermark__policies_list">
          <li>{{$t('ra_product.watermark_popup.store_name')}}</li>
          <li>{{$t('ra_product.watermark_popup.product_attributes')}}</li>
          <li>{{$t('ra_product.watermark_popup.usp_bonus')}}</li>
          <li>{{$t('ra_product.watermark_popup.background')}}</li>
          <li>{{$t('ra_product.watermark_popup.multiple_image')}}</li>
        </ul>
        <div class="watermark__policies_imgs" :class="{'watermark__policies_imgs_mobile': isMobile}">
          <img :src="$imgPath.watermarkDo1" alt=""/>
          <img :src="$imgPath.watermarkDo2" alt=""/>
        </div>
      </div>
    </BliModalBody>
    <BliModalFooter>
      <BliButton @click="closePopup()">
        {{$t('add-new-product.close')}}
      </BliButton>
    </BliModalFooter>
  </BliModal>
</template>

<script src="./js/watermark-guideline-popup.js"></script>

<style type="text/css" lang="scss" scoped>
.watermark__guideline_popup {
  .watermark__policies {
    margin-top: 22px;
    &_header {
      @include font-semibold(-2, 100);
      color: $sticky-tab-color;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    &_list {
      @include font-normal(-2, 100);
      color: $breadcrumb-color;
      margin: 20px 28px 16px;
      li {
        list-style-type: disc;
      }
    }
    &_imgs {
      display: flex;
      column-gap: 8px;
      img {
        width: 268px;
        height: 268px;
      }
      &_mobile {
        overflow-x: scroll;
      }
    }
  }
  &_mobile.mweb__image_guideline {
    z-index: 102;
    width: 100%;
    overflow-y: scroll;
    max-width: unset;
    padding: unset;
  }
}
</style>
