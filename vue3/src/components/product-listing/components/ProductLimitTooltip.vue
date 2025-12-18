<template>
  <div id="product-limit-tooltip" class="product__limit_tooltip">
    <div class="product__limit_tooltip_helptext">{{$t('product_limits.product_limit_helptext')}}</div>
    <div class="product__limit_tooltip_instruction">
      {{$t('product_limits.instruction_heading')}}
      <ul class="product__limit_tooltip_rules_list">
        <li class="product__limit_tooltip_store_link" @click="openOfficialStore">
          {{getFeatureSwitchData.isFlagShipStoreEnabled ? $t('product_limits.upgrade_flagship_store') : $t('product_limits.upgrade_store')}}
        </li>
        <li>{{$t('product_limits.archive_product')}}</li>
        <li>{{$t('product_limits.use_variant')}}</li>
      </ul>
    </div>
  </div>
</template>

<script src="./js/product-limit-tooltip.js"></script>

<style lang="scss" scoped>
.product__limit_tooltip {
  @include font-blue3-normal(-2,100);
  padding: 8px;
  &_helptext {
    margin-bottom: 16px;
  }
  &_rules_list {
    padding-left: 16px;
  }
  li::marker, &_store_link {
    color: $blue-2;
    cursor: pointer;
  }
}
</style>
