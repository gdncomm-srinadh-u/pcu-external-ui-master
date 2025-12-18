<template>
<div>
  <div class="product__info" id="product-info">
    <restricted-keyword-warning-popup v-if="openRestrictedPopup" :restrictedKeywords="restrictedKeywordsFound"
      @toggle-restricted-keyword-popup="toggleRestrictedKeywordPopup"/>
    <div class="product__info_wrpr">
      <div>
        <BliBanner v-if="getIsDuplicateProduct && (getSelectedCatCode !== getItemSkuInfo.categoryCode)" full-width status="info" style="product__info_copy_ticker"
          removable aria-close-label="Close notification" class="undo__banner">
          <div class="ticker__content">{{$t('copy-product.category-undo-message')}}
            <span class="product__info_copy_ticker_undo" @click="refreshCopyPage()">{{$t('copy-product.category-undo')}}</span>
          </div>
        </BliBanner>
          <div class="product__info_section">
            <div class="product__info_section_heading">
              <BliIconSiOrder class="product__icon" fill="rgba(0, 0, 0, 0.38)"/>
              <span v-if="isBundleProduct" class="content">{{$t('bundle_product.product_heading')}}</span>
              <span v-else class="content">{{$t('product-detail.section_heading.product_information')}}</span>
            </div>
            <DlsDialogBox v-if="isDlsDialogBoxOpen" :dialogData="dialogData" @closeDialogBox="closeDialogBox"/>
            <BliBanner v-if="orderStatus" full-width class="order__status_ticker">
              <div>{{$t('product-detail.order-placed-msg')}}
                <a :href="sellerCareHotline" aria-label="contact seller care" target="_blank" rel="noopener noreferrer">{{$t('product-detail.contact-seller-care')}}</a>
              </div>
            </BliBanner>
            <BliBanner v-else-if="!orderStatus && pageName === 'edit'" full-width class="order__status_ticker">
              <div>{{$t('product-detail.edit-disable-ticker')}}
                <a :href="sellerCareHotline" aria-label="contact seller care" target="_blank" rel="noopener noreferrer">{{$t('product-detail.contact-seller-care')}}</a>
              </div>
            </BliBanner>
            <!-- bundle radio -->
            <div v-if="isBundleProduct && (pageName === 'flow1' || (pageName === 'edit' && bundleCreationRadioButton===1))" class="product__info_radio">
              <BliRadio v-model="bundleCreationRadioButton" :value="0" @click="emitBundleRadioValue(0)">
                <span>{{$t('bundle_product.new_bundle')}}</span>
              </BliRadio>
              <BliRadio v-model="bundleCreationRadioButton" :value="1" @click="emitBundleRadioValue(1)">
                <span>{{$t('bundle_product.existing_bundle')}}</span>
              </BliRadio>
            </div>
            <!-- choosing products to make as bundle -->
            <div v-if="bundleCreationRadioButton === 1" id="selected-product-name-field" class="product__info_section_name product__names_list">
              <BliField prominence="secondary" :clearable="false">
                <template #item-leading>
                  <BliIconSiSearch />
                </template>
                <BliTextField
                  :placeholder="$t('bundle_product.existing_product_search_feild_placeholder')"
                  v-model.trim="selectedProduct"
                  @keyup.enter="onEnterBundleSearch()"
                  @keyup="callOnDebounceBundleSearch()"/>
              </BliField>
              <!-- list of products -->
              <div v-if="showProductNamesList" v-click-outside="'hideProductNamesList'" class="product__info_section_name_recommendation">
                <div id="recommendation-list-wpr">
                  <BliLists class="recommendation__list">
                    <BliList
                      v-for="(item, index) in productNamesList"
                      :key="index">
                      <div class="recommendation__wrapper">
                        <div class="product__name_recommendation_content" @click="applySelectedProductInfo(item)">{{item.productName}}</div>
                      </div>
                    </BliList>
                  </BliLists>
                </div>
              </div>
            </div>
            <!-- product name -->
            <div id="productNameField" class="product__info_section_name">
              <BliTooltip v-if="isBundleProduct" position="top-left" label-full-width>
                <template #label>
                  <BliField counter prominence="secondary"
                    :clearable="false"
                    :error="(!validator.productName.isValid || !productCopyNameValidator.isValid || (isNeedRevision('productName') && !isRevised('productName')))"
                    :success="isRevised('productName')"
                    :help-text-status="!validator.productName.isValid || !productCopyNameValidator.isValid  ? 'error' : ''"
                    :label="validator.productName.value ? $t('bundle_product.product_name') : ''"
                    :disabled="disableField || (orderStatus && !getBusinessPartner.official)"
                    >
                    <BliTextField max-length="150"
                      v-model.trim="validator.productName.value"
                      :placeholder = "!validator.productName.value ? $t('bundle_product.input_placeholder') : ''"
                      @keyup.enter="onEnter()"
                      @blur="blur(), calculateProductScore('productName', validator.productName.value)"
                      @keyup="validateData('productName')"/>
                    <template #help-text>
                      <span>{{$t(getProductNameErrorMessage)}}</span>
                      <span v-if="getProductNameErrorMessage === 'error-messages.restricted-keyword-error'"
                        class="view__details" @click="toggleRestrictedKeywordPopup()">
                        {{$t('error-messages.view-details')}}
                      </span>
                    </template>
                  </BliField>
                </template>
                <template #content v-if="disableField || (orderStatus && !getBusinessPartner.official)">
                  {{$t('product-detail.edit-disable-on-hover')}}
                </template>
              </BliTooltip>
              <BliTooltip v-else position="bottom-left" label-full-width>
                <template #label>
                  <BliField counter prominence="secondary"
                    :clearable="false"
                    :error="(!validator.productName.isValid || !productCopyNameValidator.isValid ||
                      (isNeedRevision('productName') && !isRevised('productName')))"
                    :success="isRevised('productName')"
                    :help-text-status="(!validator.productName.isValid || !productCopyNameValidator.isValid) ? 'error': ''"
                    :label="$t('product-detail.product_name')"
                    :disabled="disableField || (orderStatus && !getBusinessPartner.official)">
                    <!-- @keyUp call this to call sugesstions api callOnDebounce() -->
                      <BliTextField max-length="150" required
                        v-model.trim="validator.productName.value"
                        @keyup.enter="onEnter()"
                        @blur="blur(), calculateProductScore('productName', validator.productName.value)"
                        @keyup="validateData('productName')"
                        />
                      <template #help-text>
                        <span>{{$t(getProductNameErrorMessage)}}</span>
                        <span v-if="getProductNameErrorMessage === 'error-messages.restricted-keyword-error'"
                        class="view__details" @click="toggleRestrictedKeywordPopup()">
                        {{$t('error-messages.view-details')}}
                        </span>
                      </template>
                  </BliField>
                </template>
                <template #content v-if="disableField || (orderStatus && !getBusinessPartner.official)">
                  {{$t('product-detail.edit-disable-on-hover')}}
                </template>
              </BliTooltip>
            </div>
            <!-- brand -->
            <div id="brandField" class="product__info_section_brand">
              <brand
                :pageName="pageName"
                :key="updateChildComponents"
                :orderStatus="orderStatus"
                :isBrandNeedRevision="isNeedRevision('brand')"
                :isBrandRevised="isRevised('brand')"
                @brand-changed="brandChanged=true"
                @brand-updated="madeCorrectionToFields('brand')"/>
              <BliBadge v-if="getItemSkuInfo.aiGeneratedBrand && !brandChanged" class="ai__badge" color="blue" prominence="secondary">
                {{$t('ai_generated')}}
                <template #item-leading>
                  <BliIconSiAi />
                </template>
              </BliBadge>
            </div>
            <!-- category tree component -->
            <div id="categoryField">
              <category-tree
                :key="updateChildComponents"
                :pageName="pageName"
                :isNeedCorrection="isNeedCorrection"
                :isCategoryNeedRevision="isNeedRevision('category')"
                :isCategoryRevised="isRevised('category')"
                :orderStatus="orderStatus"
                @update-dependent-componets="$emit('update-dependent-componets')"
                @category-changed="categoryChanged=true"
                @category-updated="madeCorrectionToFields('category')"/>
              <BliBadge v-if="getItemSkuInfo.aiGeneratedCategory && !categoryChanged" class="ai__badge" color="blue" prominence="secondary">
                {{$t('ai_generated')}}
                <template #item-leading>
                  <BliIconSiAi />
                </template>
              </BliBadge>
              <div v-if="getDocumentType" class="document__container">
                <div>{{$t('document_upload.doc_required_message')}}</div>
                <div>{{$t('document_upload.required_doc')}} {{getDocumentType.split(',').join(', ')}}
                </div>
              </div>
            </div>
            <div v-if="pageName==='edit' && isMultiMode" class="product__code">
              <BliTooltip position="bottom-left" label-full-width>
                <template #label>
                  <BliField prominence="secondary" disabled :label="$t('product-detail.product_code')" :clearable="false">
                    <BliTextField v-model="getItemSkuInfo.productCode" required/>
                  </BliField>
                </template>
                <template #content>
                  {{$t('product-detail.edit-disable-on-hover')}}
                </template>
              </BliTooltip>
            </div>
            <div v-if="pageName==='edit' && isMultiMode">
              <BliTooltip position="bottom-left" label-full-width>
                <template #label>
                  <BliField prominence="secondary" disabled :label="$t('product-detail.product_sku')" :clearable="false">
                    <BliTextField v-model="getItemSkuInfo.productSku" required/>
                  </BliField>
                </template>
                <template #content>
                  {{$t('product-detail.edit-disable-on-hover')}}
                </template>
              </BliTooltip>
            </div>
            <!-- free sample component -->
          <div :class="{'switches': !hideSyncOrUnSync}">
            <div
              :class="[pageName==='edit' && !hideSyncOrUnSync && isUseExistingProductNameSelected ? 'freeSample__and_sync' : 'freeSample']">
              <BliSwitch size="medium"
                v-model="freeSampleFlag"
                :disabled="checkFreeSampleForPPAccess || (itemSkuDetails.freeSample && itemSkuDetails.activeFreeSamplePromo && pageName==='edit') || !getSelectedCatCode"
                @update:modelValue="toggleFreeSample">
                <span>{{$t('product-detail.free_sample')}}</span>
              </BliSwitch>
              <BliTooltip position="bottom-center">
                <template #label>
                  <BliIconSiCircleInfo width="21" height="21" fill="rgba(0, 0, 0, 0.38)"
                    class="free__sample_icon"/>
                </template>
                <template #content v-if="itemSkuDetails.freeSample && itemSkuDetails.activeFreeSamplePromo">
                  {{$t('product-detail.promotooltip')}}
                </template>
                <template #content v-else>
                  {{$t('product-detail.free_sample_ticker')}}
                </template>
              </BliTooltip>
            </div>
            <div v-if="pageName==='edit' && isUseExistingProductNameSelected">
              <div v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRODUCT-SYNCHRONIZATION_CHANGE-DATA',
                READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRODUCT-SYNCHRONIZATION_VIEW-ONLY' }">
                <div v-if="!hideSyncOrUnSync" class="sync__and_unsync">
                  <BliSwitch v-model="syncAndUnsync" :disabled="disableSyncOrUnSync" @update:modelValue="syncAndUnsync ? syncSwitch($event) : unsyncSwitch($event)">
                    <span>{{!syncAndUnsync?$t('ra_product.sync_from_master'):$t('product-detail.un_sync_from_master_product')}}</span>
                  </BliSwitch>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
