<template>
  <div id="price-stock-basic-info-view" class="basic__info">
    <promo-popup v-if="isPromoPoupOpen" :itemData="promoPopupData" @closePromoPopup="togglePromoPopup"/>
    <reserved-stock-pop-up
      v-if="isOpenReservedStockPopup"
      :reservedStockObj="reservedStockObj"
      @closeReservedPopUp="closeReservedPopUp"/>
    <div class="basic__info_header">
      <div class="variant__header">{{$t('ra_product.variant')}}</div>
      <div>{{$t('ra_product.seller_sku')}}</div>
      <div>{{$t('ra_product.selling_price')}}</div>
      <div>{{$t('ra_product.stock')}}</div>     
      <div>{{$t('ra_product.status')}}</div>
    </div>
    <div class="basic__info_lists">
      <div v-for="(variant, index) in variantList" :key="index" class="variant">
        <div class="variant__list">
          <div>
            <div class="variant__list_name">
              <div class="variant__list_images">
                <img :src="getMainImage(variantList[index][0].images)" alt="" class="main__images" >
                <div class="variant__list_images_number">
                  <BliIconSiImage width="16" height="16" fill="rgba(121, 127, 133, 1)"/>
                  <span class="text">{{variantList[index][0].images.length}}</span>
                </div>
              </div>
              <div class="name__and_sku">
                <span class="itemSku">{{variantList[index][0].itemSku}}</span>
                <span class="item__name">{{variantList[index][0].itemName}}</span>
              </div>
            </div>
            <div class="promo__labels">
              <BliTooltip v-if="variant.length < 2 && !checkMultiPickupEnabled() && variantList[index][0].priceNeedRevision" position="bottom-right">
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
          <div class="variant__list_merchantSku">
            {{variantList[index][0].merchantSku ? variantList[index][0].merchantSku : '' }}
          </div>
          <div class="variant__list_price">
            <span v-if="variant.length < 2  && !checkMultiPickupEnabled()">{{convertCurrency(variantList[index][0].prices[0].salePrice)}}
              <div v-if="variantList[index][0].campaignCurrentPrice"
                  class="blibli__price">
                  {{$t('campaign_promo.blibli-promo-price')}}{{getFormattedPrice(variantList[index][0].campaignCurrentPrice)}}
              </div>
            </span>
          </div>
          <div class="variant__list_stock" >
            <span v-if="variant.length < 2  && !checkMultiPickupEnabled()">
              <div v-if="variantList[index][0].webSyncStock && $route.name !== 'archiveDetailPage'">
                <div>{{variantList[index][0].availableStockLevel1}}</div>
                <BliBadge v-if="variantList[index][0].reservedStockLevel1 > 0 && variantList[index][0].reservedStockLevel1 !== null"
                  @click="openReservedStockPopup({itemSku: variantList[index][0].itemSku,
                  isWareHouse: isWarehouseMerchant && variantList[index][0].fbbActivated, pickUpPointCode: variantList[index][0].pickupPointCode})"
                  color="gray"
                  prominence="secondary">
                  <template #item-leading>
                    <BliIconSiCircleInfo width="12" height="12" class="info__icon" fill="rgba(121, 127, 133, 1)"/>
                  </template>
                  {{variantList[index][0].reservedStockLevel1}}{{$t('product-detail.reserved')}}
                </BliBadge>
              </div>
              <div v-else>
                <div>{{variantList[index][0].availableStockLevel2}}</div>
                <BliBadge v-if="variantList[index][0].reservedStockLevel2 > 0  && variantList[index][0].reservedStockLevel2 !== null"
                  @click="openReservedStockPopup({itemSku: variantList[index][0].itemSku,
                  isWareHouse: isWarehouseMerchant && variantList[index][0].fbbActivated, pickUpPointCode: variantList[index][0].pickupPointCode})"
                  color="gray"
                  prominence="secondary">
                  <template #item-leading>
                    <BliIconSiCircleInfo width="12" height="12" class="info__icon" fill="rgba(121, 127, 133, 1)"/>
                  </template>
                  {{variantList[index][0].reservedStockLevel2}}{{$t('product-detail.reserved')}}
                </BliBadge>
              </div>
              <div v-if="!getBusinessPartner.faasActivated && isWarehouseMerchant && ((isFbbSeller && variantList[index][0].fbbActivated) || !isFbbSeller)" class="warehouse__stock">
                {{variantList[index][0].webSyncStock ? $t('product-listing.using_warehouse_stock') :
                $t('product-listing.table_heading_columns.WAREHOUSE_STOCK')}} : {{variantList[index][0].availableStockLevel1}}
              </div>
            </span>
          </div>
          <div v-if="variant.length < 2  && !checkMultiPickupEnabled()">
            <div v-if="!getFeatureSwitchData.enableSchedulesAtL5 || !/until|hingga/.test(getScheduleInfo(variantList[index][0].viewConfigs))">
              <ProductStatusLabel :viewConfigs="variantList[index][0].viewConfigs" :cncVisible="checkMultiPickupEnabled() && getBusinessPartner.company.cncActivated"/>
            </div>
            <div v-if="getFeatureSwitchData.enableSchedulesAtL5" class="status__schedules">
              {{getScheduleInfo(variantList[index][0].viewConfigs)}}
            </div>
          </div>
        </div>
        <div v-if="variant.length > 1 || checkMultiPickupEnabled()" class="pickup">
          <div class="pickup__list">
            <div v-for="(itemDetails, variantIndex) in variant" :key="variantIndex" class="pickup__points"
              :class="{'pickup__points_disabled': isL5Disabled(itemDetails.pickupPointCode)}">
              <div>
                <div class="pickup__points_name" :class="{'fbb__logo': getFeatureSwitchData.mppForWhEnabled}">
                  <span>
                    {{!getFeatureSwitchData.mppForWhEnabled ? (isFbbSeller && itemDetails.fbbActivated ? $t('ra_product.fbb_heading') : itemDetails.pickupPointName) : itemDetails.pickupPointName}}
                  </span>
                  <img v-if="getFeatureSwitchData.mppForWhEnabled && isFbbSeller && itemDetails.fbbActivated" :src="$imgPath.newFbbLogo" alt="fbbLogo"/>
                  <BliBadge color="blue" prominence="secondary" v-if="isRanchMarketEnabled && itemDetails.distribution"
                    class="distribution__badge">
                    {{$t('ranch_market.distribution')}}
                  </BliBadge>
                  <span class="show__url">
                    <BliTooltip position="right-middle">
                      <template #label>
                        <BliIconSiLink class="pickup__points_link" @click="copyToClipboard(itemDetails.pdpUrl)"/>
                      </template>
                      <template #content>
                        {{ $t('product-listing.link_tooltip')}}
                      </template>
                    </BliTooltip>
                  </span>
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
              <div class="pickup__points_price">{{convertCurrency(itemDetails.prices[0].salePrice)}}
                <div v-if="itemDetails.campaignCurrentPrice"
                  class="blibli__price">
                  {{$t('campaign_promo.blibli-promo-price')}}{{getFormattedPrice(itemDetails.campaignCurrentPrice)}}
                </div>
              </div>
              <div class="pickup__points_stock">
                <div v-if="itemDetails.webSyncStock && $route.name !== 'archiveDetailPage'" >
                  <div>{{itemDetails.availableStockLevel1}}</div>
                  <BliBadge v-if="itemDetails.reservedStockLevel1 > 0  && itemDetails.reservedStockLevel1 !== null"
                    @click="openReservedStockPopup({itemSku: itemDetails.itemSku,
                    isWareHouse: isWarehouseMerchant && itemDetails.fbbActivated, pickUpPointCode: itemDetails.pickupPointCode})"
                    color="gray"
                    prominence="secondary">
                    <template #item-leading>
                      <BliIconSiCircleInfo width="12" height="12" class="info__icon" fill="rgba(121, 127, 133, 1)"/>
                    </template>
                    {{itemDetails.reservedStockLevel1}} {{$t('product-detail.reserved')}}
                  </BliBadge>
                </div>
                <div v-else>
                  <div>{{itemDetails.availableStockLevel2}}</div>
                  <BliBadge v-if="itemDetails.reservedStockLevel2 > 0 && itemDetails.reservedStockLevel2 !== null"
                    @click="openReservedStockPopup({itemSku: itemDetails.itemSku, isWareHouse: isWarehouseMerchant && itemDetails.fbbActivated, pickUpPointCode: itemDetails.pickupPointCode})"
                    color="gray"
                    prominence="secondary">
                    <template #item-leading>
                      <BliIconSiCircleInfo width="12" height="12" class="info__icon" fill="rgba(121, 127, 133, 1)"/>
                    </template>
                    {{itemDetails.reservedStockLevel2}} {{$t('product-detail.reserved')}}
                  </BliBadge>
                </div>
                <div v-if="!getBusinessPartner.faasActivated && isWarehouseMerchant && ((isFbbSeller && itemDetails.fbbActivated) || !isFbbSeller)" class="warehouse__stock">
                  {{itemDetails.webSyncStock ? $t('product-listing.using_warehouse_stock') :
                    $t('product-listing.table_heading_columns.WAREHOUSE_STOCK')}} : {{itemDetails.availableStockLevel1}}
                </div>
              </div>
              <div>
                <div v-if="!getFeatureSwitchData.enableSchedulesAtL5 || !/until|hingga/.test(getScheduleInfo(itemDetails.viewConfigs))">
                  <ProductStatusLabel :viewConfigs="itemDetails.viewConfigs" :cncVisible="checkMultiPickupEnabled() && getBusinessPartner.company.cncActivated"/>
                </div>
                <div v-if="getFeatureSwitchData.enableSchedulesAtL5" class="status__schedules">
                  {{getScheduleInfo(itemDetails.viewConfigs)}}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script src="./js/price-stock-basic-info-view.js"></script>

