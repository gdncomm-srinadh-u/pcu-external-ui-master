<template>
  <div id="bundling-recipe-view">
    <div class="bundling__recipe_view">
      <BliAccordions v-model="openAccordionList">
        <BliAccordion value="bundleAccordionView" @click="getL4ItemList">
          <BliAccordionHeader>
            <template #text>
              {{$t('bundle_product.bundle_recipe')}}
            </template>
          </BliAccordionHeader>
          <BliAccordionContent class="bundling__recipe_view_content">
            <div class="bundle__item">
              <div class="bundle__item_heading">
                <div class="bundle__item_heading_variant">{{$t('bundle_product.variant')}}</div>
                <div class="bundle__item_heading_quantity">{{$t('bundle_product.quantity')}}<span class="asterisk">*</span></div>
              </div>
              <div v-for="(variant, index) in l4ItemList" :key="index" class="bundle__item_variant">
                <div class="bundle__item_variant_header">
                  <div class="bundle__item_variant_header_image">
                    <img :src="getMainImage(index)" alt="image"/>
                  </div>
                  <div class="bundle__item_variant_header_name">
                    {{ variant.generatedItemName }}
                  </div>
                </div>
                <div class="bundling__product">
                  <div class="bundling__product_heading">{{$t('bundle_product.bundled_products')}}</div>
                  <div v-for="(bundleItem, bundleItemIndex) in variant.bundleItemResponses" :key="bundleItemIndex" class="bundling__product_item">
                    <div class="display__flex">
                      <div class="bundling__product_item_image">
                        <img v-if="bundleItem.mainImageUrl" :src="getBundleImage(index, bundleItemIndex)" alt="image"/>
                        <img v-else :src="$imgPath.noImageFound" alt="no image" class="noImageFound"/>
                      </div>
                      <div class="bundling__product_item_details">
                        <div v-if="!isProductInactive(index,bundleItemIndex)">
                          <a :href="bundleItem.pdpUrl" class="bundling__product_item_details_sku"
                            aria-label="Product detail page link" target="_blank" rel="noopener noreferrer">
                            {{bundleItem.itemSku}}
                          </a>
                          <div class="bundling__product_item_details_name">
                            {{ bundleItem.itemName }}
                          </div>
                        </div>
                        <div v-else class="bundling__product_item_details_inactive">
                          <a :href="bundleItem.pdpUrl" class="bundling__product_item_details_sku"
                            aria-label="Product detail page link" target="_blank" rel="noopener noreferrer">
                            {{bundleItem.itemSku}}
                          </a>
                          <div v-if="bundleItem.itemName">{{bundleItem.itemName}}</div>
                          <BliBadge color="red" prominence="secondary">{{$t('bundle_product.inactive_product')}}</BliBadge>
                        </div>
                      </div>
                    </div>
                    <div class="bundling__product_item_quantity">
                      {{ bundleItem.quantity }}
                    </div>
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

<script src="./js/bundle-recipe-view.js"></script>

<style lang="scss" scoped>
.blu-accordion.b-active .bundling__recipe_view_content.blu-accordion__content {
  max-height: 460px;
}
.bundling__recipe_view {
  margin: 16px 0;
  border-radius: 8px;
  background-color: $silver-one;
  .bundle__item {
    display: flex;
    flex-direction: column;
    border: 1px solid $light-grey-border;
    border-radius: 8px;
    &_heading {
      @include font-blue3-normal(-2, 100);
      color: $gray-8;
      display: flex;
      justify-content: space-between;
      background-color: $white;
      border-radius: 8px 8px 0 0;
      &:not(:last-of-type) {
        border-bottom: 1px solid $light-border-grey;
      }
      padding: 12px;
      &_variant {
        width: 430px;
      }
      &_quantity {
        width: 152px;
      }
    }
    &_variant {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 8px 12px 12px 12px;
      background-color: $white;
      &:last-child {
        border-radius: 0 0 8px 8px;
      }
      &:not(:last-of-type) {
        border-bottom: 1px solid $light-border-grey;
      }
      overflow-y: scroll;
      &_header {
        display: flex;
        column-gap: 8px;
        &_image > img {
          border: 1px solid $light-grey-border;
          border-radius: 4px;
          width: 48px;
          height: 48px;
        }
        &_name {
          word-break: break-word;
          @include font-blue3-normal(-2, 100);
          color: $black-modal;
          align-self: center;
        }
      }
    }
  }
  .bundling__product {
    border-radius: 8px;
    border: 1px solid $light-border-grey;
    background-color: $light-silver-background;
    &_heading {
      width: 100%;
      height: 26px;
      @include font-blue3-normal(-2, 100);
      color: $gray-8;
      padding: 4px 0 0 12px;
      border-radius: 8px 8px 0 0;
      background-color: $silver-one;
      &:not(:last-of-type) {
        border-bottom: 1px solid $light-border-grey;
      }
    }
    &_item {
      min-width: 345px;
      display: flex;
      justify-content: space-between;
      @include font-blue3-normal(-2, 100);
      color: $black-modal;
      &:not(:last-of-type) {
        border-bottom: 1px solid $light-border-grey;
      }
      padding: 8px 8px 8px 12px;
      &_image > img {
        height: 48px;
        width: 48px;
        border: 1px solid $light-grey-border;
        border-radius: 4px;
      }
      &_details {
        padding-left: 12px;
        width: 660px;
        flex: none;
        &_sku{
          @include font-semibold(-4, 100);
          color: $blue-2;
          cursor: pointer;
        }
        &_name{
          word-break: break-word;
        }
      }
      &_quantity {
        width: 152px;
        padding-left: 12px;
      }
    }
    .display__flex {
      display: flex;
    }
  }
}
</style>
