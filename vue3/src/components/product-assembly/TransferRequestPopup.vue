<template>
  <div class="transfer__request_popup" id="transfer-request-popup">
    <BliModal :active="visibleModal" width="large">
      <BliModalHeader @close="emitClosePopup()">
        <template #title>
          {{$t(`product_assembly.${activeStep === 1 ? 'transfer_from' : 'transfer_to'}`)}}
        </template>
      </BliModalHeader>
      <BliModalBody class="transfer__request_popup_container">
        <div class="transfer__request_popup_container_content">
          <BliStepperSimple v-model:current="activeStep" :total="totalStep"/>
          <div class="transfer__request_popup_container_content_filters">
            <BundlePopupFilters @selected-filters="selectedFilters" @updateL3ListingResponse="updateL3listing"/>
            <!-- add filter compenent here -->
            <!-- have to get 'searchKey', 'selectedCategories' data as prop from filter component -->
          </div>
          <div class="transfer__request_table">
            <div class="transfer__request_table_header">
              <span>{{$t('ra_product.product-info')}}</span>
              <span>{{$t('product-listing.table_heading_columns.CATEGORY')}}</span>
              <span>{{$t('add-new-product.variant')}}</span>
            </div>
            <div v-if="l3ListingResponseMap.content && l3ListingResponseMap.content.length" class="transfer__request_table_content">
              <div v-for="(l3Product, index) in l3ListingResponseMap.content" :key="index"
                class="transfer__request_table_content_list"
                :class="{'highlight__selected_row': l3Product.variantCount === 1 && (l3Product.productSku === selectedProducts[getFlagBasedOnActiveStep].productSku)}">
                <div class="transfer__request_table_content_list_col" @click="selectedItem(l3Product)">
                  <div class="table__col1">
                    <div class="col1__img">
                      <img :src="getImage(l3Product.imageUrl)" loading="lazy" alt="Image"/>
                    </div>
                    <div class="table__col2">
                      <div class="col1__sku">{{l3Product.productSku}}</div>
                      <div class="col1__name">{{l3Product.productName}}</div>
                    </div>
                  </div>
                  <div>{{l3Product.categoryName}}</div>
                  <div>{{l3Product.variantCount}}</div>
                </div>
                <BliAccordions v-if="l3Product.variantCount > 1" multi-select v-model="l3Product.openAccordion" class="variant__listing_accordion">
                  <BliAccordion size="small" :value="index" @click="getL4ProductList(l3Product.openAccordion, l3Product.productSku)"
                    class="variant__listing_accordion_item">
                    <BliAccordionHeader>
                      <template #text>
                        {{$t('bundle_product.variant_count', {variantCount: l3Product.variantCount})}}
                      </template>
                    </BliAccordionHeader>
                    <BliAccordionContent class="variant__listing_accordion_content">
                      <div class="variant__list" :key="updateL4ListingTableCount">
                        <div v-for="(item, l4Index) in l4ListingResponseMap[l3Product.productSku]" :key="l4Index" class="variant__list_item">
                          <div class="variant__list_item_detail"
                            :class="{'highlight__selected_row': item.itemSku === selectedProducts[getFlagBasedOnActiveStep].itemSku }"
                            @click="selectedItem(item, true)">
                            <div class="col1__img"><img :src="getImage(item.mainImageUrl)" alt="Image"></div>
                            <div class="table__col2">
                              <div class="col1__sku">{{item.itemSku}}</div>
                              <div class="col1__name">{{item.itemName}}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </BliAccordionContent>
                  </BliAccordion>
                </BliAccordions>
              </div>
            </div>
          </div>
        </div>
      </BliModalBody>
      <BliModalFooter class="transfer__request_popup_container_footer">
        <div>
          <BliPagination
            v-if="Object.keys(l3ListingResponseMap).length && l3ListingResponseMap.metadata && (l3ListingResponseMap.metadata.totalItems > l3ListingResponseMap.metadata.size)"
            size="small"
            :total="Math.ceil(l3ListingResponseMap.metadata.totalItems/l3ListingResponseMap.metadata.size)"
            :current="l3ListingResponseMap.metadata.page + 1"
            @update:current="getPaginatedData"/>
        </div>
        <BliButton v-if="activeStep === 1" size="small"
          :disabled="isButtonDisabled(selectedProducts.selectedProductAtStep1)"
          @click="updateStepperValue(2)">
          {{$t('add-new-product.next')}}
        </BliButton>
        <BliButton v-if="activeStep === 2" size="small"
          :disabled="isButtonDisabled(selectedProducts.selectedProductAtStep2)"
          @click="updateSelectedProduct()">
          {{$t('add-existing-product.product-data.select')}}
        </BliButton>
      </BliModalFooter>
    </BliModal>
  </div>
</template>

<script src="./js/transfer-request-popup.js"></script>

<style lang="scss" scoped>
.transfer__request_popup {
  &_container {
    &_content {
      &_filters {
        margin: 16px 0;
      }
      .transfer__request_table {
        border: 1px solid $light-border-grey;
        border-radius: 8px;
        @include font-normal(-2, 100);
        &_header {
          display: grid;
          grid-template-columns: 49.23% 27.25% auto;
          column-gap: 12px;
          border-bottom: 1px solid $light-border-grey;
          padding: 8px 12px;
          color: $black-11;
        }
        &_content {
          overflow-y: scroll;
          max-height: 440px;
          &_list {
            padding: 12px;
            &:hover {
              cursor: pointer;
              background-color: $selected-background-color;
            }
            &:not(:last-of-type) {
              border-bottom: 1px solid $light-border-grey;
            }
            &_col {
              display: grid;
              word-break: break-word;
              grid-template-columns: 49.23% 27.25% auto;
              column-gap: 12px;
            }
            .blu-accordion.b-active .variant__listing_accordion_content.blu-accordion__content {
              max-height: 460px;
            }
            .variant__listing_accordion {
              margin-top: 8px;
              border-radius: 8px;
              border: 1px solid $light-border-grey;
              &_item {
                background: $silver-seashell;
                color: $black-medium;
              }
              &_content {
                background: $gray97;
                .variant__list {
                  word-break: break-word;
                  max-height: 300px;
                  overflow-y: scroll;
                  margin-left: -12px;
                  margin-right: -12px;
                  &_item {
                    &:hover {
                      cursor: pointer;
                      background-color: $selected-background-color;
                    }
                    &:not(:last-of-type) {
                      border-bottom: 1px solid $light-border-grey;
                    }
                    &_detail {
                      display: flex;
                      column-gap: 12px;
                      padding: 8px 12px;
                    }
                  }
                }
              }
            }
          }
          .table__col1 {
            display: flex;
            column-gap: 8px;
          }
          .table__col2 {
            display: flex;
            flex-direction: column;
            row-gap: 4px;
          }
        }
      }
      .highlight__selected_row {
        background-color: $selected-background-color;
      }
      .col1__img {
        min-width: 48px;
        min-height: 48px;
        img {
          width: 48px;
          height: 48px;
          border-radius: 4px;
          border: 1px solid $silver-seashell;
        }
      }
      .col1__sku {
        @include font-semibold(-4, 100);
        color: $blue-2;
        line-height: 16px;
      }
      .col1__name {
        @include font-normal(-2, 100);
        color: $black-modal;
        line-height: 18px;
      }
      .selected__row {
        background-color: skyblue;
      }
    }
    &_footer.blu-modal__footer {
      display: flex;
      justify-content: space-between;
    }
  }
}
</style>
