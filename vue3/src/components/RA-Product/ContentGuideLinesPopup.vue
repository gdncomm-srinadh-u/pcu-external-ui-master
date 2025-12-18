<template>
  <div id="content-guide-lines-popup">
    <BliModal :active="visibleModal" width="large">
      <BliModalHeader @close="closePopup()">
        <template #title>
          {{$t('ra_product.description_recommendation')}}
        </template>
      </BliModalHeader>
      <BliModalBody class="content__guidelines_container">
        <div class="helper_title">
          {{$t('ra_product.description_helper_title')}}
        </div>
        <div class="guidelines__points">
          <ul>
            <li>{{$t('ra_product.description_point_1')}}</li>
            <li>{{$t('ra_product.description_point_2')}}</li>
            <li>{{$t('ra_product.description_point_3')}}</li>
          </ul>
        </div>
        <div class="guidelines__image">
          <img :src="$imgPath.contentGuidelines" alt="guidelines"/>
        </div>
      </BliModalBody>
      <BliModalFooter>
        <BliButton prominence="primary" @click="closePopup()">
          {{$t('ra_product.watermark_popup.close')}}
        </BliButton>
      </BliModalFooter>
    </BliModal>
  </div>
</template>

<script src="./js/content-guide-lines-popup.js"></script>

<style type="text/css" lang="scss" scoped>
.content__guidelines_container {
  .helper_title {
    @include font-normal(-2, 100);
    color: $black-modal;
  }
  .guidelines__image {
    margin-top: 18px;
    img {
      max-width: 768px;
    }
  }
  .guidelines__points {
    @include font-normal(-2, 100);
    color: $black-modal;
    margin-top: 24px;
    margin-left: 20px;
    li {
      list-style-type: disc;
    }
  }
}
</style>
