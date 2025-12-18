<template>
  <BliModal id="other-marketplace-onboarding-popup" :active="visibleModal" width="medium">
    <BliModalHeader @close="closePopup">
    </BliModalHeader>
    <BliModalBody class="other__marketplace_onboarding_body">
      <div class="other__marketplace_onboarding_body_content">
        <img :src="$imgPath.otherMarketPlaceOnboarding" alt="other marketplace onboarding" />
        <h1 class="other__marketplace_onboarding_body_content_title">
          {{ $t('other_marketplace.upload_from_marketplace') }}
        </h1>
        <div class="other__marketplace_onboarding_body_content_description">
          {{ $t('other_marketplace.onboarding_description') }}
        </div>
      </div>
    </BliModalBody>
    <BliModalFooter class="other__marketplace_onboarding_footer">
      <BliButton prominence="primary" color="common" @click="redirectToOtherMarketplace">
        {{$t('other_marketplace.try_now')}}
      </BliButton>
    </BliModalFooter>
  </BliModal>
</template>

<script type="text/javascript" src="./js/other-marketplace-onboarding-popup.js"></script>
<style lang="scss" scoped>
  .other__marketplace_onboarding_body {
    &_content {
      display: flex;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      &_title {
        margin: 16px 0 8px;
        @include font-semibold(8, 100);
      }
      &_description {
        @include font-blue3-normal(0, 100);
        text-align: center;
        color: $gray-1;
      }
    }
  }
  .other__marketplace_onboarding_footer {
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>