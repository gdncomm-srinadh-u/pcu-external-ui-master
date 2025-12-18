<template>
  <div id="price-stock-view">
    <div class="price__stock_view">
      <div class="price__stock_view_header">
        <div>{{$t('ra_product.price-stock')}}</div>
        <div @click="$emit('open-price-model')">
          <BliIconChevronRight fill="rgba(0, 0, 0, 0.38)"/>
        </div>
      </div>
      <div v-if="pageName==='flow1'" class="price__stock_view_body">
        <div>{{$t('ra_product.complete_variant_info')}}</div>
        <div class="price__stock_view_body_desc">
          {{$t('ra_product.complete_variant_helper_text')}}
        </div>
      </div>
      <div v-if="pageName==='edit' || pageName === 'copyProduct' || pageName === 'flow2'" class="price__stock_view_body">
        <div>{{$t('product-detail.selected_variant')}}</div>
        <div class="price__stock_view_body_desc">
          <div>{{$t('product-detail.variants')}}: {{variantsCount}}</div>
          <div v-for="(attribute, attributeCode) in attributesData" :key="attributeCode" class="attribute__name">
            <div>{{getLanguageKey==='en' && attribute.attributeNameEN ? attribute.attributeNameEN : attribute.attributeName}}  ({{attribute.values.length}}):</div>
            <div>{{String(attribute.values)}}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import shared from '../js/price-stock'
export default Object.assign({}, shared)
</script>

<style lang="scss" scoped>
  .price__stock_view {
    box-shadow: 0px 1px 6px $black-12;
    border-radius: 8px;
    margin: 16px;
    padding: 16px;
    &_header {
      display: flex;
      justify-content: space-between;
      @include font-semibold(2, 100);
      color: $black-87;
      margin-bottom: 18px;
    }
    &_body {
      display: flex;
      flex-direction: column;
      row-gap: 4px;
      &_desc {
        @include font-normal(-2, 100);
        color: $black-11;
        .attribute__name {
          display: flex;
        }
      }
    }
  }
</style>
