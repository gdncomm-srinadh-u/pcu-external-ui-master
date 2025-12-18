<template>
  <div id="price-stock-discount-and-wholesale-view">
    <promo-popup v-if="isPromoPoupOpen" :itemData="promoPopupData" @closePromoPopup="togglePromoPopup"/>
    <div class="discount__wholesales_header">
      <div class="variant__header">{{$t('ra_product.variant')}}</div>
      <div>{{$t('ra_product.normal_price')}}</div>
      <div>{{$t('ra_product.discount')}}</div>
      <div>{{$t('ra_product.selling_price')}}</div>
      <div class="wholesale__heading">{{$t('ra_product.wholesale')}}
        <BliTooltip position="bottom-center">
          <template #label>
            <BliIconSiCircleInfo width="16" height="16" fill="rgba(121, 127, 133, 1)"/>
          </template>
          <template #content>
            {{$t('ra_product.wholesale_tooltip')}}
          </template>
        </BliTooltip>
      </div>
    </div>
    <div class="discount__wholesales_list">
      <div v-for="(variant, itemSku) in variantListItems" :key="itemSku" class="variant">
        <div class="variant__list" >
          <div class="variant__list_name">
            <span>{{variantListItems[itemSku][0].itemName}}</span>
            <div class="promo__labels">
              <BliTooltip v-if="variant.length < 2 && !checkMultiPickupEnabled() && variantListItems[itemSku][0].priceNeedRevision" position="bottom-right">
                <template #label>
                  <BliIconSiAlert width="12" height="12" fill="rgba(188, 110, 6, 1)"/>
                </template>
                <template #content>
                  {{ $t('ra_product.revise_the_price_tooltip') }}
                </template>
              </BliTooltip>
              <promo-labels v-if="variant.length < 2 && !checkMultiPickupEnabled()"
                :skuCode="variant[0].itemSku"
                :pickupPointCode="variant[0].pickupPointCode"
                @open-promo-popup="togglePromoPopup"/>
            </div>
          </div>
          <div v-if="variant.length < 2 && !checkMultiPickupEnabled()">{{convertCurrency(variantListItems[itemSku][0].prices[0].price)}}</div>
          <div v-if="variant.length < 2 && !checkMultiPickupEnabled()">
            {{Math.round(100 * ((variantListItems[itemSku][0].prices[0].price - variantListItems[itemSku][0].prices[0].salePrice) / variantListItems[itemSku][0].prices[0].price))}}
          </div>
          <div v-if="variant.length < 2 && !checkMultiPickupEnabled()">
            {{convertCurrency(variantListItems[itemSku][0].prices[0].salePrice)}}
            <div v-if="variantListItems[itemSku][0].campaignCurrentPrice"
              class="blibli__price">
              {{$t('campaign_promo.blibli-promo-price')}}{{getFormattedPrice(variantListItems[itemSku][0].campaignCurrentPrice)}}
            </div>
          </div>
          <div v-if="variant.length < 2 && !checkMultiPickupEnabled()" class="variant__list_wholesale">
            <BliIconSiCircleCheck :fill="variantListItems[itemSku][0].wholesalePriceActivated ? 'rgba(31, 145, 46, 1)' : '#797F85'" />
          </div>
          <div v-if="variantListItems[itemSku][0].productItemWholesalePrices.length && variant.length < 2 && !checkMultiPickupEnabled()" class="wholesale">
            <div class="wholesale__section" @click="toggleWholesaleSection(itemSku)">
              <div class="wholesale__section_header">
                <div class="wholesale__section_header_quantity">{{$t('wholesale-section.quantity-col')}} (≥)</div>
                <div class="wholesale__section_header_discount">{{$t('wholesale-section.discount-col')}}</div>
                <div class="wholesale__section_header_price">{{$t('wholesale-section.price-per-piece')}}</div>
              </div>
              <Component
                :is="showWholesaleSection[itemSku] ? 'BliIconSiChevronUp' : 'BliIconSiChevronDown'"
                fill="rgba(0, 114, 255, 1)"
                width="18"
                height="18"/>
            </div>
            <div v-if="showWholesaleSection[itemSku]">
              <div v-for="(wholesaleValues, wholesaleIndex) in variantListItems[itemSku][0].productItemWholesalePrices" :key="wholesaleIndex" class="wholesale__list">
                <div>≥ {{wholesaleValues.quantity}}</div>
                <div>{{Math.round(wholesaleValues.wholesaleDiscount*100)/100}}</div>
                <div>{{getWholesalePrice(variantListItems[itemSku][0].prices[0].salePrice, wholesaleValues.wholesaleDiscount)}}</div>
              </div>
            </div>
          </div>
        </div>
        <div v-if="variant.length > 1 || checkMultiPickupEnabled()" class="pickup">
          <div v-for="(itemDetails, variantIndex) in variant" :key="variantIndex" class="pickup__points" :class="{'pickup__points_disabled': isL5Disabled(itemDetails.pickupPointCode) }">
            <div class="pickup__points_name">
              <div :class="{'fbb__logo': getFeatureSwitchData.mppForWhEnabled}">
                <span>
                  {{!getFeatureSwitchData.mppForWhEnabled ? (isFbbSeller && itemDetails.fbbActivated ? $t('ra_product.fbb_heading') : itemDetails.pickupPointName) : itemDetails.pickupPointName}}
                </span>
                <img v-if="getFeatureSwitchData.mppForWhEnabled && isFbbSeller && itemDetails.fbbActivated" :src="$imgPath.newFbbLogo" alt="fbbLogo"/>
                <BliBadge color="blue" prominence="secondary" v-if="isRanchMarketEnabled && itemDetails.distribution" class="distribution__badge">
                  {{$t('ranch_market.distribution')}}
                </BliBadge>
              </div>
              <div class="promo__labels">
                <BliTooltip v-if="itemDetails.priceNeedRevision" position="bottom-right">
                  <template #label>
                    <BliIconSiAlert width="12" height="12" fill="rgba(188, 110, 6, 1)"/>
                  </template>
                  <template #content>
                    {{ $t('ra_product.revise_the_price_tooltip') }}
                  </template>
                </BliTooltip>
                <promo-labels :skuCode="variant[0].itemSku" :pickupPointCode="variant[variantIndex].pickupPointCode" @open-promo-popup="togglePromoPopup"/>
              </div>
            </div>
            <div class="pickup__points_price">{{convertCurrency(itemDetails.prices[0].price)}}</div>
            <div class="pickup__points_discount">
              {{Math.round(100 * ((itemDetails.prices[0].price - itemDetails.prices[0].salePrice) / itemDetails.prices[0].price))}}
            </div>
            <div class="pickup__points_sellingprice">{{convertCurrency(itemDetails.prices[0].salePrice)}}
              <div v-if="itemDetails.campaignCurrentPrice"
                class="blibli__price">
                {{$t('campaign_promo.blibli-promo-price')}}{{getFormattedPrice(itemDetails.campaignCurrentPrice)}}
              </div>
            </div>
            <div class="pickup__points_wholesale">
              <BliIconSiCircleCheck :fill="itemDetails.wholesalePriceActivated ? 'rgba(31, 145, 46, 1)' : '#797F85'" />
            </div>
            <div v-if=" itemDetails && itemDetails.productItemWholesalePrices && itemDetails.productItemWholesalePrices.length" class="wholesale">
              <div class="wholesale__section" @click="toggleWholesaleSection(itemSku, variantIndex)">
                <div class="wholesale__section_header">
                  <div class="wholesale__section_header_quantity">{{$t('wholesale-section.quantity-col')}} (≥)</div>
                  <div class="wholesale__section_header_discount">{{$t('wholesale-section.discount-col')}}</div>
                  <div class="wholesale__section_header_price">{{$t('wholesale-section.price-per-piece')}}</div>
                </div>
                <Component :is="showWholesaleSection[variantIndex + itemSku] ? 'BliIconSiChevronUp' : 'BliIconSiChevronDown'" fill="rgba(0, 114, 255, 1)"/>
              </div>
              <div v-if="showWholesaleSection[variantIndex + itemSku]">
                <div v-for="(wholesaleValues, wholesaleIndex) in itemDetails.productItemWholesalePrices" :key="wholesaleIndex" class="wholesale__list">
                  <div>≥ {{wholesaleValues.quantity}}</div>
                  <div>{{Math.round(wholesaleValues.wholesaleDiscount*100)/100}}</div>
                  <div>{{getWholesalePrice(itemDetails.prices[0].salePrice, wholesaleValues.wholesaleDiscount)}}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script src="./js/price-stock-discount-view.js"></script>
