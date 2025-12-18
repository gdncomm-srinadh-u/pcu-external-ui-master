<template>
  <div id="price-stock-scheduler-view" class="scheduler__view">
    <div class="scheduler__view_header">
      <div>{{$t('add-existing-product.product-data.variants')}}</div>
      <div>{{$t('schedule.start_date')}}</div>
      <div>{{$t('schedule.end_date')}}</div>
    </div>
    <div class="scheduler__view_list">
      <div v-for="(variantList, index) in variantListMap" :key="index" class="variants">
        <div class="variants__list">
          <div class="scheduler__view_name variants__name">{{variantList[0].itemName}}</div>
          <div v-if="!checkMultiPickupEnabled">
            <div v-if="isMode('STORE') && isMultiMode" class="scheduler__view_details">
              <div class="scheduler__view_details_buyable">{{$t('add-existing-product.product-data.display')}}</div>
              <div class="scheduler__view_details_start_date">{{getScheduleInfo(variantList[0].viewConfigs, 'discoverableSchedule', 'startDateTime')}}</div>
              <div class="scheduler__view_details_end_date">{{getScheduleInfo(variantList[0].viewConfigs, 'discoverableSchedule', 'endDateTime')}}</div>
            </div>
            <div class="scheduler__view_details">
              <div class="scheduler__view_details_buyable">{{$t('add-existing-product.product-data.buyable')}}</div>
              <div class="scheduler__view_details_start_date">{{getScheduleInfo(variantList[0].viewConfigs, 'buyableSchedule', 'startDateTime')}}</div>
              <div class="scheduler__view_details_end_date">{{getScheduleInfo(variantList[0].viewConfigs, 'buyableSchedule', 'endDateTime')}}</div>
            </div>
          </div>
        </div>
        <div v-if="variantList.length > 1 || checkMultiPickupEnabled" class="variants__pickup">
          <div v-for="(pickupPoint, variantIndex) in variantList" :key="variantIndex" class="variants__pickup_point">
            <div class="pickup__point_name" :class="{'fbb__logo': pickupPoint.fbbActivated,'pickup__point_name_disabled': isL5Disabled(pickupPoint.pickupPointCode) }">
              <div>
                <span>
                  {{pickupPoint.pickupPointName}}
                </span>
                <img v-if="pickupPoint.fbbActivated" :src="$imgPath.newFbbLogo" alt="fbbLogo"/>
              </div>
              <div v-if="isMode('STORE') && isMultiMode" class="scheduler__view_details">
                <div class="scheduler__view_details_buyable">{{$t('add-existing-product.product-data.display')}}</div>
                <div class="scheduler__view_details_start_date">{{getScheduleInfo(pickupPoint.viewConfigs, 'discoverableSchedule', 'startDateTime')}}</div>
                <div class="scheduler__view_details_end_date">{{getScheduleInfo(pickupPoint.viewConfigs, 'discoverableSchedule', 'endDateTime')}}</div>
              </div>
              <div class="scheduler__view_details">
                <div class="scheduler__view_details_buyable">{{$t('add-existing-product.product-data.buyable')}}</div>
                <div class="scheduler__view_details_start_date">{{getScheduleInfo(pickupPoint.viewConfigs, 'buyableSchedule', 'startDateTime')}}</div>
                <div class="scheduler__view_details_end_date">{{getScheduleInfo(pickupPoint.viewConfigs, 'buyableSchedule', 'endDateTime')}}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script src="./js/price-stock-scheduler-view.js"></script>

<style lang="scss" scoped>
.scheduler__view {
  &_header {
    background: $white;
    border-radius: 8px 8px 0 0;
    border: 1px solid $silver-nine;
    padding: 12px;
    @include font-blue3-normal(-2, 100);
    color: $gray-8;
  }
  &_list {
    max-height: 416px;
    overflow-y: scroll;
    border: 1px solid $silver-nine;
    border-top: unset;
    border-radius: 0 0 8px 8px;
    .variants {
      border-bottom: 1px solid $silver-nine;
      &:last-child {
        border-bottom: unset
      }
      &__list {
        padding: 10px;
      }
      .scheduler__view_name {
        @include font-blue3-normal(-2, 100);
        color: $black-modal;
        line-height: 18px;
      }
      &__pickup {
        background-color: $gray-3;
        border-radius: 8px;
        margin: 12px;
        &_point {
          border-bottom: 1px solid $disabled-background-grey;
          padding: 12px;
          &:last-child {
            border-bottom: unset;
            border-bottom-right-radius: 8px;
            border-bottom-left-radius: 8px;
          }
          .pickup__point_name {
            @include font-blue3-normal(-2, 100);
            color: $black-modal;
            line-height: 18px;
            &_disabled {
              opacity: 0.4;
            }
          }
        }
      }
    }
  }
  &_details {
    color: $gray-modal;
    padding-top: 12px;
  }
  .scheduler__view_header, .variants__name, .scheduler__view_details {
    display: grid;
    grid-column-gap: 8px;
    word-break: break-word;
    grid-template-columns: 40% 28% auto;
  }
}
</style>
