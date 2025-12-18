<template>
  <div id="product-optimisation-filters" class="optimisation__filters">
    <category-dropdown-with-only-c1
      :selectedCategoryCode="optimiseListRequest.categoryCode"
      @selected-category-code="updateCategoryCode"
    />
    <BliSearchBar
      clearable
      size="small"
      prominence="secondary"
      class="optimisation__filters_input"
      @clear="optimiseListRequest.keyword = ''; searchByProductSku()">
      <BliTextField
        :placeholder="$t('product-listing.type-product-sku')"
        v-model="optimiseListRequest.keyword"
        @keyup="callOnDebounce"
      />
    </BliSearchBar>
    <BliButton
      prominence="tertiary"
      size="small"
      :disabled="!optimiseListRequest.keyword.length && !optimiseListRequest.categoryCode"
      @click="resetFilters"
    >
      {{$t('bundle_product.reset')}}
    </BliButton>
  </div>
</template>

<script src="./js/product-optimisation-filters.js"></script>

<style lang="scss" scoped>
.optimisation__filters {
  margin: 10px 0;
  display: flex;
  column-gap: 10px;
  align-items: center;
  &_input {
    max-width: 320px;
  }
}
</style>
