<template>
  <div id="product-creation">
    <failed-upload-product-popup v-if="openFailedUploadProductPopup"
      :isOnListingPage="true"
      @closePopUp="closeFailedUploadProductPopUp"/>
    <BliTooltip position="bottom-left" :hover-content="true">
      <template #label>
        <BliButtonDropdown v-if="(showManageProduct || checkBundlingEligible) && checkAddProductAccess()" size="small"
          :disabled="isMaximumProductLimitReached || isSellerHavingPenalty"
          @mainClick="clickOnAddProduct" @submainClick="clickOnAddProduct" v-click-outside="'closeDropDOwn'">
          <template #label>
            {{$t('add-new-product.header-title')}}
          </template>
          <div class="add__product_list" v-if="openList">
          <BliLists>
            <BliList v-if="checkAddProductAccess()"
              @click="redirectToSingleProductCreation()">
              {{checkBundlingEligible ? $t('add-new-product.regular_product') : $t('add-new-product.header-title')}}
            </BliList>
            <BliList v-if="checkBundlingEligible"
              @click="redirectToBundleProductCreation()">
              {{$t('bundle_product.product_bundling')}}
                <BliBadge notification>
                  {{$t('add-new-product.new')}}
                </BliBadge>
            </BliList>
          </BliLists>
        </div>
        </BliButtonDropdown>
        <BliButton v-else-if="checkAddProductAccess()" size="small" class="add__product" :class="{'add__product_dropdown': showManageProduct}"
          :disabled="isMaximumProductLimitReached || isSellerHavingPenalty"
          @click="clickOnAddProduct" v-click-outside="'closeDropDOwn'">
          {{$t('add-new-product.header-title')}}
        </BliButton>
      </template>
      <template #content v-if="isMaximumProductLimitReached || isSellerHavingPenalty">
        <ProductLimitTooltip v-if="isMaximumProductLimitReached" />
        <div v-else>{{$t('seller_penalty.tooltip_text')}}</div>
      </template>
    </BliTooltip>
  </div>
</template>

<script src="./js/product-creation.js"></script>
<style lang="scss" scoped>
  .blu .blu-page button {
    background-color: $cerulean-two;
  }
  .add__product {
    min-width: 140px;
    @include font-semibold(-2, 100);
    color: $white;
    position: relative;
    padding: 7px 0;
    text-align: center;
    outline: none;
    cursor: pointer;
    display: flex;
    justify-content: center;
    &_list {
      overflow-y: auto;
      width: 160px;
      width: max-content;
      background: $white;
      position: absolute;
      top: 38px;
      padding: 5px 4px;
      border-radius: 8px;
      box-shadow: 0 0 16px -4px rgba(0, 0, 0, .12);
      border: 1px solid #d3d3d385;
    }
  }
</style>
