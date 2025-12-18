<template>
  <div id="product-qr-table-component" class="product__qr_table_comp">
    <div class="product__qr_table_comp_header product__qr_table_comp_text" :class="{'product__qr_table_comp_header_col4': selectedProductQrType === 'PICKUPPOINT' || selectedProductQrType === 'ADD_TO_BAG'}">
      <BliCheckbox
        :disabled="!(productTableData.content && productTableData.content.length)"
        :model-value="getSelectAll"
        :indeterminate="(getSelectedItemPerPage?.length && getSelectedItemPerPage.length < productTableData.content.length)"
        @input="selectAllProducts"
      />
      <div>
        {{ $t('product-listing.table_heading_columns.PRODUCT_INFO')}}
      </div>
      <div>
        {{ $t('product-listing.table_heading_columns.CATEGORY')}}
      </div>
      <div v-if="selectedProductQrType === 'PICKUPPOINT' || selectedProductQrType === 'ADD_TO_BAG'">
       {{ $t('product-listing.bulk_update.pickup_point') }}
      </div>
      <div>
       {{ $t('ra_product.variant') }}
      </div>
    </div>
    <div v-if="productTableData.content && productTableData.content.length" class="table__wpr">
      <div v-for="(item, index) in productTableData.content" :key="index" class="product__qr_table_comp_content">
        <div class="product__qr_table_comp_content_row_one" :class="{'product__qr_table_comp_content_row_one_col4': selectedProductQrType === 'PICKUPPOINT' || selectedProductQrType === 'ADD_TO_BAG'}">
          <BliCheckbox class="product__qr_table_comp_content_row_one_checkbox"
            :model-value="getProductSelectedStatus(item)"
            :indeterminate="getPartialSelectionStatus(item, index)"
            :disabled="getMaxSelectionStatus && !getProductSelectedStatus(item)"
            @input="selectProduct(item)"
          />
          <div class="product__qr_table_comp_content_row_one_align">
            <div class="product__qr_table_comp_content_row_one_img">
              <img :src="getImage(item.imageUrl)" loading="lazy" alt=""/>
            </div>
            <div>
              <div class="product__qr_table_comp_text">
              {{ item.productSku }}
              </div>
              <div class="product__qr_table_comp_content_row_one_name">
              {{ item.productName }}
              </div>
            </div>
          </div>
          <div class="product__qr_table_comp_content_row_one_text">
            <span class="product__qr_table_comp_content_row_one_category">
              {{ item.categoryName }}
            </span>
          </div>
          <div class="product__qr_table_comp_content_row_one_text">
            {{ item.variantCount }}
          </div>
        </div>
        <div v-if="(selectedProductQrType === 'VARIANT' && item.variantCount > 1) || (selectedProductQrType === 'PICKUPPOINT' || selectedProductQrType === 'ADD_TO_BAG') && item.l5Count > 1"
          class="product__qr_table_comp_content_variant">
            <div class="product__qr_table_comp_content_variant_dropdown"
              :class="{'product__qr_table_comp_content_variant_expand': productTableData.content[index].itemData &&
              productTableData.content[index].itemData.length}"
              @click="clickExpand(item.productSku, index)">
              <div class="product__qr_table_comp_content_variant_dropdown_label">
                {{$t('product-detail.variants')}}
                <span class="product__qr_table_comp_content_variant_dropdown_label_count">
                  ({{item.variantCount}})
                </span>
              </div>
              <BliIconSiChevronUp
                v-if="productTableData.content[index].itemData && productTableData.content[index].itemData.length"
                fill="#006DEA"
              />
              <BliIconSiChevronDown v-else fill="#006DEA"/>
            </div>
            <product-qr-table-variant
              v-if="productTableData.content[index].itemData && productTableData.content[index].itemData.length"
              class="product__qr_table_comp_content_variant_list"
              :variantData="productTableData.content[index].itemData"
              :selectedProductData="selectedProducts"
              :selectedPickUp="selectedProductQrType === 'PICKUPPOINT' || selectedProductQrType === 'ADD_TO_BAG'"
              @selectItem="selectItem"
            />
        </div>
      </div>
    </div>
    <div v-else>
      <BliEmptyState :image-src="$imgPath.brandNotFound" image-alt="brand-not-found">
        <template #empty-state-title>
          {{$t('product-listing.we_couldnt_find')}}
        </template>
        <template #empty-state-description>
          {{$t('product-listing.try_again')}}
        </template>
      </BliEmptyState>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/product-qr-table-component.js"></script>

<style lang="scss" scoped>
.product__qr_table_comp {
  border: 1px solid $light-grey-border;
  border-radius: 8px;
  &_text {
    @include font-normal(-2, 100);
    color: $black-11;
  }
  .table__wpr {
    max-height: 200px;
    overflow-y: scroll;
  }
  &_header {
    display: grid;
    grid-template-columns: 4% 47% 22% 27%;
    border-bottom: 2px solid $light-grey-border;
    padding: 8px 12px;
    &_col4 {
      grid-template-columns: 4% 46% 18% 20% 12%
    }
  }
  &_content {
    padding: 12px;
    border-bottom: 1px solid $light-grey-border;
    &:last-child {
      border-bottom: unset;
    }
    &_row_one {
      display: grid;
      grid-template-columns: 4% 47% 22% 26%;
      &_col4 {
        grid-template-columns: 4% 46% 38% 12%;
      }
      &_img {
        border: 1px solid $light-grey-border;
        border-radius: 4px;
        width: 48px;
        height: 48px;
        img {
          width: 48px;
          height: 46px;
          border-radius: 4px;
        }
      }
      &_align {
        display: flex;
        column-gap: 12px;
      }
      &_name {
        @include font-semibold(-2, 100);
        color: $black-60;
        max-width: 280px;
        word-break: break-word;
      }
      &_text {
        @include font-normal(-2, 100);
      }
      &_checkbox {
        padding-top: 12px;
      }
      &_category {
        max-width: 90px;
        word-break: break-word;
      }
    }
    &_variant {
      padding: 12px 12px 12px 32px;
      &_list {
        max-height: 256px;
        overflow-y: scroll;
      }
      &_dropdown {
        background: $silver-one;
        padding: 12px;
        border-radius: 8px;
        display: flex;
        justify-content: space-between;
        cursor: pointer;
        &_label {
          @include font-semibold(-2,100);
          color: $breadcrumb-color;
          &_count {
            color: $black-11;
          }
        }
      }
      &_expand {
        border-radius: 8px 8px 0px 0px;
        border-bottom: 1px solid $light-grey-border;
      }
    }
  }
}
</style>
