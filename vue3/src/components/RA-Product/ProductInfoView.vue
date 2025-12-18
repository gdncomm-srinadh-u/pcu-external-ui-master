<template>
  <div id="product-info-view" class="product__info">
    <div class="product__info_view">
      <div class="title">
        <BliIconSiOrder fill="rgba(121, 127, 133, 1)"/>
        <div class="title__text">{{isBundleProduct ? $t('bundle_product.product_heading') : $t('ra_product.product-info')}}</div>
      </div>
      <div class="info">
        <div class="info__label">
          {{$t('ra_product.product_name')}}
        </div>
        <div class="info__value info__value_name">{{getItemSkuInfo.productName}}
          <div class="info__value_name_badge">
            <BliBadge v-if="getItemSkuInfo && getItemSkuInfo.promoLabels && getItemSkuInfo.promoLabels.includes('PROMO')" color="blue">
              {{$t('product-listing.promo')}}
            </BliBadge>
            <BliBadge v-if="getItemSkuInfo && getItemSkuInfo.promoLabels && getItemSkuInfo.promoLabels.includes('WHOLESALE')" color="green" prominence="secondary">
              {{$t('product-listing.promo_bundling.WHOLESALE')}}
            </BliBadge>
            <BliBadge v-if="getItemSkuInfo && getItemSkuInfo.promoLabels && getItemSkuInfo.promoLabels.includes('WHOLESALE_PRICE')" color="green" prominence="secondary">
              {{$t('product-listing.promo_bundling.WHOLESALE_PRICE')}}
            </BliBadge>
            <BliBadge v-if="getItemSkuInfo && getItemSkuInfo.promoLabels && getItemSkuInfo.promoLabels.includes('PREORDER')" color="yellow" prominence="secondary">
              {{$t('product-detail.preorder')}}
            </BliBadge>
            <BliBadge v-if="isB2bSeller && getSalesOptionValue" color="gray">
              {{getSalesOptionValue}}
            </BliBadge>
            <BliBadge v-if="getItemSkuInfo && getItemSkuInfo.promoLabels && getItemSkuInfo.promoLabels.includes('FREESAMPLE')" color="green" prominence="secondary">
              {{$t('add-new-product.free-sample')}}
            </BliBadge>
            <BliBadge v-if="getItemSkuInfo && getItemSkuInfo.promoLabels && getItemSkuInfo.promoLabels.includes('INSTORE') && getBusinessPartner.company.offlineToOnlineFlag"
              v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_CHANGE-DATA',
              READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_VIEW-ONLY' }"
              color="magenta"
              prominence="secondary">
              {{$t('product-detail.instore')}}
            </BliBadge>
            <BliBadge v-if="isBundleProduct && getItemSkuInfo && getItemSkuInfo.bundleProduct" color="yellow" prominence="secondary">
              {{$t('bundle_product.bundling')}}
            </BliBadge>
          </div>
        </div>
      </div>
      <div v-if="isMultiMode" class="info">
        <div class="info__label">{{$t('product-detail.product_code')}}</div>
        <div class="info__value">{{getItemSkuInfo.productCode}}</div>
      </div>
      <div v-if="isMultiMode" class="info">
        <div class="info__label">{{$t('product-detail.product_sku')}}</div>
        <div class="info__value">{{getItemSkuInfo.productSku}}</div>
      </div>
      <div class="info">
        <div class="info__label">{{$t('product-detail.brand')}}</div>
        <div class="info__value">
          {{getItemSkuInfo.brand}}
          <BliBadge v-if="getItemSkuInfo.aiGeneratedBrand" color="blue" prominence="secondary">
            {{$t('ai_generated')}}
            <template #item-leading>
              <BliIconSiAi />
            </template>
          </BliBadge>
        </div>
      </div>
      <div class="info">
        <div class="info__label">{{$t('product-detail.category')}}</div>
        <div class="info__value">
          {{getLanguageKey==='en' && getItemSkuInfo.categoryHierarchyEnglish ?
          getItemSkuInfo.categoryHierarchyEnglish : getItemSkuInfo.categoryHierarchy}}
          <BliBadge v-if="getItemSkuInfo.aiGeneratedCategory" color="blue" prominence="secondary">
            {{$t('ai_generated')}}
            <template #item-leading>
              <BliIconSiAi />
            </template>
          </BliBadge>
        </div>
      </div>
      <div v-if="isB2bSeller && getSalesOptionValue" class="info">
        <div class="info__label">{{$t('b2b.sales_option')}}</div>
        <div class="info__value">{{getSalesOptionValue}}</div>
      </div>
      <div class="info">
        <div class="info__label">{{$t('product-detail.free_sample')}}</div>
        <div class="info__value">{{getItemSkuInfo.freeSample ? $t('product-detail.yes'): $t('add-new-product.no')}}</div>
      </div>
      <div class="info" v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRODUCT-SYNCHRONIZATION_CHANGE-DATA',
          READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRODUCT-SYNCHRONIZATION_VIEW-ONLY'}" v-if="!hideSyncUnSync">
        <div class="info__label">{{$t('ra_product.sync_from_master')}}</div>
        <div class="info__value">{{getItemSkuInfo.synchronize ? $t('product-detail.yes'): $t('add-new-product.no')}}</div>
      </div>
      <div class="info">
        <div class="info__label">{{$t('ra_product.key_features')}}</div>
        <div class="info__value key_features" v-html="getItemSkuInfo.uniqueSellingPoint"></div>
      </div>
    </div>
  </div>
</template>

<script src="./js/product-info-view.js"></script>

<style type="text/css" lang="scss" scoped>
.product__info {
  display: flex;
  &_view {
    background: $white;
    padding: 24px;
    border-radius: 16px;
    width: $pdp-new-width;
    .title {
      display: flex;
      margin-bottom: 16px;
      align-items: center;
      &__text {
        @include font-semibold(2, 100);
        color: $black-modal;
        margin-left: 8px;
      }
    }
    .info {
      display: flex;
      column-gap: 16px;
      margin-bottom: 16px;
      &__label {
        @include font-blue3-normal(-2, 100);
        color: $gray-8;
        width: 251px;
        flex: none;
      }
      &__value {
        @include font-blue3-normal(-2, 100);
        flex-wrap: wrap;
        color: $black-modal;
        &_name {
          @include font-semibold(0, 100);
          color: $sticky-tab-color;
          word-break: break-all;
          &_badge {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-top: 4px;
          }
        }
      }
    }
    .key_features {
      word-break: break-all;
    }
  }
}
</style>
