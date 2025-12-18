<template>
  <div id="l5-product-listing" class="l5__product_list">
    <div class="l5__product_list_accordion">
      <BliAccordions v-model="openAccordion" multi-select>
        <BliAccordion @click="getL5List" :name="l3ProductData.productSku" class="l5__product_list_accordion_title">
          <BliAccordionHeader>
            <template #text>
              {{$t('bundle_product.variant_count', {variantCount: l3ProductData.l5Count})}}
            </template>
          </BliAccordionHeader>
          <BliAccordionContent class="l5__product_list_accordion_content">
            <div class="variant__list">
              <div v-for="(item, index) in l5ListingResponse" :key="index"
                class="variant__list_item">
                <div class="variant__list_item_detail">
                  <div class="item__checkbox">
                    <BliCheckbox v-if="selectedItemMap[l3ProductData.productSku] && selectedItemMap[l3ProductData.productSku][`${item.itemSku}_${item.ppCode}`]"
                      :key="updateCheckboxKey"
                      v-model="selectedItemMap[l3ProductData.productSku][`${item.itemSku}_${item.ppCode}`].isSelected"
                      @update:modelValue="selectItem($event, item)"/>
                    <BliCheckbox v-else
                      :key="updateCheckboxKey"
                      @update:modelValue="selectItem($event, item)"/>
                  </div>
                  <div class="item__img"><img :src="getImage(item.mainImageUrl)" alt="Image"></div>
                  <div class="item__data">
                    <div class="item__data_sku">{{item.itemSku}}</div>
                    <div class="item__data_name">{{item.itemName}}</div>
                  </div>
                </div>
                <div class="variant__list_item_pickup">{{item.pickupPointName}}</div>
              </div>
            </div>
          </BliAccordionContent>
        </BliAccordion>
      </BliAccordions>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/l5-product-listing.js"></script>

<style lang="scss" scoped>
.l5__product_list {
  &_accordion {
    border-radius: 8px;
    border: 1px solid $light-border-grey;
    &_title {
      background: $silver-seashell;
      color: $black-medium;
    }
    &_content {
      background: $gray97;
      .variant__list {
        max-width: 808px;
        max-height: 400px;
        overflow-y: scroll;
        margin-left: -12px;
        margin-right: -12px;
        &_item {
          display: flex;
          &:not(:last-of-type) {
            border-bottom: 1px solid $light-border-grey;
          }
          &_detail {
            display: flex;
            gap: 12px;
            width: 75%;
            padding: 8px 12px;
            .item__checkbox {
              margin-top: 5px;
            }
            .item__img {
              img {
                border-radius: 8px;
                height: 48px;
                width: 48px;
              }
            }
            .item__data {
              display: flex;
              flex-flow: column;
              column-gap: 4px;
              line-height: 18px;
              &_sku {
                @include font-semibold(-4, 100);
                line-height: 16px;
                color: $blue-2;
              }
              &_name {
                @include font-blue3-normal(-2, 100);
                color: $gray-8;
              }
            }
          }
        }
      }
    }
  }
}
</style>
