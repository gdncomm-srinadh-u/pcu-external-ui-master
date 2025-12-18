<template>
  <div class="header__score_progress">
    <div class="add__product">{{$t('add-new-product.header-title')}}</div>
    <div class="score__progress">
      <div class="score__progress_section">
        <score-progress-bar :pageName="pageName"/>
        <div class="right__container">
          <a v-if="pageName === 'view'" :href="productDetailPageLink" aria-label="Product details page url" target="_blank" rel="noopener noreferrer">
            <BliIconSiOpenNew fill="#006DEA" height=18 width=18 />
            {{$t('ra_product.preview')}}
          </a>
          <div v-if="!getIsPDP" class="upload__product">
            <div>
              {{$t('bulk_product.upload_product')}}:
            </div>
            <BliButton prominence="tertiary" color="common" size="small" @click="goToSearch()">
              {{$t('ra_product.from_blibli_catalog')}}
            </BliButton>
            <div class="vertical__line">
            </div>
            <div>
              <div v-if="showMultiPPTooltip" class="info__onboarding_wrapper">
                <BliOnboardingTooltip :isActive="showMultiPPTooltip" position="bottom-center">
                  <template #onboarding-tooltip-highlight>
                    <BliButton prominence="tertiary" color="common" size="small" class="info__onboarding_wrapper_button">{{$t('product_assembly.mass_upload')}}</BliButton>
                  </template>
                  <template #onboarding-tooltip-title>
                    {{$t('ra_product.multipickup_onboarding_title')}}
                  </template>
                  <template #onboarding-tooltip-desc>
                    {{$t('ra_product.multipickup_onboarding_text')}}
                  </template>
                  <template #onboarding-tooltip-action>
                    <BliButton size="small" @click="closeMultiPPOnBoarding()">
                      {{$t('add-new-product.close')}}
                    </BliButton>
                  </template>
                </BliOnboardingTooltip>
              </div>
              <div v-else>
                <BliButton prominence="tertiary" color="common" size="small" @click="goToMassUpload()">{{$t('product_assembly.mass_upload')}}</BliButton>
              </div>
              <div v-if="showMultiPPTooltip" class="info__onboarding_mask"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script src="./js/score-progress-header.js"></script>

<style type="text/css" lang="scss" scoped>
.header__score_progress {
  display: flex;
  width: 100%;
  padding: 14px 0;
  background: $white;
  justify-content: center;
  align-items: center;
  .add__product {
    width: 160px;
    @include font-semibold(4, 100);
    color: $sticky-tab-color;
  }
  .score__progress {
    width: 1020px;
    &_section {
      display: flex;
      justify-content: space-between;
      .right__container a {
        display: flex;
        @include font-semibold(-2, 100);
        color: $cerulean-two;
      }
      .upload__product {
        display: flex;
        align-items: center;
        column-gap: 8px;
        @include font-blue3-normal(-2, 100);
        line-height: 18px;
        color: $gray-8;
        .vertical__line {
          border-left: 1px solid $gray-6;
          height: 28px;
        }
        .info__onboarding {
          &_wrapper {
            z-index: 100;
            &_button {
              background-color: white;
            }
          }
          &_mask {
            position: fixed;
            z-index: 1;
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
        }
      }
    }
  }
}
</style>
