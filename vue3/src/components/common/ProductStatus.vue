
<template>
  <div id="product-status-component">
    <div
      v-if="isProductStatusDropDown()"
      class="status">
      <div class="status__tooltip">
        <BliTooltip :position="pageName==='PLP' ? 'bottom-center' : 'left-middle'" hold-interaction hover-content>
          <template #label>
            <div v-accessibility="{ WRITE_KEY:
              'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE_CHANGE-DATA',
              READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE_VIEW-ONLY' }">
              <button class="btn status__btn"
                :class="{
                  'status__disabled': (isOnlineDeliveryDisabled && (!dropDownStatusName || !cncVisible || cncDisabled)) || isL5Disabled() || dimensionsMissing || checkAccessiblityBasedOnPageName, 
                  'status__btn_plp' : pageName === 'PLP'}"
                :style="{width}"
                @click.stop="toggleDropDown()">
                <div class="status__btn_placeholder"></div>
                <span v-if="selectedStatusName" class="status__btn_text">{{$t( dropDownStatusName ? dropDownStatusName : selectedStatusName)}}</span>
                <Component :is="isDropDownOpen ? 'BliIconSiChevronUp' : 'BliIconSiChevronDown'" width="18" height="18" fill="#797F85"/>
              </button>
            </div>
          </template>
          <template #content v-if="showTooltipContent">
            <span v-if="getFeatureSwitchData.freeSampleWorkflowSwitch && item.freeSample" class="tooltipContent">
              {{$t('product-listing.tooltip-content')}}
            </span>
            <span v-else-if="isShowPureB2bSellerTooltip">
              {{$t('b2b.disable_action_tooltip')}}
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
      </div>
      <div v-if="isDropDownOpen" class="status__list" v-click-outside="'hideDropDown'">
        <div
          v-for="(item, index) in isMode('STORE') && isMultiMode ? dropDownList: dropDownListForExternalUsers"
          :key="index"
          class="status__list_item"
          @click="selectStatus(item.value)">
          <div class="status__list_item_title">{{$t(item.title)}}</div>
          <div class="status__list_item_text">{{$t(item.text)}}</div>
        </div>
      </div>
    </div>
    <div v-else-if="dropDownType === 'B2B'" class="status__external">
      <BliTooltip :position="pageName==='PLP' ? 'bottom-center' : 'left-middle'" hold-interaction hover-content>
        <template #label>
          <div>
            <div :class="{'status__external_disabled': (getFeatureSwitchData.freeSampleWorkflowSwitch && item.freeSample) || shippingConfig === false ||
              checkAccessiblityBasedOnPageName}"
              v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE_CHANGE-DATA',
              READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE_VIEW-ONLY' }">
              <BliSwitch size="medium" v-model="statusToggleValue" :disabled="isOnlineDeliveryDisabled || isL5Disabled()"
                @input="changeStatusForExternalUser({buyable: !productStatusData.buyable, display: !productStatusData.display})"/>
            </div>
          </div>
        </template>
        <template #content v-if="showTooltipContent">
          <span v-if="getFeatureSwitchData.freeSampleWorkflowSwitch && item.freeSample">
            {{$t('product-listing.tooltip-content')}}
          </span>
          <span v-else-if="isShowPureB2bSellerTooltip">
            {{$t('b2b.disable_action_tooltip')}}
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
    </div>
  </div>
</template>

<script>
import shared from './js/product-status.js'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss" scoped>
.status {
  &__btn {
    width: 91px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 36px;
    position: relative;
    border: 1px solid $light-border-grey;
    border-radius: 8px;
    background-color: $white;
    padding: 8px;
    &_text {
      @include font-normal(-4, 100);
      line-height: 1.29;
      color: $black-87;
    }
    &_placeholder {
      position: absolute;
      top: -11px;
      @include font-normal(-4, 100);
      background: $white;
      margin: 0 4px;
      color: $cerulean;
    }
  }
  &__btn_plp {
    height: 48px;
  }
  &__list {
    z-index: 1;
    background: $white;
    position: absolute;
    border-radius: 8px;
    cursor: pointer;
    box-shadow:  0 0 16px -4px $black-12;
    width: 150px;
    &_item {
      &:last-child {
        border-bottom: unset;
        margin-bottom: unset;
      }
      margin: 8px;
      border-bottom: 1px solid $light-border-grey;
      &_title {
        @include font-normal(-2, 100);
        color: $black-87;
        line-height: 1.29;
        padding-bottom: 3px;
        padding-top: 4px;
      }
      &_text {
        @include font-normal(-4, 100);
        color: $breadcrumb-color;
        line-height: 1.33;
        padding-bottom: 4px;
      }
    }
  }
  &__external {
    display: flex;
    align-items: center;
    @include font-normal(0, 100);
    color: $breadcrumb-color;
    height: 32px;
    &_text {
      padding-top: 3px;
    }
    &_disabled {
      opacity:0.5;
    }
  }
  &__disabled {
    background: $silver-one;
    pointer-events: none;
    div, span {
    color: $black-11;
    }
  }
  .tooltip__btn {
    color: $cerulean;
    cursor: pointer;
  }
}
</style>
