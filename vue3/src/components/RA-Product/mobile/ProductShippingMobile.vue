<template>
  <div id="product-shipping-mobile" class="product__shipping">
    <DlsDialogBox v-if="isDlsDialogBoxOpen" :dialogData="dialogData" @closeDialogBox="closeDialogBox"/>
    <BliModal :bli-active.sync="visibleModal" placement="mobile-left desktop-left" type="fullpage new">
      <BliModalContainer>
        <BliHeader has-back-button :left-menu="['back']" :title="$t('ra_product.shipping')">
          <div @click="goToPreviousPage()" slot="back">
            <BliIconArrowLeft />
          </div>
        </BliHeader>
        <div class="product__shipping_content" >
          <div  v-if="shippingType.value !== 3">
            <span class="headings">{{$t('add-new-product.package-dimension')}}<sup class="asterisk">*</sup></span>
            <div id="shippingSection" class="dimension">
              <div v-for="(validator, index) in validationObj" :key="index" class="dimension__section">
                <BliField v-if="validator.name !== 'shippingWeight'" trailing-unit trailing-icon class="dimension_input"
                  :type="(!validator.isValid && validator.name !== 'shippingWeight' ? 'danger' : '')">
                  <Component v-if="isNeedRevision('packageDimension')" slot="trailing-icon"
                    :is="isRevised('packageDimension') ? 'BliIconSuccess' : 'BliIconWarning'"
                    :fill="isRevised('packageDimension') ? '#9FCE62' : '#F7931E'"/>
                  <BliInput v-model="validator.value" type="number"
                    :class="{'dimension_input_need_revision': isNeedRevision('packageDimension') && !isRevised('packageDimension')}"
                    @keypress="checkAllowedKeys($event)"
                    @input="validateDimensions(validator.name)"/>
                  <span slot="trailing-unit">{{ validator.name === 'weight' ? 'gr' : 'cm'}}</span>
                  <label class="label">
                    {{$t(`product-detail.${validator.name}`)}}
                  </label>
                  <span v-if="!validator.isValid && validator.name !== 'shippingWeight'" slot="field-msg">
                    {{$t('error-messages.must-be-filled')}}
                  </span>
                </BliField>
              </div>
            </div>
            <div class="shipping__weight">
              <span>
                {{$t('product-detail.shippingWeight')}}
              </span>
              <span>
                {{validationObj.shippingWeight.value ? validationObj.shippingWeight.value : 0}}  Kg
              </span>
            </div>
            <div class="sub__section_end"></div>
          </div>
          <span class="headings">{{$t('add-new-product.shipping-type')}}<sup class="asterisk">*</sup></span>
          <div class="shipping_type">
            <BliCard rounded fluid v-for="index in 3"
              class="shipping_type_card"
              :key="`shippingType-${index}`"
              :class="{'shipping_type_card_selected': shippingType.value === index}">
              <BliRadio v-model="shippingType.value" :value="index">
                <div class="shipping_type_title">{{$t(`product-detail.shipping-data-${index}-title`)}}</div>
                <div class="shipping_type_text">{{$t(`product-detail.shipping-data-${index}-value`)}}</div>
              </BliRadio>
            </BliCard>
          </div>
          <div class="sub__section_end"></div>
          <div v-if="showLogistics()">
            <span class="headings">{{$t('add-existing-product.product-data.logisticProduct_name')}}</span>
            <div class="logistics">
              <div class="logistics__text">{{$t('add-new-product.sub-heading-logistics')}}
                <a :href="shippingRulesURL" aria-label="Shipping rules Url" target="_blank" rel="noopener noreferrer">{{$t('add-new-product.view-shipping-rules')}}</a>.
              </div>
              <div class="logistics__list">
                <BliCheckbox
                  v-for="(logistic, index) in logistics"
                  class="logistics__list_item"
                  v-model="logistic.selected"
                  :key="index"
                  :disabled="checkLatLong(logistic.requiredLongLat)"
                  @input="updateLogistics()">{{logistic.logisticProductName}}</BliCheckbox>
              </div>
            </div>
            <div class="sub__section_end"></div>
          </div>
          <div class="preorder__toggle">
            <span class="headings">{{$t('add-new-product.preorder')}}</span>
            <BliSwitch v-model="preOrderData.isPreOrder"
              :disabled="freeSampleFlag"
              @input="resetPreOrderData()">
            </BliSwitch>
          </div>
          <div class="preorder__text">
            <div class="text">
              {{preOrderData.isPreOrder ? $t('add-new-product.pre-order-info-on') : $t('add-new-product.pre-order-info-off')}}
              <span class="preorder__info_learnmore">
                <a :href="preOrderTutorial" target="_blank" aria-label="Pre-order tutorial" rel="noopener noreferrer">{{$t('ra_product.preOrderMoreInfo')}}</a>
              </span>
            </div>
          </div>
          <pre-order
            v-if="preOrderData.isPreOrder"
            :preOrderData="preOrderData"
            :activeFlow="activeFlow"
            @updatedPreOrderData="updatePreOrderValidationObj"/>
        </div>
        <div class="product__shipping_footer">
          <div class="product__shipping_footer_save">
            <BliButton color="info" block @click="saveProductShipping()">
              {{$t("ra_product.save_btn")}}
            </BliButton>
          </div>
        </div>
      </BliModalContainer>
    </BliModal>
  </div>
