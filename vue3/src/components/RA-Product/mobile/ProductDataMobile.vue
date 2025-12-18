<template>
  <div id="product-data-view-mobile" class="product__data_mweb_view">
    <div>
      <div id="tabs-wpr">
        <BliTabs variant="fixed">
          <BliTab v-for="(tab, index) in tabs" :key="index" :title="$t(tab.name)" :value="index" @click="tabClick">
          </BliTab>
        </BliTabs>
        <div v-if="selectedTab === 0" v-html="getProductDescription()" class="description" :class="[showSeeMore ? 'section__wpr' : '']"></div>
        <div v-else-if="selectedTab === 1" :class="[showSeeMore ? 'section__wpr' : '']">
          <div v-if="specificationAttributes">
            <div v-for="(attribute, attrIdx) in specificationAttributes" :key="attrIdx" class="attribute">
              <div class="attribute__name">{{attribute.attributeName}}</div>
              <div class="attribute__value">{{attribute.values[0] || '-' }}</div>
            </div>
          </div>
          <div v-else class="no__specs">
            <div class="title">{{$t('ra_product.no_specification_info')}}</div>
            <div class="info">{{$t('ra_product.no_specification_text')}}</div>
          </div>
        </div>
        <div v-else>
          <div v-if="checkUspLength()" class="info__value key_features"
            v-html="getItemSkuInfo.uniqueSellingPoint"
            :class="[showSeeMore ? 'section__wpr' : '']">
          </div>
            <div v-else class="no__specs">
            <div class="title">{{$t('ra_product.no_key_features_info')}}</div>
            <div class="info">{{$t('ra_product.no_key_features_text')}}</div>
          </div>
        </div>
        </div>
        <div v-if="showSeeMore && componentHeight > 144" class="see__more" @click="openProductDetails()">{{$t('ra_product.see_more')}}</div>
      </div>
  </div>
</template>

<script>
import shared from '../js/product-details-view.js'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss">
.blu-tab {
  border-radius: 8px;
}
.product__data_mweb_view {
  padding-bottom: 16px;
  .section__wpr {
    max-height: 148px;
    overflow: hidden;
  }
  .see__more {
    @include font-normal(-2, 100);
    color: $cerulean;
    margin-left: 40%;
    padding-bottom: 9px;
  }
  .description {
    margin: 16px;
    word-break: break-all;
    @include font-blue3-normal(-2, 100);
  }
  .attribute {
    display: flex;
    margin: 16px;
    &__name {
      width: 50%;
      word-break: break-all;
      @include font-normal(-2, 100);
      color: $breadcrumb-color;
      line-height: 18px;
    }
    &__value {
      width: 50%;
      word-break: break-all;
      @include font-semibold(-2, 100);
      color: $sticky-tab-color;
    }
  }
  .key_features {
    word-break: break-all;
    @include font-blue3-normal(-2, 100);
    margin: 16px;
  }
  .no__specs {
    padding: 28px;
    text-align: center;
    background-color: $neutral-grey;
    border-radius: 8px;
    margin: 5px;
    .title {
      @include font-semibold(0, 100);
      color: $breadcrumb-color
    }
    .info {
      @include font-normal(-2, 100);
      color: $breadcrumb-color;
      margin-top: 10px;
    }
  }
}
</style>
