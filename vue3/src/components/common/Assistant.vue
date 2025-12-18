<template>
  <div class="MTAAssistant__Wpr">
    <div v-show="showImage">
      <BliOnboardingTooltip typeFooter="footer-stepper" :isActive="true" :position="'right-middle'">
        <template #onboarding-tooltip-highlight>
          <img id="assistantimg" :src="$imgPath.helpCare" loading="lazy" alt="help care">
        </template>
        <template #onboarding-tooltip-desc>
          {{assistantMessage}}
        </template>
        <template #onboarding-tooltip-stepper>
          <div class="onboarding-tooltip__stepper">
            <BliOnboardingTooltipStepper :active="step <= activeStep" :class="{'b-active': step <= activeStep}" v-for="(step,i) in totalStep" :key="i" />
          </div>
          <div class="onboarding-tooltip__stepper-button">
            <BliButton v-if="activeStep !== 1" color="inverted" size="small" @click="goToBackStep()">
              {{$t('assistance.backButtonText')}}
            </BliButton>
            <BliButton size="small" @click="closeTooltip()">
              {{ activeStep === 1 ? $t('assistance.nextButtonText') : $t('assistance.gotIt') }}
            </BliButton>
          </div>
        </template>
      </BliOnboardingTooltip>
    </div>
    <div v-show="!showImage" class="MTAAssistant__Wpr_btn">
      <BliButton color="inverted" @click="imageDisplay">
        {{$t('assistance.need-assistance')}}
      </BliButton>
    </div>
  </div>
</template>

<script src="./js/assistant.js"></script>

<style lang="scss" scoped>
.MTAAssistant__Wpr {
  position: fixed;
  z-index: 11;
  bottom: 3%;
  padding-left: 40px;
  &_btn {
    position: fixed;
    bottom: 3%;
    button {
      box-shadow: 0px 2px 12px 0px rgba(0, 0, 0, 0.20);
    }
  }
}
</style>
