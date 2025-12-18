<template>
  <BliOnboardingTooltip
    position="left-middle"
    type-footer="footer-stepper"
    removable
    :is-active="onboardingConfig.isActive && onboardingConfig.currentStep === 4"
    @close="$emit('close-onboarding')">
    <template #onboarding-tooltip-highlight>
      <div id="other-market-place-step-3" class="step__3" :class="{'onboarding-highlight': onboardingConfig.isActive && onboardingConfig.currentStep === 4}">
        <dls-dialog-box v-if="openSubmitPopup"
          :dialogData="dialogData"/>
        <div class="step__3_container">
          <div class="step__3_container_header">
            <div class="step__number">3</div>
            <div>
              <div>
                {{$t('other_marketplace.upload_converted_file')}}
              </div>
              <div class="sub__title">
                {{$t('other_marketplace.step_3_sub_title')}}
              </div>
            </div>
          </div>
          <div class="step__3_container_content">
            <BliUploader
              prominence="secondary"
              size="small"
              drag-and-drop
              ref="uploader"
              accept=".xlsm, .xlsx, .xls"
              :uploaderStates="[currentState]"
              :disabled="isFileInProgress || isMaxProductLimitReached"
              :placeholder="$t('other_marketplace.bulk_market_placeholder')"
              @change="uploadConvertedFile($event)"
              @remove="deleteConvertedFile()">
              <template #help-text>
                {{$t('other_marketplace.converted_file_format')}}
              </template>
            </BliUploader>
          </div>
          <div class="step__3_container_footer">
            <BliButton :disabled="isSubmitDisabled" @click="submitConvertedFile()">
              {{ $t('product-listing.bulk_update.submit') }}
            </BliButton>
          </div>
        </div>
      </div>
    </template>
    <template #onboarding-tooltip-title>
      {{$t('other_marketplace.onboarding_step4_title')}}
    </template>
    <template #onboarding-tooltip-desc>
      {{$t('other_marketplace.onboarding_step4_desc')}}
    </template>
    <template #onboarding-tooltip-stepper>
      <div class="onboarding-tooltip__stepper">
        <BliOnboardingTooltipStepper :class="{'b-active': step <= onboardingConfig.currentStep}"
          v-for="(step,i) in onboardingConfig.totalSteps" :key="i" />
      </div>
      <div class="onboarding-tooltip__stepper-button">
        <BliButton color="inverted" prominence="tertiary" size="small" @click="$emit('back-step')">
          {{$t('assistance.backButtonText')}}
        </BliButton>
        <BliButton color="inverted" size="small" @click="handleLastStep">
          {{$t('other_marketplace.onboarding_done')}}
        </BliButton>
      </div>
    </template>
  </BliOnboardingTooltip>
</template>

<script type="text/javascript" src="./js/other-market-place-step3.js"></script>
<style lang="scss" scoped>
.step__3 {
  background-color: $gray-3;
  border-radius: 8px;
  padding: 12px;
  &_container {
    display: flex;
    flex-direction: column;
    gap: 8px;
    &_header {
      @include font-semibold(0, 100);
      margin-bottom: 12px;
      display: flex;
      gap: 8px;
      .step__number {
        width: 24px;
        height: 24px;
        background-color: $light-blue-background-4;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        @include font-semibold(-2, 100);
        color: $cerulean;
      }
      .sub__title {
        @include font-blue3-normal(-2, 100);
        color: $gray-modal;
        line-height: 18px;
      }
    }
    &_footer {
      display: flex;
      flex-flow: row-reverse;
    }
  }
}

.onboarding-highlight {
  border: 1px solid rgba(29, 143, 255, 1);
  border-radius: 8px;
}
</style>