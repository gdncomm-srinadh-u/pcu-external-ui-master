<template>
  <div class="promo_bundling__wpr">
    <div class="promo_bundling__wpr_data">
      <div class="promo_bundling__wpr_data_header">{{$t('product-listing.promo_header')}}</div>
      <div class="brandListWpr_section-loader" v-if="showLoader">
        <section-loader></section-loader>
      </div>
      <div v-else
        class="promo_bundling__wpr_data_items"
        v-for="(item,index) in promoBundlingDetails"
        :key="index"
      >
        <div class="promo_bundling__wpr_data_promotype">{{$t('product-listing.promo_bundling.'+item.promoType)}}</div>
        <div class="promo_bundling__wpr_data_promoname">{{item.promoName}}</div>
        <div class="promo_bundling__wpr_data_promodates">
          {{$t('product-listing.start')}}
          <span>{{formatDate(item.startDate)}} -</span>
          <span>{{formatDate(item.endDate)}}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.promo_bundling__wpr {
  &_data {
    opacity: 0;
    position: absolute;
    width: 217px;
    transform: translate(0, 10px);
    border-radius: 4px;
    border: 1px transparent;
    padding: 10px 14px;
    z-index: 1000;
    display: block;
    background-color: $white;
    margin-left: 65px;
    margin-top: -18%;
    @include font-normal(-4, 100);
    color: $black;
    box-shadow: 0 6px 12px rgba(0,0,0,.175);
    &_items {
      padding: 0 0 10px 10px;
    }
    &_header {
      @include font-semibold(-4, 100);
      color: $silver-eight;
      padding-bottom: 10px;
    }
    &_promotype {
      @include font-semibold(-2, 100);
      padding-bottom: 4px;
    }
    &_promoname {
      @include font-normal(-2, 100);
      color: $cerulean;
      padding-left: 10px;
      padding-bottom: 2px;
    }
    &_promodates {
      @include font-normal(-4, 100);
      padding-left: 10px;
      color: $silver-eight;
    }
  }
   &_data::after {
    content: "";
    position: absolute;
    border-style: solid;
    top: 5%;
    right: 100%;
    border-width: 10px 10px 10px 10px;
    border-color: transparent $white transparent transparent;
  }
}
</style>
<script src="./js/promo-bundling-details.js"></script>
