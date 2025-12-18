<template>
  <div id="pdp-view-page" class="mweb__pdp">
    <screen-loader-with-text
      v-if="showTextLoader"
      :imagePath="$imgPath.bouncingBoxLoader"
    />
    <active-labels-mobile v-if="showMobileActivePromos" :activeLabels="getItemSkuInfo.promoLabels" @closeActiveLabelsPopup="toggleActivePromosPopup"/>
    <div>
      <pdp-mobile-view-header
        class="mweb__header"
        :isBackPresent="true"
        :isSearchPresent="false"
        :isPreviewPresent="true"
        :isEditPresent="$route.name !== 'archiveDetailPage'"
        :title="$t('ra_product.product-details')"
        @mobileEdit="editPage"/>
      <div class="score_progress_bar">
        <score-progress-bar-mobile v-if="getScoringRules.productScoreRules && Object.keys(getScoringRules.productScoreRules).length"/>
      </div>
      <div  v-if="isSellerHavingPenalty" class="seller__penalty_banner_mweb">
        <seller-penalty-banner />
      </div>
      <div class="common__image_preview">
        <common-image-preview-section :commonImages="getItemSkuInfo.commonImages"/>
      </div>
      <div v-if="showRegisteredCampaignOnboardingTooltip">
        <div class="onboarding__wrapper">
          <div class="onboarding__tooltip">
            <BliOnboardingTooltip :isActive="showRegisteredCampaignOnboardingTooltip">
              <template #onboarding-tooltip-title>
                {{$t('ra_product.registeredCampaignOnboardingTitle')}}
              </template>
              <template #onboarding-tooltip-desc>
                {{$t('ra_product.registeredCampaignOnboardingContent')}}
              </template>
              <template #onboarding-tooltip-action>
                <BliButton size="small" @click="registerCampaignOnBoardingTooltip">
                  {{$t('add-new-product.close')}}
                </BliButton>
              </template>
            </BliOnboardingTooltip>
          </div>
          <div class="onboarding__img onboarding__img_campaign">
            <img :src="$imgPath.campaignWarningOnBoarding" alt="Upcoming promo image"/>
          </div>
        </div>
        <div class="onboarding__mask"></div>
      </div>
      <div class="detail__content">
        <div class="promo__labels">
          <div class="promo__labels_badge">
            <BliBadge color="blue" v-if="getItemSkuInfo && getItemSkuInfo.promoLabels && getItemSkuInfo.promoLabels.includes('PROMO')">
              <span @click="toggleActivePromosPopup()">{{$t('product-listing.promo')}}</span>
            </BliBadge>
            <BliBadge prominence="secondary" color="green" v-if="getItemSkuInfo && getItemSkuInfo.promoLabels && getItemSkuInfo.promoLabels.includes('WHOLESALE')">
              <span @click="toggleActivePromosPopup()">
                  {{$t('product-listing.promo_bundling.WHOLESALE')}}
              </span>
            </BliBadge>
            <BliBadge prominence="secondary" color="green" v-if="getItemSkuInfo && getItemSkuInfo.promoLabels && getItemSkuInfo.promoLabels.includes('WHOLESALE_PRICE')">
              <span @click="toggleActivePromosPopup()">
                  {{$t('product-listing.promo_bundling.WHOLESALE_PRICE')}}
              </span>
            </BliBadge>
            <BliBadge prominence="secondary" color="yellow" v-if="getItemSkuInfo && getItemSkuInfo.promoLabels
              && getItemSkuInfo.promoLabels.includes('PREORDER')">
              <span @click="toggleActivePromosPopup()">
                {{$t('product-detail.preorder')}}
              </span>
            </BliBadge>
            <BliBadge prominence="secondary" color="green" v-if="getItemSkuInfo && getItemSkuInfo.promoLabels && getItemSkuInfo.promoLabels.includes('FREESAMPLE')"
              class="free__sample">
              <span @click="toggleActivePromosPopup()">{{$t('add-new-product.free-sample')}}</span>
            </BliBadge>
            <BliBadge prominence="secondary" color="magenta" v-if="getItemSkuInfo && getItemSkuInfo.promoLabels && getItemSkuInfo.promoLabels.includes('INSTORE')
              && getBusinessPartner.company.offlineToOnlineFlag"
              v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_CHANGE-DATA',
              READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_VIEW-ONLY' }">
              <span @click="toggleActivePromosPopup()">
                {{$t('product-detail.instore')}}
              </span>
            </BliBadge>
          </div>
          <div class="product__name">{{getItemSkuInfo.productName}}</div>
        </div>
        <price-stock-mobile-pdp-view v-if="!isArchived" :key="updatePriceStockSection"
          :isNeedCorrection="isNeedCorrection" :pageName="pageNames"/>
        <div class="divider"></div>
        <product-info-mobile-view/>
        <div>
          <div class="product-data__small_view">
            <product-data-mobile v-if="Object.keys(getItemSkuInfo).length" :key="productInfoUpdateKey" :showSeeMore="true" @openProductDetails="toggleProductDetailsPopup"/>
          </div>
          <product-data-full-view v-if="showFullProductDetails" @closeProductDetails="toggleProductDetailsPopup"/>
        </div>
        <div class="divider"></div>
        <product-dimension-mobile v-if="Object.keys(getItemSkuInfo).length && (pickupPointDetailsByPPCodes.length ||  fbbPickupPointDetailsByPPCodes.length)" :pickupPointDetailsByPPCodes="pickupPointDetailsByPPCodes || fbbPickupPointDetailsByPPCodes"/>
      </div>
    </div>
  </div>
</template>
<script>
import shared from './js/product-creation'
export default Object.assign({}, shared)
</script>
<style type="text/css" lang="scss" scoped>
.mweb__pdp {
  .mweb__header {
    position: sticky;
    top: 0px;
    z-index: 1;
  }
  .seller__penalty_banner_mweb {
    margin: 0 16px;
  }
  .onboarding {
    &__wrapper {
      position: fixed;
      z-index: 100;
      width: 272px;
      display: flex;
      flex-direction: column;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      row-gap: 14px;
    }
    &__tooltip {
      min-height: 198px;
    }
    &__mask {
      position: fixed;
      z-index: 99;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: $thumbnail-background;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    }
    &__img {
      &_campaign {
        img {
          width: 200px;
          border-radius: 12px;
        }
      }
    }
  }
  .divider {
    background: $silver-one;
    padding: 4px;
  }
  .detail__content {
    border-top: 1px solid $border-gray;
    .product__name {
      @include font-semibold(0, 100);
      color: $sticky-tab-color;
      word-break: break-all;
      margin: 16px;
      padding-bottom: 16px;
    }
    .promo__labels {
      padding-top: 14px;
      &_badge {
        margin-left: 16px;
        display: flex;
        column-gap: 4px;
      }
    }
  }
  .common__image_preview {
    padding: 11px 48px 48px;
  }
}
</style>
