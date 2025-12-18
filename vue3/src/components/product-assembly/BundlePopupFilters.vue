<template>
  <div class="bundle__popup_filters" id="bundle-popup-filters">
    <category-filter class="category__dropdown" :class="{'category__dropdown_transfer' : !isTransferRequestForm}"
      :categoryCodes="childSkuListingPayload.categoryCodes"
      @categoryFilterData="getSelectedCategoryCode"/>
    <BliDropdown v-if="!isTransferRequestForm" v-model="selectedPickupPoint"
      :autoclose="false">
      <template #trigger>
        <BliDropdownTrigger prominence ="secondary" size="small"
          v-model="selectedPickupPointName"
          :label="$t('product_assembly.warehouse')">
        </BliDropdownTrigger>
      </template>
      <template #tray-search-bar>
        <BliSearchBar size="small" :clearable="false">
          <BliTextField v-model="searchText" :placeholder="$t('product-listing.search-store-warehouse')"
            @keyup="callOnPickupPointDebounce(searchText)"/>
        </BliSearchBar>
      </template>
      <template #tray>
        <BliLists v-if="pickupPointList.length" v-model="selectedPickupPoint" scrollable multi-select>
          <BliList v-for="(pickupPoint, index) in pickupPointList"
            :key="index" :value="pickupPoint.code" @listClick="selectPickupPoints(pickupPoint)">
            {{pickupPoint.name}}
          </BliList>
        </BliLists>
      </template>
    </BliDropdown>
    <div class="search__field" >
      <BliSearchBar size="small" prominence="secondary" :clearable="false">
        <BliTextField v-model="childSkuListingPayload.searchKey"
          :placeholder="$t('product_assembly.search_product_sku')"
          @keyup.enter="isTransferRequestForm ? getSearchedProductList : getL3ProductListing"
          @input="callOnDebounce($event)"/>
      </BliSearchBar>
    </div>
    <div v-if="showReset" @click="resetFilterValues">
      <BliButton color="inverted" size="small">{{$t('bundle_product.reset')}}</BliButton>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/bundle-popup-filters.js"></script>

<style type="text/css" lang="scss" scoped>
.bundle__popup_filters {
  display: flex;
  column-gap: 8px;
  .category__dropdown, .category__dropdown_transfer {
    width: 200px;
  }
  .search__field {
    width: 304px;
  }
}
</style>