</template>
<script>
import shared from '../js/shipping-section'
export default Object.assign({}, shared)
</script>
<style lang="scss" scoped>
.product__shipping {
  &_content {
    width: 100%;
    height: calc(100% - 100px);
    overflow-y: scroll;
    padding: 16px;
    .headings {
      @include font-semibold(0, 100);
    }
    .sub__section_end {
      margin-top: 16px;
      margin-bottom: 10px;
      border-bottom: 1px solid $light-border-grey;
    }
    .dimension {
      display: flex;
      flex-wrap: wrap;
      column-gap: 16px;
      &__section {
        width: calc(50% - 8px);
      }
      &_input {
        width: 100%;
        margin-top: 30px;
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
    .shipping__weight {
      display: flex;
      justify-content: space-between;
      @include font-normal(-2, 100);
      color: $breadcrumb-color;
      margin-top: 20px;
      span {
        width: calc(50% - 8px);
      }
    }
    .shipping_type {
      &_card {
        padding: 8px 16px;
        margin-top: 16px;
        border: 1px solid $light-border-grey;
        &_disabled {
          pointer-events: none;
          background-color: $silver-one;
          .shipping_type_title,  .shipping_type_text{
            color: $gray-faded;
          }
        }
        &_selected {
          border: 1px solid $cerulean-two;
        }
      }
      &_title {
        @include font-semibold(-2, 100);
        margin-top: -2px;
        color: $breadcrumb-color;
      }
      &_text {
        @include font-normal(-4, 100);
        color: $breadcrumb-color;
      }
    }
    .logistics {
      &__text {
        @include font-normal(-2, 100);
        color: $breadcrumb-color;
      }
      &__list {
        margin-top: 18px;
        display: flex;
        flex-direction: column;
        &_item {
          margin: 0 20px 20px 0;
        }
      }
    }
    .preorder__toggle {
      display: flex;
      justify-content: space-between;
    }
    .preorder__text {
      background-color: $silver-one;
      padding: 8px;
      border-radius: 8px;
      margin: 16px 0px;
      .text {
        @include font-normal(-2, 100);
        color: $breadcrumb-color;
      }
    }
    .asterisk {
      margin-left: 2px;
      font-size: 1em;
      color: $red;
    }
  }
  &_footer {
    width: 100%;
    background-color: $white;
    box-shadow: 0px 0px 16px -4px $gray-border;
    bottom: 0;
    position: fixed;
    z-index: 10;
    &_save {
      padding: 16px;
      .blu-btn.b-info {
        margin: unset;
      }
    }
  }
}
</style>
