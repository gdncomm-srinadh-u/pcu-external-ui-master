<template>
  <div id="variant-section-mpp-on">
    <mobile-tooltip v-if="showTooltip" :title="$t(tooltip.title)" :content="$t(tooltip.message)"
      @closeTooltip="closeTooltip"/>
    <promo-popup-mobile v-if="showPromoPopup" :itemData="selectedL5Data" @closePromoPopup="togglePromoPopup()"/>
    <wholesale-popup v-if="showWholesalePopup" :itemData="selectedL5Data" @closeWholesalePopup="toggleWholesalePopup()"/>
    <reserved-stock-pop-up
      v-if="isOpenReservedStockPopup"
      :isMobile="true"
      :reservedStockObj="reservedStockObj"
      @closeReservedPopUp="closeReservedPopUp"/>
    <div class="variant__section_mpp_on">
      <div class="variant__info">
        <div class="variant__info_img">
          <img
            :src="getMainImage(item[0].images)"
            alt="image"/>
          <span class="variant__info_img_count">
            <BliIconSiImage width="16" height="16"
              fill="rgba(0, 0, 0, 0.38)"
              class="variant__info_img_count_icon"/>
            <span>{{item[0].images.length}}</span>
          </span>
        </div>
        <div class="variant__info_l4_data">
          <div class="variant__info_l4_data_sku"> {{item[0].itemSku}}</div>
          <div class="variant__info_l4_data_name">{{item[0].itemName}}</div>
        </div>
      </div>
      <div v-for="(data, index) in item" :key="index" class="variant__section_mpp_on_item">
        <div class="variant__section_mpp_on_data">
          <div class="location__details">
            <div class="location__details_icon">
              <BliIconSiLocation fill="#797F85"/>
              <span class="location__details_name">
                {{data.pickupPointName}}
              </span>
            </div>
            <div class="location__details_logo" v-if="data.fbbActivated">
              <img :src="$imgPath.newFbbLogo" alt="fbbLogo"/>
            </div>
          </div>
          <div class="variant__details">
            <div class="variant__details_title">
              {{$t("ra_product.selling_price")}}
            </div>
            <div class="variant__details_value">
              <div class="variant__details_value_selling_price">
                Rp{{getFormattedPrice(data.prices[0].salePrice)}}
              </div>
              <div
                v-if="calculateDiscount(data.prices[0])"
                class="variant__details_value_price_data">
                <div class="variant__details_value_normal_price">
                  Rp{{getFormattedPrice(data.prices[0].price)}}
                </div>
                <BliBadge color="red" prominence="secondary" notification>
                  {{calculateDiscount(data.prices[0])}} %
                </BliBadge>
              </div>
            </div>
          </div>
          <div class="variant__details">
            <div class="variant__details_title">{{$t("ra_product.shipping_label")}}</div>
            <div class="variant__details_value">
              <div v-if="!getFeatureSwitchData.enableSchedulesAtL5 || !/until|hingga/.test(getScheduleInfo(data.viewConfigs))">
                <ProductStatusLabel :viewConfigs="data.viewConfigs" :cncVisible="checkMultiPickupEnabled() && getBusinessPartner.company.cncActivated"/>
              </div>
              <div v-if="getFeatureSwitchData.enableSchedulesAtL5" class="schedule__info">
                {{getScheduleInfo(data.viewConfigs)}}
              </div>
            </div>
          </div>
          <div v-if="((isFbbSeller && !data.fbbActivated) || !isFbbSeller)" class="variant__details">
            <div class="variant__details_title">{{$t('product-listing.table_heading_columns.CNC')}}</div>
            <div
              class="variant__details_value">
              <BliBadge :color="data.cncActive ? 'green' : 'gray'"
                :prominence="data.cncActive ? 'primary' : 'secondary'">
                {{data.cncActive ? $t('product-detail.online'): $t('product-detail.offline')}}
              </BliBadge>
            </div>
          </div>
          <div class="variant__details">
            <div class="variant__details_title">
              {{$t("add-new-product.merchant-sku")}}
            </div>
            <div class="variant__details_value">{{data.merchantSku || "-"}}</div>
          </div>
          <div
            class="variant__details">
            <div class="variant__details_title">{{$t("add-new-product.stock")}}</div>
            <div class="variant__details_value"
              :class="{'minimum__stock_count' : data.minimumStockLevel2 !== 0 && data.minimumStockLevel2 >= data.availableStockLevel2}">
              {{data.availableStockLevel2}}
            </div>
          </div>
          <div class="variant__details">
            <div class="variant__details_title">
              {{$t("product-detail.warehouse-stock")}}
              <span @click="getTooltipMessage('warehouseStock')">
                <BliIconSiCircleInfo fill="rgba(121, 127, 133, 1)" width="18" height="18"/>
              </span>
            </div>
            <div class="variant__details_value"
              :class="{'minimum__stock_count' : data.minimumStockLevel2 !== 0 && data.minimumStockLevel2 >= data.availableStockLevel1}">
              {{data.availableStockLevel1}}
            </div>
          </div>
          <div
            class="variant__details">
            <div class="variant__details_title">
              {{$t("product-detail.reserved-stock")}}
              <span
                @click="openReservedStockPopup({itemSku: data.itemSku,isWareHouse: isWarehouseMerchant && data.fbbActivated,pickUpPointCode: data.pickupPointCode})">
                <BliIconSiCircleInfo fill="rgba(121, 127, 133, 1)" width="18" height="18"/>
              </span>
            </div>
            <div class="variant__details_value">{{data.reservedStockLevel2}}</div>
          </div>
          <div v-if="!getBusinessPartner.faasActivated && isWarehouseMerchant" class="variant__details">
            <div class="variant__details_title">
              {{$t("product-detail.warehouse-reserve")}}
              <span
                @click="openReservedStockPopup({itemSku: data.itemSku,isWareHouse: isWarehouseMerchant && data.fbbActivated,pickUpPointCode: data.pickupPointCode})">
                <BliIconSiCircleInfo fill="rgba(121, 127, 133, 1)" width="18" height="18"/>
              </span>
            </div>
            <div class="variant__details_value">{{data.reservedStockLevel1}}</div>
          </div>
          <div class="variant__details">
            <div class="variant__details_title">
              {{$t("ra_product.stock_reminder")}}
              <span @click="getTooltipMessage('minStock')"><BliIconSiCircleInfo fill="rgba(121, 127, 133, 1)" width="18" height="18"/></span>
            </div>
            <div class="variant__details_value">{{data.minimumStockLevel2}}</div>
          </div>
          <div class="variant__details variant__details_ean_upc">
            <div class="variant__details_title">
              {{$t("add-new-product.ean-upc")}}
              <span @click="getTooltipMessage('upcCode')"><BliIconSiCircleInfo fill="rgba(121, 127, 133, 1)" width="18" height="18"/></span>
            </div>
            <div class="variant__details_value">{{data.upcCode || ""}}</div>
          </div>
          <div v-if="getPromoName(data).message || data.wholesalePriceActivated">
            <div class="label__details">
              <div
                v-if="getPromoName(data).message"
                class="label__details_row">
                <div>
                  <span v-if="data.priceNeedRevision" @click="getTooltipMessage('promoWarning')">
                    <BliIconSiAlert fill="#bc6e06"/>
                  </span>
                  {{$t('product-listing.promo')}}
                </div>
                <span class="label__details_row_icon" @click="togglePromoPopup(data)">
                  <BliIconSiDiscount fill="rgba(0, 114, 255, 1)" width="12" height="12" class="promo"/>
                  {{$t(getPromoName(data).message)}}
                </span>
              </div>
              <div
                v-if="data.wholesalePriceActivated"
                class="label__details_row">
                {{$t("product-detail.wholesale-price")}}
                <span class="label__details_row_icon" @click="toggleWholesalePopup(data)">
                  <BliBadge color="green" prominence="secondary">
                    {{$t('product-listing.active')}}
                  </BliBadge>
                  <BliIconSiChevronRight fill="rgba(121, 127, 133, 1)" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import shared from '../js/mobile/variant-section.js'
