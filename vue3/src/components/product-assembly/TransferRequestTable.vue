<template>
  <div id="transfer-request-table" class="transfer__request_table">
    <div class="transfer__request_table_headings column__grid">
      <div v-for="(heading, index) in tableColumnHeadings" :key="index" class="column__heading">
        <div>{{$t(`product_assembly.${heading}`)}}</div>
      </div>
    </div>
    <div class="transfer__request_table_content">
      <div class="column__grid">
        <div class="warehouse__dropdown">
          <BliDropdown
            v-model="selectedWarehouseCode">
            <template #trigger>
              <BliDropdownTrigger
                prominence="secondary"
                size="small"
                v-model="selectedWarehouseName"
                :error="showErrors && !selectedWarehouseCode.length"
                :help-text-status="showErrors && !selectedWarehouseCode.length ? 'error' : ''"
                :placeholder="$t('product_assembly.select_warehouse')">
                <template #help-text v-if="showErrors && !selectedWarehouseCode.length">
                  {{$t('product_assembly.must_be_filled')}}
                </template>
              </BliDropdownTrigger>
            </template>
            <template #tray>
              <BliLists scrollable mandatory v-model="selectedWarehouseCode">
                <BliList v-for="(warehouse, warehouseIndex) in getWarehouseLocationLists" :key="warehouseIndex" :value="warehouse.code"
                  @listClick="getStockForSelectedWarehouse(warehouse)">
                  {{warehouse.text}}
                </BliList>
              </BliLists>
            </template>
          </BliDropdown>
        </div>
        <div class="item__info">
          <div class="item__info_img"><img :src="getImagePath(selectedProducts.selectedProductAtStep1.imageUrl)" alt="Image"/></div>
          <div class="item__info_detail">
            <div class="item__info_detail_sku">
              <a :href="selectedProducts.selectedProductAtStep1.pdpUrl" target="_blank" rel="noopener noreferrer">{{selectedProducts.selectedProductAtStep1.itemSku}}</a>
            </div>
            <div class="item__info_detail_name">{{selectedProducts.selectedProductAtStep1.itemName}}</div>
            <div class="item__info_detail_category">
              <span class="category__label">{{$t('add-new-product.category')}}: </span>
              <span class="category__name">{{selectedProducts.selectedProductAtStep1.categoryName}}</span>
            </div>
          </div>
        </div>
        <div class="available__stock" :key="updateAvailableStockCount">
          {{availableStockMap[selectedProducts.selectedProductAtStep1?.itemSku]}}
        </div>
        <div class="item__info">
          <div class="item__info_img"><img :src="getImagePath(selectedProducts.selectedProductAtStep2.imageUrl)" alt="Image"/></div>
          <div class="item__info_detail">
            <div class="item__info_detail_sku">
              <a :href="selectedProducts.selectedProductAtStep2.pdpUrl" target="_blank" rel="noopener noreferrer">{{selectedProducts.selectedProductAtStep2.itemSku}}</a>
            </div>
            <div class="item__info_detail_name">{{selectedProducts.selectedProductAtStep2.itemName}}</div>
            <div class="item__info_detail_category">
              <span class="category__label">{{$t('add-new-product.category')}}: </span>
              <span class="category__name">{{selectedProducts.selectedProductAtStep2.categoryName}}</span>
            </div>
          </div>
        </div>
        <div class="available__stock">
          {{availableStockMap[selectedProducts.selectedProductAtStep2?.itemSku]}}
        </div>
        <div class="transferred_stock">
          <BliField
            prominence="secondary"
            size="small"
            :clearable="false"
            :error="(showErrors && !transferredStock) || transferredStock > getFeatureSwitchData.maxStockLimit"
            :help-text-status="(showErrors && !transferredStock) || transferredStock > getFeatureSwitchData.maxStockLimit ? 'error' : ''">
            <BliTextField
              name="merchant-sku"
              min="0"
              type="number"
              v-model="transferredStock"
              @update:modelValue="updateTransferredStock"/>
              <template v-if="(showErrors && !transferredStock) || transferredStock > getFeatureSwitchData.maxStockLimit" #help-text>
                {{showErrors && !transferredStock ? `${$t('wholesale-section.min-quantity')}: 1.` :
                `${$t('add-new-product.max-stock')} ${getFeatureSwitchData.maxStockLimit}`}}
              </template>
          </BliField>
        </div>
      </div>
    </div>
  </div>
</template>
<script type="text/javascript" src="./js/transfer-request-table.js"></script>

<style type="text/css" lang="scss" scoped>
.transfer__request_table {
  border: 1px solid $light-border-grey;
  border-radius: 8px;
  width: 1152px;
  margin: 16px 0;
  .column__grid {
    display: grid;
    grid-template-columns: 20.87% 23.4% 9.66% 23.4% 9.66% auto;
  }
  &_headings {
    .column__heading {
      margin: 8px 12px;
    }
    border-bottom: 1px solid $light-border-grey;
    @include font-blue3-normal(-2, 100);
    line-height: 18px;
    color: $gray-8;
  }
  &_content {
    .item__info {
      width: 275px;
      padding: 12px;
      display: flex;
      column-gap: 8px;
      &_img {
        img {
          width: 48px;
          height: 48px;
          border-radius: 8px;
        }
      }
      &_detail {
        width: 195px;
        display: flex;
        flex-direction: column;
        row-gap: 4px;
        &_sku {
          a {
            @include font-semibold(-4, 100);
            color: $blue-2;
            line-height: 16px;
          }
        }
        &_name {
          word-break: break-word;
          @include font-blue3-normal(-2, 100);
          color: $black-modal;
          line-height: 18px;
        }
        &_category {
          display: flex;
          column-gap: 2px;
          .category__name {
            word-break: break-word;
            color: $gray-8;
          }
          .category__label {
            color: $icon-light-gray;
          }
        }
      }
    }
    .available__stock {
      padding: 12px;
    }
    .warehouse__dropdown {
      padding: 5px 0 0 12px;
      width: 216px;
    }
    .transferred_stock {
      padding: 5px 0 0 12px;
      width: 128px;
    }
  }
}
</style>
