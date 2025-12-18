<template>
  <div id="bundle-recipe" class="bundle__recipe">
    <child-sku-selection-popup v-if="openChildSkuPopup" :preiviouslySelectedItemMap="selectedItemMap"
      :pageName="pageName" @close="toggleChildSkuPopup" @updateSelectedItemMap="updateSelectedItemMap"/>
    <change-sku-popup v-if="isChangeSkuPopup"
      :selectedVariantObj="selectedVariantObj"
      @closeChangeSkuPopup="toggleChangeSkuPopup"/>
    <div :class="{'bundle__recipe_error': bundleRecipeError}">
      <BliAccordions class="bundling__accordion" v-model="openAccordionList">
        <BliAccordion value="bundleAccordion" @click="getL4ItemsWithBundleRecipes">
          <BliAccordionHeader>
            <template #text>
              {{pageName === 'edit' ? $t('bundle_product.edit_product_bundling_details') : $t('bundle_product.add_product_bundling_details')}}
              <div v-if="bundleRecipeError" class="bundle__recipe_error_text">{{$t('bundle_product.add_bundle_error')}}</div>
            </template>
          </BliAccordionHeader>
          <BliAccordionContent class="bundling__accordion_content">
            <div class="variant">
              <div class="variant__heading">
                <div class="variant__heading_variant">{{$t('bundle_product.variant')}}</div>
                <div class="variant__heading_quantity">{{$t('bundle_product.quantity')}}<sup class="asterisk">*</sup></div>
              </div>
              <div v-for="(variant, index) in validator" :key="index" class="variant__box">
                <div class="variant__item">
                  <div class="variant__item_image">
                    <img v-if="isImagesPresent(index)" :src="getMainImage(index)" alt="image"/>
                    <div v-else class="variant__item_image_placeholder">
                      <img :src="$imgPath.imagePlaceholder" alt="product img">
                    </div>
                  </div>
                  <div class="variant__item_name">
                    {{variant.generatedItemName}}
                  </div>
                </div>
                <div v-if="pageName === 'edit' && !variant.bundleRecipeEditable">
                  <BliBanner status="alert" full-width>{{$t('bundle_product.recipe_edit_disabled_warning_msg')}}</BliBanner>
                </div>
                <div class="recipe__box">
                  <div class="recipe__box_heading">{{$t('bundle_product.bundled_products')}}</div>
                  <div v-for="(recipe, recipeIndex) in variant.bundleRecipe" :key="recipeIndex+refreshRecipeCount"
                    class="recipe__box_item">
                    <div class="recipe__box_item_image">
                      <img v-if="recipe.productSku ? recipe.mainImageUrl : true" :src="getRecipeImage(index, recipeIndex)" alt="image">
                      <img v-else :src="$imgPath.noImageFound" alt="no image" class="no__image"/>
                    </div>
                    <div class="recipe__box_info">
                      <div class="recipe__box_info_sku">
                        {{recipe.itemSku}}
                      </div>
                      <div class="recipe__box_info_name"
                        :class="{'recipe__box_info_name_inactive': pageName === 'edit' && recipe.productStatus === 'INACTIVE'}">
                        {{recipe.generatedItemName || recipe.itemName}}
                      </div>
                      <div v-if="pageName === 'edit' && recipe.productStatus === 'INACTIVE'">
                        <BliBadge color="red" prominence="secondary"> {{$t('bundle_product.inactive_product')}} </BliBadge>
                      </div>
                    </div>
                    <div v-if="(pageName === 'edit' && recipe.sharedProduct && selectedBundleRadio === 0)">
                      <BliButton prominence="secondary" size="small" @click="openChangeSkuPopup(recipe.itemCode, index, recipeIndex)">{{$t('bundle_product.change_sku')}}</BliButton>
                    </div>
                    <div :key="recipeQuantityKey" class="recipe__box_quantity">
                      <BliField size="small" prominence="secondary"
                        :error="recipe.quantityErrorPresent || recipe.quantity === '0'"
                        :clearable="false"
                        :disabled="(pageName === 'edit' && recipe.productStatus === 'INACTIVE') ||
                          (pageName === 'edit' && !variant.bundleRecipeEditable && selectedBundleRadio === 0)"
                        :help-text-status="recipe.quantity == 0 || recipe.quantityErrorPresent ? 'error' : ''">
                        <BliTextField
                          v-model="recipe.quantity"
                          type="number"
                          min="0"
                          v-digits-only
                          :placeholder="$t('bundle_product.quantity')"
                          @blur="updateBundleRecipeInValidationObject(index, recipeIndex)"/>
                        <template #help-text v-if="recipe.quantity == 0 || recipe.quantityErrorPresent">
                          {{$t('wholesale-section.min-quantity')}}: 1.
                        </template>
                      </BliField>
                    </div>
                    <div v-if="!(pageName === 'edit' && !variant.bundleRecipeEditable)"
                      class="recipe__box_delete" @click="removeChildSku(index, recipeIndex)">
                      <BliIconSiDelete :disabled="pageName === 'edit' && !variant.bundleRecipeEditable" fill="rgba(0, 0, 0, 0.38)"/>
                    </div>
                  </div>
                  <div class="recipe__box_add_button">
                    <div class="recipe__box_add_button_section">
                      <BliButton prominence="tertiary" size="small"
                        :disabled="(variant.bundleRecipe?.length >= maxAllowedChildSku) ||
                          (pageName === 'edit' && !variant.bundleRecipeEditable)"
                        @click="toggleChildSkuPopup(index)">
                        <template #item-leading>
                          <BliIconSiPlus />
                        </template>
                        {{$t('bundle_product.add_product')}}
                      </BliButton>
                      <div v-if="variant.bundleRecipe?.length >= maxAllowedChildSku">
                        {{$t('bundle_product.max_variants', {variantCount: maxAllowedChildSku})}}
                      </div>
                    </div>
                  </div>
                  <BliBanner v-if="variant.editRecipeError" status="error" full-width class="min__recipe_error">
                    {{$t('bundle_product.must_add_min_1_product')}}
                  </BliBanner>
                </div>
              </div>
            </div>
          </BliAccordionContent>
        </BliAccordion>
      </BliAccordions>
    </div>
  </div>
