<template>
  <div id="variant-section-mpp-off">
    <mobile-tooltip v-if="showTooltip" :title="$t(tooltip.title)" :content="$t(tooltip.message)"
      @closeTooltip="closeTooltip"/>
    <promo-popup-mobile v-if="showPromoPopup" :itemData="item[0]" @closePromoPopup="togglePromoPopup()"/>
    <wholesale-popup v-if="showWholesalePopup" :itemData="item[0]" @closeWholesalePopup="toggleWholesalePopup()"/>
    <reserved-stock-pop-up
      v-if="isOpenReservedStockPopup"
      :isMobile="true"
      :reservedStockObj="reservedStockObj"
      @closeReservedPopUp="closeReservedPopUp"/>
    <div class="variant__section_info">
      <div>
        <div class="variant__details"
          :class="{'variant__details_no_border': !(getPromoName(item[0]).componentName || item[0].wholesalePriceActivated)}">
          <div class="variant__details_img">
            <img
              :src="getMainImage(item[0].images)"
              alt="image"/>
            <span class="variant__details_img_count">
              <BliIconSiImage fill="rgba(0, 0, 0, 0.38)"
                class="variant__details_img_count_icon" width="16" height="16"/>
              <span>{{item[0].images.length}}</span>
            </span>
          </div>
          <div class="variant__details_info">
            <div class="variant__details_sku">{{index}}</div>
            <div class="variant__details_item_name">{{item[0].itemName}}</div>
          </div>
        </div>
      </div>
      <div class="divider"></div>
      <div class="variant__info">
        <div class="variant__info_title">{{$t("ra_product.status")}}</div>
        <div class="variant__info_value">
          <div v-if="!getFeatureSwitchData.enableSchedulesAtL5 || !/until|hingga/.test(getScheduleInfo(item[0].viewConfigs))">
            <ProductStatusLabel :viewConfigs="item[0].viewConfigs" :cncVisible="checkMultiPickupEnabled() && getBusinessPartner.company.cncActivated" />
          </div>
          <div v-if="getFeatureSwitchData.enableSchedulesAtL5" class="schedule__info">
            {{getScheduleInfo(item[0].viewConfigs)}}
          </div>
        </div>
      </div>
      <div class="variant__info">
        <div class="variant__info_title">
          {{$t("ra_product.selling_price")}}
        </div>
        <div class="variant__info_value">
          <div class="variant__info_value_selling_price">
            Rp{{getFormattedPrice(item[0].prices[0].salePrice)}}
          </div>
          <div
            v-if="calculateDiscount(item[0].prices[0])"
            class="variant__info_value_price_data">
            <div class="variant__info_value_normal_price">
              Rp{{getFormattedPrice(item[0].prices[0].price)}}
            </div>
            <BliBadge color="red" prominence="secondary">
              {{calculateDiscount(item[0].prices[0])}} %
            </BliBadge>
          </div>
        </div>
      </div>
      <div v-if="item[0].campaignCurrentPrice" class="variant__info">
        <div class="variant__info_title">
          {{$t("product-listing.promo_bundling.CAMPAIGN")}}
        </div>
        <div class="variant__info_value">
          <div class="variant__info_value_selling_price">
            Rp{{getFormattedPrice(item[0].campaignCurrentPrice)}}
          </div>
        </div>
      </div>
      <div class="variant__info">
        <div class="variant__info_title">
          {{$t("add-new-product.merchant-sku")}}
        </div>
        <div class="variant__info_value">{{item[0].merchantSku || "-"}}</div>
      </div>
      <div
        class="variant__info">
        <div class="variant__info_title">{{$t("add-new-product.stock")}}</div>
        <div class="variant__info_value"
          :class="{'minimum__stock_count' : item[0].minimumStockLevel2 !== 0 && item[0].minimumStockLevel2 >= item[0].availableStockLevel2}">
          {{item[0].availableStockLevel2}}
        </div>
      </div>
      <div class="variant__info" v-if="!getBusinessPartner.faasActivated && isWarehouseMerchant">
        <div class="variant__info_title">
          {{$t("product-detail.warehouse-stock")}}
          <span @click="getTooltipMessage('warehouseStock')">
            <BliIconSiCircleInfo fill="rgba(121, 127, 133, 1)" width="18" height="18"/>
          </span>
        </div>
        <div class="variant__info_value"
          :class="{'minimum__stock_count' : item[0].minimumStockLevel2 !== 0 && item[0].minimumStockLevel2 >= item[0].availableStockLevel1}">
          {{item[0].availableStockLevel1}}
        </div>
      </div>
      <div
        class="variant__info">
        <div class="variant__info_title">
          {{$t("product-detail.reserved-stock")}}
          <span
            @click="openReservedStockPopup({itemSku: item[0].itemSku,isWareHouse: isWarehouseMerchant,pickUpPointCode: item[0].pickupPointCode})">
            <BliIconSiCircleInfo fill="rgba(121, 127, 133, 1)" width="18" height="18"/>
          </span>
        </div>
        <div class="variant__info_value">{{item[0].reservedStockLevel2}}</div>
      </div>
      <div class="variant__info" v-if="!getBusinessPartner.faasActivated && isWarehouseMerchant">
        <div class="variant__info_title">
          {{$t("product-detail.warehouse-reserve")}}
          <span
            @click="openReservedStockPopup({itemSku: item[0].itemSku,isWareHouse: isWarehouseMerchant,pickUpPointCode: item[0].pickupPointCode})">
            <BliIconSiCircleInfo fill="rgba(121, 127, 133, 1)" width="18" height="18"/>
          </span>
        </div>
        <div class="variant__info_value">{{item[0].reservedStockLevel1}}</div>
      </div>
      <div class="variant__info">
        <div class="variant__info_title">
          {{$t("ra_product.stock_reminder")}}
          <span @click="getTooltipMessage('minStock')"><BliIconSiCircleInfo fill="rgba(121, 127, 133, 1)" width="18" height="18"/></span>
        </div>
        <div class="variant__info_value">{{item[0].minimumStockLevel2}}</div>
      </div>
      <div class="variant__info variant__info_ean_upc">
        <div class="variant__info_title">
          {{$t("add-new-product.ean-upc")}}
          <span @click="getTooltipMessage('upcCode')"><BliIconSiCircleInfo fill="rgba(121, 127, 133, 1)" width="18" height="18"/></span>
        </div>
        <div class="variant__info_value">{{item[0].upcCode || ""}}</div>
      </div>
      <div v-if="getPromoName(item[0]).message || item[0].wholesalePriceActivated">
        <div class="label__details">
          <div
            v-if="getPromoName(item[0]).message"
            class="label__details_row">
            <div>
              <span v-if="item[0].priceNeedRevision" @click="getTooltipMessage('promoWarning')">
                <BliIconSiAlert fill="#bc6e06"/>
              </span>
              {{$t('product-listing.promo')}}
            </div>
            <span class="label__details_row_icon" @click="togglePromoPopup(item[0])">
              <BliIconSiDiscount fill="rgba(0, 114, 255, 1)" width="12" height="12"/>
              {{$t(getPromoName(item[0]).message)}}
            </span>
          </div>
          <div
            v-if="item[0].wholesalePriceActivated"
            class="label__details_row">
              {{$t("product-detail.wholesale-price")}}
            <span class="label__details_row_icon" @click="toggleWholesalePopup(item[0])">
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
</template>
<script>
import shared from '../js/mobile/variant-section.js'
export default Object.assign({}, shared)
</script>
<style lang="scss" scoped>
.variant__section_info {
  margin: 16px 0;
  border: 1px solid $border-gray;
  border-radius: 8px;
  .variant__details {
    display: flex;
    align-items: flex-start;
    column-gap: 8px;
    border-bottom: 1px solid $light-border-grey;
    margin: 0 16px;
    padding: 16px 0 21px;
    &_no_border {
      border-bottom: unset;
    }
    &_info {
      width: 80%;
    }
    &_img {
      width: 13.073%;
      height: 60px;
      position: relative;
      border: 1px solid $light-border-grey;
      border-radius: 4px;
      img {
        width: 87%;
        display: flex;
        align-items: center;
        padding: 5px;
      }
      &.blu .blu-page img {
        height: 48px;
      }
      &_count {
        position: absolute;
        bottom: 1px;
        right: 0;
        background-color: $background-gray;
        padding: 2px;
        border-radius: 4px;
        display: flex;
        &_icon {
          margin-right: 2px;
        }
      }
    }
    &_sku {
      @include font-blue3-normal(-2, 100);
      color: $black-11;
    }
    &_item_name {
      @include font-semibold(-2, 100);
      color: $breadcrumb-color;
      word-break: break-all;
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
        color: $blue-2;
      }
    }
  }
  .divider {
    background: $silver-one;
    padding: 4px;
  }
  .variant__info {
    display: flex;
    padding: 16px 16px 0;
    align-items: flex-start;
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
      @include font-blue3-normal(-2, 100);
      color: $black-modal;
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
      flex-grow: 0;
      flex-shrink: 0;
    }
  }
}
</style>
