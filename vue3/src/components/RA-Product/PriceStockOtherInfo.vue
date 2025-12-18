<template>
  <div id="price-stock-other-info">
    <div class="other__info_header other__info_columns" :class="{'other__info_columns_ranch': isRanchMarketEnabled}">
      <div>{{$t('ra_product.variant')}}</div>
      <div class="other__info_ean_upc">{{$t('ra_product.EAN_UPC')}}
        <BliTooltip position="bottom-center">
          <template #label>
            <BliIconSiCircleInfo fill="rgba(0, 0, 0, 0.38)" height="16" width="16"/>
          </template>
          <template #content>
            {{$t('add-new-product.rules')}}
            <ul class="eanupc__rules">
              <li>{{$t('add-new-product.upc-number-info')}}</li>
              <li>{{$t('add-new-product.upc-length-info', {characterCount: eanUpcAllowedCharactersLimit})}}</li>
            </ul>
          </template>
        </BliTooltip>
      </div>
      <div class="other__info_stock_remainder">{{$t('ra_product.stock_reminder')}}
        <BliTooltip position="bottom-center">
          <template #label>
            <BliIconSiCircleInfo fill="rgba(0, 0, 0, 0.38)" height="16" width="16"/>
          </template>
          <template #content>
            {{$t('ra_product.stock_reminder_tooltip')}}
          </template>
        </BliTooltip>
      </div>
      <div v-if="isRanchMarketEnabled && pageName === 'edit'">{{$t('ranch_market.insurance_premium')}}</div>
    </div>
    <div class="other__info_content">
      <div v-for="(variant, index) in variantListData" :key="index" class="other__info_list" :id="`variant_${index}`"
        :class="{'other__info_list_new_item': variant.newlyAddedItem && !isAllNewlyAddedItems}">
        <div class="other__info_columns" :class="{'other__info_columns_ranch': isRanchMarketEnabled}">
          <div class="variant__name">
            {{validator[index+startVariantIndex].generatedItemName}}
          </div>
          <div v-if="validator[index+startVariantIndex]['upcCode']" class="element__wrapper">
            <BliField 
              prominence="secondary"
              size="small"
              :error="!validator[index+startVariantIndex]['upcCode'].isValid || validator[index+startVariantIndex]['upcCode'].isReused"
              :disabled="isArchived || isDistributionL5(index, startVariantIndex, 0)"
              :clearable="false">
              <BliTextField
                name="ean-upc"
                min="0"
                type="text"
                onkeypress="return event.charCode >= 48"
                oninput="validity.valid||(value='')"
                :id="`upcCode${index}`"
                v-model="validator[index+startVariantIndex]['upcCode'].value"
                @focus="focusInput = `upcCode${index}`"
                @blur="focusInput = '', calculateEanupcScore()"
                @keyup="validateEanUpc(false, index+startVariantIndex), updateProductItems(index)" />
            </BliField>
            <BliBanner v-if="!validator[index+startVariantIndex]['upcCode'].isReused && validator[index+startVariantIndex]['upcCode'].isExistsWithinSeller" size="small" status="alert" full-width>
              {{$t('add-new-product.existing_upc')}}
            </BliBanner>
            <div class="err_msg" v-if="!validator[index+startVariantIndex]['upcCode'].isValid && focusInput === `upcCode${index}`">
              {{$t('add-new-product.criteria')}}
            </div>
            <div class="err_msg" v-if="validator[index+startVariantIndex]['upcCode'].isReused && focusInput === `upcCode${index}`">
              {{$t('add-new-product.reused')}}
            </div>
          </div>
          <div v-if="!isMultiPickupPoint
            && validator[index+startVariantIndex]['pickupPoints'][0]" class="stock__reminder">
            <BliField prominence="secondary" size="small" v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA',
              READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit' }" :clearable="false"
              :disabled="isL5Disabled(variant.pickupPoints[0].pickupPointId) || isDistributionL5(index, startVariantIndex, 0)">
              <BliTextField
                name="min-stock"
                min="0"
                type="number"
                v-digits-only
                v-model="validator[index+startVariantIndex]['pickupPoints'][0].minimumStock"
                @blur="updateProductItems(index, 0)"/>
            </BliField>
          </div>
          <div v-if="isRanchMarketEnabled && !isMultiPickupPoint && validator[index+startVariantIndex]['pickupPoints'][0] && pageName === 'edit'">
            {{`Rp ${validator[index+startVariantIndex]['pickupPoints'][0].insuredAmount || '0'}`}}
          </div>
        </div>
        <div
          v-if="variantListData.length > 1 && !isMultiPickupPoint && !searchText"
          class="copy__all">
          <!-- Copy to all functionality -->
          <div>{{$t('wholesale-section.copy-each-detail')}}</div>
          <BliButton color="inverted" size="small" width="150" @click="copyPrice('variant', index+startVariantIndex, 0)">{{$t('wholesale-section.copy-to-all-variants')}}</BliButton>
        </div>
        <div v-if="isMultiPickupPoint" class="pickup__point">
          <div v-for="(pickupPoint, pickupPointIndex) in variant.pickupPoints" :key="pickupPointIndex"
            :class="{'pickup__point_removed': pickupPoint.deleted, 'pickup__point_newly_added': pickupPoint.newlyAdded && !variant.newlyAddedItem}">
            <div v-if="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]"
              class="pickup__point_item" :id="`variant_pickuppoint_${index}_${pickupPointIndex}`" :class="{'pickup__point_item_ranch': isRanchMarketEnabled}">
              <div class="variant__name" :class="{'fbb__logo': getFeatureSwitchData.mppForWhEnabled}">
                <span>
                  {{!getFeatureSwitchData.mppForWhEnabled ? (isFbbSeller && pickupPoint.fbbActivated ? $t('ra_product.fbb_heading') : pickupPoint.pickupPointName) : pickupPoint.pickupPointName}}
                </span>
                <img v-if="getFeatureSwitchData.mppForWhEnabled && isFbbSeller && pickupPoint.fbbActivated" :src="$imgPath.newFbbLogo" alt="fbbLogo"/>
                <BliBadge color="blue" prominence="secondary" v-if="isRanchMarketEnabled && pickupPoint.distribution" class="distribution__badge">
                  {{$t('ranch_market.distribution')}}
                </BliBadge>
              </div>
              <div>
                {{validator[index+startVariantIndex]['upcCode'].value}}
              </div>
              <div class="stock__reminder">
                <BliField prominence="secondary" size="small" v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA',
                  READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit' }" 
                  :clearable="false"
                  :disabled="isL5Disabled(pickupPoint.pickupPointId) || isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)">
                  <BliTextField
                    name="min-stock"
                    min="0"
                    type="number"
                    v-digits-only
                    v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].minimumStock"
                    @blur="updateProductItems(index, pickupPointIndex)"/>
                </BliField>
              </div>
              <div v-if="isRanchMarketEnabled && pageName === 'edit'">
                {{`Rp ${validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].insuredAmount || '0'}`}}
              </div>
            </div>
            <div class="copy__all_at_variant">
              <BliButton color="inverted" size="small" width="272" @click="copyPrice('variant', index+startVariantIndex, pickupPointIndex)">{{$t('wholesale-section.copy-to-all-variants')}}</BliButton>
              <BliButton color="inverted" size="small" width="272" @click="copyPrice('pickupPoint', index+startVariantIndex, pickupPointIndex)">{{$t('wholesale-section.copy-to-all-pickup-points')}}</BliButton>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="!variantListData.length" class="no__variant">
      <BliEmptyState :image-src="$imgPath.brandNotFound" image-alt="no variants yet">
        <template #empty-state-title>
          {{searchText ? $t('ra_product.no_variant_state.not_found') : $t('ra_product.no_variant_state.variant_needed')}}
        </template>
        <template #empty-state-description>
          {{searchText ? $t('ra_product.no_variant_state.not_found_subheading') : $t('ra_product.no_variant_state.variant_needed_subheading')}}
        </template>
      </BliEmptyState>
    </div>
  </div>
