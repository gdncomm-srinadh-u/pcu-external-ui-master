<template>
  <div class="maintab__wpr" :class="{'maintab__wpr_inprocess': $route.name === 'WaitingForApproval' || $route.name === 'NeedCorrection',
  'maintab__wpr_rejected': $route.name === 'RejectedProducts',
  'maintab__wpr_onboarding_mask': showOnboarding}" :style="cssVars" id="mainTab">
    <div class="maintab__wpr_border_bottom">
      <div class="container main__tabs">
        <div class="main__tabs_list">
          <div class="main__tabs_title">{{$t('product-listing.all-products')}}</div>
          <div class="main__tabs_item">
            <BliTabs  v-model="selectedTab" :key="getSelectedListingTab+getPrimaryFilterCounts['all']">
              <BliTab v-for="(item, idx) in mainTabs" :key="idx" :value="idx"
                size="medium"
                :title="$t(`product-listing.${item.activeTabName}`)" @click="tabClick(idx)">
                <template #trailing-area v-if="item.activeTabName!=='in-active'">
                  <div
                    v-if="item.activeTabName !== 'product-optimisation'"
                    class="main__tabs_item_count"
                    :class="{'main__tabs_item_count_active': idx === getSelectedListingTab}"
                  >
                    {{ getPrimaryFilterCounts[item.responseKey] || 0 }}
                  </div>
                  <div
                    v-else
                    class="main__tabs_item_count"
                    :class="{'main__tabs_item_count_active': idx === getSelectedListingTab}"
                  >
                    {{ getProductOptimiseCounts || 0 }}
                  </div>
                  <BliBadge
                    v-if="item.activeTabName === 'product-optimisation'"
                    color="red"
                    class="main__tabs_item_label"
                  >
                    {{$t('add-new-product.new')}}
                  </BliBadge>
                </template>
              </BliTab>
            </BliTabs>
          </div>
        </div>
        <div v-if="getSelectedListingTab === 1 && !getFeatureSwitchData.appealProductEnable" class="main__tabs_notify">
          <BliIconSiAlert fill="#BC6E06" width="18" height="18" />
          <span>{{$t('product-listing.not-active-yet')}}</span>
          <span class="main__tabs_link" :class="{'main__tabs_link_disabled' : !sentMailStatus || isMailSent}"
            @click="notifyMerchantCare()">
            {{$t('product-listing.notify-merchant-care')}}
          </span>
        </div>
      </div>
    </div>
    <BliOnboardingTooltip :isActive="showOnboarding" type-footer="footer-stepper" position="bottom-center" with-mask
      class="onboarding__popup dls__container">
      <template #onboarding-tooltip-highlight>
        <BliBanner
          v-if="getSelectedListingTab === 0 && isPPAccessFeatureAndMultiPickupEnabled && isAccessToasterVisible"
          id="access-ticker" class="access__ticker" :removable="!showOnboarding" full-width>
          {{ $t(isPickupPointThresholdReached ? 'product-listing.mpp_ticker.ticker_text_above_threshold':
          'product-listing.mpp_ticker.ticker_text') }}
        </BliBanner>
      </template>
      <template #onboarding-tooltip-title>
        {{ $t('product-listing.mpp_ticker.onboarding_title') }}
      </template>
      <template #onboarding-tooltip-desc>
        {{ $t('product-listing.mpp_ticker.onboarding_text') }}
      </template>
      <template #onboarding-tooltip-stepper>
        <div class="onboarding-tooltip__stepper" v-if="getTotalOnboardingStep > 1">
          <BliOnboardingTooltipStepper :class="{ 'b-active': step <= getActiveOnboardingStep }"
            v-for="(step, i) in getTotalOnboardingStep" :key="i" />
        </div>
        <div class="onboarding-tooltip__stepper-button">
          <BliButton size="small" @click="skipOnboarding" full-width prominence="tertiary"
            v-if="getTotalOnboardingStep > 1">
            {{ $t('assistance.skipButtonText') }}
          </BliButton>
          <BliButton size="small" @click="closeUserPicOnboarding" full-width>
            {{ getTotalOnboardingStep > 1 ? $t('assistance.nextButtonText') : $t('product-listing.close') }}
          </BliButton>
        </div>
      </template>
    </BliOnboardingTooltip>
    <seller-penalty-banner v-if="isSellerHavingPenalty" class="seller-penalty-banner-listing"/>
    <div
      v-if="subTabItems[mainTabs[getSelectedListingTab].activeTabName]"
      class="sub__tab_wpr dls__container"
      :class="{'inprogress__tabs' : !subTabItems[mainTabs[getSelectedListingTab].activeTabName]}"
    >
      <sub-tab
        v-if="subTabItems[mainTabs[getSelectedListingTab].activeTabName]"
        :key="mainTabs[getSelectedListingTab].activeTabName"
        :subTabItems="subTabItems[mainTabs[getSelectedListingTab].activeTabName]"
        :stockCounts="getSecondaryFilterCounts"
        :mainTabFilterCount="getPrimaryFilterCounts"/>
      <ProductLimit v-if="getBusinessPartner.productLimitEnabled && getFeatureSwitchData.productLimitThreshold && getPrimaryFilterCounts"/>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.maintab__wpr {
  .onboarding__popup {
    display: block;
  }
  .seller-penalty-banner-listing {
    margin-top: 20px;
  }
  .access__ticker {
    margin-top: 20px;
  }
  background: $white;
  position: sticky;
  top: 0;
  z-index: 6;
  height: calc(102px + var(--tickerOffSet) + var(--penaltyBannerOffSet));
  &_onboarding_mask{
    z-index: 11;
  }
  &_border_bottom {
    border-bottom: 1px solid $silver-nine;
  }
  &_inprocess {
    height: calc(41px + var(--tickerOffSet) + var(--penaltyBannerOffSet));
    border-bottom: 1px solid $white;
  }
  &_rejected {
    height: calc(111px + var(--tickerOffSet) + var(--penaltyBannerOffSet));
  }
  .main__tabs_item > div:first-child {
    overflow: unset;
    width: fit-content;
  }
  .main__tabs {
    display: flex;
    justify-content: space-between;
    height: 41px;
    &_list {
      display: flex;
    }
    &_item {
      &_count, &_active {
        height: 16px;
        min-width: 28px;
        width: fit-content;
        @include font-semibold(-4, 100);
        line-height: 16px;
        padding: 0 2px;
        border-radius: 4px;
        display: flex;
        justify-content: center;
      }
      &_count {
        background: $gray-6;
        color: $gray-modal;
        display: flex;
        margin-right: 4px;
        &_active {
          background: $blue-border;
          color:$white;
        }
      }
      &_label {
        width: 50px;
      }
    }
    &_title {
      padding: 10px 70px 0 0;
      @include font-semibold(4, 100);
      color: $sticky-tab-color;
    }
    &_link {
      padding-left: 3px;
      cursor: pointer;
      @include font-normal(-2, 100);
      color: $blue-2;
      &_disabled {
        color: $brown-grey;
      }
    }
    &_notify {
      padding: 10px 0;
      display: flex;
      align-items: center;
      column-gap: 4px;
    }
  }
  .sub__tab_wpr {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
  }
  .inprogress__tabs {
    margin-top: 26px;
    justify-content: flex-end;
  }
}
</style>

<script src="./js/main-tab.js"></script>
