<template>
  <div id="assembly-request-list" class="assembly__request_list">
    <div class="assembly__product_table">
      <div class="assembly__product_table_headings column__grid">
        <div v-for="(heading, index) in requestListDetails.columnHeadings" :key="index">
          <div :class="{'physical__bundle': heading==='physical_bundle'}">{{$t(`product_assembly.${heading}`)}}</div>
        </div>
      </div>
      <div class="assembly__product_table_content">
        <div v-for="(item, index) in tableContent" :key="index"
          class="assembly__product_table_content_item">
          <div class="content__item_details column__grid">
            <div class="item__info">
              <div class="item__info_img"><img :src="getImagePath(item.mainImageUrl)" alt="Image"/></div>
              <div class="item__info_detail">
                <div><a :href="item.pdpUrl" target="_blank" class="item__info_detail_link" rel="noopener noreferrer">{{item.itemSku}}</a></div>
                <div class="item__info_detail_name">{{item.itemName}}</div>
                <div>
                  <span class="item__info_detail_text">{{$t('add-new-product.category')}}: </span>
                  <span class="item__info_detail_category">{{item.categoryName}}</span>
                </div>
              </div>
              <div @click="openPdpPage(item.pdpUrl)">
                <BliIconSiOpenNew fill="#006DEA" width="18" height="18"/>
              </div>
            </div>
            <div></div>
            <div class="warehouse__dropdown">
              <BliDropdown
                v-model="item.warehouseCodeArr">
                <template #trigger>
                  <BliDropdownTrigger
                    prominence="secondary"
                    size="small"
                    v-model="item.warehouseName"
                    :error="item.warehouseErrorPresent"
                    :help-text-status="item.warehouseErrorPresent ? 'error' : ''"
                    :placeholder="$t('product_assembly.select_warehouse')"
                    @focus="toggleWarehouseDropDown(index)">
                    <template #help-text v-if="item.warehouseErrorPresent">
                      {{$t('product_assembly.must_be_filled')}}
                    </template>
                  </BliDropdownTrigger>
                </template>
                <template #tray>
                  <BliLists v-if="selectedWarehouseIndex === index" v-model="item.warehouseCodeArr" mandatory>
                    <BliList v-for="(warehouse, warehouseIndex) in getWarehouseLocationLists" :key="warehouseIndex" :value="warehouse.code"
                      @listClick="getStockForSelectedWarehouse(warehouse, item, index)">
                      {{warehouse.text}}
                    </BliList>
                  </BliLists>
                </template>
              </BliDropdown>
            </div>
            <div>{{item.warehouseStock}}</div>
            <div v-if="requestListDetails.requestType==='ASSEMBLY_REQUEST'" class="stock__quota">
              <BliField prominence="secondary" size="small"
                :clearable="false"
                :error="isValidStock(item)"
                :help-text-status="isValidStock(item) ? 'error' : ''">
                <BliTextField
                  type="number"
                  min="0"
                  v-model="item.stockQuota"
                  @update:modelValue="updateQuota(index)"/>
                  <template #help-text>
                    <div v-if="isValidStock(item)">
                      {{item.quotaErrorPresent? $t('product_assembly.minimum_quota_error', {quota: 1})
                        : `${$t('add-new-product.max-stock')} ${getFeatureSwitchData.maxStockLimit}`}}
                    </div>
                    <div v-if="item.stockQuota && item.quotaWarningPresent"
                      class="quota__warning_msg">
                      {{ $t('product_assembly.available', {stock: getInsufficientStockValue(index)}) }}
                    </div>
                  </template>
              </BliField>
            </div>
            <div v-else></div>
            <div class="physical__bundle">
              <div v-if="requestListDetails.requestType==='ASSEMBLY_REQUEST'" class="physical__bundle_checkbox">
                <BliCheckbox v-model="item.physicalBundle" @update:modelValue="updatePhysicalBundle($event, index)"></BliCheckbox>
              </div>
              <div v-else>
                <BliField prominence="secondary" size="small"
                  :clearable="false"
                  :error="isValidStock(item)"
                  :help-text-status="isValidStock(item) ? 'error' : ''">
                  <BliTextField
                    type="number"
                    min="0"
                    v-model="item.stockQuota"
                    @keyup="updateQuota(index)"/>
                    <template #help-text>
                      <div v-if="isValidStock(item)">
                      {{item.quotaErrorPresent ? $t('product_assembly.minimum_quota_error', {quota: 1}):
                        `${$t('add-new-product.max-stock')} ${getFeatureSwitchData.maxStockLimit}`}}
                      </div>
                    </template>
                </BliField>
              </div>
            </div>
            <div @click="deleteItemSku(index)" class="delete__icon">
              <BliIconSiDelete fill="rgba(121, 127, 133, 1)" width="18" height="18"/>
            </div>
          </div>
          <div class="product__recipe">
            <BliAccordions multi-select v-model="item.openAccordionList">
              <BliAccordion size="small" :value="index">
                <BliAccordionHeader>
                  <template #text>{{$t('product_assembly.product_bundle_details')}}</template>
                </BliAccordionHeader>
                <BliAccordionContent>
                  <div class="product__recipe_item_content">
                    <div v-if="item.cogsErrorPresent" class="product__recipe_item_content_error">
                      <BliBanner status="error" full-width>
                        <div class="ticker__content">{{$t('product_assembly.total_cogs_100_error')}}</div>
                      </BliBanner>
                    </div>
                    <div v-for="(recipe, recipeIndex) in item.bundleRecipeList" :key="recipeIndex"
                      class="product__recipe_item_content_detail column__grid">
                      <div class="recipe__info">
                        <img :src="getImagePath(recipe.mainImageUrl)" alt="Image">
                        <div class="recipe__info_item">
                          <span>{{recipe.itemSku}}</span>
                          <span>{{recipe.itemName}}</span>
                        </div>
                      </div>
                      <div>{{recipe.quantity}}</div>
                      <div></div>
                      <div>
                        <div>{{recipe.warehouseStock}}</div>
                        <div v-if="item.stockQuota && recipe.quotaWarningPresent && item.warehouseCode && requestListDetails.requestType==='ASSEMBLY_REQUEST'"
                          class="quota__warning_msg fit__content">
                          {{$t('product_assembly.insufficient')}}
                        </div>
                      </div>
                      <div v-if="requestListDetails.requestType==='DISASSEMBLY_REQUEST'">
                        <BliField prominence="secondary" size="small"
                          :clearable="false">
                          <BliTextField min="0"
                            type="number"
                            :max-length="3"
                            v-model="recipe.cogsPercent"
                            @update:modelValue="updateCogsPercent(index)"/>
                          <template #item-trailing>%</template>
                        </BliField>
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
  </div>
