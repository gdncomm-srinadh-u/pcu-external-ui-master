<template>
  <div id="child-sku-popup" class="child__sku_popup">
    <BliModal :active="visibleModal" width="large">
      <BliModalHeader @close="closeDialog()">
        <template #title>
          <h3>{{$t('bundle_product.select_product')}}</h3>
        </template>
      </BliModalHeader>
      <BliModalBody>
        <BliBanner>
          {{$t('bundle_product.child_sku_popup_ticker')}}
        </BliBanner>
        <div class="child__sku_popup_content_filter">
          <category-filter class="category__filter"
            :categoryCodes="selectedCategories"
            @categoryFilterData="getSelectedCategoryCode">
          </category-filter>
          <div class="search__filter">
            <BliSearchBar :clearable="false" prominence="secondary" size="small">
              <BliTextField
                v-model="searchKey"
                :placeholder="$t('bundle_product.search_prod_name_or_sku')"
                @keyup.enter="searchProduct"
                @input="callOnDebounce($event)"/>
            </BliSearchBar>
          </div>
          <BliButton
            prominence="tertiary"
            size="small"
            :disabled="!searchKey && selectedCategories.length === 0"
            @click="resetFilters()">
            {{$t('bundle_product.reset')}}
          </BliButton>
        </div>
        <template #addition>
          <div class="b-overflow-y child__sku_popup_content">
            <div class="child__sku_popup_content_listing">
              <child-sku-selection-listing
                :key="updateL3Listing"
                :l3ListingData="l3ListingResponse"
                :preiviouslySelectedItemMap="selectedItemMap"
                :totalSelectedL4Count="getTotalSelectedL4Count"
                :isFiltersSelected="isFiltersSelected"
                @updateSelectedItemMap="updateSelectedItemMap"/>
            </div>
          </div>
          <div class="child__sku_popup_pagination">
            <BliPagination v-if="Object.keys(l3ListingResponse).length && l3ListingResponse.metadata && l3ListingResponse.metadata.totalItems > l3ListingResponse.metadata.size"
              size="small"
              :current="l3ListingResponse.metadata.page + 1"
              :total="Math.ceil(l3ListingResponse.metadata.totalItems/l3ListingResponse.metadata.size)"
              @update:current="getPaginatedData"/>
          </div>
        </template>
      </BliModalBody>
      <BliModalFooter long-action="true">
        <div class="child__sku_popup_footer">
          <div class="child__sku_popup_footer_count">
            {{getTotalSelectedL4Count > 0 ? `${getTotalSelectedL4Count} products selected` : ''}}
          </div>
          <div>
            <BliButton :disabled="!isAnyProductSelected" @click="closeDialog(true)">{{$t('bundle_product.select_product')}}</BliButton>
          </div>
        </div>
      </BliModalFooter>
    </BliModal>
  </div>
</template>

<script type="text/javascript" src="./js/child-sku-selection-popup.js"></script>

<style type="text/css" lang="scss" scoped>
.child__sku_popup {
  &_content {
    &_filter {
      display: flex;
      margin-top: 12px;
      column-gap: 8px;
      .category__filter {
        width: 240px;
      }
      .search__filter {
        width: 360px;
      }
    }
  }
  &_pagination {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
  &_footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    &_count {
      @include font-semibold(0, 100);
      color: $gray-1;
    }
  }
}
</style>

