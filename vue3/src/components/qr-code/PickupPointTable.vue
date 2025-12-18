<template>
  <div id="store-qr-pickup-point-table" class="pickup_point_table__wpr">
    <div class="header gridlist">
      <div class="gridlist__col_md_9">{{$t('product-listing.bulk_update.pickup_point')}}</div>
      <div v-if="getBusinessPartner && getBusinessPartner.company && getBusinessPartner.company.cncActivated" class="gridlist__col_md_3">{{ $t('promote-store.click-and-collect') }}</div>
    </div>
    <div v-if="pickupPointsList && pickupPointsList.length" class="table__content">
      <div v-for="(ppData, index) in pickupPointsList" :key="index" class="gridlist pp__data">
        <div class="gridlist__col_md_9 pp__data_wpr">
          <div class="pp__data_wpr_name_checkbox">
            <BliCheckbox
              :model-value="getPickupPointSelectedStatus(ppData.code)"
              :disabled="maxSelectionLimitReached && !getPickupPointSelectedStatus(ppData.code)"
              @input="selectPickupPoint(ppData)"
            />
          </div>
          <div class="pp__data_wpr_name_checkbox pp__name">
            {{ppData.name}}
          </div>
          <div class="pp__data_wpr_redirect">
            <a :href="`${pickupPointUrl}/${ppData.code}`" aria-label="Pickup point url" target="_blank" rel="noopener noreferrer"><BliIconSiOpenNew fill="#0072ff" height="18" width="18"/></a>
          </div>
        </div>
        <div v-if="getBusinessPartner && getBusinessPartner.company && getBusinessPartner.company.cncActivated" class="gridlist__col_md_3 cnc__label" :key="`cncStatus-${index}`">
          <BliBadge v-if="ppData.cncActivated" color="green">{{$t('ra_product.active_label')}}</BliBadge>
        </div>
      </div>

    </div>
    <div v-else>
      <BliEmptyState :image-src="$imgPath.brandNotFound" image-alt="brand-not-found">
        <template #empty-state-title>
          {{$t('product-listing.we_couldnt_find')}}
        </template>
        <template #empty-state-description>
          {{$t('product-listing.try_again')}}
        </template>
      </BliEmptyState>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/pickup-point-table.js"></script>
<style type="text/css" lang="scss" scoped>
@import '@/assets/css/sass/components/_grid.scss';
.pickup_point_table__wpr {
  border: 1px solid $light-border-grey;
  border-radius: 8px;
  .header {
    @include font-normal(-2, 100);
    color: $black-11;
    padding: 12px;
    border-bottom: 1px solid $light-border-grey;
  }
  .table__content {
    max-height: 229px;
    overflow-y: scroll;
    .pp__data {
      padding: 7px 0px 7px 12px;
      border-bottom: 1px solid $light-border-grey;
      &_wpr {
        display: flex;
        justify-content: flex-start;
        &_name_checkbox {
          margin: 0 12px 0 5px;
          @include font-normal(-2, 100);
          color: $sticky-tab-color;
        }
        &_redirect {
          margin-top: 7px;
        }
        .pp__name {
          width: 425px;
          margin-top: 4px;
        }
      }
      .cnc__label {
        margin-top: 5px;
      }
    }
  }
}
</style>