</template>
<script type="text/javascript" src="./js/assembly-request-list.js"></script>

<style type="text/css" lang="scss" scoped>
.assembly__request_list {
  ::v-deep .blu-accordion__item > label {
    display: flex;
  }
}
.assembly__product_table {
  border: 1px solid $light-border-grey;
  border-radius: 8px;
  .column__grid {
    display: grid;
    grid-template-columns: 37% 8% 18% 10% 10% 11% auto;
  }
  &_headings {
    padding: 8px 12px;
    border-bottom: 1px solid $light-border-grey;
    font-size: 14px;
    color: $black-11;
    .physical__bundle {
      text-align: center;
    }
  }
  &_content {
    &_item {
      &:not(:last-of-type) {
        border-bottom: 1px solid $light-border-grey;
      }
      padding: 12px;
      .content__item_details {
        .item__info {
          display: flex;
          column-gap: 12px;
          &_img {
            img {
              width: 56px;
              height: 56px;
              border-radius: 8px;
              border: 1px solid $light-border-grey;
            }
          }
          &_detail {
            display: flex;
            flex-direction: column;
            row-gap: 4px;
            width: 270px;
            &_name, &_category, &_text {
              @include font-blue3-normal(-2, 100);
              color: $black-modal;
            }
            &_category {
              color: $gray-8;
            }
            &_link {
              @include font-semibold(-4, 100);
              color: $blue-2;
            }
            &_text {
              color: $icon-light-gray;
            }
          }
        }
        .warehouse__dropdown {
          width: 150px;
        }
        .stock__quota {
          width: 121px;
        }
        .physical__bundle {
          display: flex;
          justify-content: space-between;
          &_checkbox {
            margin: 0 auto;
          }
        }
        .delete__icon {
          margin-top: 7px;
          text-align: center;
        }
      }
      .product__recipe {
        margin-top: 12px;
        &_item {
          background: $silver-one;
          color: $black-87;
          &_title {
            @include font-normal(-2, 100);
            color: $black-87;
          }
          &_content {
            margin-left: -12px;
            margin-right: -12px;
            &_error {
              padding: 12px;
            }
            &_detail {
              padding: 12px;
              &:not(:last-of-type) {
                border-bottom: 1px solid $light-border-grey;
              }
              background: $gray97;
              .recipe__info {
                display: flex;
                column-gap: 12px;
                img {
                  width: 54px;
                  height: 54px;
                  border-radius: 8px;
                  border: 1px solid $light-border-grey;
                }
                &_item {
                  display: flex;
                  flex-direction: column;
                }
              }
            }
          }
        }
      }
      .quota__warning_msg {
        font-size: 12px;
        margin-top: 2px;
        background: $warning-background;
        color: $turmeric-yellow;
        padding: 2px 4px;
        border-radius: 4px;
        &.fit__content {
          width: fit-content;
        }
      }
    }
  }
}
</style>
