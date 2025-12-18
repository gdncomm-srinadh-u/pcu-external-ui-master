<template>
  <div id="price-stock-b2b-info-view" class="b2b__info">
    <div class="b2b__info_header">
      <div>{{$t('b2b.variant')}}</div>
      <div>{{$t('b2b.base_price')}}
        <BliTooltip position="bottom-left">
          <template #label>
            <BliIconSiCircleInfo width="12" height="12" fill="rgba(121, 127, 133, 1)"/>
          </template>
          <template #content>
            {{$t('b2b.base_price_tooltip')}}
          </template>
        </BliTooltip>
      </div>
      <div>{{$t('b2b.managed')}}
        <BliTooltip position="bottom-left">
          <template #label>
            <BliIconSiCircleInfo width="12" height="12" fill="rgba(121, 127, 133, 1)"/>
          </template>
          <template #content>
            {{$t('b2b.managed_tooltip')}}
          </template>
        </BliTooltip>
      </div>
      <div>{{isMode('STORE') && isMultiMode ? $t('ra_product.status') : $t('b2b.buyable')}}
        <BliTooltip position="bottom-left">
          <template #label>
            <BliIconSiCircleInfo width="12" height="12" fill="rgba(121, 127, 133, 1)"/>
          </template>
          <template #content>
            {{$t('b2b.buyable_tooltip')}}
          </template>
        </BliTooltip>
      </div>
    </div>
    <div class="b2b__info_list">
      <div v-for="(variantList, key) in variantListMap" :key="key" class="variants">
        <div class="variants__list">
          <div class="bfb__info_name">{{variantList[0].itemName}}</div>
          <div v-if="variantList.length < 2 && !checkMultiPickupEnabled" class="bfb__info_base_price">{{variantList[0].b2bFields ? getFormattedPrice(variantList[0].b2bFields.basePrice) : ''}}</div>
          <div v-if="variantList.length < 2 && !checkMultiPickupEnabled">
            <BliBadge v-if="variantList[0].b2bFields && variantList[0].b2bFields.managed" color="green">
              {{$t('b2b.managed')}}
            </BliBadge>
            <BliBadge v-else color="gray" prominence="secondary">
              {{$t('b2b.unmanaged')}}
            </BliBadge>
          </div>
          <div v-if="variantList.length < 2 && !checkMultiPickupEnabled">
            <BliBadge v-if="getStatusValue(variantList[0].viewConfigs) === 'Online'" color="green">
              {{$t('product-detail.online')}}
            </BliBadge>
            <BliBadge v-else-if="getStatusValue(variantList[0].viewConfigs) === 'Offline'" color="gray" prominence="secondary">
              {{$t('product-detail.offline')}}
            </BliBadge>
            <BliBadge v-else-if="getStatusValue(variantList[0].viewConfigs) === 'Buyable link'" color="gray">
              {{$t('product-detail.b2b')}}
            </BliBadge>
            <BliBadge v-else color="gray">
              {{$t('product-detail.teaser')}}
            </BliBadge>
          </div>
        </div>
        <div v-if="variantList.length > 1 || checkMultiPickupEnabled" class="variants__pickup">
          <div v-for="(pickupPoint, variantIndex) in variantList" :key="variantIndex" class="variants__pickup_point" :class="{'variants__pickup_point_disabled': isL5Disabled(pickupPoint.pickupPointCode)}">
            <div class="pickup__point_name" :class="{'fbb__logo': getFeatureSwitchData.mppForWhEnabled}">
              <span>
                {{!getFeatureSwitchData.mppForWhEnabled ? (isFbbSeller && pickupPoint.fbbActivated ? $t('ra_product.fbb_heading') : pickupPoint.pickupPointName) : pickupPoint.pickupPointName}}
              </span>
              <img v-if="getFeatureSwitchData.mppForWhEnabled && isFbbSeller && pickupPoint.fbbActivated" :src="$imgPath.newFbbLogo" alt="fbbLogo"/>
            </div>
            <div class="bfb__info_base_price">{{pickupPoint.b2bFields ? getFormattedPrice(pickupPoint.b2bFields.basePrice) : ''}}</div>
            <div>
              <BliBadge v-if="pickupPoint.b2bFields && pickupPoint.b2bFields.managed" color="green">
                {{$t('b2b.managed')}}
              </BliBadge>
              <BliBadge v-else color="gray" prominence="secondary">
                {{$t('b2b.unmanaged')}}
              </BliBadge>
            </div>
            <div>
              <BliBadge v-if="getStatusValue(pickupPoint.viewConfigs) === 'Online'" color="green">
                {{$t('product-detail.online')}}
              </BliBadge>
              <BliBadge v-else-if="getStatusValue(pickupPoint.viewConfigs) === 'Offline'" color="gray" prominence="secondary">
                {{$t('product-detail.offline')}}
              </BliBadge>
              <BliBadge v-else-if="getStatusValue(pickupPoint.viewConfigs) === 'Buyable link'" color="gray">
                {{$t('product-detail.b2b')}}
              </BliBadge>
              <BliBadge v-else color="gray">
                {{$t('product-detail.teaser')}}
              </BliBadge>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script src="./js/price-stock-b2b-info-view.js"></script>

<style lang="scss" scoped>
.b2b__info {
  &_header {
    background: $white;
    border-radius: 8px 8px 0 0;
    border: 1px solid $silver-nine;
    padding: 12px;
    & div {
      color: $black-modal;
    }
  }
  &_list {
    max-height: 416px;
    overflow-y: scroll;
    border: 1px solid $silver-nine;
    border-top: unset;
    border-radius: 0 0 8px 8px;
    .variants {
      max-height: 416px;
      overflow-y: scroll;
      border-bottom: 1px solid $silver-nine;
      &:last-child {
        border-bottom: unset
      }
      &__list {
        padding: 10px;
      }
      .bfb__info_name, .bfb__info_base_price {
        @include font-blue3-normal(-2, 100);
        color: $black-modal;
        line-height: 18px;
      }
      &__pickup {
        background-color: $silver-one;
        border-radius: 6px;
        margin: 12px;
        &_point {
          border-bottom: 1px solid $silver-nine;
          padding: 15px;
          &_disabled {
            opacity: 0.4;
          }
          &:last-child {
            border-bottom: unset;
            border-bottom-right-radius: 8px;
            border-bottom-left-radius: 8px;
          }
          .pickup__point_name {
            @include font-blue3-normal(-2, 100);
            color: $gray-8;
            line-height: 18px;
          }
        }
      }
    }
  }
  .b2b__info_header, .variants__list, .variants__pickup_point {
    display: grid;
    grid-column-gap: 8px;
    word-break: break-word;
    grid-template-columns: 41.2% 17% 17% auto;
  }
  .variants__pickup_point {
    grid-template-columns: 40.7% 18% 18% auto;
  }
}
</style>
