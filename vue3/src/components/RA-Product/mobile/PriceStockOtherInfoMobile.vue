<template>
  <div id="price-stock-other-info">
    <div class="other__info_mobile_content">
      <div v-for="(variant, index) in variantListData" class="other__info_mobile_item" :key="index" :id="`variant_${index}`">
        <div class="other__info_mobile_list">
          <div class="other__info_mobile_columns_mobile">
            <div class="variant__name">
              {{validator[index+startVariantIndex].generatedItemName}}
            </div>
            <div v-if="isMultiPickupPoint" class="pickup__point_mobile_dashed_line"></div>
            <div :class="[!isMultiPickupPoint ? 'other__section' : 'pickup__point_mobile']">
              <div v-if="validator[index+startVariantIndex]['upcCode']" class="other__section_item">
                <div class="field__label">{{$t('ra_product.EAN_UPC')}}
                  <BliTooltip type="bottom-left">
                    <BliTooltipLabel>
                      <BliIconInformation fill="rgba(0, 0, 0, 0.38)" />
                    </BliTooltipLabel>
                    <BliTooltipContent>
                      {{$t('add-new-product.rules_mobile')}}
                      <ul class="eanupc__rules">
                        <li>{{$t('add-new-product.upc-number-info')}}</li>
                        <li>{{$t('add-new-product.upc-length-info', {characterCount: eanUpcAllowedCharactersLimit})}}</li>
                      </ul>
                    </BliTooltipContent>
                  </BliTooltip>
                </div>
                <div class="element__wrapper eanupc__field">
                  <BliField :type="!validator[index+startVariantIndex]['upcCode'].isValid || validator[index+startVariantIndex]['upcCode'].isReused ? 'danger' : ''">
                    <BliInput
                      name="ean-upc"
                      min="0"
                      onkeypress="return event.charCode >= 48"
                      oninput="validity.valid||(value='')"
                      v-model="validator[index+startVariantIndex]['upcCode'].value"
                      :id="`upcCode${index}`"
                      :disabled="isArchived"
                      @focus="focusInput = `upcCode${index}`"
                      @blur="focusInput = '', calculateEanupcScore()"
                      @input="validateEanUpc(false), updateProductItems(index)" />
                  </BliField>
                  <div class="err_msg" v-if="!validator[index+startVariantIndex]['upcCode'].isValid && focusInput === `upcCode${index}`">
                    {{$t('add-new-product.criteria')}}
                  </div>
                  <div class="err_msg" v-if="validator[index+startVariantIndex]['upcCode'].isReused && focusInput === `upcCode${index}`">
                    {{$t('add-new-product.reused')}}
                  </div>
                </div>
              </div>
              <div v-if="!isMultiPickupPoint
                && validator[index+startVariantIndex]['pickupPoints'][0]" class="other__section_item">
                <div>{{$t('ra_product.stock_reminder')}}
                  <BliTooltip type="bottom-left">
                    <BliTooltipLabel>
                      <BliIconInformation fill="rgba(0, 0, 0, 0.38)" />
                    </BliTooltipLabel>
                    <BliTooltipContent>
                      {{$t('ra_product.stock_reminder_tooltip')}}
                    </BliTooltipContent>
                  </BliTooltip>
                </div>
                <div class="element__wrapper">
                  <BliField v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK-SYNCHRONIZATION_CHANGE-DATA',
                    READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK-SYNCHRONIZATION_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit' }" class="stock__input">
                    <BliInput
                      name="min-stock"
                      min="0"
                      v-digits-only
                      v-model="validator[index+startVariantIndex]['pickupPoints'][0].minimumStock"
                      @blur="updateProductItems(index, 0)"/>
                  </BliField>
                </div>
              </div>
              <!-- Copy to all functionality -->
              <div
                v-if="index+startVariantIndex === 0 && variantListData.length > 1 && !isMultiPickupPoint && pageName !== 'edit'"
                class="mweb__price_stock_copy_all">
                <BliButton outline color="info" @click="copyToAll('all-variants', index+startVariantIndex, 0)">{{$t('wholesale-section.copy-to-all-variants')}}</BliButton>
                <BliButton outline color="info" @click="copyToAll('empty-fields', index+startVariantIndex, 0)">{{$t('wholesale-section.fill-empty-field')}}</BliButton>
              </div>
            </div>
          </div>

          <div v-if="isMultiPickupPoint" class="pickup__point_mobile other__info_mobile_columns_mobile">
            <div v-for="(pickupPoint, pickupPointIndex) in variant.pickupPoints" :key="pickupPointIndex"
              :class="{'pickup__point_mobile_removed': pickupPoint.deleted, 'pickup__point_mobile_newly_added': pickupPoint.newlyAdded}"
              class="pickup__point_mobile_item">
              <div class="pickup__point_mobile_item_data" :id="`variant_pickuppoint_${index}_${pickupPointIndex}`">
                <div class="pickup__point_mobile_location">
                  <div class="location__icon"><BliIconLocation fill="#fff"/></div>
                  <div class="location__name">{{`${pickupPoint.pickupPointName}`}}</div>
                </div>
                <div class="gap__line"></div>
                <div class="pickup__point_mobile_other">
                  <div class="pickup__point_mobile_other_item">
                    <div class="display__label">{{$t('ra_product.EAN_UPC')}}</div>
                    <div class="display__value">{{validator[index+startVariantIndex]['upcCode'].value}}</div>
                  </div>
                  <div class="pickup__point_mobile_other_item">
                    <div class="field__label">{{$t('ra_product.stock_reminder')}}
                      <BliTooltip type="bottom-left">
                        <BliTooltipLabel>
                          <BliIconInformation fill="rgba(0, 0, 0, 0.38)" />
                        </BliTooltipLabel>
                        <BliTooltipContent>
                          {{$t('ra_product.stock_reminder_tooltip')}}
                        </BliTooltipContent>
                      </BliTooltip>
                    </div>
                    <div class="element__wrapper">
                      <BliField v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK-SYNCHRONIZATION_CHANGE-DATA',
                        READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK-SYNCHRONIZATION_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit' }" class="stock__input">
                        <BliInput
                          name="min-stock"
                          min="0"
                          v-digits-only
                          v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].minimumStock"
                          @blur="updateProductItems(index, pickupPointIndex)"/>
                      </BliField>
                    </div>
                  </div>
                </div>
              </div>
              <div v-if="index+startVariantIndex === 0 && pickupPointIndex === 0 && variant.pickupPoints.length > 1 && pageName !== 'edit'" class="mweb__price_stock_copy_all">
                <BliButton outline color="info" @click="copyPrice('variant', index+startVariantIndex, pickupPointIndex)">{{$t('wholesale-section.copy-to-all-variants')}}</BliButton>
                <BliButton outline color="info" @click="copyPrice('pickupPoint', index+startVariantIndex, pickupPointIndex)">{{$t('wholesale-section.copy-to-all-pickup-points')}}</BliButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="!variantListData.length" class="no__variant">
      <img :src="$imgPath.noResult" alt="">
      <div>{{searchText ? $t('ra_product.no_variant_state.not_found') : $t('ra_product.no_variant_state.variant_needed')}}</div>
      <div>{{searchText ? $t('ra_product.no_variant_state.not_found_subheading') : $t('ra_product.no_variant_state.variant_needed_subheading')}}</div>
    </div>
  </div>
