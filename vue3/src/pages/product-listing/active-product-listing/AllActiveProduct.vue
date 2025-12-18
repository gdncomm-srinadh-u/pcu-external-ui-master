<template>
  <div id="all-active-product" class="all__active_product">
    <table-dialog v-if="isOpenTableDialog"
      :tableDialogData="dialogData" />
    <bulk-process-failure-popup v-if="isOpenBulkProcessFailurePopup"
      :tableDialogData="dialogData"/>
    <dialog-box v-if="openDialog"
      :dialogBox="dialogData"
      :dialogWidth="'dialog-style'" />
    <dls-dialog-box v-if="openDlsDialog"
      :dialogData="dialogData" />
    <other-market-place-onboarding-popup v-if="openOtherMarketplaceOnboardingPopup" @close-other-marketplace-onboarding-popup="toggleOtherMarketplaceOnboardingPopup" />
    <filter-component
      mainPageName="ActivePage"
      :key="Object.keys(getBusinessPartner.company).length"
      :components="filters"
      :searchData="searchData"
      :pageActionsData = "{ isProductSelected: selectedSku.length > 0, lengthOfSelectedProducts: selectedSku.length, selectedProductName: selectedProductName }"
      :isAmphiUser="isMultiMode"
      :selectedStatus="selectedStatus"
      :tableItems="getActiveProductList.content"
      :selectedSku="selectedSku"
      :promoList="searchData.promoTypes"
      :totalItems="getActiveProductList.metadata.totalItems"
      :requestObj="{ requestBody, params }"
      @filterActions="filterActions"
      @updateElementsHeight="updateHeaderAndBoxShadowTop"
      @pageActions="pageActions"
    />
    <seller-penalty-error-popup v-if="showSellerPenaltyErrorPopup"
      :cancel-btn-text="'add-new-product.close'"
      @close-seller-penalty-popup="toggleSellerPenaltyErrorPopup"/>
    <table-component
      mainPageName="ActivePage"
      :boxShadowClassName="getBoxShadowClassName()"
      :key="getActiveProductList.requestId"
      :requestId="getActiveProductList.requestId"
      :columns="columns"
      :actions="actions"
      :options="options"
      :tableItems="getActiveProductList.content"
      :totalSelectedItems="selectedSku.length"
      :tableClass="getTableClass()"
      :isAmphiUser="isMultiMode"
      :sortingColumns="sortingColumns"
      :company="getBusinessPartner.company"
      :getIsSyncStockAndProductPermission="getIsSyncStockAndProductPermission"
      :moreActionDropDownValues="moreActionDropDownValues"
      :isUpdateElementHeight="isUpdateElementsHeight"
      :tableEditClass="getTableClass()"
      @callActions="tableActions"
    />
    <product-history v-if="openProductHistory"
      :productData="productData"
      :isLoadDLS="true"
      @closeHistoryPopUp="closeHistoryPopUp" />
    <failed-upload-product-popup v-if="openFailedUploadProductPopup">
    </failed-upload-product-popup>
    <div v-if="showOnboardingTooltip">
      <div class="onboarding__wrapper">
        <div class="onboarding__img">
          <img :src="$imgPath.campaignWarningOnBoarding" alt="On Boarding Images"/>
        </div>
        <div class="onboarding__tooltip">
          <BliOnboardingTooltip :isActive="showOnboardingTooltip"
            position="bottom-center">
            <template #onboarding-tooltip-title>
              {{$t('ra_product.registeredCampaignOnboardingTitle')}}
            </template>
            <template #onboarding-tooltip-desc>
              {{$t('ra_product.registeredCampaignOnboardingContent')}}
            </template>
            <template #onboarding-tooltip-action>
              <BliButton size="small" @click="toggleTooltip">
                {{$t('add-new-product.close')}}
              </BliButton>
            </template>
          </BliOnboardingTooltip>
        </div>
      </div>
      <div class="onboarding__mask"></div>
    </div>
    <div v-if="numberOfPages > 1" class="pagination__position">
      <BliPagination v-model:current="currentPage" size="small"
        :total="Math.ceil(getActiveProductList.metadata.totalItems/getActiveProductList.metadata.size)"
        @update:current="getPaginatedData">
      </BliPagination>
      <BliPaginationInput v-model:current="currentPage" size="small"
        :total="Math.ceil(getActiveProductList.metadata.totalItems/getActiveProductList.metadata.size)"
        @update:current="getPaginatedData">
      </BliPaginationInput>
    </div>
    <div class="dls__container active__info_banner">
      <BliBanner full-width>
        {{$t('product-listing.active-edit-warning')}}
      </BliBanner>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/all-active-product.js"></script>
<style type="text/css" lang="scss">
.all__active_product .onboarding {
  &__wrapper {
    display: flex;
    flex-direction: row;
    position: fixed;
    bottom: 20%;
    left: 30%;
    transform: translate(-50%, -40%);
    z-index: 100;
    height: auto;
    width: 550px;
    column-gap: 10px;
    .onboarding__img {
      width: auto;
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
    width: auto;
  }
}
.dls__container.active__info_banner {
  margin-top: 20px;
}
</style>
