<template>
  <div class="product__limit" id="product-limit" :class="{'product__limit_max_limit': isSellerHavingPenalty || scorePercent >= 100 }">
    <div class="product__limit_heading">
      {{$t('product_limits.product_limit')}}
    </div>
    <div class="product__limit_count" :style="{'color': scoreColor}">{{Intl.NumberFormat(getLanguageKey === 'en' ? 'EN' : 'IN').format(productLimitCount)}}</div>
    <div class="product__limit_progress_bar">
      <div class="product__limit_progress_bar_count" :style="{'width': scorePercent+ '%', 'background-color': scoreColor}"></div>
    </div>
    <div class="product__limit_total_count">{{Intl.NumberFormat(getLanguageKey === 'en' ? 'EN' : 'IN').format(getFeatureSwitchData.productLimitThreshold)}}</div>
    <div class="product__limit_info">
      <BliTooltip v-if="!isSellerHavingPenalty" position="bottom-left" :hover-content="true">
        <template #label>
          <BliIconSiCircleInfo width="18" height="18"/>
        </template>
        <template #content>
          <div class="product__limit_info_tooltip">
            <div class="product__limit_info_tooltip_content">
              <div>
                <div class="product__limit_info_tooltip_head">{{$t('product_limits.total_product')}}</div>
                <div class="product__limit_info_tooltip_helptext">{{$t('product_limits.total_product_helptext')}}</div>
              </div>
              <div class="product__limit_info_tooltip_price">{{Intl.NumberFormat(getLanguageKey === 'en' ? 'EN' : 'IN').format(productLimitCount)}}</div>
            </div>
            <div class="product__limit_info_tooltip_content">
              <div class="product__limit_info_tooltip_head">{{$t('product_limits.product_limit')}}</div>
              <div class="product__limit_info_tooltip_price">{{Intl.NumberFormat(getLanguageKey === 'en' ? 'EN' : 'IN').format(getFeatureSwitchData.productLimitThreshold)}}</div>
            </div>
            <div class="product__limit_info_tooltip_rules">
              {{$t('product_limits.instruction_heading')}}
              <ul class="tooltip__rules_list">
                <li class="tooltip__rules_link" @click="openOfficialStore">
                  {{getFeatureSwitchData.isFlagShipStoreEnabled ? $t('product_limits.upgrade_flagship_store') : $t('product_limits.upgrade_store')}}
                </li>
                <li class="tooltip__rules">{{$t('product_limits.archive_product')}}</li>
                <li class="tooltip__rules">{{$t('product_limits.use_variant')}}</li>
              </ul>
            </div>
          </div>
        </template>
      </BliTooltip>
      <div v-else>
        <BliTooltip position="bottom-left" :hover-content="true">
          <template #label>
           <BliIconSiAlert width="18" height="18" fill="#d33534"/>
          </template>
          <template #content>
            {{ $t('seller_penalty.tooltip_text') }}
          </template>
        </BliTooltip>
      </div>
    </div>
  </div>
</template>

<script src="./js/product-limit.js"></script>

<style lang="scss" scoped>
.product__limit {
  min-width: 246px;
  height: 32px;
  padding: 4px 8px;
  @include font-blue3-normal(-2,100);
  background-color: $light-silver-background;
  border-radius: 8px;
  color: $black-medium;
  display: flex;
  align-items: center;
  column-gap: 4px;
  li::marker, .tooltip__rules_link {
    color: $blue-2;
    cursor: pointer;
  }
  &_max_limit {
    background-color: $background-red;
  }
  &_count {
    @include font-semibold(-2,100);
  }
  &_total_count {
    @include font-semibold(-2,100);
    color: $gray-1;
  }
  &_progress_bar {
    width: 45px;
    height: 4px;
    background-color: $disabled-background-grey;
    border-radius: 4px;
    &_count {
      height: 4px;
      border-radius: 4px;
    }
  }
  &_info_tooltip {
    display: flex;
    flex-direction: column;
    color: $black-modal;
    padding: 8px;
    row-gap: 8px;
    &_content {
      display: flex;
      justify-content: space-between;
      width: 271px;
    }
    &_helptext {
      color: $gray-2;
      width: 213px;
    }
    &_rules, .tooltip__rules {
      color: $black-modal;
    }
    .tooltip__rules_list {
      padding-left: 16px;
    }
  }
}
</style>
