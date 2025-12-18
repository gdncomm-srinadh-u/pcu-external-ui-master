<template>
  <div id="product-details-view" class="product__details_view">
    <size-chart v-if="openPreviewPopup"
      :pageName="'preview-popup'"
      :sizeChartCode="getItemSkuInfo?.sizeChartCode"
      :previewImg="getSizeChartCatImg"
      @close-preview-popup="toggleSizeChartPreviewPopup"/>
    <div class="title">
      <BliIconSiProductCreate fill="rgba(121, 127, 133, 1)"/>
      <div class="title__text">{{$t('ra_product.product-details')}}</div>
    </div>
    <BliTabs>
      <BliTab v-for="(tab, index) in tabs" :key="index" :value="index" :title="$t(tab.name)" @click="tabClick">
      </BliTab>
    </BliTabs>
    <div v-if="selectedTab === 0" v-html="$sanitize(getProductDescription())" class="description"></div>
    <div v-else>
      <div v-for="(attribute, attrIdx) in specificationAttributes" :key="attrIdx" class="attribute">
        <div class="attribute__name">{{attribute.attributeName}}</div>
        <div class="attribute__value">
          <div>
            {{attribute.values[0] || '-' }}
          </div>
          <BliBadge v-if="getFeatureSwitchData.productSuitabilityEnabled && attribute.dsExtraction" color="blue" prominence="secondary">
            <template #item-leading>
              <BliIconSiAi />
            </template>
            {{$t('ai_generated')}}
          </BliBadge>
        </div>
      </div>
      <div class="size__chart" v-if="getFeatureSwitchData.sizeChartPhase2 && checkSizeAttrPresent"  :class="{'no__size_chart': !getItemSkuInfo.sizeChartName}">
        <div class="size__chart_heading" :class="{'no__size_chart_width': !getItemSkuInfo.sizeChartName}">
          {{$t('size_chart.size_chart')}}
        </div>
        <div v-if="getItemSkuInfo.sizeChartName" class="size__chart_content">
          <div class="image__and_name">
            <img :src="$imgPath.sizeChartPreview" alt="sample">
            <span class="size__chart_name">
              {{getItemSkuInfo.sizeChartName}}
            </span>
          </div>
          <BliButton size="small" prominence="tertiary" @click="toggleSizeChartPreviewPopup()">{{$t('ra_product.preview')}}</BliButton>
        </div>
        <div v-else class="size__chart_content_empty">-</div>
      </div>
    </div>
  </div>
</template>

<script>
import shared from './js/product-details-view.js'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss" scoped>
.product__details_view {
  background: $white;
  padding: 24px;
  border-radius: 16px;
  width: $pdp-new-width;
  margin-top: 24px;
  .title {
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    &__text {
      @include font-semibold(2, 100);
      color: $black-modal;
      margin-left: 8px;
    }
  }
  .description {
    @include font-blue3-normal(-2, 100);
    color: $black-modal;
    margin: 8px 0;
    word-break: break-word;
    overflow-x: auto;
  }
  .attribute {
    display: flex;
    margin-top: 16px;
    column-gap: 16px;
    word-break: break-all;
    line-height: 18px;
    &__name {
      width: 251px;
      flex: none;
      @include font-blue3-normal(-2, 100);
      color: $gray-8;
    }
    &__value {
      display: flex;
      column-gap: 8px;
      @include font-blue3-normal(-2, 100);
      color: $black-modal;
    }
  }
  .size__chart {
    padding-top: 16px ;
    display: flex;
    flex-direction: column;
    row-gap: 8px;
    @include font-blue3-normal(-2, 100);
    line-height: 18px;
    &_heading {
      color: $gray-8;
    }
    &_content {
      display: flex;
      justify-content: space-between;
      background-color: $gray-3;
      align-items: center;
      height: 62px;
      border-radius: 8px;
      padding: 4px 8px;
      .image__and_name {
        display: flex;
        align-items: center;
        gap: 8px;
        .size__chart_name {
          min-width: 74px;
          max-width: 340px;
          word-break: break-word;
          color: $black-modal;
        }
      }
      img {
        min-width: 54px;
        height: 54px;
        border: 1px solid $disabled-background-grey;
        border-radius: 8px;
      }
    }
  }
  .no__size_chart {
    display: flex;
    flex-direction: row;
    &_width {
      width: 267px;
    }
  }
}
</style>
