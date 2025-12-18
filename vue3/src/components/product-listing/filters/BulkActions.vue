<template>
  <div id="bulk-actions" class="bulk__action">
    <BliOnboardingTooltip position="left-top" :is-active="showOnboarding" type-footer="footer-stepper" with-mask>
      <template #onboarding-tooltip-highlight>
        <div>
          <BliButton prominence="secondary" size="small" class="bulk__button" @click.stop="showSelect">
            <div>
              {{ $t('product-listing.bulk-action') }}
            </div>
            <Component class="arrow__icon" :is="showBulkOptions ? 'BliIconSiChevronUp' : 'BliIconSiChevronDown'"
              :fill="'#0072FF'" />
          </BliButton>
          <div v-if="showBulkOptions" class="bulk__action_options" v-click-outside="'hideSelect'"
            :class="{ 'qr__code_active_onboarding': showOnboarding }">
            <ul class="bulk__action_options_list">
              <li v-for="(option, index) in bulkActionOptions" class="bulk__action_options_listdata" :key="index"
                @click="selectedOption(option, index)">
                <div class="option__selected"
                  :class="{ 'hide__border': !showSuboptions.includes(option.name) && (index === bulkActionOptions.length - 1), 'option_selected': option.name === 'product-listing.create_qr' && showOnboarding }">
                  {{ $t(option.name) }}
                  <div v-if="option.name === 'product-listing.create_qr' || option.name === 'product-listing.mass_upload'"
                    class="option__selected_badge">
                    <BliBadge notification color="red">
                      {{ $t('product-listing.new-badge') }}
                    </BliBadge>
                  </div>
                </div>
                <Component v-if="option.childNodes" class="arrow__icon"
                  :is="showSuboptions.includes(option.name) ? 'BliIconSiChevronUp' : 'BliIconSiChevronDown'"
                  :fill="'#797F85'" />
                <div
                  :class="[showSuboptions.includes(option.name) ? (option.childNodes.length > 1 ? 'suboptions__show' : 'suboptions__single_child') : 'suboptions__hide']"
                  v-if="showSuboptions.includes(option.name)">
                  <ul>
                    <li v-for="(suboption, index) in option.childNodes" :key="index"
                      @click.stop="selectedOption(suboption)" :class="{ 'isDisabled': suboption.isDisabled, 'new__badge': suboption.value === 'usingOtherMarketplaceTemplate' }">
                      {{ $t(suboption.name) }}
                      <div v-if="suboption.value === 'usingOtherMarketplaceTemplate'" class="option__selected_badge">
                        <BliBadge notification color="red">
                          {{ $t('product-listing.new-badge') }}
                        </BliBadge>
                      </div>
                    </li>
                  </ul>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </template>
      <template #onboarding-tooltip-title>
        {{ $t('product-listing.onboardingTitle') }}
      </template>
      <template #onboarding-tooltip-desc>
        <img :src="$imgPath.createQrOnboardingImage" alt="onboarding image" />
        {{ $t('product-listing.onboardingDesc') }}
      </template>
      <template #onboarding-tooltip-stepper>
        <div class="onboarding-tooltip__stepper" v-if="getTotalOnboardingStep > 1">
          <BliOnboardingTooltipStepper :class="{ 'b-active': step <= getActiveOnboardingStep }"
            v-for="(step, i) in getTotalOnboardingStep" :key="i" />
        </div>
        <div class="onboarding-tooltip__stepper-button">
          <BliButton v-if="(getActiveOnboardingStep !== 1 && getTotalOnboardingStep > 1)" size="small" full-width
            prominence="tertiary" @click="backToPreviousOnboarding">
            {{ $t('product-listing.back') }}
          </BliButton>
          <BliButton size="small" @click.stop="hideQrOnboarding" full-width>
            {{ $t('product-listing.close') }}
          </BliButton>
        </div>
      </template>
    </BliOnboardingTooltip>
  </div>
</template>
<script type="text/javascript" src="./js/bulk-actions.js"></script>
<style type="text/css" lang="scss" scoped>
.bulk__action {
  position: relative;
  .qr__code_active_onboarding {
    pointer-events: none;
  }
  .bulk__button {
    width: 135px;
    justify-content: space-between;
  }
  .bulk__action_btn {
    max-height: 32px;
    border: 1px solid $light-border-grey;
    width: 100%;
    border-radius: 4px;
    background: $white;
    outline: none;
    cursor: pointer;
    position: relative;
    @include font-normal(-2, 100);
    color: $breadcrumb-color;
    padding: 0;
  }
  .bulk__action_options {
    box-shadow: 0 0 16px -4px $black-12;
    position: absolute;
    padding: 7px 13px;
    border-radius: 4px;
    top: 38px;
    background: $white;
    width: 242px;
    z-index: 100;
    max-height: 380px;
    overflow: visible;
    &_list {
      text-align: left;
      max-height: inherit;
      li {
        cursor: pointer;
        list-style: none;
        .option__selected {
          padding: 9px 4px;
          display: flex;
          justify-content: space-between;
          border-bottom: 1px solid $light-border-grey;
          &_badge {
            display: inline;
            margin: 0 25px 0 10px;
          }
          &:hover {
            background: $silver-one;
            border-radius: 4px;
          }
        }
        .hide__border {
          border-bottom: none;
        }
        .option_selected {
          background: $silver-one;
          border-radius: 4px;
        }
      }
      li:last-child .suboptions__show li:last-child {
        border-bottom: unset;
      }
    }
    &_listdata{
      @include font-normal(-2, 100);
      color: $sticky-tab-color;
      word-break: break-word;
      display: block;
      align-items: center;
      position: relative;
      .suboptions__hide {
        display: none;
      }
      .suboptions__show, .suboptions__single_child {
        background-color: $white;
        margin-left: 10px;
        li {
          padding: 8px 4px;
          border-bottom: 1px solid $light-border-grey;
          &:hover {
            background: $silver-one;
            border-radius: 4px;
          }
        }
      }
      .suboptions__single_child {
        margin-top: 10px;
      }
    }
  }
  .isDisabled {
    pointer-events: none;
    color: $black-11;
  }
  .new__badge {
    display: flex;
    justify-content: space-between;
  }
  .arrow__icon {
    position: absolute;
    right: 5px;
    top: 7px;
    &_up {
      transform: rotate(180deg);
    }
  }
}
</style>
