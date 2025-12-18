<template>
  <div :id="`wholesale-section-${index}`" class="wholesale__mobile">
    <category-config-popup v-if="isOpenConfigPopup"
      @toggle-config-popup="toggleConfigPopup"/>
    <BliModal :bli-active.sync="visibleModal" type="fullpage new"
      placement="mobile-left desktop-left">
      <BliModalContainer class="wholesale__mobile_container">
        <BliHeader has-back-button :left-menu="['back']" :title="variantName">
          <div @click="goToPreviousPage" slot="back">
            <BliIconArrowLeft fill="rgba(0, 0, 0, 0.38)"/>
          </div>
        </BliHeader>
        <div v-if="validator.length" class="wholesale__mobile_body">
          <div class="wholesale__price_status">
            <div>
              <div class="field__label">{{$t('product-detail.wholesale-price')}}</div>
              <BliTooltip type="bottom-left">
                <BliTooltipLabel>
                  <BliIconInformation fill="rgba(0, 0, 0, 0.38)" />
                </BliTooltipLabel>
                <BliTooltipContent>
                  {{$t('ra_product.wholesale_tooltip')}}
                </BliTooltipContent>
              </BliTooltip>
            </div>
            <div>
              <BliSwitch v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA',
                  READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_VIEW-ONLY' }"
                v-model="wholesalePriceActivated" :disabled="freeSampleValue"/>
            </div>
          </div>

          <div class="wholesale_ticker">
            <BliTicker type="info" has-icon>
              <div v-if="freeSampleValue">
                {{$t('wholesale-section.status-tooltip')}}
              </div>
              <div v-else class="ticker__content">
                {{$t('wholesale-section.ticker-msg')}}
                <span v-if="getIsWholesaleConfigEnabled && getCategoryConfig">
                  {{$t('wholesale-section.ticker-config-msg')}}
                  <span class="wholesale__link" @click="toggleConfigPopup()">
                    {{$t('wholesale-section.check-recommend')}}
                  </span>
                </span>
              </div>
            </BliTicker>
          </div>

          <div v-for="(wholesaleRow, index) in validator" :key="index" class="wholesale__tier">
            <div class="wholesale__tier_heading">
              <span class="field__label">{{`${$t('wholesale-section.mweb-tier')} ${index+1}`}}</span>
              <div :class="{'disable__btn': validator.length === 1}" @click="removeTableRow(index)">
                <BliIconDelete fill="rgba(0, 0, 0, 0.38)" />
              </div>
            </div>
            <div class="wholesale__tier_body">
              <div :class="{'error__border': wholesaleRow.error.quantity}">
                <BliField leading-unit>
                  <BliInput
                    type="number"
                    v-model="wholesaleRow['quantity']"
                    min="0"
                    onkeypress="return event.charCode >= 48 && event.charCode <= 57"
                    @focus="focusInput = `quantity${index}`"
                    @blur="focusInput = ''"
                    @input="validateField(index)"/>
                  <span slot="leading-unit">≥</span>
                  <label>{{$t('wholesale-section.quantity-col')}}</label>
                  <span v-if="focusInput === `quantity${index}` && sectionError === 'wholesale-section.multiple-error' && wholesaleRow.error.quantity"
                    slot="field-msg"
                    class="error__style error__tooltip error__tooltip_quantity">
                    {{$t(wholesaleRow.error.quantity)}}
                  </span>
                </BliField>
              </div>
              <div :class="{'error__border': wholesaleRow.error.discount, 'more__than_60': wholesaleRow['discount']>=60 }">
                <BliField trailing-unit>
                  <BliInput
                    type="number"
                    v-model="wholesaleRow['discount']"
                    min="0"
                    onkeypress="return (event.charCode >= 48 && event.charCode <= 57) || event.charCode === 46"
                    @focus="focusInput = `discount${index}`"
                    @blur="focusInput = ''"
                    @input="calculateWholesalePrice(index);validateField(index)"/>
                  <span slot="trailing-unit">%</span>
                  <label>{{$t('wholesale-section.discount-col')}}</label>
                  <span v-if="getIsWholesaleConfigEnabled && minDiscount[index]" slot="field-msg">
                    Min {{minDiscount[index]}}%
                  </span>
                  <span v-if="focusInput === `discount${index}` && sectionError === 'wholesale-section.multiple-error' && wholesaleRow.error.discount"
                    slot="field-msg"
                    class="error__style error__tooltip">
                    {{$t(wholesaleRow.error.discount)}}
                  </span>
                </BliField>
              </div>
              <div :class="{'error__border': wholesaleRow.error.price}">
                <BliField hide-counter leading-unit>
                  <BliInput
                    v-model="wholesaleRow['price']"
                    min="0"
                    maxlength="10"
                    onkeypress="return event.charCode >= 48 && event.charCode <= 57"
                    @focus="focusInput = `price${index}`"
                    @blur="focusInput = ''"
                    @input.native="calculateWholesaleDiscount(index);validateField(index)"/>
                  <span slot="leading-unit">Rp</span>
                  <label>{{$t('wholesale-section.price-per-piece')}}</label>
                  <span v-if="focusInput === `price${index}` && sectionError === 'wholesale-section.multiple-error' && wholesaleRow.error.price"
                    slot="field-msg"
                    class="error__style error__tooltip">
                    {{$t(wholesaleRow.error.price)}}{{getMinimumPrice}}
                  </span>
                </BliField>
              </div>
            </div>
          </div>
          <div v-if="validator.length <= 5" class="add__quantity">
            <BliButton outline has-left-icon color="info" :disabled="disableAddQuantity" @click="addTableRow">
              <BliIconAdd /> {{$t('wholesale-section.add-quantity')}}
            </BliButton>
          </div>
          <div class="error__section">
            <span class="error__style" v-if="sectionError">
              {{$t(sectionError)}}{{sectionError === 'wholesale-section.min-price-error' ? getMinimumPrice : ''}}
            </span>
          </div>
        </div>
        <div class="save__btn">
          <BliButton color="info" @click="$emit('close-wholesale-section')"> {{$t('add-new-product.save')}} </BliButton>
        </div>
      </BliModalContainer>
    </BliModal>
  </div>
