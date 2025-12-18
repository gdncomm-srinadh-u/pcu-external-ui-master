<template>
  <div id="bulk-upload-other-marketplace" class="marketplace__upload">
    <div class="marketplace__upload_header">
      <div class="marketplace__upload_header_content">
        <div class="marketplace__upload_header_content_title">
          <BliOnboardingTooltip
            position="right-middle"
            type-footer="footer-stepper"
            removable
            :is-active="onboardingConfig.isActive && onboardingConfig.currentStep === 1"
            @close="closeMarketPlaceOnboarding">
            <template #onboarding-tooltip-highlight>
              <span class="marketplace__upload_highlight">
                {{$t('other_marketplace.upload_from')}}
                <BliDropdown flexible-tray-width class="marketplace__upload_header_content_dropdown"
                  v-model="selectedMarket">
                  <template #trigger>
                    <BliDropdownTrigger prominence="secondary"
                      size="small"
                      v-model="selectedMarket"
                      @click="trackDropdownClick">
                    </BliDropdownTrigger>
                  </template>
                  <template #tray>
                    <BliLists v-model="selectedMarket" mandatory>
                      <BliList
                        v-for="(market, index) in marketList"
                        :key="index"
                        :disabled="market.code === 'otherMarketPlace'"
                        :value="$t(market.name)">
                        {{$t(market.name)}}
                        <template v-if="market.code === 'otherMarketPlace'" #item-trailing>
                          <BliBadge prominence="secondary" color="gray">{{$t('other_marketplace.coming_soon')}}</BliBadge>
                        </template>
                      </BliList>
                    </BliLists>
                  </template>
                </BliDropdown>
              </span>
            </template>
            <template #onboarding-tooltip-title>
              {{$t('other_marketplace.onboarding_step1_title')}}
            </template>
            <template #onboarding-tooltip-desc>
              {{$t('other_marketplace.onboarding_step1_desc')}}
            </template>
            <template #onboarding-tooltip-stepper>
              <div class="onboarding-tooltip__stepper">
                <BliOnboardingTooltipStepper :class="{'b-active': step <= onboardingConfig.currentStep}"
                  v-for="(step,i) in onboardingConfig.totalSteps" :key="i" />
              </div>
              <div class="onboarding-tooltip__stepper-button">
                <BliButton color="inverted" prominence="tertiary" size="small" @click="closeMarketPlaceOnboarding">
                  {{$t('assistance.skipButtonText')}}
                </BliButton>
                <BliButton color="inverted" size="small" @click="handleNextStep">
                  {{$t('assistance.nextButtonText')}}
                </BliButton>
              </div>
            </template>
          </BliOnboardingTooltip>
        </div>
        <div class="marketplace__upload_header_content_desc">
          {{$t('other_marketplace.upload_from_marketplace_desc')}}
        </div>
      </div>
    </div>
    <BliBanner v-if="isMaximumProductLimitReached" status="alert" full-width class="marketplace__upload_limit_banner">
      {{$t('other_marketplace.max_limit_banner')}}
      <a @click="redirectToListing">{{$t('error-messages.view-details')}}</a>
    </BliBanner>
    <BliBanner v-if="step1FileInProgress || step3FileInProgress" status="info" full-width class="marketplace__upload_info_banner">
      {{ $t('other_marketplace.upload_new_file_instruction') }}
    </BliBanner>
    <div class="marketplace__upload_banner">
      <img :src="isBannerExpanded ? $imgPath.marketplaceBannerExpanded : $imgPath.marketplaceBannerCollapsed" alt="marketplace banner"/>
      <div class="marketplace__upload_banner_content">
        <img :src="$imgPath.bulbIcon" alt="bulb icon"
          class="marketplace__upload_banner_content_icon"/>
        <div class="marketplace__upload_banner_content_text">
          {{ $t('other_marketplace.banner_title') }}
        </div>
      </div>
      <div class="marketplace__upload_banner_icon" @click="toggleBanner">
        <Component :is="isBannerExpanded ? 'BliIconSiChevronUp' : 'BliIconSiChevronDown'" height="24px" width="24px" fill="#797F85"/>
      </div>
      <div v-if="isBannerExpanded" class="marketplace__upload_banner_intro">
        <div v-for="(item, index) in uploadBannerContent" :key="index"
          class="marketplace__upload_banner_intro_item">
          <div class="marketplace__upload_banner_intro_item_content">
            <div class="title">
              {{index + 1 }}.
              {{ $t(item.title) }}
            </div>
            <div class="description">
              {{ $t(item.description) }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Upload section -->
    <div class="marketplace__upload_content">
      <!-- Step 2: Upload Template Section -->
      <div class="marketplace__upload_content_left">
        <OtherMarketPlaceStep1
          :isMaxProductLimitReached="isMaxProductLimitReached"
          :onboardingConfig="onboardingConfig"
          @file-progress-status="handleStep1Progress"
          @close-onboarding="closeMarketPlaceOnboarding"
          @next-step="handleNextStep"
          @back-step="handlePreviousStep"
        />
      </div>

      <!-- Right Section -->
      <div class="marketplace__upload_content_right">
        <!-- Step 3: OtherMarketPlaceStep2 -->
        <OtherMarketPlaceStep2
          :onboardingConfig="onboardingConfig"
          @close-onboarding="closeMarketPlaceOnboarding"
          @next-step="handleNextStep"
          @back-step="handlePreviousStep"
        />

        <!-- Step 4: OtherMarketPlaceStep3 -->
        <OtherMarketPlaceStep3
          :isMaxProductLimitReached="isMaxProductLimitReached"
          :onboardingConfig="onboardingConfig"
          @file-progress-status="handleStep3Progress"
          @close-onboarding="closeMarketPlaceOnboarding"
          @next-step="handleNextStep"
          @back-step="handlePreviousStep"
        />
      </div>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/bulk-upload-other-market-place.js"></script>
<style lang="scss" scoped>
.marketplace__upload {
  &_header {
    display: flex;
    justify-content: space-between;
    &_content {
      display: flex;
      flex-direction: column;
      gap: 4px;
      &_title {
        display: flex;
        align-items: center;
        @include font-semibold(2, 100);
        z-index: 1 !important;
      }
      &_dropdown {
        width: 160px;
        margin-left: 8px;
      }
      &_desc {
        color: $gray-modal;
      }
    }
  }
  &_info_banner, &_limit_banner {
    margin-top: 16px;
  }
  &_banner {
    margin-top: 24px;
    position: relative;
    &_content {
      display: flex;
      &_icon {
        position: absolute;
        left: 12px;
        top: 12px;
        height: 32px;
        width: 32px;
      }
      &_text {
        position: absolute;
        @include font-semibold(2, 100);
        top: 20px;
        left: 50px;
      }
    }
    &_icon {
      position: absolute;
      top: 15px;
      right: 15px;
    }
    &_intro {
      margin-top: 8px;
      position: absolute;
      bottom: 15px;
      left: 12px;
      display: flex;
      gap: 8px;
      &_item {
        width: 288px;
        height: 68px;
        display: flex;
        flex-direction: column;
        padding: 16px;
        border-radius: 8px;
        background: rgba(255, 255, 255, 0.70);
        backdrop-filter: blur(5px);
        &_content {
          display: flex;
          flex-direction: column;
          gap: 4px;
          .title {
            @include font-semibold(-2, 100);
          }
          .description {
            @include font-blue3-normal(-4, 100);
            color: $gray-modal;
          }
        }
      }
    }
  }

  &_content {
    display: flex;
    gap: 24px;
    margin-top: 32px;

    > div {
      flex: 1 1 50%;
    }
    &_right {
      display: flex;
      flex-direction: column;
      row-gap: 16px;
    }
  }
}

.marketplace__upload_highlight {
  display: inline-flex;
  align-items: center;
}
</style>
