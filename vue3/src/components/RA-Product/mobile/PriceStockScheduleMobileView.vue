<template>
  <div id="price-stock-schedule-mobile-view" class="schedule__mobile_view">
    <BliModal mobile-fullscreen :active="true">
      <BliModalBody>
        <variant-search-page v-if="openSearchPage" :requestBody="l5ListRequest" :isNeedCorrection="isNeedCorrection"
          @closeSearchPage="closeSearchPage"/>
        <BliHeaderSimple has-back-button @backButtonClick="$emit('closeSchedulePage')">
          <template #label>
            <span>{{$t('schedule.set_schedule')}}</span>
          </template>
          <template #trailing-icon>
            <div @click="openVariantSearchPage()">
              <BliIconSiSearch />
            </div>
          </template>
        </BliHeaderSimple>
        <div v-for="(variant, index) in variantItemMap" :key="index" class="schedule__mobile_view">
          <div class="schedule__mobile_view_item">
            <div class="item__details">
              <span class="item__details_sku">
                {{variant[0].itemSku}}
              </span>
              <span class="item__details_name">
                {{variant[0].itemName}}
              </span>
            </div>
            <div v-if="!checkMultiPickupEnabled" class="schedule__info">
              <div class="buyable__info">
                <div class="status__heading">{{$t('add-existing-product.product-data.buyable')}}</div>
                <div class="date__and_time">
                  <span>{{$t('schedule.start_date_time')}}</span>
                  <span>{{variant[0].buyableSchedule?.startDateTime ? formateDate(variant[0].buyableSchedule?.startDateTime) : "-"}}</span>
                </div>
                <div class="date__and_time">
                  <span>{{$t('schedule.end_date_time')}}</span>
                  <span>{{variant[0].buyableSchedule?.endDateTime ? formateDate(variant[0].buyableSchedule?.endDateTime) : "-"}}</span>
                </div>
              </div>
              <div v-if="isMode('STORE') && isMultiMode" class="display__info">
                <div class="status__heading">{{$t('add-existing-product.product-data.display')}}</div>
                <div class="date__and_time">
                  <span>{{$t('schedule.start_date_time')}}</span>
                  <span>{{variant[0].discoverableSchedule?.startDateTime ? formateDate(variant[0].discoverableSchedule?.startDateTime) : "-"}}</span>
                </div>
                <div class="date__and_time">
                  <span>{{$t('schedule.end_date_time')}}</span>
                  <span>{{variant[0].discoverableSchedule?.endDateTime ? formateDate(variant[0].discoverableSchedule?.endDateTime) : "-"}}</span>
                </div>
              </div>
            </div>
            <div v-else class="schedule__info_mpp">
              <div v-for="(pickupPoint, pickupPointIndex) in variant" :key="pickupPointIndex" class="pickup__point_info">
                <div class="location__details">
                  <div class="location__details_icon">
                    <BliIconSiLocation fill="#797F85"/>
                    <span class="location__details_name">
                      {{pickupPoint.pickupPointName}}
                    </span>
                  </div>
                  <div class="location__details_logo" v-if="pickupPoint.fbbActivated">
                    <img :src="$imgPath.newFbbLogo" alt="fbbLogo"/>
                  </div>
                </div>
                <div class="schedule__info">
                  <div class="buyable__info">
                    <div class="status__heading">{{$t('add-existing-product.product-data.buyable')}}</div>
                    <div class="date__and_time">
                      <span>{{$t('schedule.start_date_time')}}</span>
                      <span>{{variant[0].buyableSchedule?.startDateTime ? formateDate(variant[0].buyableSchedule?.startDateTime) : "-"}}</span>
                    </div>
                    <div class="date__and_time">
                      <span>{{$t('schedule.end_date_time')}}</span>
                      <span>{{variant[0].buyableSchedule?.endDateTime ? formateDate(variant[0].buyableSchedule?.endDateTime) : "-"}}</span>
                    </div>
                  </div>
                  <div v-if="isMode('STORE') && isMultiMode" class="display__info">
                    <div class="status__heading">{{$t('add-existing-product.product-data.display')}}</div>
                    <div class="date__and_time">
                      <span>{{$t('schedule.start_date_time')}}</span>
                      <span>{{variant[0].discoverableSchedule?.startDateTime ? formateDate(variant[0].discoverableSchedule?.startDateTime) : "-"}}</span>
                    </div>
                    <div class="date__and_time">
                      <span>{{$t('schedule.end_date_time')}}</span>
                      <span>{{variant[0].discoverableSchedule?.endDateTime ? formateDate(variant[0].discoverableSchedule?.endDateTime) : "-"}}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="schedule__mobile_view_pagination">
          <BliPagination v-if="getL5Variants.metadata.totalItems > getL5Variants.metadata.size"
            v-model="pageNumber"
            size="small"
            :total="Math.ceil(getL5Variants.metadata.totalItems/getL5Variants.metadata.size)"
            @update:current="gotoPage"/>
        </div>
      </BliModalBody>
    </BliModal>
  </div>
</template>
<script type="text/javascript" src="../js/mobile/price-stock-schedule-mobile-view.js"></script>
<style lang="scss" scoped>
.schedule__mobile_view {
  overflow-y: scroll ;
  background-color: $gray-6;
  &_item {
    background-color: $white;
    margin-bottom: 8px;
    .item__details {
      display: flex;
      flex-direction: column;
      padding: 12px 16px;
      &_sku {
        @include font-blue3-normal(-4, 100);
        color: $gray-2;
        line-height: 16px;
      }
      &_name {
        @include font-semibold(-2, 100);
        color: $black-modal;
        line-height: 18px;
      }
    }
    .schedule__info {
      border-top: 1px solid $disabled-background-grey;
      padding: 12px 12px 16px 12px;
    }
    .schedule__info_mpp {
      padding: 0 16px 12px 16px;
      .pickup__point_info {
        border: 1px solid $border-gray;
        border-radius: 8px;
        margin-bottom: 12px;
      }
      .location__details {
        display: flex;
        justify-content: space-between;
        column-gap: 12px;
        padding: 12px 16px;
        background: $background-grey;
        border-radius: 8px;
        &_icon {
          display: flex;
          align-items: center;
          column-gap: 8px;
        }
        &_name {
          @include font-blue3-normal(-2, 100);
          color: $black-modal;
          line-height: 18px;
        }
        &_logo {
          margin: 8px 16px 0 0;
          img {
            width: 51px;
            height: 18px;
          }
        }
      }
    }
    .display__info {
      margin-top: 12px;
    }
    .buyable__info, .display__info {
      display: flex;
      flex-direction: column;
      row-gap: 8px;
    }
    .status__heading {
      @include font-semibold(-2, 100);
      color: $black-modal;
      line-height: 18px;
    }
    .date__and_time {
      display: grid;
      grid-template-columns: 50% auto;
      @include font-blue3-normal(-4, 100);
      color: $gray-8;
      line-height: 18px;
    }
  }
  &_pagination {
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