export default Object.assign({}, shared)
</script>
<style lang="scss" scoped>
.variant__section_mpp_on {
  margin: 16px 0;
  border: 1px solid $border-gray;
  border-radius: 8px;
  background: white;
  .variant__info {
    padding: 16px;
    display: flex;
    column-gap: 4px;
    border-bottom: 1px solid $border-gray;
    &_img {
      width: 60px;
      height: 60px;
      position: relative;
      border: 1px solid $light-border-grey;
      border-radius: 4px;
      img {
        width: 100%;
        height: 100%;
        margin-right: unset;
        padding: 3px;
      }
      &_count {
        position: absolute;
        bottom: 1px;
        right: 0px;
        background-color: $background-gray;
        padding: 2px;
        border-radius: 4px;
        display: flex;
        align-items: center;
        @include font-blue3-normal(-4, 100);
        &_icon {
          margin-right: 2px;
        }
      }
    }
    &_l4_data {
      width: 75%;
      &_sku {
        @include font-blue3-normal(-4, 100);
        color: $black-11;
      }
      &_name {
        @include font-semibold(-2, 100);
        color: $breadcrumb-color;
        word-break: break-word;
      }
    }
  }
  &_item {
    margin-bottom: 16px;
  }
  &_data {
    margin: 12px;
    border: 1px solid $light-border-grey;
    border-radius: 8px;
    .location__details {
      display: flex;
      justify-content: space-between;
      column-gap: 12px;
      padding: 16px;
      border-bottom:  1px solid $light-border-grey;
      background: $background-grey;
      border-radius: 8px;
      &_icon {
        display: flex;
        align-items: center;
        column-gap: 4px;
      }
      &_name {
        @include font-blue3-normal(-2, 100);
        color: $black-modal;
      }
      &_logo {
        margin: 8px 16px 0 0;
        img {
          width: 46px;
          height: 16px;
        }
      }
    }
    .label__details {
      padding: 16px 0 21px;
      border-top: 1px solid $light-border-grey;
      &_row {
        display: flex;
        justify-content: space-between;
        margin: 0 16px;
        &_icon {
          display: flex;
          align-items: center;
          @include font-blue3-normal(-4, 100);
          color: $blue-2;
          .promo {
            margin-top: 1px;
          }
        }
      }
    }
    .variant__details {
      display: flex;
      align-items: flex-start;
      padding: 16px 16px 0;
      &_ean_upc {
        padding-bottom: 16px;
      }
      &_title {
        width: 50%;
        @include font-blue3-normal(-2, 100);
        color: $breadcrumb-color;
        display: flex;
        align-items: center;
        column-gap: 4px;
        flex-grow: 0;
        flex-shrink: 0;
      }
      &_value {
        width: 50%;
        word-break: break-word;
        @include font-blue3-normal(-2, 100);
        color: $black-modal;
        div + .schedule__info {
          margin-top: 4px;
        }
        .schedule__info:not(:empty) {
          max-width: 101px;
          padding: 2px;
          border-radius: 4px;
          @include font-blue3-normal(-4, 100);
          line-height: 16px;
          color: $gray-8;
          background-color: $light-blue-3;
        }
        &_selling_price {
          @include font-blue3-normal(-2, 100);
          color: $black-modal;
        }
        &_price_data {
          display: flex;
          column-gap: 10px;
        }
        &_normal_price {
          @include font-blue3-normal(-4, 100);
          color: $black-modal;
          opacity: 0.4;
          text-decoration: line-through;
        }
        flex-grow: 0;
        flex-shrink: 0;
      }
      .minimum__stock_count {
        color: $red;
      }
    }
  }
}
</style>
