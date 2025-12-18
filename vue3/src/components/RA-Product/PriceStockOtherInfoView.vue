<template>
  <div id="price-stock-other-info-view" class="other__info_view"
    :class="{'other__info_view_no_action': getBusinessPartner.company.merchantType !== 'TD', 'ranch__grid_columns': isRanchMarketEnabled}">
    <BliModal :active="showCogsPopUp" width="small">
      <BliModalHeader @close="showCogsPopUp=false">
        <template #title>
          <div>{{$t('ra_product.other_info')}}</div>
        </template>
      </BliModalHeader>
      <BliModalBody>
        <div class="cogs__content">
          <div>{{$t('ra_product.COGS')}}</div>
          <div>{{cogsValue || '-'}}</div>
        </div>
      </BliModalBody>
    </BliModal>
    <div class="other__info_header">
      <div>{{$t('ra_product.variant')}}</div>
      <div class="icon__heading">{{$t('ra_product.EAN_UPC')}}
        <BliTooltip position="bottom-center">
          <template #label>
            <BliIconSiCircleInfo width="16" height="16" fill="rgba(121, 127, 133, 1)"/>
          </template>
          <template #content>
            {{$t('add-new-product.rules')}}
            <ul class="content">
              <li>{{$t('add-new-product.upc-number-info')}}</li>
              <li>{{$t('add-new-product.upc-length-info', {characterCount: eanUpcAllowedCharactersLimit})}}</li>
            </ul>
          </template>
        </BliTooltip>
      </div>
      <div class="icon__heading">{{$t('ra_product.stock_reminder')}}
        <BliTooltip position="bottom-center">
          <template #label>
            <BliIconSiCircleInfo width="16" height="16" fill="rgba(121, 127, 133, 1)"/>
          </template>
          <template #content>
            {{$t('add-new-product.tooltip-icon')}}
          </template>
        </BliTooltip>
      </div>
      <div v-if="getBusinessPartner.company.merchantType === 'TD' && !isRanchMarketEnabled">{{$t('product-detail.action')}}</div>
      <div v-if="isRanchMarketEnabled">{{$t('ranch_market.insurance_premium')}}</div>
    </div>
    <div class="other__info_list">
      <div v-for="(variant, itemSku) in variantListItems" :key="itemSku" class="variants">
        <div class="variants__list">
          <div>{{variantListItems[itemSku][0].itemName}}</div>
          <div>{{variant.length &lt; 2 && !checkMultiPickupEnabled() ? (variantListItems[itemSku][0].upcCode || '-') : ''}}</div>
          <div>{{variant.length &lt; 2 && !checkMultiPickupEnabled() ? (variantListItems[itemSku][0].minimumStockLevel2 || '-') : ''}}</div>
          <div v-if="getBusinessPartner.company.merchantType === 'TD' && !isRanchMarketEnabled" class="see__more" @click="seeMoreDetails(variant)">{{$t('ra_product.see_more')}}</div>
          <div v-if="isRanchMarketEnabled && variant.length < 2 && !checkMultiPickupEnabled()">{{`Rp ${variantListItems[itemSku][0].insuredAmount || '0'}`}}</div>
        </div>
        <div v-if="variant.length > 1 || checkMultiPickupEnabled()" class="variants__pickup">
          <div v-for="(itemDetails, variantIndex) in variant" :key="variantIndex" class="variants__pickup_point" :class="{'variants__pickup_point_disabled': isL5Disabled(itemDetails.pickupPointCode)}">
            <div class="variants__pickup_point_name" :class="{'fbb__logo': getFeatureSwitchData.mppForWhEnabled}">
              <span>
                {{!getFeatureSwitchData.mppForWhEnabled ? (isFbbSeller && itemDetails.fbbActivated ? $t('ra_product.fbb_heading') : itemDetails.pickupPointName) : itemDetails.pickupPointName}}
              </span>
              <img v-if="getFeatureSwitchData.mppForWhEnabled && isFbbSeller && itemDetails.fbbActivated" :src="$imgPath.newFbbLogo" alt="fbbLogo"/>
              <BliBadge color="blue" prominence="secondary" v-if="isRanchMarketEnabled && itemDetails.distribution" class="distribution__badge">
                {{$t('ranch_market.distribution')}}
              </BliBadge>
            </div>
            <div>{{itemDetails.upcCode || '-'}}</div>
            <div>{{itemDetails.minimumStockLevel2}}</div>
            <div v-if="isRanchMarketEnabled">{{`Rp ${itemDetails.insuredAmount || '0'}`}}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script src="./js/price-stock-other-info-view.js"></script>

<style  lang="scss" scoped>
.cogs__content {
  display: grid;
  grid-column-gap: 8px;
  grid-template-columns: 25% auto;
  @include font-blue3-normal(0, 100);
  color: $gray-1;
}
.other__info_view {
  .icon__heading {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .other__info_header, .variants__list, .variants__pickup_point {
    display: grid;
    grid-column-gap: 8px;
    word-break: break-word;
    @include font-blue3-normal(-2, 100);
    color: $black-modal;
    grid-template-columns: 35% 16% 19% auto;
  }
  .variants__pickup_point {
    grid-template-columns: 34.5% 17% 19% auto;
    &_disabled {
      opacity: 0.4;
    }
  }
  .other__info {
    &_header {
      background: $white;
      border-radius: 8px 8px 0 0;
      border: 1px solid $silver-nine;
      padding: 12px;
      & div {
        color: $gray-8;
      }
      .content {
        margin-left: 10px;
        li {
          list-style-type: disc;
        }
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
          .see__more {
            color: $blue-2;
            cursor: pointer;
          }
        }
        &__pickup {
          background-color: $silver-one;
          border-radius: 6px;
          margin: 12px;
          &_point {
            border-bottom: 1px solid $silver-nine;
            padding: 15px;
            &:last-child {
              border-bottom: unset;
              border-bottom-right-radius: 8px;
              border-bottom-left-radius: 8px;
            }
            &_name {
              color: $gray-8;
              .distribution__badge {
                margin: 0 4px;
              }
            }
          }
        }
      }
    }
  }
}
.other__info_view_no_action {
  .other__info_header, .variants__list {
    grid-template-columns: 46.8% 24% auto;
  }
  .variants__pickup_point {
    grid-template-columns: 46.8% 25% auto;
  }
}
.ranch__grid_columns {
  .other__info_header, .variants__list {
    grid-template-columns: 29% 23.5% 23.5% auto
  }
  .variants__pickup_point {
    grid-template-columns: 29% 25% 24.5% auto
  }
}
</style>
