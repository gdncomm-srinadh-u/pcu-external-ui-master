<template>
  <div id="product-shipping-view" class="shipping__view">
    <div class="title">
      <BliIconSiUspFastDelivery fill="rgba(121, 127, 133, 1)"/>
      <div class="title__text">{{$t('add-new-product.shipping')}}</div>
    </div>
    <div class="dimensions" v-if="getItemSkuInfo.productType !== 3">
      <div class="label">{{$t('product-detail.package-dimension')}}</div>
      <div class="dimensions__list">
        <div class="dimensions__list_item">
          <div class="dimensions__list_item_label">{{$t('add-new-product.length')}}</div>
          <div class="dimensions__list_item_value"> {{getItemSkuInfo.length}} cm</div>
        </div>
        <div class="dimensions__list_item">
          <div class="dimensions__list_item_label">{{$t('add-new-product.width')}}</div>
          <div class="dimensions__list_item_value">{{getItemSkuInfo.width}}cm </div>
        </div>
        <div class="dimensions__list_item">
          <div class="dimensions__list_item_label">{{$t('add-new-product.height')}}</div>
          <div class="dimensions__list_item_value">{{getItemSkuInfo.height}} cm</div>
        </div>
        <div class="dimensions__list_item">
          <div class="dimensions__list_item_label">{{$t('add-new-product.weight')}}</div>
          <div class="dimensions__list_item_value">{{getItemSkuInfo.weight*1000}} gr</div>
        </div>
        <div class="dimensions__list_item">
          <div class="dimensions__list_item_label">{{$t('add-new-product.shipping-weight-dim')}}</div>
          <div class="dimensions__list_item_value">{{getItemSkuInfo.shippingWeight}} kg</div>
        </div>
      </div>
    </div>
    <div class="shipping__type">
      <div class="label">{{$t('add-new-product.shipping-type')}}</div>
      <div class="shipping__type_value">{{$t(`product-detail.shipping-data-${getItemSkuInfo.productType}-title`)}}</div>
    </div>
    <div v-if="getItemSkuInfo.productType === 1" class="shipping__type">
      <div class="label">{{$t('product-listing.logisticProduct_name')}}</div>
      <div class="shipping__type_value">
        <ul v-if="selectedLogisitcs.length">
          <li v-for="(item, index) in selectedLogisitcs" :key="index">
            {{item.logisticProductName}}
          </li>
        </ul>
        <div v-else>{{$t('product-detail.no-logistics-selected')}}</div>
      </div>
    </div>
    <div class="shipping__type pre__order">
      <div class="label">{{$t('add-new-product.preorder')}}</div>
      <span v-if="getItemSkuInfo.preOrder && getItemSkuInfo.preOrder.isPreOrder" class="shipping__type_value">
        <span v-if="getItemSkuInfo.preOrder.preOrderType === 'DAYS'">
          {{`${getItemSkuInfo.preOrder.preOrderValue} ${$t('add-new-product.days')}`}}
        </span>
        <span v-else-if="getItemSkuInfo.preOrder.preOrderType === 'WEEK'">
          {{`${getItemSkuInfo.preOrder.preOrderValue} ${$t('add-new-product.weeks')}`}}
        </span>
        <span v-else-if="getItemSkuInfo.preOrder.preOrderType === 'DATE'">
          {{`${$t('add-new-product.available-date')} ${getFormatedPreOrderDate(getItemSkuInfo.preOrder.preOrderDate)}`}}
        </span>
      </span>
      <span v-else class="shipping__type_value">{{$t('add-new-product.off')}}</span>
    </div>
  </div>
</template>

<script>
import shared from './js/product-shipping-view.js'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss" scoped>
.shipping__view {
  background: $white;
  padding: 24px;
  border-radius: 16px;
  width: $pdp-new-width;
  margin: 24px 0;
  .title {
    display: flex;
    align-items: center;
    &__text {
      @include font-semibold(2, 100);
      color: $black-modal;
      margin-left: 8px;
    }
  }
  .label {
    @include font-blue3-normal(-2, 100);
    color: $gray-8;
    line-height: 18px;
    width: 200px;
    flex: none;
  }
  .dimensions {
    display: flex;
    column-gap: 67px;
    padding: 16px 0;
    border-bottom: 1px solid $light-border-grey;
    &__list {
      display: flex;
      flex-wrap: wrap;
      column-gap: 8px;
      &_item {
        width: 120px;
        &_label {
          @include font-blue3-normal(-4, 100);
          color: $black-11;
          margin-bottom: 2px;
          line-height: 16px;
        }
        &_value {
          @include font-blue3-normal(-2, 100);
          color: $black-modal;
          line-height: 18px;
        }
      }
    }
  }
  .shipping__type {
    display: flex;
    column-gap: 67px;
    margin: 16px 0;
    &_value {
      ul {
        margin-left: 14px;
      }
      line-height: 18px;
      @include font-blue3-normal(-2, 100);
      color: $black-modal;
    }
  }
  .shipping__type.pre__order {
    margin: 0;
  }
}
</style>
