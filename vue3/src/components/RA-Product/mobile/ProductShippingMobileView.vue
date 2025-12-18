<template>
  <div id="product-shiping-mobile-view" class="product__shipping_mobile_view">
    <div class="product__shipping_mobile_view_wpr">
      <div class="product__shipping_mobile_view_wpr_header">
        <div class="product__shipping_mobile_view_wpr_header_title">
          {{$t('ra_product.shipping')}}<sup class="asterisk">*</sup>
        </div>
        <div class="product__shipping_mobile_view_wpr_header_icon" @click="showProductShippingSection()">
          <BliIconChevronRight fill="rgba(0, 0, 0, 0.38)" class="product__shipping_mobile_view_wpr_header_icon_chevron"/>
        </div>
      </div>
      <div class="product__shipping_mobile_view_wpr_content">
        <div class="helper__text">{{$t('ra_product.shipping_ticker.point1')}}</div>
        <div v-if="productDimensions.length.value" class="shipping__content">
          <div class="label">{{$t('product-detail.package-dimension')}}</div>
          <div class="value">
            <div>({{productDimensions.length.value}} x {{productDimensions.width.value}} x {{productDimensions.height.value}})cm,
              {{productDimensions.weight.value*1000}} gr</div>
          </div>
        </div>
        <div v-if="productDimensions.shippingWeight.value" class="shipping__content">
          <div class="label">{{$t('add-new-product.shipping-weight')}}</div>
          <div class="value">
            <div class="dimensions__list_item_value">{{productDimensions.shippingWeight.value}} kg</div>
          </div>
        </div>
        <div class="shipping__content">
          <div class="label">{{$t('add-new-product.shipping-type')}}</div>
          <div class="value">{{$t(`product-detail.shipping-data-${validator.shipping.productType.value}-title`)}}</div>
        </div>
        <div class="shipping__content">
          <div class="label">{{$t('product-listing.logisticProduct_name')}}</div>
          <div class="value">
            <div v-if="selectedLogisitcs.length">
              <span v-for="(item, index) in selectedLogisitcs" :key="index">
                {{item.logisticProductName}},
              </span>
            </div>
            <div v-else>{{$t('product-detail.no-logistics-selected')}}</div>
          </div>
        </div>
        <div class="shipping__content">
          <div class="label">{{$t('add-new-product.preorder')}}</div>
          <div class="value">
            <span v-if="validator.preOrderSection.isPreOrder">
              <span v-if="validator.preOrderSection.preOrderType === 'DAYS'">
                {{`${validator.preOrderSection.value} ${$t('add-new-product.days')}`}}
              </span>
              <span v-else-if="validator.preOrderSection.preOrderType === 'WEEK'">
                {{`${validator.preOrderSection.value} ${$t('add-new-product.weeks')}`}}
              </span>
              <span v-else-if="validator.preOrderSection.preOrderType === 'DATE'">
                {{`${$t('add-new-product.available-date')} ${getFormatedPreOrderDate(validator.preOrderSection.value)}`}}
              </span>
            </span>
            <span v-else class="shipping__type_value">{{$t('add-new-product.off')}}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script type="text/javascript" src="../js/mobile/product-shipping-mobile-view.js"></script>
<style lang="scss" scoped>
  .product__shipping_mobile_view {
    margin: 16px;
    &_wpr {
      max-height: 350px;
      box-shadow: 0px 1px 6px $black-12;
      border-radius: 8px;
      &_header {
        display: flex;
        justify-content: space-between;
        padding: 17px 20px 0 16px;
        &_title {
          @include font-semibold(2, 100);
          color: $black-87;
          .asterisk {
            margin-left: 2px;
            font-size: 1em;
            color: $red;
          }
        }
        &_icon {
          &_chevron {
            height: 20px;
            width: 20px;
          }
        }
      }
      &_content {
        width: 100%;
        padding: 16px;
        display: grid;
        grid-template-columns: auto;
        .helper__text {
          @include font-normal(-2, 100);
          color: $black-11
        }
        .shipping__content {
          display: grid;
          grid-template-columns: 45% auto;
          column-gap: 15px;
          grid-column-start: initial;
          padding-top: 16px;
          padding-bottom: 8px;
          @include font-normal(-2, 100);
          .label {
            color: $breadcrumb-color;
          }
          .value {
            color: $black-87;
          }
        }
      }
    }
  }
</style>
