<template>
  <div :id="`wholesale-section-${index}`" class="wholesale__section">
    <div class="wholesale__section_header" :class="{'wholesale__section_header_close': !showWholesaleSection}" @click="toggleWholesaleSection()">
      <div class="header__btn">
        <div class="header__btn_heading">
          <div class="header__btn_heading_quantity">{{$t('wholesale-section.quantity-col')}} (≥)</div>
          <div class="header__btn_heading_discount">{{$t('wholesale-section.discount-col')}}</div>
          <div class="header__btn_heading_price">{{$t('wholesale-section.price-per-piece')}}</div>
        </div>
        <Component class="img__style" :is="showWholesaleSection ? 'BliIconSiChevronUp' : 'BliIconSiChevronDown'" fill="#006DEA" />
      </div>
    </div>
    <div v-if="showWholesaleSection && !validator.length" class="wholesale__section_body wholesale__section_box">
      <div class="add__wholesale_price wholesale__empty_box">
        <div class="add__wholesale_price_heading">{{$t('wholesale-section.empty-wholesale-header')}}</div>
        <div class="add__wholesale_price_msg">{{$t('wholesale-section.empty-wholesale-msg')}}</div>
        <BliTooltip position="top-right">
          <template #label>
            <BliButton prominence="secondary" size="small" :disabled="sellingPrice == 0 || disabledStatus" @click="addTableRow()">{{$t('wholesale-section.add-wholesale-price')}}</BliButton>
          </template>
          <template #content v-if="disabledStatus">{{$t('wholesale-section.status-tooltip')}}</template>
        </BliTooltip>
      </div>
    </div>
    <div v-if="showWholesaleSection && validator.length" class="wholesale__section_body wholesale__content"
      :class="{'wholesale__section_body_disabled': priceEditDisabled}">
      <div>
        <div v-if="isWholesaleToggleSwitch">
          <span v-if="validator.length">
            {{$t('wholesale-section.status')}}:
            <BliTooltip position="right-btm">
              <template #label>
              </template>
              <template #content  v-if="getItemSkuInfo.freeSample">{{$t('wholesale-section.status-tooltip')}}</template>
            </BliTooltip>
            <span class="title__edit" :class="{'wholesale__content_toggle disabled': getItemSkuInfo.freeSample}" >
              {{isWholesalePriceActive ? $t('wholesale-section.active') : $t('wholesale-section.inactive')}}
            </span>
          </span>
        </div>
        <div v-if="isWholesalePromoActive && !isInfoTickerHide" class="wholesale__content_msg warning__msg warning__text">
          <span><img class="warning__icon wholesale__content_warning_image" :src="$imgPath.exclamationTriangle" alt=""/></span>
          <span class="text">
            {{$t('wholesale-section.promo-ticker')}}
            <span v-if="getIsWholesaleConfigEnabled && getCategoryConfig">
              {{$t('wholesale-section.ticker-config-msg')}}
              <span class="wholesale__link" @click="toggleConfigPopup()">{{$t('wholesale-section.check-recommend')}}</span>
            </span>
          </span>
        </div>
        <div v-if="!isWholesalePromoActive && !isInfoTickerHide" class="wholesale__content_msg info__msg">
          <span><img :src="$imgPath.infoIcon" alt=""/></span>
          <span class="text">
            {{$t('wholesale-section.ticker-msg')}}
            <span v-if="getIsWholesaleConfigEnabled && getCategoryConfig">
              {{$t('wholesale-section.ticker-config-msg')}}
              <span class="wholesale__link" @click="toggleConfigPopup()">{{$t('wholesale-section.check-recommend')}}</span>
            </span>
          </span>
        </div>
      </div>
      <div class="wholesale__content_wrapper">
        <div class="wholesale__content_table" :key="updateWholesalePrice">
          <div v-for="(wholesaleRow, index) in validator" :key="index" class="table__containers">
            <div>
              <BliTooltip position="bottom-right">
                <template #label>
                  <BliField 
                    v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA',
                      READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                    prominence="secondary" size="small"
                    :disabled="disabledStatus || checkAccessiblityBasedOnPageName"
                    :clearable="false" :error="!!wholesaleRow.error.quantity" :help-text-status="wholesaleRow.error.quantity ? 'error' : ''"
                    class="table__containers_quantity">
                    <template #item-leading>
                      ≥
                    </template>
                    <BliTextField
                      type="number"
                      v-model="wholesaleRow['quantity']"
                      min="0"
                      onkeypress="return event.charCode >= 48 && event.charCode <= 57"
                      @focus="focusInput = `quantity${index}`"
                      @blur="focusInput = ''"
                      @keyup="validateField(index)"/>
                    <template #help-text v-if="focusInput === `quantity${index}` && sectionError === 'wholesale-section.multiple-error' && wholesaleRow.error.quantity">
                      <div class="error__on_hover">
                        {{$t(wholesaleRow.error.quantity)}}
                      </div>
                    </template>
                  </BliField>
                </template>
                <template v-if="checkAccessiblityBasedOnPageName" #content>
                  {{$t('accessibility.wholesale_switch_tooltip')}}
                </template>
              </BliTooltip>
              <BliTooltip position="bottom-right">
                <template #label>
                  <BliField 
                    v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA',
                      READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                    prominence="secondary" size="small"
                    :disabled="disabledStatus || checkAccessiblityBasedOnPageName"
                    :clearable="false" :error="!!wholesaleRow.error.discount" :help-text-status="wholesaleRow.error.discount ? 'error' : ''" :alert="wholesaleRow['discount']>=60"
                    class="table__containers_discount">
                    <BliTextField
                      type="number"
                      v-model="wholesaleRow['discount']"
                      min="0"
                      onkeypress="return (event.charCode >= 48 && event.charCode <= 57) || event.charCode === 46"
                      @focus="focusInput = `discount${index}`"
                      @blur="focusInput = ''"
                      @keyup="calculateWholesalePrice(index);validateField(index)"/>
                    <template #help-text v-if="(getIsWholesaleConfigEnabled && minDiscount[index]) || (focusInput === `discount${index}` && sectionError === 'wholesale-section.multiple-error' && wholesaleRow.error.discount)">
                      {{getIsWholesaleConfigEnabled && minDiscount[index] ? `Min ${minDiscount[index]}%` : ''}}
                      <div v-if="focusInput === `discount${index}` && sectionError === 'wholesale-section.multiple-error' && wholesaleRow.error.discount" class="error__on_hover">
                        {{$t(wholesaleRow.error.discount)}}
                      </div>
                    </template>
                  </BliField>
                </template>
                <template v-if="checkAccessiblityBasedOnPageName" #content>
                  {{$t('accessibility.wholesale_switch_tooltip')}}
                </template>
              </BliTooltip>
              <BliTooltip position="bottom-right">
                <template #label>
                  <BliField
                    v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA',
                      READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                    prominence="secondary"
                    size="small"
                    :disabled="disabledStatus || checkAccessiblityBasedOnPageName"
                    :clearable="false"
                    :error="!!wholesaleRow.error.price"
                    :help-text-status="wholesaleRow.error.price ? 'error' : ''"
                    class="table__containers_price">
                    <BliTextField
                      v-model="wholesaleRow['price']"
                      min="0"
                      maxlength="10"
                      onkeypress="return event.charCode >= 48 && event.charCode <= 57"
                      @focus="focusInput = `price${index}`"
                      @blur="focusInput = ''"
                      @keyup="calculateWholesaleDiscount(index);validateField(index)"/>
                    <template #help-text v-if="focusInput === `price${index}` && sectionError === 'wholesale-section.multiple-error' && wholesaleRow.error.price">
                      <div class="error__on_hover">
                        {{$t(wholesaleRow.error.price)}}{{getMinimumPrice}}
                      </div>
                    </template>
                  </BliField>
                </template>
                <template v-if="checkAccessiblityBasedOnPageName" #content>
                  {{$t('accessibility.wholesale_switch_tooltip')}}
                </template>
              </BliTooltip>
            </div>
            <div class="table__containers_action">
              <div v-if="!(pageName === 'edit' && validator.length === 1)" @click="removeTableRow(index)">
                <BliIconSiDelete fill="#797F85" width="18" height="18"/>
              </div>
              <div v-if="index === validator.length-1"
                :class="{'disable__btn': disableAddQuantity || disabledStatus}"
                @click="addTableRow()">
                <BliIconSiCirclePlus :fill="disableAddQuantity || disabledStatus ? '#BDBDBD' : '#006DEA'"
                  width="18" height="18"/>
              </div>
            </div>
          </div>
        </div>
        <div v-if="sectionError" class="error__section error__style">
          {{$t(sectionError)}}{{sectionError === 'wholesale-section.min-price-error' ? getMinimumPrice : ''}}
        </div>
      </div>
    </div>
    <category-config-popup v-if="isOpenConfigPopup"
      @toggle-config-popup="toggleConfigPopup"/>
  </div>
