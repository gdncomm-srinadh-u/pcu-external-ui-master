<template>
  <div id="price-stock-mobile-view" class="price__stock_mobile">
    <variant-page v-if="openVariantPage" :variantData="variantItemMap" :isNeedCorrection="isNeedCorrection"
      @closeVariantPage="closeVariantPage"/>
    <price-stock-schedule-mobile-view v-if="openSchedulePage" :variantData="variantItemMap" :isNeedCorrection="isNeedCorrection"
      @closeSchedulePage="closeSchedulePage"/>
    <div class="price__stock_mobile_view">
      <div class="price__stock_mobile_view_title">
        <div class="price__stock_mobile_view_title_text">{{$t('product-detail.price-stock')}}
        </div>
        <div class="price__stock_mobile_view_title_count">
          {{getItemSkuInfo.itemCount}} {{$t('product-detail.variants')}}
        </div>
      </div>
      <div  v-for="(item, index) in variantItemMap" :key="index">
        <variant-section-mpp-off v-if="getIndexOfItem(index) < 5 && !checkMultiPickupEnabled()"
          :item="item" :index="index" class="price__stock_mobile_view_info"/>
        <variant-section-mpp-on v-if="showItem(item, index)"
          :item="getItem(item, index)" :index="index" class="price__stock_mobile_view_info"/>
      </div>
      <div v-if="(Object.keys(variantItemMap).length > 5 && variantItemMap[Object.keys(this.variantItemMap)[0]].length === 1)
        || (Object.keys(variantItemMap).length && isShowMore())"
        class="see__more" @click="openVariantPageDetails()">
        {{$t('ra_product.see_more')}}
      </div>
      <div v-if="getFeatureSwitchData?.enableSchedulesAtL5" class="schedule__button">
        <BliButton prominence="secondary" size="small" full-width @click="openSchedulePageDetails()">
          {{$t('schedule.set_schedule')}}
        </BliButton>
      </div>
    </div>
  </div>
</template>

<script>
import shared from '../js/mobile//price-stock-mobile-pdp-view'
export default Object.assign({}, shared)
</script>

<style lang="scss" scoped>
.price__stock_mobile {
  box-shadow: 0px -9px 0px 0px $gray-bg;
  &_view {
    margin: 16px;
    padding-bottom: 16px;
    &_title {
      display: flex;
      padding-top: 16px;
      justify-content: space-between;
      &_text {
        @include font-semibold(2, 100);
        color: $sticky-tab-color;
      }
      &_count {
        @include font-normal(-2, 100);
        color: $black-11;
      }
    }
    .see__more {
      text-align: center;
      @include font-semibold(-2, 100);
      color: $cerulean-two;
    }
  }
  .see__more {
    text-align: center;
    @include font-semibold(-2, 100);
    color: $cerulean-two;
  }
  .schedule__button {
    text-align: center;
    margin-top: 12px;
  }
}
</style>
