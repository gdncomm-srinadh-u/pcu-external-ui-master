<template>
  <BliOnboardingTooltip
    position="right-middle"
    type-footer="footer-stepper"
    removable
    :is-active="onboardingConfig.isActive && onboardingConfig.currentStep === 2"
    @close="$emit('close-onboarding')">
    <template #onboarding-tooltip-highlight>
      <div class="upload__container" :class="{'onboarding-highlight': onboardingConfig.isActive && onboardingConfig.currentStep === 2}">
        <dls-dialog-box v-if="openSubmitPopup" :dialogData="dialogData" />
        <div class="upload__container_steps">
          <div class="upload__container_header">
            <div class="upload__container_header_left">
              <div class="upload__container_header_step">1</div>
              <div>{{ $t("other_marketplace.upload_from_shopee") }}</div>
            </div>
            <div class="upload__container_header_right">
              {{$t("other_marketplace.max_products")}}
            </div>
          </div>

          <div
            v-for="(section, index) in sections"
            :key="section.id"
            class="upload__container_section"
          >
            <div
              class="upload__container_section_title"
              :class="{
                upload__container_section_title_active: section.isEnabled,
                upload__container_section_title_disabled: !section.isEnabled,
              }"
              @click="toggleSection(index)"
            >
              <div class="upload__container_section_title_content">
                {{ $t(section.name) }}
                <span class="asterisk">*</span>
                <Component
                  v-if="section.isCompleted || section.currentState.error"
                  :is="section.isCompleted ? 'BliIconSiCircleCheck' : 'BliIconSiAlert'"
                  class="upload__container_section_status"
                  :fill="section.isCompleted ? 'rgba(31, 145, 46, 1)' : 'rgba(233, 60, 60, 1)'"
                  width="16"
                  height="16"
                />
              </div>
              <Component
                :is="
                  section.isExpanded ? 'BliIconSiChevronUp' : 'BliIconSiChevronDown'
                "
                :fill="section.isEnabled ? '#797F85' : '#AEB2BE'"
                :class="{ 'upload__container_section_arrow_disabled': !section.isEnabled || isFileInProgress }"
                width="20"
                height="20"
              />
            </div>

            <div v-if="section.isEnabled" v-show="section.isExpanded">
              <BliUploader
                prominence="secondary"
                accept=".xlsx"
                size="small"
                drag-and-drop
                :ref="`uploader_${section.id}`"
                class="upload__container_uploader"
                :disabled="isFileInProgress || isMaxProductLimitReached"
                :placeholder="$t('other_marketplace.bulk_market_placeholder')"
                :uploaderStates="[section.currentState]"
                @change="uploadFile($event, index)"
                @remove="deleteFile(index)"
              >
                <template #help-text>
                  {{ $t("other_marketplace.file_format") }}
                </template>
              </BliUploader>
            </div>
          </div>
        </div>

        <div v-if="hasMultiplePickupPoints" class="pickup__selection">
          <div class="pickup__selection_header">
            {{ $t("other_marketplace.select_pickup_point") }}
            <span class="asterisk">*</span>
          </div>

          <div class="pickup__selection_options">
            <div class="pickup__option">
              <BliRadio v-model="selectedPickupOption" value="singlePickupPoint" :disabled="isFileInProgress" @update:modelValue="handlePickupOptionChange">
                {{ $t("other_marketplace.one_pickup_point") }}
              </BliRadio>
              <div class="pickup__option_description">
                {{ $t("other_marketplace.select_one_location") }}
              </div>
              <div class="pickup__option_dropdown">
                <pickup-point-dropdown
                  :key="pickupDropdownKey"
                  :index="0"
                  :showDefaultCheckbox="false"
                  :readOnly="false"
                  :showError="[false]"
                  :allPickupPointsInfo="pickupPointsList"
                  :singlePickupPopupDetails="singlePickupPopupDetails"
                  :selectedPickupPointCode="[selectedPickupPointCode]"
                  :selectedRadioIndex="0"
                  :dropdownActive="false"
                  :isDropdownDisabled="isFileInProgress"
                  @update-pickup-point="updatePickupPoint"
                  @get-pickup-point-info="getPickupPointInfo"
                />
              </div>
            </div>

            <div v-if="isMultiPickupEnabled">
              <BliRadio v-model="selectedPickupOption" value="multiPickupPoint" :disabled="isFileInProgress" @update:modelValue="handlePickupOptionChange">
                {{ $t("other_marketplace.multi_pickup_point") }}
              </BliRadio>
              <div class="pickup__option_description">
                {{ $t("other_marketplace.select_multi_location") }}
              </div>
            </div>
          </div>
        </div>

        <div class="submit__container">
          <BliBanner size="small" status="alert" full-width>
            {{ $t("other_marketplace.upload_confirmation") }}
          </BliBanner>
          <BliButton :disabled="!isSubmitEnabled" @click="submitExternalBulkUpload"
            >{{ $t("other_marketplace.submit") }}
          </BliButton>
        </div>
      </div>
    </template>
    <template #onboarding-tooltip-title>
      {{$t('other_marketplace.onboarding_step2_title')}}
    </template>
    <template #onboarding-tooltip-desc>
      {{$t('other_marketplace.onboarding_step2_desc')}}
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
        <BliButton color="inverted" size="small" @click="$emit('next-step')">
          {{$t('assistance.nextButtonText')}}
        </BliButton>
      </div>
    </template>
  </BliOnboardingTooltip>
</template>

<script type="text/javascript" src="./js/other-market-place-step1.js"></script>

<style lang="scss" scoped>
.upload__container {
  background-color: $gray-3;
  border-radius: 8px;
  padding: 12px;
  &_steps {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  &_header {
    @include font-semibold(0, 100);
    margin-bottom: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    &_left {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
    }
    &_right {
      @include font-blue3-normal(-2, 100);
      color: $gray-1;
    }
    &_step {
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
  }
  &_section {
    background-color: $gray-6;
    border-radius: 8px;
    padding: 12px;
    &_title {
      @include font-semibold(-2, 100);
      color: $gray-9;
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
      &_active {
        color: $black;
      }
      &_disabled {
        cursor: not-allowed;
        pointer-events: none;
      }
      &_content {
        display: flex;
        align-items: center;
      }
    }
    &_status {
      display: flex;
      margin-left: 8px;
      align-items: center;
      justify-content: center;
    }
    &_arrow_disabled {
      pointer-events: none;
    }
  }
  &_uploader {
    margin-top: 8px;
  }
}
.submit__container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 24px;
}
.pickup__selection {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px dashed $light-border-grey;
  &_header {
    @include font-semibold(-2, 100);
    margin-bottom: 16px;
    color: $black;
  }
  &_options {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 16px;
  }
}
.pickup__option {
  width: 100%;
  &_description {
    @include font-blue3-normal(-4, 100);
    background: $gray-bg;
    border-radius: 4px;
    padding: 6px;
    margin-left: 22px;
    color: $gray-modal;
  }
  &_dropdown {
    margin-top: 6px;
    margin-left: 22px;
  }
}
.asterisk {
   color: $red;
}

.onboarding-highlight {
  border: 1px solid rgba(29, 143, 255, 1);
  border-radius: 8px;
}
</style>
