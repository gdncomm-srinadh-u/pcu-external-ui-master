<template>
  <div id="product-creation" class="product__creation">
    <seller-sku-exists-error-popup v-if="isSellerSkuExistsErrorPopupOpen"
      :sellerSkuInfo="sellerSkuInfo"
      @close-seller-sku-exists-error-popup="toggleSellerSkuExistsErrorPopup"/>
    <table-dialog v-if="isOpenTableDialog"
      :tableDialogData="dialogData"/>
    <failed-upload-product-popup
      v-if="showFailedUploadProductPopUp() && !showSellerPenaltyErrorPopup"
      :isOnListingPage="false"/>
    <seller-penalty-error-popup v-if="showSellerPenaltyErrorPopup"
      :cancel-btn-text="'seller_penalty.check_product_list'"
      @close-seller-penalty-popup="redirectToActivePage"/>
    <ProductLimitPopup v-if="isMaximumLimitReached"/>
    <div v-if="showOnboardingTooltip && openOnboardingDialog && pageNames === 'flow1' && !showSellerPenaltyErrorPopup" class="onboarding" :class="{'instore__margin': activePage == 1 && isInstoreSeller}">
      <BliOnboardingTooltip type-footer="footer-stepper" :is-active="openOnboardingDialog" with-mask position="bottom-left">
        <template #onboarding-tooltip-highlight>
          <img :src="imageArray[activePage-1]" alt="on-boarding image"/>
        </template>
        <template v-if="activePage == 1 && isInstoreSeller" #onboarding-tooltip-image>
          <img :src="$imgPath.instoreOnboardingStep" alt="imagedesc">
        </template>
        <template #onboarding-tooltip-title>
          {{ titles[activePage-1] }}
        </template>
        <template #onboarding-tooltip-desc>
          {{ contents[activePage-1] }}
        </template>
        <template #onboarding-tooltip-stepper>
          <div class="onboarding-tooltip__stepper">
            <BliOnboardingTooltipStepper :class="{'b-active': step <= activeStep}"
              :active="step <= activePage"
              v-for="(step, i) in totalPages"
              :key="i" />
          </div>
          <div class="onboarding-tooltip__stepper-button">
            <BliButton color="inverted" size="small" @click="goToPreviousStep">
              {{activePage == 1 ? $t('ra_product.skip') : $t('add-bulk-product.back')}}
            </BliButton>
            <BliButton size="small" @click="goToNextStep">
              {{activePage === totalPages ? $t('add-new-product.close') : $t('add-new-product.next')}}
            </BliButton>
          </div>
        </template>
      </BliOnboardingTooltip>
    </div>
    <div v-if="pageNames === 'flow1' && showInstoreOnboardingTooltip" class="onboarding instore__margin">
      <BliOnboardingTooltip type="large-image" :is-active="showInstoreOnboardingTooltip" with-mask position="bottom-left">
        <template #onboarding-tooltip-highlight>
          <img :src="$imgPath.instoreOnboarding" alt="instore onboarding image"/>
        </template>
        <template #onboarding-tooltip-image>
          <img :src="$imgPath.instoreOnboardingStep" alt="imagedesc">
        </template>
        <template #onboarding-tooltip-title>
          {{$t('instore.onboarding_title')}}
        </template>
        <template #onboarding-tooltip-desc>
          {{$t('instore.onboarding_desc')}}
        </template>
        <template #onboarding-tooltip-action>
          <BliButton size="small" @click="toggleInstoreTooltip" width="264">
            {{$t('add-new-product.close')}}
          </BliButton>
        </template>
      </BliOnboardingTooltip>
    </div>
    <photo-gallery-popup v-if="galleryPopup.isOpen" :galleryPopupData="galleryPopup"
      :isNeedCorrection="isNeedCorrection"
      :vendorNeedCorrectionData="vendorNeedCorrectionData"
      :pageName="pageNames"
      :isWatermarkPopupOpen="isWatermarkPopupOpen"
      :vendorNeedCorrectionMap="vendorNeedCorrectionMap"
      :key="`gallery-${updateGalleryKey}`"
      :originalMainImage="originalMainImage"
      @close-gallery-popup="closeGalleryPopup"
      @upload-img-failure="uploadImgFailure"
      @toggle-watermark-popup="toggleWatermarkPopup"
      @save-images="saveImages"/>
    <wholesale-config-popup v-if="isWholesalePopupOpen" @toggle-config-popup="toggleWholesaleConfigPopup"/>
    <watermark-guideline-popup v-if="isWatermarkPopupOpen" @close-watermark-popup="toggleWatermarkPopup"/>
    <dls-dialog-box v-if="isDlsDialogBoxOpen" :dialogData="dialogData"/>
    <screen-loader-with-text
      v-if="showTextLoader"
      :imagePath="$imgPath.bouncingBoxLoader"
    />
    <div class="product__creation_header-score">
      <score-progress-header v-if="getScoringRules.productScoreRules && Object.keys(getScoringRules.productScoreRules).length"
        :showMassUploadTooltip="showMassUploadTooltip"
        :pageName="pageNames" :productDetailPageLink="getItemSkuInfo.productDetailPageLink"
        :isNeedCorrection="isNeedCorrection"/>
    </div>
    <seller-penalty-banner v-if="isSellerHavingPenalty" class="seller__penalty_banner"/>
    <div class="product__creation_content">
      <div class="sticky__tabs">
        <sticky-sidebar
          :key="`${updatePriceStockSection}${pickupPointIdsUpdate}`"
          :tabsOptionList="stickyTabs"
          :activeTab="currentActiveTab"
          @activeTabChanged="currentActiveTab = $event"
          @scrollReference="scrollToSection"/>
      </div>
      <div class="sections">
        <div class="product__info_ticker need__revision_ticker">
          <BliBanner v-if="isNeedCorrection" :status="isAllRevised ? 'success' : 'alert'" full-width
            class="need__revision_ticker_banner">
            <template #label>
              {{isAllRevised ? $t('need_correction.revised') : $t('need_correction.revision_reason')}}
            </template>
            <div v-if="getItemSkuInfo.resubmitCount >= 2" class="product__info_ticker_revise_warning">
              {{$t('need_correction.multiple_revise_warning')}}
            </div>
            <div>{{$t('need_correction.ticker_message')}}</div>
            <div v-if="!isAllRevised">{{vendorNeedCorrectionData.contentAdditionalNotes}}</div>
          </BliBanner>
        </div>
        <div v-if="pageNames!=='view' && (isBfbSeller || isInstoreSeller)" ref="sales-option" id="sales-option">
          <sales-option :key="salesOptionUpdateKey"
             :disableB2c="checkB2cForPPAccess"
             @b2cActivated="disableShipping"
             @instore="disableFreeSample"
             @b2bActivated="updateB2bActivated"/>
        </div>
        <div ref="product-info" id="product-info">
          <product-info v-if="isPageEdit"
            :key="productInfoUpdateKey"
            :pageName="pageNames"
            :isNeedCorrection="isNeedCorrection"
            :vendorNeedCorrectionData="vendorNeedCorrectionData"
            :defaultShippingConfig="defaultShippingConfig"
            :selectedProductName="selectedProduct"
            :selectedBundleRadio="selectedBundleRadio"
            :updateFreeSampleOnInstoreChange="instore"
            @dontShowRecommendation="showProductNameRecommendation"
            @made-correction-to-fields="madeCorrectionToFields"
            @freeSample="updateFreeSampleValue"
            @update-dependent-componets="updateDependentComponents"
            @getExistingProductDetails="getProductDetailsWithProductCode"
            @callOnSyncOrUnSync="callOnSyncOrUnSync"
            @getExistingProductDetailsWithProductSku="getProductDetails"
            @selectedProductName="selectedProductName"
            @productSelected="productSelected"
            @selectedBundleRadioValue="selectedBundleRadioValue"/>
          <product-info-view v-if="!isPageEdit && Object.keys(getItemSkuInfo).length"/>
        </div>
        <div v-if="!getSelectedCatCode" class="no_category_message">
          <div class="no_category_message_title">{{$t('ra_product.fill-all-fields')}}</div>
          <div class="no_category_message_content">{{$t('ra_product.fill-all-fields-content')}}</div>
        </div>
        <div v-else>
          <div ref="photo-video" id="photo-video">
            <photo-and-video v-if="isPageEdit"
              :pageName="pageNames"
              :commonGalleryImages="galleryPopup.commonImages"
              :isNeedCorrection="isNeedCorrection"
              :vendorNeedCorrectionData="vendorNeedCorrectionData"
              @made-correction-to-fields="madeCorrectionToFields"
              @update-common-images="updateCommonImages"
              @open-upload-image-popup="openGalleryPopup"
              @upload-img-failure="uploadImgFailure"
              @toggle-watermark-popup="toggleWatermarkPopup"
              @is-video-updated="isVideoUpdated"/>
            <common-images-view v-if="!isPageEdit && Object.keys(getItemSkuInfo).length"/>
          </div>
          <div ref="product-details" id="product-details">
            <product-details v-if="isPageEdit"
              :key="isB2cActivated+instore+updateDetailSectionKey"
              :isNeedCorrection="isNeedCorrection"
              :pageName="pageNames"
              :vendorNeedCorrectionData="vendorNeedCorrectionData"
              @made-correction-to-fields="madeCorrectionToFields"
              @updated-fields-for-optimisation="updatedFieldsForOptimisation"/>
            <product-details-view v-if="!isPageEdit && Object.keys(getItemSkuInfo).length"/>
          </div>
          <div ref="pickup-fbb" id="pickup-fbb">
            <store-fulfillment v-if="loadStoreFulfilmentSection && (isPageEdit || isArchived)" :freeSampleValue="freeSampleFlag"
              :selectedPickupPointsList="selectedPickupPoints"
              :selectedFbbPickupPointsList="selectedFbbPickupPoints"
              :pageName="pageNames"
              :isNeedCorrection="isNeedCorrection"
              :isArchived="isArchived"
              :pickupPointDetailsByPPCodes="pickupPointDetailsByPPCodes"
              :fbbPickupPointDetailsByPPCodes ="fbbPickupPointDetailsByPPCodes"
              :previousSelectedPickupPoint="previousSelectedPickupPoint"
              :allPickupPointsData="allPickupPoints"
              :key="`store-fulfillment-${pickupPointUpdateKey}`"
              :updatePickupPointObj="updatePickupPointObj"
              :b2cActivated="isB2cActivated"
              :instoreActivated="instore"
              :openMultiPickupPointPopup="openMultiPickupPointPopup"
              :initalFbbPickupPointLength="fbbPickupPointLength"
              :updateCncFlag="updateCncFlag"
              @update-pickup-point-fail="updatePriceStockVariantError"
              @get-l4-items="getL4Items"
              @save-default-shipping-config="saveDefaultShippingConfig"
              @default-selected-pickup-points="setDefaultSelectedPickupPoints"
              @save-selected-mutli-pickup="saveSelectedMultiPickup($event, true)"
              @save-default-settings="saveDefaultSettings"
              @update-single-pickup-default-address="updateSinglePickupDefaultAddress"
              @update-price-stock="updatePriceStockDetails"
              @no-pin-point-pickup-selected="noPinPointPickupSelected"
              @valid-pickup-points="validPickupPoints"
              @save-selected-pickup-point="saveSingleSelectedPickupPoint"
              @save-fbb-picup-point="saveSelectedFbbPickupPoint"
              @get-l4-list-to-update-fbb="getL4ListToUpdateFbb"/>
            <store-fulfillment-view v-if="loadStoreFulfilmentSection && !isArchived && !isPageEdit && Object.keys(getItemSkuInfo).length"
              class="store__fulfillment_view"
              :key="`store-fulfillment-${pickupPointUpdateKey}`"
              :pickupPointDetailsByPPCodes="pickupPointDetailsByPPCodes"
              :fbbPickupPointDetailsByPPCodes="fbbPickupPointDetailsByPPCodes"/>
          </div>
          <div ref="price-stock" id="price-stock">
            <price-stock v-if="loadStoreFulfilmentSection"
              :isArchived="isArchived"
              :pageName="pageNames"
              :key="`${getSelectedCatCode}${updatePriceStockSection}`"
              :freeSampleValue="freeSampleFlag"
              :errPageTabData="priceStockErrorData"
              :searchKeyword="searchText"
              :defaultShippingConfig="defaultShippingConfig"
              :ignoreOnInitOfEdit="ignoreOnInitOfEdit"
              :isNeedCorrection="isNeedCorrection"
              :vendorNeedCorrectionData="vendorNeedCorrectionData"
              :vendorNeedCorrectionMap="vendorNeedCorrectionMap"
              :initialDefaultAddress="initialDefaultAddress"
              :updateMultiPickupAtVariantSection="updateMultiPickupAtVariantSection"
              :updateMultiPickupPointsAtVariantSection="updateMultiPickupPointsAtVariantSection"
              :pickupPointIdsUpdate="pickupPointIdsUpdate"
              :updateFbbPickupPoint="updateFbbPickupPoint"
              :previousSelectedPickupPoint="previousSelectedPickupPoint"
              :pickupPointDetailsByPPCodes="pickupPointDetailsByPPCodes"
              :fbbPickupPointDetailsByPPCodes="fbbPickupPointDetailsByPPCodes"
              :itemFbbPickupPointDetail="itemFbbPickupPointDetails"
              :familyColourGroupMapData="familyColourGroupMap"
              :updateBundleDetailsSectionCount="updateBundleDetailsSectionCount"
              :selectedBundleRadio="selectedBundleRadio"
              :selectedExistingProductData="selectedExistingProductData"
              :ppAccessOnboardingFlag="showUserPicTickerInfoOnboardingPdp"
              :isB2cActivated="isB2cActivated"
              :isB2bActivated="isB2bActivated"
              :viewDetailTabChangeForPoKey="viewDetailTabChangeForPoKey"
              @is-mandatory-attribute="checkMandatoryAttributes"
              @closeOnboardingPpAccess="toggleOnboardingPPAccess"
              @update-family-color-group-map="updateFamilyColorGroup"
              @valid-pickup-points="validPickupPoints"
              @open-upload-image-popup="openGalleryPopup"
              @reset-variant-image-data="resetVariantImageData"
              @update-common-images="updateCommonImagesAtVariant"
              @save-pickup-point-and-go-next-page="savePickupPoints"
              @get-l5-details="getProductItemPickupPoint"
              @more-than-50-edit-variant="updateMoreThan50EditVariant"
              @varint-list-with-L5s="getVariantListWithL5s"
              @reload-distribution-section="loadDistributionSection++"/>
          </div>
          <div ref="distribution-section" id="distribution-section">
            <distribution-section v-if="isPageEdit && (isDistributionPPSelected() || (pageNames === 'edit' && isDistributionPPSelectedForEdit()))"
              :key="`${getSelectedCatCode}${loadDistributionSection}${pickupPointIdsUpdate}`"
              :isMandatoryVariantCreationAttribute="isMandatoryVariantCreationAttribute"
              :pageName="pageNames"/>
            <distribution-section-view v-if="!isPageEdit && isDistributionPPSelectedForEdit()"
              :pageName="pageNames"/>
          </div>
          <div ref="shipping" id="shipping">
            <shipping-section v-if="loadShippingSection && isPageEdit" :categoryCode="getSelectedCatCode"
              :key="isB2cActivated+instore+updateShippingSectionKey"
              :pageName="pageNames"
              :isNeedCorrection="isNeedCorrection"
              :vendorNeedCorrectionData="vendorNeedCorrectionData"
              :logisticsData="pageNames === 'flow1' || pageNames === 'flow2' ? getLogisticProducts: getItemSkuInfo.productLevel3Logistics"
              :activeFlow="pageNames === 'edit' || pageNames === 'flow2' || pageNames === 'copyProduct' ? 'pdp': (isNeedCorrection ? 'needRevision': 'flow1')"
              :defaultShippingConfig="defaultShippingConfig"
              :selectedPickupPoints="getSelectedPickupPoints()"
              :freeSampleFlag="freeSampleFlag"
              :noPinPointPickupPoint="noPinPointPickupPoint"
              :toggleShippingBopis="updateShippingSection"
              :updateShippingHeading="updateShippingHeading"
              @made-correction-to-fields="madeCorrectionToFields"
              @update-cnc-toggle="updateCncToggle"
              @scrollToPriceStockForPoStock="scrollToPriceStockForPoStock"/>
            <product-shipping-view v-if="loadShippingSection && !isPageEdit && Object.keys(getItemSkuInfo).length"
              :key="productInfoUpdateKey"/>
          </div>
        </div>
      </div>
    </div>
    <div v-if="showRegisteredCampaignOnboardingTooltip" class="register__campaign_onboarding">
      <BliOnboardingTooltip :is-active="showRegisteredCampaignOnboardingTooltip" with-mask position="bottom-left">
        <template #onboarding-tooltip-highlight>
          <img :src="$imgPath.campaignWarningOnBoarding" alt="Campaign Onboarding Images"/>
        </template>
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
    <div class="product__creation_footer" :class="{'product__creation_footer_history': isHistoryOpen, 'edit__footer': pageNames === 'edit'}">
      <product-footer
        :isArchived="isArchived"
        :key="pageNames"
        :pageName="pageNames"
        :isNeedCorrection="isNeedCorrection"
        :isValidPickupPoints="isValidPickupPoints"
        @isPageEdit='editPage()'
        @price-stock-error="sendVariantErrors"
        @isPageEditCancel='cancelForViewAndEdit()'
        @validationScroll="scrollToSection"
        @is-history-open="setHistoryOpenState"
        @save-price-stock-variants-info="savePickupPoints"
        @create-update-product-request="initCreateUpdateProductRequest"
        @error-present-product-request="errorPresentProductRequest"/>
    </div>
  </div>
