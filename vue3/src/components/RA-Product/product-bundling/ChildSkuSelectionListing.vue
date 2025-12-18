<template>
  <div id="child-sku-listing" class="child__sku_listing">
    <div class="child__sku_listing_header">
      <div></div>
      <div>
        {{$t('bundle_product.sku_or_product_name')}}
      </div>
      <div>
        {{$t('product-listing.table_heading_columns.CATEGORY')}}
      </div>
    </div>
    <div v-if="l3ProductData.content && l3ProductData.content.length" class="child__sku_listing_table">
      <div v-for="(l3Product, index) in l3ProductData.content" :key="index" class="child__sku_listing_table_list">
        <div class="child__sku_listing_table_list_col">
          <div class="table__col1">
            <div class="col1__checkbox">
              <BliCheckbox :class="{'b-partial': isPartiallySelected(l3Product)}"
                v-model="l3Product.isL3Selected"
                :key="updateCheckboxKey"
                @update:modelValue="getL4ItemsByProductSku($event, l3Product, index)"/>
            </div>
            <div class="col1__img">
              <img :src="getImage(l3Product.imageUrl)" loading="lazy" alt="Image"/>
            </div>
          </div>
          <div class="table__col2">
            <a class="col2__sku">{{l3Product.productSku}}</a>
            <div>{{l3Product.productName}}</div>
          </div>
          <div class="table__col3">
            {{l3Product.categoryName}}
          </div>
        </div>
        <div v-if="l3Product.variantCount > 1" class="variant__listing">
          <child-sku-variant-listing
            :l3ProductData="l3Product"
            :preiviouslySelectedItemMap="selectedItemMap"
            :L4ItemsByProductSku="L4ItemsByProductSkuMap[l3Product.productSku]"
            :totalSelectedL4Count="totalSelectedL4Count"
            @updateSelectedItemMap="updateSelectedItemMap"/>
        </div>
      </div>
    </div>
    <BliEmptyState v-else-if="isFiltersSelected && !l3ProductData?.content?.length" :image-src="$imgPath.brandNotFound" image-alt="no result">
      <template #empty-state-title>
        {{$t('product-listing.search-not-found')}}
      </template>
      <template #empty-state-description>
        {{$t('product-listing.search-not-found-text')}}
      </template>
    </BliEmptyState>
    <BliEmptyState v-else-if="!isFiltersSelected && !l3ProductData?.content?.length" :image-src="$imgPath.noProductYet" image-alt="no product">
      <template #empty-state-title>
        {{$t('product_assembly.no_product_yet')}}
      </template>
      <template #empty-state-description>
        {{$t('product_assembly.no_product_yet_subtext')}}
      </template>
    </BliEmptyState>
  </div>
</template>
<script type="text/javascript" src="./js/child-sku-selection-listing.js"></script>

<style type="text/css" lang="scss" scoped>
.child__sku_listing {
  border: 1px solid $light-border-grey;
  border-radius: 8px;
  &_header {
    display: grid;
    grid-template-columns: 20% 47% auto;
    border-bottom: 1px solid $light-border-grey;
    padding: 8px 12px;
    @include font-normal(-2, 100);
    color: $black-11;
  }
  &_table {
    overflow-y: scroll;
    max-height: 300px;
    &_list {
      padding: 8px 12px;
      &:not(:last-of-type) {
        border-bottom: 1px solid $light-border-grey;
      }
      &_col {
        display: grid;
        grid-template-columns: 20% 47% auto;
      }
      .variant__listing {
        margin-top: 8px;
      }
    }
    .table__col1 {
      display: flex;
      gap: 12px;
      .col1__checkbox {
        margin-top: 7px;
      }
      .col1__img {
        img {
          width: 56px;
          height: 56px;
          border-radius: 8px;
        }
      }
    }
    .table__col2 {
      display: flex;
      flex-direction: column;
      a {
        @include font-semibold(-4, 100);
        color: $blue-2;
      }
      div {
        @include font-blue3-normal(-2, 100);
        color: $black-modal;
      }
    }
    .table__col3 {
      @include font-blue3-normal(-2, 100);
      color: $black-modal;
    }
  }
  .no__data_section {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    img {
      width: 300px;
      height: 175px;
    }
    .no__search {
      @include font-semibold(8, 100);
    }
    .no__search_text {
      margin-top: 8px;
      @include font-normal(0, 100);
      color: $breadcrumb-color;
    }
  }
}
</style>
