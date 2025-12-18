<template>
  <div id="product-info-mobile-view" class="product__info_mobile_view">
    <size-chart v-if="openPreviewPopup"
      :pageName="'preview-popup'"
      :sizeChartCode="getItemSkuInfo?.sizeChartCode"
      :previewImg="getSizeChartCatImg"
      @close-preview-popup="toggleSizeChartPreviewPopup"/>
    <div class="product__info_mobile_view_title">{{$t('add-new-product.product-information')}}</div>
    <div v-if="isMultiMode" class="product__info_mobile_view_row">
      <div class="product__info_mobile_view_row_title">{{$t('product-detail.product_code')}}</div>
      <div class="product__info_mobile_view_row_value">{{getItemSkuInfo.productCode}}</div>
    </div>
    <div  v-if="isMultiMode" class="product__info_mobile_view_row">
      <div class="product__info_mobile_view_row_title">{{$t('product-detail.product_sku')}}</div>
      <div class="product__info_mobile_view_row_value">{{getItemSkuInfo.productSku}}</div>
    </div>
    <div class="product__info_mobile_view_row">
      <div class="product__info_mobile_view_row_title">{{$t('product-detail.category')}}</div>
      <div class="product__info_mobile_view_row_value" :class="{'value__and_badge': getItemSkuInfo?.aiGeneratedCategory}">
        {{getLanguageKey==='en' && getItemSkuInfo.categoryNameEnglish ?
        getItemSkuInfo.categoryNameEnglish : getItemSkuInfo.categoryName}}
        <BliBadge v-if="getItemSkuInfo?.aiGeneratedCategory" class="ai__badge" color="blue" prominence="secondary">
          {{$t('ai_generated')}}
          <template #item-leading>
            <BliIconSiAi />
          </template>
        </BliBadge>
      </div>
    </div>
    <div class="product__info_mobile_view_row">
      <div class="product__info_mobile_view_row_title">{{$t('product-detail.brand')}}</div>
      <div class="product__info_mobile_view_row_value" :class="{'value__and_badge': getItemSkuInfo?.aiGeneratedBrand}">
        {{getItemSkuInfo.brand}}
        <BliBadge v-if="getItemSkuInfo?.aiGeneratedBrand" class="ai__badge" color="blue" prominence="secondary">
          {{$t('ai_generated')}}
          <template #item-leading>
            <BliIconSiAi />
          </template>
        </BliBadge>
      </div>
    </div>
    <div class="product__info_mobile_view_row">
      <div class="product__info_mobile_view_row_title">{{$t('product-detail.free_sample')}}</div>
      <div class="product__info_mobile_view_row_value">{{getItemSkuInfo.freeSample ? $t('product-detail.yes'): $t('add-new-product.no')}}</div>
    </div>
    <div class="product__info_mobile_view_row">
      <div class="product__info_mobile_view_row_title">{{$t('add-new-product.video-url')}}</div>
      <div class="product__info_mobile_view_row_value">{{getItemSkuInfo.url || '-'}}</div>
    </div>
    <div v-if="getFeatureSwitchData.sizeChartPhase2 && checkSizeAttrPresent && getItemSkuInfo.sizeChartName" class="product__info_mobile_view_row">
      <div class="product__info_mobile_view_row_title">{{$t('size_chart.size_chart')}}</div>
    </div>
    <div v-if="getFeatureSwitchData.sizeChartPhase2 && checkSizeAttrPresent && getItemSkuInfo.sizeChartName" class="product__info_mobile_view_row size__chart_wrpr">
      <div class="product__info_mobile_view_row_title size__chart_width">
        <div class="size__chart">
          <img :src="$imgPath.sizeChartPreview" alt="sizeChartPreview"/>
          <div class="size__chart_name">{{getItemSkuInfo.sizeChartName || '-'}}</div>
        </div>
      </div>
      <div class="product__info_mobile_view_row_value size__chart_preview" @click="toggleSizeChartPreviewPopup()">
        {{$t('ra_product.preview')}}
      </div>
    </div>
  </div>
</template>
<script type="text/javascript" src="../js/mobile/product-info-mobile-view.js"></script>
<style lang="scss" scoped>
.product__info_mobile_view {
  margin: 16px 0;
  &_title {
    @include font-semibold(2, 100);
    color: $sticky-tab-color;
    padding: 16px 16px 0;
  }
  &_row {
    display: flex;
    padding: 12px 16px;
    &_title {
      @include font-blue3-normal(-2, 100);
      color: $breadcrumb-color;
      width: 50%;
    }
    &_value {
      width: 50%;
      @include font-blue3-normal(-2, 100);
      color: $black-modal;
      word-break: break-all;
    }
  }
  .value__and_badge {
    display: flex;
    flex-direction: column;
    row-gap: 4px;
    .ai__badge {
      width: 92px;
    }
  }
  .size__chart_wrpr {
    background: $background-grey;
    border-radius: 8px;
    margin: 0 24px;
    display: flex;
    justify-content: space-between;
  }
  .size__chart_width {
    width: auto;
  }
  .size__chart {
    display: flex;
    gap: 8px;
    word-break: break-word;
    &_name {
      align-content: center;
      min-height: 54px;
    }
    &_preview {
      align-content: center;
      text-align: end;
      width: 60px;
      min-width: 60px;
      color: $blue-2;
    }
  }
}
</style>
