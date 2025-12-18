<template>
  <div id="product-selection-popup" class="product__selection_popup">
    <BliModal :active="visibleModal" width="large">
      <BliModalHeader @close="closePopup">
        <template #title>
          <div class="product__selection_popup_container_head">
            <h5>{{$t(requestListDetails.requestType === 'ASSEMBLY_REQUEST' ? 'product_assembly.select_for_assembly'
                : 'product_assembly.select_for_disassembly')}}</h5>
          </div>
        </template>
      </BliModalHeader>
      <BliModalBody class="product__selection_popup_container">
        <div class="b-overflow-y product__selection_popup_container_content">
          <div class="product__selection_popup_container_content_filter">
            <BundlePopupFilters
              :selectedProductsListMap="selectedProductsListMap"
              @updateL3ListingResponse="updateL3listing"
              @filters-selected="filtersSelected"/>
          </div>
          <div v-if="Object.keys(selectedProductsListMap).length"
            class="product__selection_popup_container_content_count">
            {{$t('product_assembly.assembly_product_selected', {selectedCount: Object.keys(selectedProductsListMap).length})}}
          </div>
          <div class="product__selection_popup_container_content_listing">
            <l3-product-listing v-if="l3ListingResponse?.content?.length"
              :key="updateL3ListingKey"
              :l3ListingData="l3ListingResponse"
              :previousSelectedProductsListMap="selectedProductsListMap"
              @update-selected-products="updateSelectedProducts"/>
            <BliEmptyState v-else-if="isFiltersSelected && !l3ListingResponse?.content?.length" :image-src="$imgPath.brandNotFound" image-alt="no result">
              <template #empty-state-title>
                {{$t('product-listing.search-not-found')}}
              </template>
              <template #empty-state-description>
                {{$t('product-listing.search-not-found-text_keyword')}}
              </template>
            </BliEmptyState>
            <BliEmptyState v-else-if="!isFiltersSelected && !l3ListingResponse?.content?.length" :image-src="$imgPath.noProductYet" image-alt="no product">
              <template #empty-state-title>
                {{$t('product_assembly.no_product_yet')}}
              </template>
              <template #empty-state-description>
                {{$t('product_assembly.no_product_yet_subtext')}}
              </template>
            </BliEmptyState>
          </div>
        </div>
      </BliModalBody>
      <BliModalFooter long-action="true">
        <div class="product__selection_popup_container_footer">
          <div>
            <BliPagination
              v-if="Object.keys(l3ListingResponse).length && l3ListingResponse.metadata && l3ListingResponse.metadata.totalItems > l3ListingResponse.metadata.size"
              size="small"
              :total="Math.ceil(l3ListingResponse.metadata.totalItems/l3ListingResponse.metadata.size)"
              :current="l3ListingResponse.metadata.page + 1"
              @update:current="getPaginatedData"/>
          </div>
          <BliButton v-if="l3ListingResponse && l3ListingResponse.content && l3ListingResponse.content.length" size="small" width="125"
            :disabled="!Object.keys(selectedProductsListMap).length"
            @click="getRecipeForSelectedProducts">
            {{$t('bundle_product.select_product')}}
          </BliButton>
        </div>
      </BliModalFooter>
    </BliModal>
  </div>
</template>

<script type="text/javascript" src="./js/product-selection-popup.js"></script>

<style type="text/css" lang="scss" scoped>

.product__selection_popup {
  &_container {
    max-width: 884px;
    &_content {
      &_filter {
        margin: 16px 0;
      }
      &_count {
        @include font-normal(-2, 100);
        color: $black-11;
      }
    }
    &_footer {
      display: flex;
      justify-content: space-between;
    }
  }
}
</style>
