<template>
  <div id="mweb-wholesale-config-popup">
    <BliModal :bli-active.sync="visibleModal" @maskClick="visibleModal = false" placement="mobile-bottom">
      <BliModalContainer class="mweb__wholesale_config_popup">
        <BliModalClose @close="closeConfigPopup()" />
        <div class="mweb__wholesale_config_popup_heading">
          <div class="title">
            {{$t('wholesale-section.price-mweb-recommend')}}
          </div>
          <div class="subtitle">
            {{$t('wholesale-section.follow-mweb-criteria')}}
          </div>
        </div>
        <div v-for="(priceConfig, index) in wholesaleConfig[0].minWholesaleDiscount" :key="index" class="mweb__wholesale_config_popup_tier">
          <div v-if="wholesaleConfig.length > 1" class="wholesale__tier_head">
             {{$t('wholesale-section.mweb-tier')}} {{index + 1}}- {{$t('wholesale-section.mweb-price')}} : ≥ {{priceConfig.price}}
          </div>
          <div v-for="(minWholesaleDiscountConfig, index) in wholesaleConfig" :key="index" class="wholesale__tier_table">
            <div class="wholesale__tier_table_head">
              <div v-if="wholesaleConfig.length === 1">
                <div v-for="(minWholesalePriceConfig, childIndex) in wholesaleConfig[0].minWholesaleDiscount" :key="childIndex">
                  <div v-if="minWholesalePriceConfig.price === priceConfig.price">
                    {{$t('wholesale-section.mweb-tier')}} {{childIndex+1}}- {{$t('wholesale-section.mweb-price')}} : ≥ {{priceConfig.price}}
                  </div>
                </div>
              </div>
              <div v-else>
                {{$t('wholesale-section.table-title')}}
              </div>
            </div>
            <div class="wholesale__tier_table_content">
              <div class="wholesale__discount_wpr">
                <div class="wholesale__discount_wpr_icon">
                  <BliIconQuota fill="#F7931E" />
                </div>
                <div>
                  {{$t('wholesale-section.mweb-quantity')}} ≥ {{minWholesaleDiscountConfig.quantity}}
                </div>
              </div>
              <div class="wholesale__discount_wpr">
                <div class="wholesale__discount_wpr_icon">
                  <BliIconPromo fill="#006DEA"/>
                </div>
                <div v-for="(wholesale, priceIndex) in wholesaleConfig[index].minWholesaleDiscount" :key="priceIndex">
                  <div v-if="priceConfig.price === wholesale.price">
                    {{$t('wholesale-section.mweb-discount')}} {{wholesale.percentage}}%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </BliModalContainer>
    </BliModal>
  </div>
</template>

<script>
import shared from '../js/wholesale-config-popup'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss" scoped>
.mweb__wholesale_config_popup {
  padding: 15px 16px;
  overflow-y: scroll;
  &_heading {
    .title {
      @include font-semibold(2, 100);
      margin-bottom: 10px;
    }
    .subtitle {
      margin-bottom: 10px;
      color: $breadcrumb-color;
    }
  }
  &_tier {
    @include font-semibold(2, 100);
    margin-bottom: 10px;
    overflow-y: scroll;
    .wholesale__tier_head {
      margin-bottom: 10px;
      color: $sticky-tab-color;
    }
    .wholesale__tier_table {
      margin-bottom: 20px;
      &_head {
        text-align: left;
        background-color: $light-border-grey;
        padding: 3px 0px 3px 12px;
        @include font-semibold(-2,100);
        color: $breadcrumb-color;
        border-top-left-radius: 8px;
        border-top-right-radius: 8px;
      }
      &_content {
        display: flex;
        background-color: $silver-one;
        border-bottom-left-radius: 8px;
        border-bottom-right-radius: 8px;
        @include font-normal(0,100);
        .wholesale__discount_wpr {
          display: flex;
          padding: 10px;
          width: 50%;
          @include font-normal(-2,100);
          &_icon {
            border-radius: 4px;
            background-color: $white;
            padding: 2px;
            margin-right: 5px;
          }
        }
      }
    }
  }
}
</style>