</template>

<script>
import shared from '../js/price-stock-other-info'
export default Object.assign({}, shared)
</script>

<style lang="scss" scoped>
  .other__info_mobile {
    &_item {
      background: $white;
      border-radius: 8px;
    }
    &_content {
      display: flex;
      flex-direction: column;
      row-gap: 16px;
    }
    &_columns_mobile {
      word-break: break-word;
      @include font-normal(-2, 100);
      .field__label {
        @include font-semibold(-2, 100);
      }
      .display__label {
        color: $black-11;
      }
      .eanupc__rules {
        li {
          list-style: disc;
          margin-left: 17px;
        }
      }
      .other__section {
        box-shadow: 0px 0px 16px $black-12;
        border-radius: 8px;
        margin-top: 10px;
        padding: 12px 16px;
        row-gap: 10px;
        display: flex;
        flex-direction: column;
        &_item {
          display: flex;
          justify-content: space-between;
        }
        .mweb__price_stock_copy_all {
          display: flex;
          flex-direction: column;
          row-gap: 10px;
          padding: 10px 0;
        }
      }
    }
    &_list {
      padding: 16px 12px;
      border: 1px solid $silver-nine;
      border-radius: 8px;
      .pickup__point_mobile {
        display: flex;
        flex-direction: column;
        row-gap: 16px;
        margin-top: 16px;
        &_dashed_line {
          margin: 10px 0;
          border: 1px dashed $silver-border;
        }
        &_item {
          box-shadow: 0px 0px 16px $black-12;
          border-radius: 8px;
          row-gap: 10px;
          display: flex;
          flex-direction: column;
          &_data {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
          }
        }
        &_location {
          display: flex;
          column-gap: 12px;
          min-height: 48px;
          .location__icon {
            display: flex;
            align-items: center;
            justify-content: center;
            background: $silver-twelve;
            border-radius: 8px 0;
            height: 38px;
            width: 30px;
          }
          .location__name {
            margin: auto 0;
            color: $breadcrumb-color;
          }
        }
        .gap__line {
          height: 6px;
          background: $silver-one;
        }
        &_other {
          padding: 10px 16px;
          row-gap: 10px;
          display: flex;
          flex-direction: column;
          &_item {
            display: flex;
            justify-content: space-between;
          }
          .display__value {
            width: 162px;
          }
        }
        .element__wrapper.eanupc__field {
          width: 178px;
        }
        &_removed {
          pointer-events: none;
          background-color: $warning-background;
        }
        &_newly_added {
          background-color: $light-green-4;
        }
      }
    }
  }
  .element__wrapper {
    position: relative;
    width: 162px;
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
  .blu .blu-page .blu-field.b-danger input {
    border-color: $red;
  }
</style>
