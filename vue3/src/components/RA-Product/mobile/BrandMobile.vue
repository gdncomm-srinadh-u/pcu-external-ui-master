<template>
  <div id="brand-mobile">
    <request-brand-mobile v-if="showBrandPopUp"
      @close-request-brand-mobile="closeRequestBrandMobile" @requestBrandSuccess="requestBrandSuccess"/>
    <BliModal :bli-active.sync="visibleModal" placement="mobile-bottom" class="brand__mobile">
      <BliModalContainer class="brand__mobile_wpr bottom__padding">
        <BliModalClose @close="closeBrandList()" />
        <BliField trailing-icon>
          <BliInput :disabled="pageName==='edit'"
            v-model="validator.value"
            :placeholder="$t('ra_product.brand_placeholder')"
            @keypress="notAllowedKeys($event)"
            @input.native="callOnDebounce($event); brandValidation()"
            @keyup.enter="brandCallFlag = true; onEnter($event)"/>
          <BliIconSearch slot="trailing-icon"/>
          </BliField>
        <div v-if="showBrandSuggestions">
          <BliList class="brand__mobile_wpr_list" scrollable>
            <BliListItem
              v-for="(brandData, index) in brandSuggestions"
              :key="index"
              :class='{"disable__list_item": brandData.protectedBrand && brandData.isValidBrand === false}'
              @selectItem="selectBrand(brandData)">
              <div class="brand__mobile_wpr_list_item" :class='{"brand__mobile_wpr_list_item_disabled": brandData.protectedBrand && !brandData.isValidBrand}'>
                <div v-if="brandData.value" class="brand__mobile_wpr_list_item_name">
                  <span class="highlight">
                    {{brandData.value.slice(0, validator.value.length)}}
                  </span>
                  {{brandData.value.slice(validator.value.length)}}
                </div>
                <div v-if="brandData.brandApprovalStatus === 'DRAFT'">
                  <BliLabelWarning secondary>{{$t('add-new-product.in-review')}}</BliLabelWarning>
                </div>
              </div>
              <div v-if="brandData.protectedBrand && brandData.isValidBrand === false" class="error__msg">
                {{$t('ra_product.brand-error-message')}}
              </div>
            </BliListItem>
            <div v-if="!totalItems" class="request__brand_wpr">
              <span v-if="validator.value.length && !showAddBrandbtnFlag" @click="showBrandComponent">
                <BliButton color="info" class="request__brand_wpr_btn"> {{$t('add-new-product.create-new-brand')}} </BliButton>
              </span>
            </div>
          </BliList>
        </div>
      </BliModalContainer>
    </BliModal>
  </div>
</template>

<script>
import shared from '../js/brand'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss">
  .brand__mobile {
    &_wpr {
      box-shadow: 0px 1px 6px $black-12;
      border-radius: 8px 8px 0px 0px;
      padding: 24px 16px 0px 16px;
      &_list {
        max-height: 286px;
        &_item {
          display: flex;
          justify-content: space-between;
          column-gap: 5px;
          &_name {
            word-break: break-all;
          }
          &_disabled {
            opacity: 0.3;
            pointer-events: none;
          }
        }
        .request__brand_wpr {
          background-color: $silver-one;
          padding: 8px 16px;
          border-radius: 4px;
          &_btn {
            width: 100%;
          }
        }
      }
    }
    .disable__list_item {
      pointer-events: none;
    }
    .blu-list__item-box {
      width: 100%;
      label {
        width: 100%;
      }
    }
    .blu-modal__container.brand__mobile_wpr.bottom__padding {
      padding-bottom: 16px;
    }
    .highlight {
      @include font-semibold(-2, 100);
      color: $cerulean;
    }
    .error__msg {
      @include font-normal(-2, 100);
      color: $red-1;
    }
  }
</style>
