<template>
  <div id="mweb-calculator" class="mweb__calculator">
    <BliModal type="fullpage new" placement="mobile-bottom desktop-center" :bli-active.sync="visibleModal">
      <BliModalContainer>
        <div class="mweb__calculator_header">
          <BliHeader has-back-button :left-menu="['back']" title="Calculator">
            <div slot="back" @click="$emit('close')">
              <BliIconArrowLeft />
            </div>
          </BliHeader>
        </div>
        <div class="mweb__calculator_wpr">
          <div class="top__info_section">
            <BliTicker type="info" has-icon>
              <div class="ticker__content">
                {{ $t("calculator-pricing.top-info") }}
              </div>
            </BliTicker>
          </div>
          <div class="basic__price_section">
            <BliField leading-unit>
              <BliInput
                v-model="normalPrice"
                v-digits-only
                type="text"
                @keyup="calculateMarginPrice"
              />
              <label>{{ $t("calculator-pricing.basic-product-price") }}</label>
              <span slot="leading-unit">Rp</span>
            </BliField>
          </div>
          <div class="profit__margin_and_discount_section">
            <div class="profit__margin_and_discount_section_left">
              <BliField leading-unit type="text">
                <BliInput
                  v-model="marginPrice"
                  v-digits-only
                  type="text"
                  @keyup="calculateMarginPercentage"
                />
                <label>{{ $t("calculator-pricing.profit-margin") }}</label>
                <span slot="leading-unit">Rp</span>
              </BliField>
            </div>
            <div class="profit__margin_and_discount_section_right">
              <BliField trailing-unit>
                <BliInput
                  v-model="marginPercentage"
                  v-digits-only
                  type="number"
                  @keyup="calculateMarginPrice"
                />
                <span slot="trailing-unit">%</span>
              </BliField>
            </div>
          </div>
          <div class="transaction__fee_section">
            <BliField>
              <BliInput
                v-if="getPriceMarginDetail"
                v-model="getPriceMarginDetail.transactionFee"
                disabled
                readonly="readonly"
                type="number"
              />
              <label>{{ $t("calculator-pricing.transaction-fees") }}</label>
            </BliField>
          </div>
          <div class="blibli__commission_and_discount_section">
            <div class="blibli__commission_and_discount_section_left">
              <BliField leading-unit>
                <BliInput
                  v-model="blibliCommissionAmount"
                  disabled
                  readonly="readonly"
                  type="number"
                />
                <label>{{ $t("calculator-pricing.blibli-commission") }}</label>
                <span slot="leading-unit">Rp</span>
                <span slot="field-msg">
                  Minimum margin:Rp{{ getPriceMarginDetail.minimumValue }}</span>
              </BliField>
            </div>
            <div class="blibli__commission_and_discount_section_right">
              <BliField trailing-unit>
                <BliInput
                  v-if="getPriceMarginDetail"
                  v-model="blibliCommissionPercentage"
                  disabled
                  type="number"
                />
                <span slot="trailing-unit">%</span>
              </BliField>
            </div>
          </div>
          <div class="selling__price_and_copy_section">
            <div class="selling__price_and_copy_section_left">
              <BliField leading-unit>
                <BliInput
                  id="sellingPrice"
                  v-model="sellingPrice"
                  disabled
                  readonly="readonly"
                />
                <label>{{ $t("calculator-pricing.your-selling-price") }}</label>
                <span slot="leading-unit">Rp</span>
              </BliField>
            </div>
            <div class="selling__price_and_copy_section_right">
              <div
                class="selling__price_and_copy_section_right_content"
                @click="showToaster();copyToClipBoard();">
                {{ $t("calculator-pricing.copy") }}
              </div>
            </div>
          </div>
          <div class="bottom__info_section">
            *{{ $t("calculator-pricing.lower-info") }}
          </div>
        </div>
        <div class="mweb__calculator_footer">
          <div class="mweb__calculator_footer_apply_btn">
            <BliButton
              :disabled="!sellingPrice"
              color="info"
              block
              @click="copyToAll"
            >
              {{ $t("calculator-pricing.copy-to-all-variant") }}
            </BliButton>
          </div>
        </div>
      </BliModalContainer>
    </BliModal>
  </div>
</template>

<style type="text/css" lang="scss" scoped>
.mweb__calculator {
  z-index: 101;
  position: relative;
  &_wpr {
    overflow: scroll;
    height: calc(100vh - 121px);
    padding: 16px;
    display: flex;
    flex-direction: column;
    .basic__price_section {
      margin:25px 0px 26px 0px;
    }
    .profit__margin_and_discount_section {
      display: flex;
      flex-direction: row;
      margin-bottom: 34px;
      &_left {
        width: 64%;
      }
      &_right {
        width: 36%;
        margin-left: 7px;
      }
    }
    .transaction__fee_section {
      margin-bottom: 26px;
    }
    .blibli__commission_and_discount_section {
      display: flex;
      flex-direction: row;
      margin-bottom: 26px;
      &_left {
        width: 64%;
      }
      &_right {
        width: 36%;
        margin-left: 7px;
      }
    }

    .selling__price_and_copy_section {
      display: flex;
      flex-direction: row;
      margin-bottom: 29px;
      &_left {
        width: 100%;
      }
      &_right {
        display: flex;
        justify-content: center;
        &_content {
          @include font-semibold(0, 100);
          color: $cerulean-two;
          margin:9px 0px 0px 19px;
        }
      }
    }
    .bottom__info_section {
      @include font-normal(-4, 100);
      color: $breadcrumb-color;
      margin-bottom: 16px;
    }
  }
  &_footer {
    background-color: $white;
    position: fixed;
    width: 100%;
    box-shadow: 9px 0px 16px -4px $black-12;
    bottom: 0;
    &_apply_btn {
      padding: 16px 16px 19px;
    }
  }
}
</style>

<script>
import shared from '../../common/js/calculator.js'
export default Object.assign({}, shared)
</script>