</template>

<script>
import shared from './js/product-creation'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss" scoped>
.product__creation {
  position: relative;
  background: $silver-one;
  .seller__penalty_banner{
    margin-top: 16px;
  }
  .onboarding {
    position: fixed;
    z-index: 10;
    margin: 70px 0 0 370px;
  }
  .instore__margin {
    margin: 90px 0 0 370px;
  }
  .register__campaign_onboarding {
    margin-left: 370px;
  }
  &_content {
    display: flex;
    flex-direction: row;
    justify-content: center;
    background: $silver-one;
    .sticky__tabs {
      margin: 24px 24px 0 0;
    }
    .sections {
      display: flex;
      flex-direction: column;
      flex: 0;
      width: 996px;
      .product__info_ticker, .need__revision_ticker {
        padding-top: 24px ;
        &_revise_warning {
          margin-bottom: 20px;
        }
        &_banner {
          margin-bottom: 8px;
        }
      }
    }
    .store__fulfillment_view {
      margin-bottom: 20px;
    }
  }
  &_footer {
    width: 100%;
    padding: 24px 0;
    background: $white;
    display: flex;
    position: sticky;
    bottom: 0;
    z-index: 1;
    justify-content: center;
    #flow1-footer {
      display: flex;
      justify-content: center;
    }
    &_history {
      z-index: 10;
    }
  }
  &_header-score {
    top: 0;
    position: sticky;
    width: 100%;
    z-index: 3;
  }
}
.no_category_message {
  width: $pdp-new-width;
  text-align: center;
  border-radius: 8px;
  background-color: $disabled-background-grey;
  padding: 24px;
  margin-top: 18px;
  margin-bottom: 150px;
  &_title {
    @include font-semibold(2,100);
    margin-bottom: 16px;
    line-height: 24px;
    color: $black-modal
  }
  &_content {
    @include font-blue3-normal(-2,100);
    line-height: 18px;
    color:$gray-8;
  }
}
</style>
