<template>
  <BliModal :active="visibleModal" size="large">
    <BliModalHeader @close="$emit('close')">
      <template #title>
        {{$t('calculator-pricing.calculator')}}
      </template>
    </BliModalHeader>
    <BliModalBody>
      <div class="calculator__modal_body">
          <div class="top__info">
            <BliBanner full-width>
              <div>{{$t('calculator-pricing.top-info')}}</div>
            </BliBanner>
          </div>
          <div class="calculator__body_rows">
            <div class="calculator__heading">
              <label class="input__label">{{$t('calculator-pricing.basic-product-price')}}</label>
            </div>
            <div id="normalprice" class="calculator__heading">
              <BliField prominence="secondary" size="small" :clearable="false">
                <BliTextField
                  required
                  v-digits-only
                  v-model="normalPrice"
                  type="text"
                  max-length="10"
                  min="0"
                  @input="callOnDebounce($event)"/>
              </BliField>
            </div>
          </div>
          <div class="calculator__body_rows">
            <div class="calculator__heading">
              <label class="input__label">{{$t('calculator-pricing.blibli-commission')}}</label>
            </div>
            <div class="calculator__heading">
              <div class="calculator__heading_commission">
                <BliField prominence="secondary" size="small" :disabled="true">
                  <BliTextField
                    :value="calculateBlibliCommissionAmount()"
                    type="number"
                    readonly="readonly"/>
                </BliField>
              </div>
              <div class="calculator__heading_percent">
                <BliField prominence="secondary" size="small" unit-trailing :disabled="true">
                  <BliTextField
                    v-if="getPriceMarginDetail"
                    type="number"
                    readonly="readonly"
                    :value="getPriceMarginDetail.commissionPercentage"/>
                    <template #unit-trailing>%</template>
                </BliField>
              </div>
            </div>
          </div>
          <div class="calculator__body_rows">
            <div class="calculator__heading">
              <label class="input__label"></label>
            </div>
            <div class="calculator__heading">
              <div class="minimum__value">
                <span>
                  {{`${$t('calculator-pricing.min_commission')}: ${getPriceMarginDetail.minimumValue}`}}
                </span>
                <span v-if="getPriceMarginDetail.maximumValue">
                  {{`${$t('calculator-pricing.max_commission')}: ${getPriceMarginDetail.maximumValue}`}}
                </span>
              </div>
            </div>
          </div>
          <div class="calculator__body_rows">
            <div class="calculator__heading">
              <label class="input__label">{{$t('calculator-pricing.transaction-fees')}}</label>
            </div>
            <div class="calculator__heading">
              <BliField prominence="secondary" size="small" :disabled="true">
                <BliTextField
                  v-if="getPriceMarginDetail"
                  type="number"
                  readonly="readonly"
                  :value="getPriceMarginDetail.transactionFee || 0"/>
              </BliField>
            </div>
          </div>
          <div class="calculator__body_rows">
            <div class="calculator__heading">
              <label class="input__label"></label>
            </div>
            <div class="calculator__heading">
              <div class="transaction__helper">
                {{$t('calculator-pricing.transaction_fee_helper')}}
              </div>
            </div>
          </div>
          <div class="calculator__body_rows">
            <div class="calculator__heading">
              <label class="input__label">{{$t('calculator-pricing.your-selling-price')}}</label>
            </div>
            <div class="calculator__heading">
              <BliField prominence="secondary" size="small" :clearable="false">
                <BliTextField
                  v-model="sellingPrice"
                  v-digits-only
                  type="text"
                  max-length="10"
                  min="0"
                  id="sellingPrice"
                  @input="callOnDebounce($event)"/>
              </BliField>
            </div>
          </div>
          <hr class="calculator__body_line">
          <div class="calculator__body_rows selling__price">
            <div class="calculator__heading">
              <label class="input__label">{{$t('calculator-pricing.profit-margin')}}</label>
            </div>
            <div class="calculator__heading">
              <div class="calculator__heading_commission">
                <BliField prominence="secondary" size="small">
                  <BliTextField
                    v-digits-only
                    type="text"
                    max-length="10"
                    min="0"
                    :value="getPriceMarginDetail.profitMargin"
                    readonly="readonly"/>
                </BliField>
              </div>
              <div class="calculator__heading_percent">
                <BliField prominence="secondary" size="small" unit-trailing>
                  <BliTextField
                    :value="getPriceMarginDetail.profitMarginPercentage"
                    v-digits-only
                    type="number"
                    max-length="10"
                    min="0"
                    readonly="readonly"/>
                    <template #unit-trailing>%</template>
                </BliField>
              </div>
            </div>
          </div>
          <div>
            <BliBanner status="general" full-width>
              {{$t('calculator-pricing.lower-info')}}
              <a :href="marginTabUrl" aria-label="margin url" target="_blank" rel="noopener noreferrer">{{$t('calculator-pricing.more_info')}}</a>
            </BliBanner>
          </div>
        </div>
    </BliModalBody>
    <BliModalFooter>
      <div>
        <BliButton prominence="tertiary" size="small" width="75" @click="$emit('close')">{{$t('calculator-pricing.cancel')}}</BliButton>
        <BliButton prominence="secondary" size="small" width="195"
          :class="{'disabled': !sellingPrice}"
          @click="copyToClipBoard"
          >{{$t('calculator-pricing.copy-price')}}</BliButton>
        <BliButton
          size="small"
          v-if="isCopyToAllRequired"
          width="280"
          :class="{'disabled': !sellingPrice}"
          @click="copyToAll"
          >{{$t('calculator-pricing.copy-to-all-variant')}}</BliButton>
      </div>
    </BliModalFooter>
  </BliModal>
</template>

<style lang="scss" scoped>
@import "@/assets/css/sass/components/_modal.scss";
.calculator__modal {
  .margin__percentage {
    max-width: 89px;
  }
  .symbol {
    margin: 8px;
  }
  &_body {
    .top__info {
      margin-bottom: 12px;
    }
    .calculator__body_rows {
      display: flex;
      margin-bottom: 12px;
    }
    hr {
      border: 1px solid $light-border-grey;
    }
    .calculator__heading {
      min-width: 200px;
      display: flex;
      column-gap: 8px;
      &_commission {
        width: 250px;
      }
      &_percent {
        width: 100px;
      }
    }
    .input__label {
      width: 122px;
      height: 18px;
      @include font-normal(-2, 100);
      color: $breadcrumb-color;
    }
    .minimum__value, .transaction__helper {
      display: flex;
      flex-direction: column;
      @include font-normal(-4, 100);
      color: $brown-grey;
    }
  }
  .selling__price {
    border-top: 1px solid $light-border-grey;
    margin: 24px 0;
    padding-top: 17px;
  }
}
</style>
<script>
import shared from './js/calculator.js'
export default Object.assign({}, shared)
</script>
