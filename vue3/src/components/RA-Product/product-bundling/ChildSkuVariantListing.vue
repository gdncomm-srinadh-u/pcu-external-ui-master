<template>
  <div id="child-sku-variant-listing" class="child__variant_list">
    <div class="child__variant_list_accordion">
      <BliAccordions v-model="openAccordion" multi-select>
        <BliAccordion @click="getL4List" :value="l3ProductData.productSku">
          <BliAccordionHeader class="child__variant_list_accordion_title">
            <template #text>
              <div class="total__item">
                <div class="total__item_variant_heading">
                  {{$t('bundle_product.variant_count', {variantCount: l3ProductData.variantCount})}}
                </div>
                <div v-if="getSelectedItemSkuCount > 0" class="total__item_selected_count">
                  <BliBadge color="blue" prominence="secondary">
                    {{ `${getSelectedItemSkuCount} ${$t('ra_product.selected')}.`}}
                  </BliBadge>
                </div>
              </div>
            </template>
          </BliAccordionHeader>
          <BliAccordionContent class="child__variant_list_accordion_content">
            <div class="variant__list">
              <div v-for="(item, index) in l4ListingResponse" :key="index"
                class="variant__list_item">
                <div class="variant__list_item_detail">
                  <div class="item__checkbox">
                    <BliCheckbox v-if="!selectedItemMap[item.itemSku]" v-model="selectedItemMap[item.itemSku]" :key="updateCheckboxKey1" @update:modelValue="selectItem($event, item)"/>
                    <BliCheckbox v-else v-model="selectedItemMap[item.itemSku].isSelected" :key="updateCheckboxKey2" @update:modelValue="selectItem($event, item)"/>
                  </div>
                  <div class="item__img"><img :src="getImage(item.mainImageUrl)" alt="Image"></div>
                  <div class="item__data">
                    <a>{{item.itemSku}}</a>
                    <div class="item__data_name">{{item.itemName}}</div>
                  </div>
                </div>
              </div>
            </div>
          </BliAccordionContent>
        </BliAccordion>
      </BliAccordions>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/child-sku-variant-listing.js"></script>

<style lang="scss" scoped>
.child__variant_list {
  &_accordion {
    border-radius: 8px;
    &_title {
      background: $silver-seashell;
      color: $black-medium;
      .total__item {
        display: flex;
        column-gap: 8px;
        &_variant_heading {
          @include font-semibold(-2, 100);
          color: $gray-1;
        }
        &_selected_count {
          @include font-semibold(-4, 100);
        }
      }
    }
    &_content {
      background: $gray97;
      .variant__list {
        max-width: 700px;
        max-height: 400px;
        overflow-y: scroll;
        margin-left: -12px;
        margin-right: -12px;
        &_item {
          &:not(:last-of-type) {
            border-bottom: 1px solid $light-border-grey;
          }
          &_detail {
            display: flex;
            gap: 12px;
            padding: 8px 12px;
            .item__checkbox {
              margin-top: 5px;
            }
            .item__img {
              border-radius: 8px;
              border: 1px solid $silver-seashell;
              img {
                height: 54px;
                width: 54px;
              }
            }
            .item__data {
              display: flex;
              flex-flow: column;
              &_name {
                @include font-blue3-normal(-2, 100);
                color: $black-modal;
              }
              a {
                @include font-semibold(-4, 100);
                color: $blue-2;
              }
            }
          }
        }
      }
    }
  }
}
</style>