</template>

<script>
import shared from './js/wholesale-section'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss" scoped>
@import "@/assets/css/sass/components/_wholesaleSection.scss";
.blu-page {
  .wholesale__section {
    @include font-normal(-2, 100);
    .wholesale_quty {
      display: flex;
      justify-content: flex-start;
      &_input {
        &.blu-field.has-leading-unit input{
          padding-left: 40px;
        }
      }
    }
    &_header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background-color: $silver-one;
      border-radius: 8px 8px 0 0;
      cursor: pointer;
      .header__btn {
        width: 900px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-left: 12px;
        .img__style {
          width: 24px;
          height: 24px;
        }
        &_heading {
          @include font-normal(-4, 100);
          color: $black-11;
          padding: 10px 0;
          display: flex;
          column-gap: 24px;
          &_quantity {
            display: flex;
            align-items: center;
            width: 152px;
            img {
              height: 7px;
            }
          }
          &_discount {
            width: 103px;
          }
          &_price {
            width: 128px;
          }
        }
      }
    }
    &_header_close {
      border-radius: 8px;
    }
    &_box {
      justify-content: center;
      min-height: 142px;
    }
    &_body {
      display: flex;
      flex-direction: row;
      .add__wholesale_price {
        &_heading {
          @include font-semibold(-2, 100);
          text-align: center;
          line-height: 1.43;
        }
        &_msg {
          @include font-normal(-4, 100);
          color: $black-11;
        }
        &_btn {
          width: 150px;
          padding: 8px;
          margin: 20px 0 0 28px;
          border: 1px solid $silver-twelve;
        }
        .blu-btn.b-info {
          margin-left: unset;
        }
      }
      .wholesale__empty_box {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        row-gap: 5px;
      }
      .wholesale__content {
        &_msg {
          width: 348px;
          margin: 6px 10px;
          height: fit-content;
          img {
            width: 20px;
            height: 18px;
            margin: 10px 5px;
          }
          .text {
            padding: 10px 10px 16px 5px;
          }
        }
        &_table {
          color: $black-11;
          background: $light-silver-background;
          border-bottom-left-radius: 8px;
          border-bottom-right-radius: 8px;
          .table__containers {
            position: relative;
            display: flex;
            padding: 12px;
            justify-content: space-between;
            border-top: 1px solid $light-border-grey;
            .error__on_hover {
              position: absolute;
              background-color: $toaster-error-background;
              border-radius: 8px;
              color: $pinkish-red;
              padding: 10px;
              z-index: 1;
            }
            >div:first-of-type {
              display: flex;
              align-items: start;
              column-gap: 24px;
            }
            &_quantity {
              width: 152px;
            }
            &_discount {
              width: 103px;
            }
            &_price {
              width: 128px;
            }
            &_action {
              display: flex;
              column-gap: 8px;
              >div {
                align-items: center;
                display: flex;
              }
            }
          }
        }
        &_wrapper {
          width: 100%;
          .error__section {
            border-radius: 8px;
            margin: 6px;

          }
          .ticker__warning_msg {
            margin: 12px;
          }
        }
        &_toggle {
          display: flex;
          align-items: center;
          margin: 8px 10px 10px;
          column-gap: 7px;
          img {
            cursor: pointer;
          }
          .title__promo {
            filter: brightness(126%);
            pointer-events: none;
          }
          .title__edit {
            @include font-normal(2, 100);
            color: $breadcrumb-color;
            margin-left: 8px;
          }
        }
        &_warning_image {
          vertical-align: middle;
          position: unset;
        }
      }
      .disable__btn {
        pointer-events: none;
        cursor: not-allowed;
      }
      .warning__text {
        display: flex;
        padding: 0;
      }
      &_disabled {
        opacity: 0.6;
        pointer-events: none;
      }
    }
  }
}
</style>
