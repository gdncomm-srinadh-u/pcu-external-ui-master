<template>
  <div id="l3-product-listing" class="l3__product_listing">
    <div class="l3__product_listing_header">
      <div></div>
      <div>
        {{$t('bundle_product.sku_or_product_name')}}
      </div>
      <div>
        {{$t('product-listing.table_heading_columns.CATEGORY')}}
      </div>
      <div>
        {{$t('product_assembly.pickup_point_heading')}}
      </div>
    </div>
    <div v-if="l3ProductData.content && l3ProductData.content.length"
      class="l3__product_listing_table">
      <div v-for="(l3Product, index) in l3ProductData.content" :key="index"
        class="l3__product_listing_table_list">
        <div class="l3__product_listing_table_list_col">
          <div class="table__col1">
            <div class="col1__checkbox">
              <BliCheckbox
                v-model="l3Product.isSelected"
                :key="updateCheckboxKey"
                :class="{'b-partial': checkIfPartialL5Selected(l3Product)}"
                @update:modelValue="selectProduct($event, l3Product, index)"/>
            </div>
            <div class="col1__img">
              <img :src="getImage(l3Product.imageUrl)" loading="lazy"
                alt="Image"/>
            </div>
          </div>
          <div class="table__col2">
            <div class="col2__sku">{{l3Product.productSku}}</div>
            <div class="col2__name">{{l3Product.productName}}</div>
          </div>
          <div class="table__col3">
            {{l3Product.categoryName}}
          </div>
          <div class="table__col4">
            {{l3Product.l5Count}}
          </div>
        </div>
        <div v-if="l3Product.l5Count > 1" class="variant__listing">
          <l5-product-listing
            :l3ProductData="l3Product"
            :previouslySelectedItemSkuMap="selectedItemSkuMap"
            @update-selected-item="updateSelectedItem"
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script type="text/javascript" src="./js/l3-product-listing.js"></script>

<style type="text/css" lang="scss" scoped>
.l3__product_listing {
  border: 1px solid $light-border-grey;
  border-radius: 8px;
  &_header {
    display: grid;
    grid-template-columns: 15% 40% 20% auto;
    border-bottom: 1px solid $light-border-grey;
    padding: 8px 12px;
    @include font-blue3-normal(-2, 100);
    color: $gray-8;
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
        grid-template-columns: 15% 40% 20% auto;
      }
      .variant__listing {
        margin-top: 8px;
      }
    }
    .table__col1 {
      display: flex;
      gap: 24px;
      .col1__checkbox {
        margin-top: 7px;
      }
      .col1__img {
        img {
          width: 48px;
          height: 48px;
          border-radius: 8px;
        }
      }
    }
    .table__col2, .table__col3, .table__col4 {
      @include font-blue3-normal(-2, 100);
      line-height: 18px;
      color: $black-modal;
    }
    .table__col2 {
      display: flex;
      flex-direction: column;
      gap: 4px;
      .col2__sku {
        @include font-semibold(-4, 100);
        line-height: 16px;
        color: $blue-2;
      }
    }
  }
}
</style>
