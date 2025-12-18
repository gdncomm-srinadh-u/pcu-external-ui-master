<template>
  <div id="shipping" class="shipping__section">
    <dls-dialog-box v-if="isDlsDialogBoxOpen" :dialogData="dialogData"/>
    <div class="shipping__section_info">
      <div class="shipping__section_info_header">
        <div class="shipping__section_info_header_title">
          <BliIconSiUspFastDelivery class="delivery__icon" fill="rgba(0, 0, 0, 0.38)"/>
          <div class="text">{{$t('add-new-product.shipping')}}</div>
        </div>
        <div v-if="isPureInstoreProduct()" @click="toggleShippingSection">
          <Component
            :is="!isShippingSectionCollapse ? 'BliIconSiChevronUp' : 'BliIconSiChevronDown'"
            fill="#797F85"/>
        </div>
      </div>
      <div v-if="!isShippingSectionCollapse" class="shipping__section_info_rows">
        <div v-if="shippingType.value !== 3" class="shipping__section_info_package">
          <div class="title">{{$t('add-new-product.package-dimension')}}
            <span v-if="!isPureInstoreProduct()" class="asterisk">*</span>
          </div>
          <div id="shippingSection" class="dimension">
            <div v-for="(validator, index) in validationObj" :key="index">
              <BliField prominence="secondary" class="dimension_input" help-text-status="error"
                :class="{'dimension_input_weight': validator.name === 'weight' || validator.name === 'shippingWeight'}"
                :label="$t(`product-detail.${validator.name}`)" :clearable="false"
                :disabled="validator.name === 'shippingWeight' || disableField"
                :error="((isShowErrorOnDimensions() && !validator.isValid) || (isNeedRevision('packageDimension') && !isRevised('packageDimension')))"
                :success="isRevised('packageDimension')">
                <template #unit-trailing>
                  {{validator.name === 'weight' ? 'gr' : (validator.name === 'shippingWeight' ? 'kg': 'cm')}}
                </template>
                <BliTextField
                  type="decimal"
                  v-model="validator.value"
                  @keyup="checkAllowedKeys($event, validator.name); validateDimensions(validator.name)"
                  @blur="roundOfNumber(validator.name)"/>
                <template #help-text>
                  <span v-if="isShowErrorOnDimensions() && !validator.isValid && validator.name !== 'shippingWeight'">
                    {{validator.value <= (validator.name !== 'weight' ? dimensionUpperLimit : weightUpperLimt)
                    ? $t('error-messages.must-be-filled') : $t('error-messages.dimension-upper-limit')}}
                  </span>
                  <span v-if="isShowErrorOnDimensions() && !validator.isValid && validator.name === 'shippingWeight'" >
                    {{$t('error-messages.ERR-PBP100052')}}
                  </span>
                </template>
              </BliField>
            </div>
          </div>
        </div>
        <BliBanner v-if="defaultShippingConfig.fbb.value && getBusinessPartner.company.merchantType !== 'TC' &&
          getBusinessPartner.company.merchantType !== 'TD'" class="ticker__fbb" full-width>
          <div class="ticker__content">{{ $t('ra_product.fbb_shipping_ticker') }}</div>
        </BliBanner>
        <div id="dimensionSection" class="shipping__section_info_type">
          <div class="title title__width">{{$t('add-new-product.shipping-type')}}
            <span v-if="!isPureInstoreProduct()" class="asterisk">*</span>
          </div>
          <div class="shipping_type">
            <BliBanner v-if="!isSelectedShippingTypePresent && pageName !== 'flow1'" :status="!shippingType.isValid ? 'error': 'alert'"
              class="shipping_type_banner">
              <div class="ticker__content">{{$t('ra_product.shipping_ticker.bp_bopis_seller')}}</div>
            </BliBanner>
            <BliBanner v-if="!validator.productType.isValid && pageName === 'edit'" status="error" full-width
              class="shipping_type_banner">
              <div class="ticker__content">{{$t('bopis_restriction.change_shipping_type')}}</div>
            </BliBanner>
            <div class="shipping_type_card" v-for="shippingData in shippingTypeHeading" :key="shippingData.productType"
              :class="{'shipping_type_card_selected': shippingType.value === shippingData.productType,
                'shipping_type_card_disabled': disableField || (shippingData.productType === 3 && (disableBopis
                  || (isSellerBopisIneligible && isBopisTypeSelectedInEdit)))}">
              <BliTooltip position="bottom-right">
                <template #label>
                  <BliRadio v-model="shippingType.value" :value="shippingData.productType"
                    :disabled="disableField || (shippingData.productType === 3 && (disableBopis
                      || (isSellerBopisIneligible && isBopisTypeSelectedInEdit)))"
                    @click="selectShippingType">
                    <div class="shipping_type_title">{{$t(shippingData.shippingTypeTitle)}}</div>
                    <div class="shipping_type_text">{{$t(shippingData.shippingTypeData)}}</div>
                  </BliRadio>
                </template>
                <template #content v-if="shippingData.productType === 3 && disableBopis">
                  {{$t('bopis_restriction.no_cnc_support')}}
                </template>
              </BliTooltip>
              <BliBanner status="info" full-width v-if="isSellerBopisIneligible && isBopisTypeSelectedInEdit && shippingData.productType === 3">
                {{$t('bopis_restriction.selected_by_internal')}}
              </BliBanner>
              <BliBanner status="alert" full-width v-if="isSellerBopisEligible && shippingData.productType === 3 && shippingType.value === 3">
                {{$t('bopis_restriction.cat_ineligible_amphi')}}
              </BliBanner>
            </div>
          </div>
        </div>
        <div v-if="showLogistics()" class="shipping__section_info_logistics">
          <div class="title title__width">{{$t('product-listing.logisticProduct_name')}}
          </div>
          <div class="info">
            <div class="info__text">{{$t('add-new-product.sub-heading-logistics')}}
              <a :href="shippingRulesURL" aria-label="Shipping rules Url" target="_blank" rel="noopener noreferrer"
                class="info__text_link">{{$t('add-new-product.view-shipping-rules')}}</a>.
            </div>
            <div class="info__list">
              <BliCheckbox v-for="(logistc, index) in logistics"
                class="info__list_item"
                v-model="logistc.selected"
                :key="index" @click="updateLogistics()">
                <span class="info__list_item_text">{{logistc.logisticProductName}}</span>
              </BliCheckbox>
            </div>
          </div>
        </div>
        <div id="preorderSection" class="shipping__section_info_preorder">
          <div class="title title__width">{{$t('add-new-product.preorder')}}</div>
          <div class="shipping__section_info_preorder_right_section">
            <div class="toggle">
              <BliSwitch v-model="preOrderData.isPreOrder"
                :disabled="freeSampleFlag"
                @input="resetPreOrderData()">
                {{preOrderData.isPreOrder ? $t('product-listing.dialog_property.YES') : $t('add-new-product.no')}}
              </BliSwitch>
              <div class="text">
                {{preOrderData.isPreOrder ? $t('add-new-product.pre-order-info-on') : $t('add-new-product.pre-order-info-off')}}
                <span class="preorder__info_learnmore">
                  <a :href="preOrderTutorial" aria-label="Pre-order tutorial" target="_blank" rel="noopener noreferrer">
                    {{$t('ra_product.preOrderMoreInfo')}}
                  </a>
                </span>
              </div>
            </div>
            <pre-order
              v-if="preOrderData.isPreOrder"
              :preOrderData="preOrderData"
              :activeFlow="activeFlow"
              @updatedPreOrderData="updatePreOrderValidationObj"
              @scrollToPriceStockForPoStock="scrollToPriceStockForPoStock"/>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import shared from './js/shipping-section'