</template>

<script>
import shared from '../../flow1/js/wholesale-section'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss" scoped>
@import "@/assets/css/sass/components/_wholesaleSection.scss";
.blu-page {
  .wholesale__mobile {
    @include font-normal(-2, 100);
    &_container {
      z-index: 999;
      background-color: $silver-one;
      .save__btn {
        padding: 16px;
        width: 100%;
        background: $white;
        box-shadow: 0px 1px 6px $black-12;
        button {
          width: 100%;
        }
      }
    }
    &_body {
      height: calc(100vh - 120px);
      overflow: scroll;
      .field__label {
        @include font-semibold(-2, 100);
      }
      .wholesale__price_status {
        display: flex;
        justify-content: space-between;
        padding: 16px;
        margin: 16px;
        background: $white;
        box-shadow: 0px 1px 6px $black-12;
        border-radius: 8px;
        > div {
          display: flex;
          column-gap: 10px;
        }
      }
      .wholesale_ticker {
        margin: 16px;
      }
      .wholesale__tier {
        display: flex;
        flex-direction: column;
        row-gap: 13px;
        background: $white;
        margin: 16px;
        border-radius: 8px;
        box-shadow: 0px 1px 6px $black-12;
        &_heading {
          display: flex;
          justify-content: space-between;
          border-bottom: 1px solid $light-border-grey;
          padding: 16px;
        }
        &_body {
          display: flex;
          flex-direction: column;
          row-gap: 26px;
          padding: 16px;
        }
      }
      .more__than_60 {
        position: relative;
        input {
          border: 1px solid $turmeric-yellow;
        }
      }
      .error__border {
        position: relative;
        input {
          border: 1px solid $red;
        }
      }
      .error__tooltip {
        border-radius: 8px;
      }
      .warning__text {
        display: flex;
        padding: 0;
      }
      .disable__btn {
        pointer-events: none;
        cursor: not-allowed;
        opacity: .7;
      }
      .add__quantity {
        display: flex;
        justify-content: end;
        margin: 0 16px 16px 0;
        button {
          background-color: $white;
        }
      }
      .error__section {
        .error__style {
          padding: 10px;
        }
      }
    }
  }
}
</style>
