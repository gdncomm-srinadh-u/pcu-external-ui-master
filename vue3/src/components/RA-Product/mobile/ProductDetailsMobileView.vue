<template>
  <div id="product-details-view" class="product__details_mobile_view">
    <div class="product__details_mobile_view_wpr">
      <div class="product__details_mobile_view_wpr_header">
        <div class="product__details_mobile_view_wpr_header_title">
          {{$t('product-detail.product_details')}}
        </div>
      </div>
      <div class="product__details_mobile_view_wpr_content">
        <div class="product__details_mobile_view_wpr_content_section">
          <div class="product__details_mobile_view_wpr_content_section_description">
            <div>{{$t('product-detail.description')}}<sup class="asterisk">*</sup></div>
            <div>
              <BliIconChevronRight fill="rgba(0, 0, 0, 0.38)" class="product__details_mobile_view_wpr_content_icon"/>
            </div>
          </div>
          <div class="product__details_mobile_view_wpr_content_section_key_features" @click="openMobileKeyFeatures()">
            <div>{{$t('ra_product.key_features')}}</div>
            <div>
              <BliIconSuccess v-if="keyFeaturesValidationResult" fill="rgba(159, 206, 98, 1)" class="product__details_mobile_view_wpr_content_icon"/>
              <BliIconChevronRight fill="rgba(0, 0, 0, 0.38)" class="product__details_mobile_view_wpr_content_icon"/>
            </div>
          </div>
          <div class="product__details_mobile_view_wpr_content_section_specification" @click="openMobileSpecificationSection()">
            <div>
              {{$t('product-detail.specification')}}
              <span v-if="isMandatoryAttrPresent">({{$t('ra_product.some_required')}})</span>
            </div>
            <div>
              <BliIconSuccess v-if="specificationValidationResult" fill="rgba(159, 206, 98, 1)" class="product__details_mobile_view_wpr_content_icon"/>
              <BliIconChevronRight fill="rgba(0, 0, 0, 0.38)" class="product__details_mobile_view_wpr_content_icon"/>
            </div>
          </div>
        </div>
      </div>
    </div>
    <product-specification-mobile v-if="openSpecificationSection"
      :key="attrKey"
      :isNeedCorrection="isNeedCorrection"
      :pageName="pageName"
      :vendorNeedCorrectionData="vendorNeedCorrectionData"
      @made-correction-to-fields="madeCorrectionToFields"
      @closeMobileSpecificationSection="closeMobileSpecificationSection"/>
    <key-features v-if="openKeyFeatures"
      :key="attrKey"
      :isNeedCorrection="isNeedCorrection"
      :pageName="pageName"
      :vendorNeedCorrectionData="vendorNeedCorrectionData"
      @made-correction-to-fields="madeCorrectionToFields"
      @closeMobileKeyFeatures="closeMobileKeyFeatures"/>
  </div>
</template>

<script>
import shared from '../js/product-details.js'
export default Object.assign({}, shared)
</script>

<style lang="scss" scoped>
.product__details_mobile_view {
  margin: 16px;
  &_wpr {
    height: 152px;
    box-shadow: 0px 1px 6px $black-12;
    border-radius: 8px;
    &_header {
      padding: 17px 20px 0 16px;
      &_title {
        @include font-semibold(2, 100);
        color: $black-87;
      }
    }
    &_content {
      height: 80px;
      border-radius: 8px;
      padding: 16px;
      &_icon {
        height: 20px;
        width: 20px;
      }
      &_error {
        @include font-normal(-2, 100);
        color: $red;
      }
      &_section {
        &_description {
          display: flex;
          justify-content: space-between;
          @include font-normal(-2, 100);
          color: $breadcrumb-color;
          .asterisk {
            color: $red;
          }
        }
        &_key_features, &_specification {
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