</template>

<script src="./js/bundle-recipe.js"></script>

<style lang="scss" scoped>
  .bundle__recipe {
    margin: 16px 0;
    &_error {
      border: 1px solid $red-background;
      border-radius: 8px;
      &_text {
        color: $red-1;
      }
    }
  }
  .blu-accordion.b-active .bundling__accordion_content.blu-accordion__content {
    max-height: 460px;
  }
  .bundling__accordion {
    background-color: $silver-one;
    .variant {
      display: flex;
      flex-direction: column;
      border: 1px solid $light-grey-border;
      background-color: $white;
      border-radius: 8px;
      &__box {
        display: flex;
        flex-direction: column;
        row-gap: 8px;
        padding: 12px;
        &:not(:last-of-type) {
          border-bottom: 1px solid $light-border-grey;
        }
      }
      &__heading {
        display: flex;
        border-bottom: 1px solid $light-border-grey;
        padding: 12px;
        &_variant {
          width: 742px;
        }
      }
      &__item {
        display: flex;
        gap: 8px;
        &_image > img {
          border: 1px solid $light-grey-border;
          border-radius: 4px;
          width: 48px;
          height: 48px;
        }
        &_image_placeholder {
          width: 48px;
          height: 48px;
          border: 1px solid $light-grey-border;
          border-radius: 4px;
          display: grid;
          place-items: center;
        }
        &_name {
          @include font-semibold(-2, 100);
          align-self: center;
        }
      }
    }
    .recipe__box_disabled {
      opacity: 0.7;
      pointer-events: none;
    }
    .recipe__box {
      border: 1px solid $light-border-grey;
      background-color: $light-silver-background;
      border-radius: 8px;
      &_heading {
        width: 100%;
        height: 26px;
        font-size: 14px;
        color: $black-11;
        background-color: $silver-one;
        border-bottom: 1px solid $light-border-grey;
        padding: 4px 0px 4px 12px;
        border-radius: 8px 8px 0 0;
      }
      &_info {
        flex-grow: 1;
        word-break: break-word;
        display: flex;
        flex-direction: column;
        row-gap: 2px;
        &_sku {
          @include font-semibold(-4, 100);
          color: $blue-2;
        }
        &_name {
          @include font-normal(-2, 100);
          color: $black-87;
          &_inactive {
            opacity: 0.4;
          }
        }
      }
      &_quantity {
        min-width: 112px;
        max-width: 112px;
      }
      &_delete {
        margin-top: 5px;
      }
      &_item {
        display: flex;
        column-gap: 8px;
        padding: 8px 8px 8px 12px;
        &:not(:last-of-type) {
          border-bottom: 1px solid $light-border-grey;
        }
        &_image {
          min-height: 48px;
          min-width: 48px;
          img {
            height: 48px;
            width: 48px;
            border: 1px solid $light-grey-border;
            border-radius: 4px;
          }
          img.no__image {
            border: 1px solid $light-grey-border;
            border-radius: 4px;
          }
        }
      }
      &_add_button {
        color: $black-11;
        padding: 8px 8px 8px 12px;
        border-top: 1px solid $light-border-grey;
        &_section {
          display: flex;
          justify-content: space-between;
        }
      }
      .min__recipe_error {
        margin: 10px;
        width: 580px;
      }
    }
  }
</style>
