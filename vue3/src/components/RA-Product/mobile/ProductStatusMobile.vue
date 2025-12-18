<template>
  <div id="product-status-component">
    <div
      v-if="isProductStatusDropDown()"
      class="status">
      <div class="status__tooltip">
        <div v-accessibility="{ WRITE_KEY:
          'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE_CHANGE-DATA',
          READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE_VIEW-ONLY' }" @click="freeSampleTooltip(item)">
          <button :class="{'status__disabled': (getFeatureSwitchData.freeSampleWorkflowSwitch && item.freeSample) || shippingConfig === false}"
            class="status__btn" @click.stop="toggleDropDown()">
            <div class="status__btn_placeholder"></div>
            <span class="status__btn_text">{{$t(selectedStatusName)}}</span>
            <img :src="isDropDownOpen ? $imgPath.upArrow : $imgPath.downArrow" alt=""/>
          </button>
        </div>
      </div>
      <div v-if="isDropDownOpen" class="status__list" v-click-outside="hideDropDown">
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
    <div v-else class="status__external">
      <div>
        <div :class="{'status__external_disabled': (getFeatureSwitchData.freeSampleWorkflowSwitch && item.freeSample) || shippingConfig === false}"
          v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE_CHANGE-DATA',
          READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE_VIEW-ONLY' }" @click="freeSampleTooltip(item)">
            <BliSwitch v-model="statusToggleValue" :disabled="(getFeatureSwitchData.freeSampleWorkflowSwitch && item.freeSample) || shippingConfig === false"
              @input="changeStatusForExternalUser({buyable: !productStatusData.buyable, display: !productStatusData.display})"/>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import shared from '@vue3/components/common/js/product-status.js'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss" scoped>
.blu-page {
  .status {
    position: relative;
    &__btn {
      width: 100px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 32px;
      position: relative;
      border: 1px solid $light-border-grey;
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
      img {
        position: absolute;
        left: 75px;
      }
    }
    &__list {
      z-index: 1;
      background: $white;
      position: absolute;
      border-radius: 8px;
      cursor: pointer;
      box-shadow:  0 0 16px -4px $black-12;
      width: 150px;
      top: 32px;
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
      @include font-normal(0, 100);
      color: $breadcrumb-color;
      margin-top: 10px;
      img {
        margin-right: 8px;
        cursor: pointer;
      }
      &_text {
        padding-top: 3px;
      }
      &_disabled {
        opacity:0.5;
        img {
          pointer-events: none;
        }
      }
    }
    &__disabled {
      background: $silver-one;
      pointer-events: none;
      div, span {
      color: $black-11;
      }
      img {
        filter: brightness(0.1);
        opacity: 0.5;
      }
    }
  }
}
</style>