</template>

<script src="./js/product-info.js"></script>
<style lang="scss" scoped>
.switches {
  display: flex;
  flex-direction: row;
}
.product__info {
  &_wrpr {
    display: flex;
    .undo__banner {
      margin-bottom: 18px;
    }
  }
  &_section {
    position: relative;
    background-color: $white;
    border: 1px solid $light-border-grey;
    border-radius: 16px;
    width: $pdp-new-width;
    padding: 24px;
    align-items: center;
    .order__status_ticker {
      margin-bottom: 20px;
    }
    &_heading {
      margin-bottom: 31px;
      .content {
      @include font-semibold(2,100);
      }
      .product__icon {
        vertical-align: middle;
        margin-right: 8px;
      }
    }
    &_name {
      margin-bottom: 40px;
      &_label {
        @include font-normal(-2,100);
      }
      .view__details {
        @include font-normal(-4, 100);
        color: $cerulean-two;
        cursor: pointer;
      }
      &_need_revision {
        border-color: $turmeric-yellow;
      }
    }
    .product__names_list {
      margin-bottom: 32px;
    }
    .product__code {
      margin: 30px 0px;
    }
    a.blu-tooltip__label {
      width: 100%;
    }
    &_name_recommendation {
      position: absolute;
      margin-top: 4px;
      z-index: 3;
      width: 946px;
      background-color: $white;
      box-shadow: 0px 0px 16px -4px $black-12;
      border-radius: 8px;
      padding: 12px;
      #recommendation-list-wpr {
        max-height: 156px;
        overflow-y : auto;
        overflow-x: hidden;
      }
      .recommendation__header {
        display: flex;
        justify-content: space-between;
        .close__recommendation {
          cursor: pointer;
          margin-right: 15px;
        }
        .recommendation__title {
          @include font-normal(-2,100);
          color: $black-11;
          margin-left: 5px;
        }
      }
      .recommendation__list {
        overflow-x: unset;
        overflow-y: unset;
        max-height: 156px;
        width: 932px;
      }
      .recommendation__content {
        text-align: left;
        width: 240px;
        max-width: 240px;
        word-break: break-all;
        @include font-normal(-2,100);
        color: $breadcrumb-color;
      }
      .product__name_recommendation_content {
        text-align: left;
        width: 608px;
        max-width: 608px;
        word-break: break-all;
        @include font-normal(-2,100);
        color: $breadcrumb-color;
      }
      .recommendation__checkbox {
        @include font-normal(-2,100);
        margin: 8px 0px 0px 6px;
        .text {
          margin-bottom: 3px;
          color: $black-11;
        }
      }
      .space {
        position: absolute;
        right: 0;
        margin-right: 15px;
        display: flex;
      }
      .preview {
        @include font-normal(-2,100);
        color: $cerulean-two;
        margin-right: 8px;
        cursor: pointer;
      }
      .apply__recommendation_info {
        @include font-semibold(-2,100);
        color: $cerulean-two;
        cursor: pointer;
      }
      .recommendation__wrapper {
        position: relative;
        display: flex;
        width: 608px;
      }
    }
    &_brand {
      margin-bottom: 31px;
    }
    .asterisk {
    color: $red;
    }
    .document__container {
      @include font-normal(-2, 100);
      color: $breadcrumb-color;
      background-color: $silver-one;
      width: 946px;
      margin-top: 16px;
      padding: 16px;
      border-radius: 8px;
      line-height: 1.33;
    }
    .freeSample__and_sync {
      display: flex;
      flex-direction: row;
      align-items: center;
      padding: 16px;
      position: static;
      width: 463px;
      height: 56px;
      background-color: $endeavor;
      border-radius: 8px;
      margin: 16px 20px 16px 3px;
      span {
        @include font-semibold(-2, 100);
        color: $breadcrumb-color;
        line-height: 18px;
        right: 0;
        top: 2px;
      }
    }
    .freeSample {
      display: flex;
      flex-direction: row;
      align-items: center;
      padding: 16px;
      position: static;
      width: $product-info-element-width;
      height: 56px;
      background-color: $light-blue-3;
      border-radius: 8px;
      margin: 16px -1px;
      margin-left: -1px;
      span {
        @include font-semibold(-2, 100);
        color: $breadcrumb-color;
        line-height: 18px;
        right: 0;
        top: 2px;
      }
    }
    .free__sample_icon {
      position: relative;
      bottom: 3px;
      left: 2px;
    }
    .sync__and_unsync {
      width: 463px;
      padding: 16px;
      display: flex;
      align-items: center;
      position: static;
      height: 56px;
      background-color: $endeavor;
      border-radius: 8px;
      margin: 16px 0px 0px 1px;
      span {
        @include font-semibold(-2, 100);
        color: $breadcrumb-color;
      }
    }
  }
  &_copy_ticker {
    display: flex;
    &_undo {
      @include font-semibold(-2, 100);
      color: $cerulean;
      cursor: pointer;
    }
  }
  &_radio {
    position: relative;
    display: flex;
    background-color: $silver-one;
    margin-bottom: 16px;
    column-gap: 16px;
    max-height: 32px;
    align-items: center;
    padding-left: 7px;
    border-radius: 8px;
  }
  .ai__badge {
    margin-top: 4px;
  }
}
</style>