</template>

<script>
import shared from './js/price-stock-other-info'
export default Object.assign({}, shared)
</script>

<style lang="scss" scoped>
  .other__info {
    &_header {
      background: $white;
      border-radius: 8px 8px 0 0;
      border: 1px solid $silver-nine;
      padding: 12px;
      & div {
        color: $gray-8;
      }
    }
    &_ean_upc, &_stock_remainder {
      display: flex;
      align-items: start;
      column-gap: 8px;
    }
    &_content {
      max-height: 418px;
      overflow: scroll;
    }
    &_columns {
      display: grid;
      grid-column-gap: 24px;
      word-break: break-word;
      @include font-normal(-2, 100);
      grid-template-columns: 46.8% 24% auto;
      &_ranch {
        grid-template-columns: 29% 23.5% 23.5% auto;
      }
      .eanupc__rules {
        li {
          list-style: disc;
          margin-left: 17px;
        }
      }
    }
    &_list {
      padding: 12px 12px;
      border-left: 1px solid $silver-nine;
      border-bottom: 1px solid $silver-nine;
      border-right: 1px solid $silver-nine;
      &:last-of-type {
        border-radius: 0 0 8px 8px;
      }
      .copy__all, .copy__all_at_variant {
        display: none;
        gap: 8px;
        justify-content: space-between;
        align-items: center;
        @include font-normal(-2, 100);
        margin: 8px 0 4px;
        padding: 6px 12px;
        background: $selected-background-color;
        color: $black-11;
        border-radius: 8px;
        button.blu-btn {
          height: 24px;
          background-color: $white;
          padding: 0 23px;
        }
      }
      .copy__all_at_variant {
        justify-content: flex-end;
        background: $light-blue-background-4;
      }
      .pickup__point {
        background-color: $light-silver-background;
        border-radius: 8px;
        margin-top: 12px;
        &>div:not(:last-child) {
          border-bottom: 1px solid $silver-nine;
        }
        &>div:last-child {
          padding-bottom: 4px;
        }
        &_item {
          display: grid;
          align-items: center;
          grid-column-gap: 24px;
          word-break: break-word;
          @include font-normal(-2, 100);
          grid-template-columns: 55% 16% 16%;
          padding: 16px 0 16px 12px;
          &_ranch {
            grid-template-columns: 29% 23% 24% auto;
          }
          .distribution__badge {
            margin: 0 4px;
          }
        }
        .copy__all, .copy__all_at_variant {
          margin: 16px 12px 12px;
        }
        &>div:first-child {
          border-radius: 8px 8px 0 0;
        }
        &>div:last-child {
          border-radius: 0 0 8px 8px;
        }
        &_removed {
          pointer-events: none;
          background-color: $warning-background;
        }
        &_newly_added {
          background-color: $light-green-4;
        }
        >div:hover {
          .copy__all_at_variant {
            display: flex;
            animation: fadeIn 1s;
          }
        }
      }
      &:hover {
        .copy__all {
          display: flex;
          animation: fadeIn 1s;
        }
      }
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      &_new_item {
        background-color: $light-green-4;
      }
    }
  }
  .no__variant {
    height: 306px;
    border: 1px solid $silver-nine;
    border-top: none;
    border-radius: 0 0 8px 8px;
    .empty-state__image {
      margin-top: 22px;
      width: 254px;
      height: 171px;
    }
  }
  .element__wrapper {
    display: flex;
    gap: 5px;
    position: relative;
    width: 216px;
    .err_msg {
      position: absolute;
      @include font-normal(-4, 100);
      color: $cherry-red;
      top: 34px;
      background-color: $toaster-error-background;
      padding: 8px;
      border-radius: 8px;
      display: inline-block;
      min-width: 130px;
      z-index: 8;
      width: max-content;
      &_width {
        max-width: 182px;
      }
    }
  }
  .stock__reminder {
    width: 196px;
  }
  .blu .blu-page .blu-field.b-danger input {
    border-color: $red;
  }
</style>
