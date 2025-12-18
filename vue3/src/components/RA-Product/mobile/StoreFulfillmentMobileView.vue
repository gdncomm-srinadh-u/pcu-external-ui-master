<template>
  <div id="store-and-fulfillment-mobile-view" class="store__fulfillment_mobile">
   <div class="store__fulfillment_mobile_title">
      <span>{{$t('product-detail.pickup-point')}}</span>
      <BliIconChevronRight fill="rgba(0, 0, 0, 0.38)"/>
    </div>
    <div class="store__fulfillment_mobile_content">
      <div v-if="pageName!=='edit' && !Object.keys(pickupDetails).length &&
        !totalselectedPickupPoints">
        {{$t('ra_product.select_pickup_point')}}<span class="asterisk">*</span>
        <div class="pickuppoint__heading_subtext">{{$t('ra_product.pickup_point_subtext')}}</div>
      </div>
      <div v-else-if="Object.keys(pickupDetails).length">
        <div class="pickuppoint__heading_title">{{pickupDetails.name}}</div>
        <div class="pickuppoint__heading_subtext">
          {{pickupDetails.address}}
        </div>
      </div>
      <div v-else>
        {{$t('ra_product.selected_pickup_point')}}
        <div class="pickuppoint__heading_subtext">{{$t('ra_product.multiple_pickup_selected', {selectedPickup: totalselectedPickupPoints})}}</div>
      </div>
    </div>
  </div>
</template>
<script>
import shared from '../js/store-fulfillment'
export default Object.assign({}, shared)
</script>
<style lang="scss" scoped>
  .store__fulfillment_mobile {
    padding: 16px;
    margin: 16px;
    border-radius: 8px;
    box-shadow:  0px 1px 6px $black-12;
    &_title {
      display: flex;
      justify-content: space-between;
      @include font-semibold(2, 100);
      color: $black-87;
    }
    &_content {
      background: $silver-one;
      padding: 16px;
      margin: 16px 0;
      border-radius: 8px;
    }
    .pickuppoint__heading {
      &_title {
        @include font-semibold(0, 100);
        color: $sticky-tab-color;
        padding-bottom: 8px;
      }
      &_subtext {
        @include font-normal(-2, 100);
        color: $breadcrumb-color;
      }
    }
  }
</style>
