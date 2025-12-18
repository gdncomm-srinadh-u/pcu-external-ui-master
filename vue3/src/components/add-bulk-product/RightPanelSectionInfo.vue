<template>
  <div class="right__panel_section" id="right-panel-section-info">
    <div class="right__panel_section_heading">
      <span class="right__panel_section_title">{{$t('ra_product.other_methods')}}</span>
    </div>
    <div class="right__panel_section_body">
      <BliButton v-if="checkAddProductAccess() && !isMaximumProductLimitReached" size="small" full-width
        class="right__panel_section_body_button"
        :disabled="isSellerHavingPenalty"
        @click="routeToPage('CreateNewProduct')">
        {{$t('add-new-product.header-title')}}
      </BliButton>
      <BliButton size="small" prominence="secondary"
        full-width
        class="right__panel_section_body_button"
        :disabled="isSellerHavingPenalty"
        @click="routeToPage('AddProductSearch')">
        {{$t('search-product.title')}}
      </BliButton>
    </div>
  </div>
</template>

<script src="./js/right-panel-section-info.js"></script>

<style lang="scss" scoped>
.right__panel_section {
  width: 288px;
  border: 1px solid $light-border-grey;
  border-radius: 8px;
  padding: 16px;
  &_heading {
    @include font-semibold(2,100);
    padding-bottom: 16px;
  }
  &_body {
    &_button {
      margin-bottom: 8px;
    }
  }
}
</style>
