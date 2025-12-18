<template>
  <div id="product-limit-popup">
    <BliModal width="small" :active="visibleModel = true">
    <BliModalHeader @close="openListingPage">
    </BliModalHeader>
    <BliModalBody>
      <div class="product__limit_popup">
        <img :src="$imgPath.productLimitReachedImage" alt="product limit reached" :style="{'margin-left': '70px'}">
        <div class="product__limit_popup_title">{{$t('product_limits.product_limit_reached')}}</div>
        <div class="product__limit_popup_helptext">{{$t('product_limits.product_limit_helptext')}}</div>
        <div class="product__limit_popup_instruction">
          {{$t('product_limits.instruction_heading')}}
          <ul class="product__limit_popup_rules_list">
            <li class="product__limit_popup_store_link" @click="openOfficialStore">
              {{getFeatureSwitchData.isFlagShipStoreEnabled ? $t('product_limits.upgrade_flagship_store') : $t('product_limits.upgrade_store')}}
            </li>
            <li>{{$t('product_limits.archive_product')}}</li>
            <li>{{$t('product_limits.use_variant')}}</li>
          </ul>
        </div>
      </div>
    </BliModalBody>
    <BliModalFooter>
      <BliButton full-width prominence="primary" @click="openListingPage">
        {{$t('product_limits.back_to_listing')}}
      </BliButton>
    </BliModalFooter>
  </BliModal>
  </div>
</template>

<script src="./js/product-limit-popup.js"></script>

<style lang="scss" scoped>
.product__limit_popup {
  @include font-blue3-normal(-2,100);
  &_title {
    @include font-semibold(2,100);
    display: flex;
    justify-content: center;
    margin: 16px 0 8px;
  }
  &_helptext, &_instruction {
    color: $gray-modal;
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
