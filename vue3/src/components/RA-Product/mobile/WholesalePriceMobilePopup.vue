<template>
  <div id="wholesale-price-info" class="wholesale__mobile">
    <BliModal max-width :active="visibleModal" position="bottom">
      <BliModalHeader @close="closeWholesaleDetails">
        <template #title>
          {{$t('product-detail.wholesale-price')}}
          <BliBadge color="green">
            {{$t('wholesale-section.active')}}
          </BliBadge>
        </template>
      </BliModalHeader>
      <BliModalBody>
        <div class="wholesale__mobile_table__data">
          <div class="wholesale__mobile_table__data_header">{{$t('wholesale-section.quantity-col')}}</div>
          <div class="wholesale__mobile_table__data_header">{{$t('wholesale-section.discount-col')}}(%)</div>
          <div class="wholesale__mobile_table__data_header">{{$t('wholesale-section.selling-price')}}</div>
        </div>
        <div class="wholesale__mobile_table__data" v-for="(priceData, index) in itemData.productItemWholesalePrices" :key="index">
          <div class="wholesale__mobile_table__data_values"> <span class="quantity__icon">≥</span> {{priceData.quantity}}</div>
          <div class="wholesale__mobile_table__data_values">{{Math.round(priceData.wholesaleDiscount*100)/100}}<span>%</span></div>
          <div class="wholesale__mobile_table__data_values">Rp{{getWholesalePrice(itemData.prices[0].salePrice, priceData.wholesaleDiscount)}}</div>
        </div>
      </BliModalBody>
    </BliModal>
  </div>
</template>

<script>
import shared from '../js/mobile/wholesale-price-mobile-popup.js'
export default Object.assign({}, shared)
</script>

<style lang="scss" scoped>
.wholesale__mobile {
  &_table__data {
    display: flex;
    justify-content: space-between;
    border-bottom: 1px solid $neutral-grey;
    &:last-child {
      border-bottom: unset;
    }
    &_header {
      @include font-normal(-2, 100);
      color: $black-11;
      margin-bottom: 12px;
    }
    &_values {
      @include font-normal(-2, 100);
      color: $sticky-tab-color;
      margin: 12px;
      .quantity__icon {
        margin-right: 5px;
      }
    }
  }
}
</style>
