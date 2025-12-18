<template>
  <div id="mweb-product-creation" class="product__creation">
    <failed-upload-product-popup v-if="showFailedUploadProductPopUp()" :isOnListingPage="false"/>
    <screen-loader-with-text
      v-if="showTextLoader"
      :imagePath="$imgPath.bouncingBoxLoader"
    />
    <div class="product__creation_header">
      <div class="product__creation_header__left" @click="openMwebClosePopup()">
        <BliIconArrowLeft fill="rgba(0, 0, 0, 0.38)"/>
        <div class="product__creation_header__left__name"> {{$t('bread-crumb.add-product')}} </div>
      </div>
      <div :class="[pageNames === 'flow1' || pageNames === 'edit' ? 'preview__disable' : 'preview']"
        @click="openPreviewProduct()">
        <BliIconNewWindow />
      </div>
      <dls-dialog-box v-if="isDlsDialogBoxOpen" :dialogData="dialogData"/>
    </div>
    <div v-if ="showOnboardingTooltip && openOnboardingDialog && pageNames === 'flow1'">
      <div class="onboarding__wrapper">
        <div class="onboarding__img">
          <img :src="imageArrayMobile[activePage-1]" alt="On Boarding Images"/>
        </div>
        <div class="onboarding__tooltip">
          <!-- <BliTooltipOnboarding
            :confirmation-text="confirmation_text"
            :skip-text="this.activePage !== totalPages ? skip : ''"
            :onboarding-titles="titles"
            :onboarding-contents="contents"
            :activePage.sync="activePage"
            :total-pages="totalPages"
            :visible-onboarding="showOnboardingTooltip"
            @nextClick="goToNextStep"
            @prevClick="goToPreviousStep"
            @skipClick="toggleTooltip"
            @confirmationClick="toggleTooltip" /> -->
        </div>
      </div>
      <div class="onboarding__mask"></div>
    </div>
    <watermark-guideline-popup v-if="isWatermarkPopupOpen"
      :isMobile="true"
      @close-watermark-popup="toggleWatermarkPopup"/>
    <photo-gallery-popup-mobile v-if="galleryPopup.isOpen" :galleryPopupData="galleryPopup"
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
      @save-images="saveImages"
      @close-photo-gallery-popup="closePhotoGalleryPopup"/>
    <div class="product__creation_content">
      <div class="sections">
        <div ref="product-info" id="product-info">
          <product-info-mobile v-if="isPageEdit"
            :key="productInfoUpdateKey"
            :pageName="pageNames"
            :isNeedCorrection="isNeedCorrection"
            :vendorNeedCorrectionData="vendorNeedCorrectionData"
            :defaultShippingConfig="defaultShippingConfig"
            @dontShowRecommendation="showProductNameRecommendation"
            @made-correction-to-fields="madeCorrectionToFields"
            @freeSample="updateFreeSampleValue"
            @update-dependent-componets="updatePriceStockDetails"
            @getExistingProductDetails="getProductDetailsWithProductCode"
            @callOnSyncOrUnSync="callOnSyncOrUnSync"/>
          <product-info-view v-if="!isPageEdit && Object.keys(getItemSkuInfo).length"/>
        </div>
        <div v-if="!getSelectedCatCode" class="no_category_message">
          <div class="no_category_message_title">{{$t('ra_product.fill-all-fields')}}</div>
          <div class="no_category_message_content">{{$t('ra_product.fill-all-fields-content')}}</div>
        </div>
        <div v-else>
          <div ref="photo-video" id="photo-video">
            <photo-and-video-mobile v-if="photoAndVideoSectionEdit"
              :pageName="pageNames"
              :commonGalleryImages="galleryPopup.commonImages"
              :isNeedCorrection="isNeedCorrection"
              :vendorNeedCorrectionData="vendorNeedCorrectionData"
              @made-correction-to-fields="madeCorrectionToFields"
              @update-common-images="updateCommonImages"
              @open-upload-image-popup="openGalleryPopup"
              @upload-img-failure="uploadImgFailure"
              @toggle-watermark-popup="toggleWatermarkPopup"
              @close-current-popup="closeCurrentPopup"
              />
            <photo-and-video-mobile-view v-else
              @open-photo-video-edit="openPhotoVideoEdit"/>
            <common-images-view v-if="!isPageEdit && Object.keys(getItemSkuInfo).length"/>
          </div>
          <div ref="product-details" id="product-details">
            <product-details-mobile-view
              :isNeedCorrection="isNeedCorrection"
              :pageName="pageNames"
              :vendorNeedCorrectionData="vendorNeedCorrectionData"
              @made-correction-to-fields="madeCorrectionToFields"/>
          </div>
          <div ref="pickup-fbb" id="pickup-fbb">
            <store-fulfillment-mobile v-if="false"
              :freeSampleValue="freeSampleFlag"
              :selectedPickupPointsList="selectedPickupPoints"
              :pageName="pageNames"
              :isNeedCorrection="isNeedCorrection"
              :isArchived="isArchived"
              :pickupPointDetailsByPPCodes="pickupPointDetailsByPPCodes"
              :key="`store-fulfillment-${pickupPointUpdateKey}`"
              @update-pickup-point-fail="updatePriceStockVariantError"
              @get-l4-items="getL4Items"
              @save-default-shipping-config="saveDefaultShippingConfig"
              @default-selected-pickup-points="setDefaultSelectedPickupPoints"
              @save-selected-mutli-pickup="saveSelectedMultiPickup"
              @save-default-settings="saveDefaultSettings"
              @update-single-pickup-default-address="updateSinglePickupDefaultAddress"
              @update-price-stock="updatePriceStockDetails"
              @no-pin-point-pickup-selected="noPinPointPickupSelected"
              @valid-pickup-points="validPickupPoints"/>
              <store-fulfillment-mobie-view :selectedPickupPointsList="selectedPickupPoints"
              :pageName="pageNames"
              :isNeedCorrection="isNeedCorrection"
              :isArchived="isArchived"
              :pickupPointDetailsByPPCodes="pickupPointDetailsByPPCodes"
              :merchantDefaultPickup="merchantDefaultPickup"
              :previousSelectedPickupPoint="previousSelectedPickupPoint"
              :key="`store-fulfillment-${pickupPointUpdateKey}`"
              @update-pickup-point-fail="updatePriceStockVariantError"
              @get-l4-items="getL4Items"
              @save-default-shipping-config="saveDefaultShippingConfig"
              @default-selected-pickup-points="setDefaultSelectedPickupPoints"
              @save-selected-mutli-pickup="saveSelectedMultiPickup"
              @save-default-settings="saveDefaultSettings"
              @update-single-pickup-default-address="updateSinglePickupDefaultAddress"
              @update-price-stock="updatePriceStockDetails"
              @no-pin-point-pickup-selected="noPinPointPickupSelected"
              @valid-pickup-points="validPickupPoints"/>
          </div>
          <div ref="price-stock" id="price-stock-mobile">
            <price-and-stock-mobile-view :pageName="pageNames" @open-price-model="openPriceStockModal"/>
            <price-stock-mobile
              v-show="showPriceModal"
              :isArchived="isArchived"
              :pageName="pageNames"
              :key="`${getSelectedCatCode}${updatePriceStockSection}`"
              :freeSampleValue="freeSampleFlag"
              :errPageTabData="priceStockErrorData"
              :searchKeyword="searchText"
              :defaultShippingConfig="defaultShippingConfig"
              :isNeedCorrection="isNeedCorrection"
              :vendorNeedCorrectionData="vendorNeedCorrectionData"
              :vendorNeedCorrectionMap="vendorNeedCorrectionMap"
              :initialDefaultAddress="initialDefaultAddress"
              :updateMultiPickupAtVariantSection="updateMultiPickupAtVariantSection"
              :pickupPointIdsUpdate="pickupPointIdsUpdate"
              @open-upload-image-popup="openGalleryPopup"
              @update-common-images="updateCommonImagesAtVariant"
              @save-pickup-point-and-go-next-page="savePickupPoints"
              @get-l5-details="getProductItemPickupPoint"
              @varint-list-with-L5s="getVariantListWithL5s"
              @close-price-modal="closePriceStockModal"/>
          </div>
          <div ref="product-shipping" id="product-shipping-mobile">
            <product-shipping-mobile-view
              @open-product-shipping-section="openProductShippingSection"/>
            <product-shipping-mobile v-if="openProductShipping" :categoryCode="getSelectedCatCode"
              :isNeedCorrection="isNeedCorrection"
              :vendorNeedCorrectionData="vendorNeedCorrectionData"
              :logisticsData="pageNames === 'flow1' || pageNames === 'flow2' ? getLogisticProducts: getItemSkuInfo.productLevel3Logistics"
              :activeFlow="pageNames === 'edit' || pageNames === 'flow2' || pageNames === 'copyProduct' ? 'pdp': (isNeedCorrection ? 'needRevision': 'flow1')"
              :defaultShippingConfig="defaultShippingConfig"
              :selectedPickupPoints="getSelectedPickupPoints()"
              :freeSampleFlag="freeSampleFlag"
              :noPinPointPickupPoint="noPinPointPickupPoint"
              @made-correction-to-fields="madeCorrectionToFields"
              @closeProductShipppingSection="closeProductShipppingSection"
            />
          </div>
        </div>
      </div>
    </div>
    <div class="product__creation_footer">
    <div>
      <score-bar-creation-mobile v-if="getScoringRules.productScoreRules && Object.keys(getScoringRules.productScoreRules).length"/>
    </div>
      <div class="product__creation_footer_wpr">
        <div>
          <BliButton class="product__creation_footer_wpr_save" outline color="info">
            <BliIconDocument fill="#006DEA"/><span class="product__creation_footer_wpr_save_text">{{$t('ra_product.save_draft')}}</span>
          </BliButton>
        </div>
        <div>
          <BliButton class="product__creation_footer_wpr_submit" color="info">
            {{$t('need_correction.submit')}}
          </BliButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import shared from './js/product-creation'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss" scoped>
.product__creation {
  .onboarding {
    &__wrapper {
      width: 100%;
      position: fixed;
      top: 30%;
      left: 54%;
      transform: translate(-50%, -40%);
      z-index: 100;
      height: auto;
      .onboarding__img {
        position: relative;
      }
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
    &__tooltip {
      width: 82%;
      margin-top: 10px;
      margin-left: 6px;
      position: relative;
    }
  }
  &_footer {
    bottom: 0;
    position: sticky;
    width: 100%;
    &_wpr {
      padding: 4%;
      background-color: $white;
      display: flex;
      justify-content: space-between;
      &_save {
        padding: 7px 30px;
        &_text {
          margin-left: 12px;
        }
      }
      &_submit {
        padding: 7px 50px;
      }
    }
  }
}
.product__creation_header {
  position: sticky;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 16px;
  height: 54px;
  box-shadow: 0px 1px 6px $black-12;
  &__left {
    display: flex;
    justify-content: space-between;
    &__name {
      @include font-bold(2,100);
      padding-left: 20px;
    }
  }
}
.preview {
  color: $bondi-blue;
  &__disable {
    color: $cool-grey;
    pointer-events: none;
  }
}
</style>
