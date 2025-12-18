<template>
  <div id="store-fulfillment-view" class="store__fulfillment_view">
    <div class="title">
      <BliIconSiLocationWarehouse fill="rgba(121, 127, 133, 1)"/>
      <div class="title__text">{{pickupPointObj.fbb.isShown ? $t('ra_product.pickup_point_heading_fbb') : $t('ra_product.pickup_point_heading')}}</div>
    </div>
    <div class="toggles" v-if="pickupPointOptions.length">
      <div v-for="(item, index) in pickupPointOptions" :key="index"
        :class="{'toggles__section': isShowInstoreOption(item.key)}" >
        <div class="toggles__section_name" v-if="isShowInstoreOption(item.key)">
          <div>
            {{$t(item.key)}}
          </div>
          <div>
            <BliTooltip position="bottom-center">
              <template #label>
                <BliIconSiCircleInfo width="16" height="16" fill="rgba(0, 0, 0, 0.38)"/>
              </template>
              <template #content>
                {{$t(item.tooltipMsg)}}
              </template>
            </BliTooltip>
          </div>
        </div>
        <BliBadge :color="item.value ? 'green' : 'gray'" prominence="secondary"
          v-if="isShowInstoreOption(item.key)">
          {{item.value ? 'Active': 'Inactive'}}
        </BliBadge>
      </div>
    </div>
    <div class="store__details">
      <div v-if="Object.keys(pickUpPointDetails).length">
        <div class="store__details_name">{{pickUpPointDetails.name}}</div>
        <div class="store__details_address">{{pickUpPointDetails.address}}</div>
      </div>
      <div v-else>
        <div class="store__details_name"> {{$t('ra_product.selected_pickup_point')}}</div>
        <div v-if="getItemSkuInfo.pickupPointCodes" class="store__details_address">
          {{$t('ra_product.multiple_pickup_selected', {selectedPickup: getItemSkuInfo.pickupPointCodes.length})}}
        </div>
      </div>
    </div>
  </div>
</template>
<script src="./js/store-fulfillment-view.js"></script>
<style type="text/css" lang="scss" scoped>
.store__fulfillment_view {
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
  .toggles {
    display: flex;
    flex-wrap: wrap;
    column-gap: 16px;
    &__section {
      background-color: $silver;
      border-radius: 8px;
      padding: 16px 8px;
      margin-bottom: 16px;
      display: flex;
      flex: 1 1 225px;
      column-gap: 16px;
      &_name {
        display: flex;
        column-gap: 4px;
      }
    }
  }
  .store__details {
    &_name {
      @include font-semibold(0, 100);
      color: $black-modal;
      margin-bottom: 8px;
    }
    &_address {
      @include font-blue3-normal(-2, 100);
      color: $gray-8;
    }
  }
}
</style>
