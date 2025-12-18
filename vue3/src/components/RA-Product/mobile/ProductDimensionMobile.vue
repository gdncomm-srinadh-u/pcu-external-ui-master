<template>
  <div id="mobile-dimension-section" class="dimension__wrpr">
    <div>
      <div class="dimension__wrpr_header">{{$t('product-detail.dimension-shipment')}}</div>
      <div class="gridlist dimension__wrpr_details">
        <div class="dimension__wrpr_label gridlist__col_md_5">{{$t('product-detail.pickup-point')}}</div>
        <div class="gridlist__col_md_6">
          <div v-if="getItemSkuInfo && getItemSkuInfo.pickupPointCodes && getItemSkuInfo.pickupPointCodes.length > 1">{{getItemSkuInfo.pickupPointCodes.length}} locations</div>
          <div v-else-if="getItemSkuInfo && getItemSkuInfo.pickupPointCodes && getItemSkuInfo.pickupPointCodes.length === 1">
             <div v-if="Object.keys(pickUpPointDetails).length">
                <div class="dimension__section_store__name">{{pickUpPointDetails.name}}</div>
                <div class="store__address">
                  {{pickUpPointDetails.address}}
                </div>
              </div>
          </div>
        </div>
      </div>
      <div v-if="getItemSkuInfo.productType !== 3" class="dimension__wrpr_details gridlist">
        <div class="dimension__wrpr_label gridlist__col_md_5">{{$t('add-existing-product.product-data.dimension')}}</div>
        <div class="gridlist__col_md_6">{{getDimensionsValue}}</div>
      </div>
      <div class="dimension__wrpr_shipping gridlist">
        <div class="dimension__wrpr_label gridlist__col_md_5">{{$t('add-new-product.shipping-type')}}</div>
        <div class="gridlist__col_md_6">
          <div class="dimension__wrpr_shipping_value">{{$t(`product-detail.shipping-data-${getItemSkuInfo.productType}-title`)}}</div>
          <div class="dimension__wrpr_shipping_text">{{$t(`product-detail.shipping-data-${getItemSkuInfo.productType}-value`)}}</div>
        </div>
      </div>
      <div v-if="getItemSkuInfo.productType === 1" class="dimension__wrpr_logistic gridlist">
        <div class="dimension__wrpr_label gridlist__col_md_5">{{$t('product-listing.logisticProduct_name')}}</div>
        <div class="dimension__wrpr_logistic_value gridlist__col_md_6">
          <ul v-if="selectedLogisitcs.length">
            <li v-for="(item, index) in selectedLogisitcs" :key="index">
              {{item.logisticProductName}}
            </li>
          </ul>
          <div v-else>{{$t('product-detail.no-logistics-selected')}}</div>
        </div>
      </div>
      <div class="dimension__wrpr_preoder gridlist">
        <div class="dimension__wrpr_label gridlist__col_md_5">{{$t('add-new-product.preorder')}}</div>
        <span v-if="getItemSkuInfo.preOrder && getItemSkuInfo.preOrder.isPreOrder" class="dimension__wrpr_value gridlist__col_md_6">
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
        <span v-else class="dimension__wrpr_preoder_value gridlist__col_md_6">{{$t('add-new-product.off')}}</span>
      </div>
    </div>
  </div>
</template>

<script>
import shared from '../js/product-shipping-view.js'
export default Object.assign({}, shared)
</script>

<style  type="text/css" lang="scss" scoped>
@import '@/assets/css/sass/components/_grid.scss';
.dimension__wrpr {
  margin: 16px 16px 0;
  padding-bottom: 16px;
  &_header {
    @include font-semibold(0, 100);
    color: $black-modal;
  }
  &_label {
    @include font-blue3-normal(-2, 100);
    color: $breadcrumb-color;
  }
  &_details {
    padding: 12px 0;
    @include font-blue3-normal(-2, 100);
    &_store__name {
      @include font-semibold(-2, 100);
    }
    &_store__address {
      @include font-blue3-normal(-2, 100);
      color: $sticky-tab-color;
    }
  }
  &_shipping {
    &_value {
      @include font-blue3-normal(-2, 100);
    }
    &_text {
      @include font-blue3-normal(-3, 100);
    }
  }
  &_logistic {
    padding: 12px 0;
    &_value {
      ul {
        li {
          @include font-blue3-normal(-2, 100);
          color: $black-modal;
        }
      }
    }
  }
  &_preoder {
    display: flex;
    padding-top: 10px;
    &_value {
      @include font-blue3-normal(-2, 100);
    }
  }
}
</style>
