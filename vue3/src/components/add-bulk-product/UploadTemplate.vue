<template>
  <div class="upload__template" id="upload-template">
    <bulk-upload-section v-if="!isMaximumLimitReached" @track-user-action="trackUserAction"/>
    <div  v-if="!isMaximumLimitReached" class="right__template">
      <RightPanelSectionInfo @track-user-action="trackUserAction"/>
      <RightPanelSectionTicker />
    </div>
    <div v-else  class="product__limit_empty_state dls__container">
      <BliEmptyState :image-src="$imgPath.productLimitReachedImage" :image-alt="productLimitReachedImage">
        <template #empty-state-title>
          {{$t('product_limits.product_limit_reached')}}
        </template>
        <template #empty-state-description>
          <div class="product__limit_empty_state_content">
            <div class="product__limit_empty_state_helptext">{{$t('product_limits.product_limit_helptext')}}</div>
            <div class="product__limit_empty_state_instruction">
              {{$t('product_limits.instruction_heading')}}
              <ul class="product__limit_empty_state_rules_list">
                <li class="product__limit_empty_state_store_link" @click="openOfficialStore">
                  {{getFeatureSwitchData.isFlagShipStoreEnabled ? $t('product_limits.upgrade_flagship_store') : $t('product_limits.upgrade_store')}}
                </li>
                <li>{{$t('product_limits.archive_product')}}</li>
                <li>{{$t('product_limits.use_variant')}}</li>
              </ul>
            </div>
          </div>
        </template>
        <template #empty-state-button>
          <BliButton prominence="primary" @click="openListingPage">
            {{$t('product_limits.back_to_listing')}}
          </BliButton>
        </template>
      </BliEmptyState>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/upload-template.js"></script>

<style lang="scss" scoped>
.upload__template {
  display: flex;
  column-gap: 16px;
  .right__template {
    display: flex;
    row-gap: 12px;
    flex-direction: column;
  }
  .product__limit_empty_state {
    width: 1200px;
    border: 1px solid $disabled-background-grey;
    border-radius: 8px;
    padding: 16px;
    @include font-blue3-normal(-2,100);
    color: $gray-modal;
    &_content {
      text-align: left;
    }
    &_helptext {
      padding-bottom: 16px;
    }
    &_rules_list {
      padding-left: 24px;
    }
    li::marker, &_store_link {
      color: $blue-2;
      cursor: pointer;
    }
  }
}
</style>
