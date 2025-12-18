<template>
  <BliModal id="variant-search-page" mobile-fullscreen :active="visibleModal">
    <screen-loader-with-text
      v-if="showTextLoader"
      :imagePath="$imgPath.bouncingBoxLoader"
    />
    <div class="variant__search_page_header">
      <BliIconSiArrowLeft fill="#797F85" @click="$emit('closeSearchPage')"/>
      <BliSearchBar clearable prominence="secondary" @clear="resetSearchKey">
        <BliTextField v-model="searchKey"  :placeholder="$t('search-product.search')" @keyup.enter="searchVariant()"/>
      </BliSearchBar>
    </div>
    <div v-if="noResultFound && searchKey.length" class="variant__search_page_empty_results">
      <BliEmptyState :image-src="$imgPath.brandNotFound" image-alt="no result">
        <template #empty-state-title>
            {{$t('product-listing.search-not-found')}}
        </template>
        <template #empty-state-description>
            {{$t('product-listing.search-not-found-text_keyword')}}
        </template>
      </BliEmptyState>
    </div>
    <div v-else v-for="(item, index) in variantItemMap" :key="index" class="variant__search_page_search_results">
      <variant-section-mpp-off v-if="!checkMultiPickupEnabled()" :item="item" :index="index" />
      <variant-section-mpp-on v-else :item="item" :index="index" />
    </div>
    <div class="variant__page_pagination">
      <BliPagination
        v-if="Object.keys(variantItemMap).length && getL5Variants.metadata.totalItems >= getL5Variants.metadata.size"
        v-model="getL5Variants.metadata.page"
        size="small"
        :total="Math.ceil(getL5Variants.metadata.totalItems/getL5Variants.metadata.size)"
        @update:current="gotoPage"/>
    </div>
  </BliModal>
</template>
<script type="text/javascript" src="../js/mobile/variant-search-page.js"></script>
<style lang="scss" scoped>
.variant__search_page {
  overflow-y: scroll;
  &_header {
    display: flex;
    align-items: center;
    column-gap: 4px;
    padding: 16px;
    border-bottom: 1px solid $border-light-gray;
  }
  .variant__page_header {
   z-index: 1;
  }
  &_icon {
    width: 95%;
  }
  .variant__page {
    overflow-y: unset;
  }
  &_pagination {
    display: flex;
    justify-content: center;
    align-items: center;
  }
  &_empty_results {
    height:100%;
    display:flex;
    justify-content:center
  }
  &_search_results {
    overflow-y: scroll;
  }
}
</style>