<style lang="scss" scoped>
.basic__info {
  &_header {
    display: grid;
    align-items: center;
    grid-column-gap: 8px;
    @include font-blue3-normal(-2, 100);
    grid-template-columns: 35% 12% 13% 16% auto;
    background: $white;
    border-radius: 8px 8px 0 0;
    border: 1px solid $silver-nine;
    padding: 12px;
    & div {
      color: $gray-8;
    }
    .variant__header {
      text-align: left;
    }
  }
  &_lists {
    max-height: 416px;
    overflow-y: scroll;
    .variant {
      border: 1px solid $silver-nine;
      border-top: unset;
      &:last-child {
        border-bottom-right-radius: 8px;
        border-bottom-left-radius: 8px;
      }
      .variant__list {
        display: grid;
        grid-column-gap: 8px;
        align-items: start;
        @include font-normal(-2, 100);
        grid-template-columns: 35% 12% 13% 17% auto;
        padding: 10px;
        word-break: break-all;
        &:last-child {
          border-bottom: unset;
        }
        .item__name {
          @include font-blue3-normal(-2, 100);
          color: $black-modal;
          line-height: 18px;
          margin-left: 8px;
          max-width: 160px;
        }
        &_name {
          display: flex;
          flex-direction: row;
          align-items: start;
          .name__and_sku {
            display: flex;
            flex-direction: column;
            .itemSku {
              @include font-blue3-normal(-4, 100);
              color: $gray-2;
              line-height: 16px;
              margin-left: 8px;
              max-width: 160px;
            }
          }
        }
        &_images {
          border-radius: 4px;
          width: 48px;
          height: 48px;
          overflow: hidden;
          position: relative;
          img {
            width: 48px;
            height: 48px;
          }
          &_number {
            display: flex;
            align-items: center;
            column-gap: 1px;
            padding: 0 2px;
            background: $background-gray;
            border-radius: 4px;
            width: 33px;
            height: 16px;
            position: absolute;
            bottom: 2px;
            right: 2px;
            .text {
              @include font-semibold(-4, 100);
              color: $black-modal;
              line-height: 16px;
            }
          }
        }
        &_stock {
          align-items: start;
          @include font-blue3-normal(-2, 100);
          color: $black-modal;
          .info__icon {
            cursor: pointer;
          }
        }
        &_price,&_merchantSku {
          @include font-blue3-normal(-2, 100);
          color: $black-modal;
        }
      }
    }
    .warehouse__stock {
      background: $silver-one;
      border-radius: 4px;
      width: 90px;
      margin-top: 5px;
      padding: 4px;
      @include font-blue3-normal(-4, 100);
      line-height: 16px;
      color: $gray-2;
    }
    .promo__labels {
      display: flex;
      flex-direction: row;
      align-items: center;
    }
    .pickup {
      padding: 12px;
      .pickup__list {
        border-radius: 9px;
        background-color: $light-silver-background;
      }
      .pickup__points {
        display: grid;
        align-items: start;
        grid-column-gap: 8px;
        @include font-blue3-normal(-2, 100);
        color: $gray-8;
        grid-template-columns: 49% 14% 15% auto;
        border-bottom: 1px solid $silver-nine;
        padding: 10px;
        word-break: break-all;
        &_disabled {
          opacity: 0.4;
        }
        &:last-child {
          border-bottom: unset
        }
        &_name {
          width: fit-content;
          max-width: 194px;
          .distribution__badge {
            margin: 0 4px;
          }
          .show__url {
            visibility: hidden;
          }
          &:hover {
            .show__url {
              visibility: visible;
            }
          }
        }
        &_link {
          height: 16px;
          width: 16px;
          color: $cerulean-two;
          cursor: pointer;
        }
        &_price,&_stock {
          color: $black-modal;
        }
        .info__icon {
          cursor: pointer;
        }
      }
    }
  }
}
</style>
