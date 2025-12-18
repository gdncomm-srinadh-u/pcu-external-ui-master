<template>
  <div id="product-creation">
    <failed-upload-product-popup v-if="openFailedUploadProductPopup"
    :isOnListingPage="true"
    @closePopUp="closeFailedUploadProductPopUp"/>
    <button v-if="checkAddProductAccess()" class="add__product" :class="{'add__product_dropdown': showManageProduct}"
      @click.stop="clickOnAddProduct()" v-click-outside="closeDropDOwn">
      <span>{{$t('add-new-product.header-title')}}</span>
      <BliIconChevronDown v-if="showManageProduct" class="add__product_arrow"/>
    </button>
    <div class="add__product_list" v-if="openList">
      <ul>
        <li v-if="checkAddProductAccess()" @click="redirectToSingleProductCreation()">
          {{checkBundlingEligible ? $t('add-new-product.regular_product') : $t('add-new-product.header-title')}}
        </li>
        <li v-if="checkBundlingEligible" @click="redirectToBundleProductCreation()">
          {{$t('bundle_product.product_bundling')}}
          <BliLabelDanger>{{$t('add-new-product.new')}}</BliLabelDanger>
        </li>
        <li @click="redirectToManageProduct()">
          {{$t('product-listing.manage-regular-store-product')}}
        </li>
      </ul>
    </div>
    <bulk-product-creation v-if="isBulkProduct" @closeBulkPopUp="closePopUp()"/>
  </div>
</template>

<script src="./js/product-creation.js"></script>
<style lang="scss" scoped>
  .blu .blu-page button {
    background-color: $cerulean-two;
  }
  .add__product {
    background-color: $cerulean-two;
    min-width: 140px;
    border-radius: 4px;
    @include font-semibold(-2, 100);
    color: $white;
    position: relative;
    padding: 7px 0;
    text-align: center;
    border: 1px solid $cerulean-two;
    outline: none;
    cursor: pointer;
    display: flex;
    justify-content: center;
    &_dropdown {
      padding-right: 15px;
    }
    &_arrow {
      position: absolute;
      right: 10px;
    }
    &_list {
      overflow-y: auto;
      border-radius: 4px;
      min-width: 140px;
      width: max-content;
      background: $cerulean-two;
      border: 1px solid $cerulean-two;
      z-index: 10;
      position: absolute;
      padding: 5px 4px;
      li {
        padding: 7px;
        display: block;
        cursor: pointer;
        @include font-normal(-2,100);
        color: $white;
      }
      li:hover {
        background-color: $bondi-blue;
        border-radius: 4px;
      }
    }
  }
</style>