<style lang="scss" scoped>
.discount__wholesales_header, .pickup__points {
  display: grid;
  align-items: start;
  grid-column-gap: 8px;
  @include font-blue3-normal(-2, 100);
  color: $gray-8;
  grid-template-columns: 35% 14% 12% 16% auto;
}
.wholesale__heading {
  display: flex;
  align-items: center;
  gap: 4px;
}
.pickup__points {
  grid-template-columns: 34.8% 14.9% 12.6% 17.1% auto;
}
.promo__labels {
  display: flex;
  flex-direction: row;
  align-items: center;
}
.wholesale {
  background-color: $gray-6;
  border-radius: 8px;
  border: 1px solid $silver-nine;
  margin-top: 7px;
  &__section {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px;
    cursor: pointer;
    &_header {
      @include font-blue3-normal(-4, 100);
      color: $gray-8;
    }
  }
  &__list {
    background-color: $gray-3;
    display: grid;
    align-items: start;
    @include font-blue3-normal(-2, 100);
    grid-template-columns: 18% 20.7% auto;
    border-bottom: 1px solid $silver-nine;
    padding: 12px;
    color: $black-modal;
    &:last-child {
      border-bottom: unset;
      border-bottom-right-radius: 8px;
      border-bottom-left-radius: 8px;
    }
  }
  .wholesale__section_header, .wholesale__list {
    display: grid;
    grid-template-columns: 18% 21% auto;
    width: 100%;
  }
}
.discount__wholesales {
  &_header {
    background: $white;
    border-radius: 8px 8px 0 0;
    border: 1px solid $silver-nine;
    padding: 12px;
    color: $gray-8;
    .variant__header {
      text-align: left;
    }
  }
  &_list {
    max-height: 416px;
    overflow-y: scroll;
    .variant {
      border: 1px solid $silver-nine;
      &:last-child {
        border-bottom-right-radius: 8px;
        border-bottom-left-radius: 8px;
      }
      border-top: unset;
      &__list {
        display: grid;
        grid-column-gap: 8px;
        align-items: start;
        @include font-blue3-normal(-2, 100);
        color: $black-modal;
        grid-template-columns: 35% 14% 12% 16% auto;
        padding: 12px;
        &_name {
          display: flex;
          flex-direction: column;
          word-wrap: break-word;
        }
        .wholesale {
          width: 920px;
        }
      }
      .pickup {
        margin: 12px;
        background-color: $silver-one;
        border-radius: 6px;
        &__points {
          @include font-blue3-normal(-2, 100);
          &_disabled {
            opacity: 0.4;
          }
          color: $gray-8;
          border-bottom: 1px solid $silver-nine;
          padding: 12px;
          &:last-child {
            border-bottom: unset;
          }
          &_price, &_discount, &_sellingprice {
            color: $black-modal;
          }
          &_name {
            word-break: break-all;
            padding-bottom: 8px;
            .distribution__badge {
              margin: 0 4px;
            }
          }
          .wholesale {
            width: 896px;
          }
        }
      }
    }
  }
}
</style>
