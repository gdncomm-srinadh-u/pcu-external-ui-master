<template>
  <div id="filters" class="filters"
    :class="{'inactive__filter': mainPageName === 'InActivePage' || mainPageName === 'ActivePage',
      'popup__high_index': isBulkArchive || openDialog || isOpenTableDialog,
      'filters__qr_onboarding': toggleQrOnboardingMasking,
      'inprogress__filter': (mainPageName === 'InProcessPage' && getBusinessPartner.productLimitEnabled)}"
      :style="cssVars"
      >
    <bulk-archive v-if="isBulkArchive"
      :requestObj="requestObj"
      @closeBulkUpload="closeBulkUpload" />
    <user-pic-pickup-point-popup
      v-if="openPickupPointPopUp"
      :selectedPickupPoints="selectedPickupPoints"
      @close="togglePickupPointPopup"
      @savePickupPoints="savePickupPointsFromPopup"
    />
    <dls-dialog-box v-if="openDialog" :dialogData="dialogData"/>
    <table-dialog v-if="isOpenTableDialog"
      :tableDialogData="dialogData" />
    <div
      class="filter flex__column">
      <div class="filter__wrpr">
        <div class="left__filter_container">
          <category-filter class="category"
            :categoryCodes="selectedCategories"
            @categoryFilterData="getSelectedCategoryCode"
            v-if="showComponent('category')"></category-filter>
          <BliDropdown v-if="isB2bSeller && mainPageName === 'ActivePage'" class="left__filter_container_dropdown sales__option" v-model="salesOptionSelectedValue"
            @update:modelValue="selectedSalesOption">
            <template #trigger>
              <BliDropdownTrigger prominence="secondary"
                size="small"
                v-model="salesOptionSelectedValue"
                :label="$t('b2b.sales_option')">
              </BliDropdownTrigger>
            </template>
            <template #tray>
              <BliLists v-model="salesOptionSelectedValue">
                <BliList v-for="(item, index) in salesOptionFilterValues" :key="index" :value="item.value">
                  {{$t(item.text)}}
                </BliList>
              </BliLists>
            </template>
          </BliDropdown>
          <div v-if="showComponent('store')" class="left__filter_container_dropdown">
            <BliDropdown
              v-model="pickupPointFilterSelectedValues"
              :autoclose="false"
            >
              <template #trigger>
                <BliDropdownTrigger
                  prominence="secondary"
                  size="small"
                  v-model="pickupPointFilterSelectedValues"
                  :label="$t(searchData.placeholders['pickupPoint'])"
                  @focus="togglePickupPointPopup()">
                </BliDropdownTrigger>
              </template>
            </BliDropdown>
          </div>
          <div v-if="showComponent('promo')">
            <BliDropdown
              class="left__filter_container_dropdown promo__filter"
              v-model="selectedPromos"
              :autoclose="false"
              @blur="setPickUpPointCodes('selectedPromos'); updateFilterName('selectedPromoText')">
              <template #trigger>
                <BliDropdownTrigger prominence="secondary"
                  size="small"
                  v-model="selectedPromoText"
                  :label="$t(searchData.placeholders['promo'])">
                </BliDropdownTrigger>
              </template>
              <template #tray>
                <BliLists v-if="promoListFilterValues.length" v-model="selectedPromos" multi-select>
                  <BliList v-for="(promoItem, index) in promoListFilterValues"
                    :key="index" :value="promoItem.code" @listClick="selectPickUpPoints(promoItem.code, 'selectedPromos')">
                    {{$t(promoItem.name)}}
                  </BliList>
                </BliLists>
              </template>
            </BliDropdown>
          </div>
          <search-component
            :searchData="filterData"
            :resetSearchKey="resetSearchKey"
            @searchProductName="itemSearch"
            @productNameSelected="getSelectedProductName"
            v-if="showComponent('search')"/>
          <div v-if="Object.keys(searchData).length" @click="searchProducts">
            <BliButton size="small">
              <template #item-leading>
                <BliIconSiSearch/>
              </template>
            </BliButton>
          </div>
          <div v-if="showReset" class="reset" @click="resetFilters"><a class="reset__link">Reset</a></div>
        </div>
        <div class="right__filter_container">
          <BliTooltip position="bottom-center" :hover-content="true">
            <template #label>
              <BliButton
                v-if="showComponent('singleAction')"
                prominence="secondary"
                size="small"
                :disabled="!pageActionsData.isProductSelected || (isMaximumProductLimitReached && !(pageActionsData.singleAction?.name === 'delete'))"
                @click="callOnSingleAction(pageActionsData.singleAction.name)">
                {{$t(pageActionsData.singleAction.placeHolder)}}
              </BliButton>
            </template>
            <template #content v-if="isMaximumProductLimitReached && !(pageActionsData.singleAction?.name === 'delete')">
              <ProductLimitTooltip/>
            </template>
          </BliTooltip>
          <bulk-actions
            v-if="showComponent('bulkAction')"
            :bulkActionOptions="updatedBulkOptions"
            @bulkAction="bulkAction"
            @qrOnboardingMasking="qrOnboardingMasking"
          />
          <product-creation/>
        </div>
      </div>
      <div v-if="showTotalCount && showReset" class="total__items">
        {{totalItems}} {{$t('product-listing.found')}}
      </div>
    </div>
  </div>
</template>
<script src="./js/filters.js"></script>
<style lang="scss">
  .filters {
    top: calc(41px + var(--tickerOffSet));
    background: $white;
    position: sticky;
    padding-bottom: 16px;
    z-index: 5;
    .blu-dropdown__value {
      overflow: hidden;
      text-overflow: ellipsis;
    }
    &__qr_onboarding {
      z-index: 11;
    }
  }
  .filter {
    width: 1200px;
    margin: 0 auto;
    &__wrpr {
      padding-top: 16px;
      display: flex;
      align-items: center;
    }
  }
  .inactive__filter {
    top: calc(102px + var(--tickerOffSet));
  }
  .popup__high_index {
    z-index: 15;
  }
  .inprogress__filter {
    margin-top: calc(var(--tickerOffSet));
  }
  .reset {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 32px;
    cursor: pointer;
    &__link {
      @include font-semibold(-2, 100);
      color: $blue-2;
    }
  }
  .search__img {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 34px;
    background: white;
    border: 1px solid $light-grey-border;
    border-radius: 4px;
    cursor: pointer;
    &_icon {
      position: relative;
      height: 18px;
      width: 18px;
    }
  }
  .left__filter_container {
    width: 75%;
    display: flex;
    column-gap: 5px;
    font-size: 14px;
    &_dropdown {
      width: 160px;
    }
    .sales__option, .promo__filter {
      width: 120px;
    }
  }
  .right__filter_container {
    width: 25%;
    display: flex;
    justify-content: end;
    column-gap: 8px;
  }
  .single-action {
    @include font-normal(-2, 100);
    color: $cerulean-two;
    min-width: 116px;
    max-height: 32px;
    background: $white;
    border-radius: 4px;
    border: 1px solid $silver-twelve;
    cursor: pointer;
    &:disabled {
      color: $silver-twelve;
      border: 1px solid $light-border-grey;
      cursor: not-allowed;
    }
    &:focus, &:active {
      outline: none;
    }
  }
  .flex__column {
    display: flex;
    flex-direction: column;
  }
  .total__items {
    color: #858585;
    font-size: 14px;
    margin-top: 10px;
  }
  .warehouse__btn {
    width: 176px;
    justify-content: space-between;
  }
  .filter__btn {
    width: 111px;
    justify-content: space-between;
  }
</style>