export default Object.assign({}, shared)
</script>

<style lang="scss" scoped>
.shipping__section {
  margin: 18px 0;
  display: flex;
  column-gap: 18px;
  .title, .title__width {
    @include font-semibold(0, 100);
    color: $sticky-tab-color;
  }
  .title__width {
    min-width: 162px;
  }
  .asterisk {
    color: $red-1;
  }
  &_info {
    display: flex;
    flex-direction: column;
    row-gap: 16px;
    width: $pdp-new-width;
    background: $white;
    padding: 24px;
    border-radius: 16px;
    &_rows {
      display: flex;
      flex-direction: column;
      row-gap: 16px;
    }
    &_header {
      display: flex;
      justify-content: space-between;
      &_title {
        display: flex;
        .delivery__icon {
          vertical-align: middle;
        }
        .text {
          @include font-semibold(2, 100);
          color: $sticky-tab-color;
          margin: 1px 0 0 5px;
        }
      }
    }
    &_package {
      display: flex;
      .title {
        min-width: 162px;
      }
      .dimension {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        &_input {
          width: 186px;
        }
        .blu-field.has-trailing-double input {
          padding-right: 36px;
        }
        .label {
          font-size: 14px;
        }
        .dimension_input {
          &_need_revision {
            border-color: $turmeric-yellow;
          }
        }
      }
    }
    .ticker__fbb {
      margin: 0 0 8px 0;
    }
    &_type {
      display: flex;
      .shipping_type {
        width: 770px;
        &_banner {
          margin-bottom: 12px;
        }
        &_card {
          padding: 8px;
          border: 1px solid $light-border-grey;
          background: $gray-3;
          border-radius: 8px;
          &:not(:last-child) {
            margin-bottom: 12px;
          }
          &_disabled {
            background-color: $background-grey;
            .shipping_type_title,  .shipping_type_text {
              color: $gray-9;
            }
          }
          &_selected {
            border: 1px solid $cerulean-two;
          }
        }
        &_title {
          @include font-blue3-normal(-2, 100);
          margin-top: -2px;
          color: $gray-1;
        }
        &_text {
          @include font-blue3-normal(-4, 100);
          color: $gray-1;
        }
      }
    }
    &_logistics {
      display: flex;
      .info {
        width: 770px;
        &__text {
          @include font-blue3-normal(-2, 100);
          color: $gray-1;
          &_link {
            color: $blue-2;
          }
        }
        &__list {
          margin-top: 16px;
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          &_item {
            padding: 4px 8px;
            width: 379px;
            background: $gray-3;
            border-radius: 8px;
            &_text {
              @include font-blue3-normal(-2, 100);
              color: $gray-1;
            }
          }
        }
      }
    }
    &_preorder {
      display: flex;
      flex-wrap: wrap;
      &_right_section {
        width: 770px;
        .toggle {
          display: flex;
          column-gap: 16px;
        }
        .text {
          @include font-blue3-normal(-2, 100);
          color: $breadcrumb-color;
          width: 350px;
          border-left: 1px solid $light-border-grey;
          padding-left: 16px;
          margin-bottom: 16px;
        }
        .preorder__info_learnmore {
          a {
            color: $blue-2;
          }
        }
      }
    }
  }
  .ticker {
    width: 288px;
    .ticker__title {
      @include font-semibold(-2, 100);
    }
    .ticker__content {
      margin-left: 24px;
      list-style: disc;
      li {
        list-style-type: disc;
        @include font-blue3-normal(-2, 100);
        color: $gray-1;
      }
    }
  }
}
</style>
