<template>
  <div
    class="multi__status_toggle"
    id="multi-status-toggle"
  > 
    <div class="multi__status_toggle_row">
      <BliTooltip :position="pageName==='PLP' ? 'bottom-center' : 'left-middle'">
        <template #label>
          <BliSwitch 
            v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE_CHANGE-DATA',
              READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE_VIEW-ONLY'}"
            :disabled="
              (isProductStatusDropDown() && isBothChannelsOffline()) ||
              (!isAmphiUser && isAnyChannelBuyableOrTeaser(configData) && checkChannelStatus(configData.DEFAULT, 'offline')) ||
              isOnlineDeliveryDisabled() || dimensionsMissing || (pageName!=='PLP' && isShowToolTipWhenB2cFalse) ||
              checkAccessiblityBasedOnPageName
            "
            :model-value="
              checkChannelStatus(configData.DEFAULT, 'online') ||
              checkChannelStatus(configData.DEFAULT, 'buyable') ||
              checkChannelStatus(configData.DEFAULT, 'teaser')
            "
            @click="toggleChannelFlag($event, 'DEFAULT', 'CNC')"
          />
        </template>
        <template #content v-if="showShippingTooltipContent">
          <span v-if="getFeatureSwitchData.freeSampleWorkflowSwitch && item.freeSample">
            {{$t('product-listing.tooltip-content')}}
          </span>
          <span v-if="isShowPureB2bSellerTooltip">
            {{ $t("b2b.disable_action_tooltip") }}
          </span>
          <span v-else-if="isShowToolTipWhenB2cFalse && pageName!=='PLP'">
            {{$t('ra_product.b2c_disabled_tooltip_1')}} <label class="tooltip__btn" @click="scrollToTop">{{$t('ra_product.sales_option_menu_button_name')}}</label> {{$t('ra_product.b2c_disabled_tooltip_2')}}
          </span>
          <span v-else-if="defaultShippingConfig?.regular.isShown && !defaultShippingConfig?.regular.value">
            {{$t('ra_product.shipping_disabled_tooltip')}}
          </span>
          <span v-else-if="dimensionsMissing && pageName==='PLP'">
            {{$t('bopis_restriction.edit_dimension_change_status')}}
          </span>
          <span v-else-if="checkAccessiblityBasedOnPageName">
            {{$t('accessibility.status_tooltip')}}
          </span>
          <span v-else-if="isDistributionPP || isDistributionL5InPlpForAmphiUser">
            {{$t('ranch_market.shipping_status_disabled')}}
          </span>
        </template>
      </BliTooltip>
      <BliBadge color="gray" prominence="secondary">
        {{ $t("product-listing.online_delivery") }}
      </BliBadge>
    </div>
    <div v-if="cncVisible" class="multi__status_toggle_row">
      <BliTooltip :position="pageName==='PLP' ? 'bottom-center' : 'left-middle'">
        <template #label>
          <BliSwitch
            v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE_CHANGE-DATA',
              READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE_VIEW-ONLY'}"
            :disabled="
              (isProductStatusDropDown() && isBothChannelsOffline()) ||
              (!isAmphiUser && isAnyChannelBuyableOrTeaser(configData) && checkChannelStatus(configData.CNC, 'offline')) ||
              cncDisabled ||
              isL5Disabled() || dimensionsMissing || (pageName!=='PLP' && isShowToolTipWhenB2cFalse) ||
              checkAccessiblityBasedOnPageName
            "
            :model-value="
              checkChannelStatus(configData.CNC, 'online') ||
              checkChannelStatus(configData.CNC, 'buyable') ||
              checkChannelStatus(configData.CNC, 'teaser')
            "
            @click="toggleChannelFlag($event, 'CNC', 'DEFAULT')"
          />
        </template>
        <template #content v-if="showTooltipContent">
          <span v-if="getFeatureSwitchData.freeSampleWorkflowSwitch && item.freeSample">
            {{$t('product-listing.tooltip-content')}}
          </span>
          <span v-if="isShowPureB2bSellerTooltip">
            {{ $t("b2b.disable_action_tooltip") }}
          </span>
          <span v-if="productType === 3">
            {{ $t("bopis_restriction.no_bopis_support") }}
          </span>
          <span v-else-if="isShowToolTipWhenB2cFalse && pageName!=='PLP'">
            {{$t('ra_product.b2c_disabled_tooltip_1')}} <label class="tooltip__btn" @click="scrollToTop">{{$t('ra_product.sales_option_menu_button_name')}}</label> {{$t('ra_product.b2c_disabled_tooltip_2')}}
          </span>
            <span v-else-if="dimensionsMissing && pageName==='PLP'">
              {{$t('bopis_restriction.edit_dimension_change_status')}}
            </span>
          <span v-else-if="checkAccessiblityBasedOnPageName">
            {{$t('accessibility.status_tooltip')}}
          </span>
          <span v-else-if="isDistributionPP || isDistributionL5InPlpForAmphiUser">
            {{$t('ranch_market.shipping_status_disabled')}}
          </span>
        </template>
      </BliTooltip>
      <BliBadge color="gray" prominence="secondary">
        {{ $t("promote-store.click-and-collect") }}
      </BliBadge>
    </div>
  </div>
</template>
  
<script src="./js/multi-status-toggle.js"></script>
  
<style type="text/css" lang="scss" scoped>
@import "@/assets/css/sass/main.scss";
.multi__status_toggle {
  display: flex;
  flex-direction: column;
  &_row {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .tooltip__btn {
    color: $cerulean;
    cursor: pointer;
  }
}
</style>