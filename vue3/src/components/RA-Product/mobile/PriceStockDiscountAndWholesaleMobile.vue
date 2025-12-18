<template>
  <div id="price-stock-discount-and-wholesale">
    <div v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA'}">
      <BliTicker v-if="pageName !== 'edit'" type="info" has-icon>
        <div class="wholesale__ticker">
          {{$t('ra_product.wholesale_ticker_content')}}
          <a target="_blank" :href="wholesaleTutorialUrl" aria-label="Wholesale tutorial Url" rel="noopener noreferrer">{{$t('ra_product.wholesale_ticker_link')}}</a>
        </div>
      </BliTicker>
    </div>

    <div class="discount__wholesale_mobile_main_section">
      <div v-for="(variant, index) in variantListData" class="discount__wholesale_mobile_item" :key="index" :id="variant.generatedItemName">
        <div class="discount__wholesale_mobile_list" :id="`variant_${index}`">
          <div v-if="!isMultiPickupPoint
              && validator[index+startVariantIndex]['pickupPoints'][0]" class="discount__wholesale_mobile_columns_mobile">
            <div class="variant__name">
              {{validator[index+startVariantIndex].generatedItemName}}
            </div>
            <div class="price__container">
              <div class="wholesale__section">
                <div>
                  <div class="field__label">{{$t('product-detail.wholesale-price')}}</div>
                  <BliTooltip type="bottom-left">
                    <BliTooltipLabel>
                      <BliIconInformation fill="rgba(0, 0, 0, 0.38)" />
                    </BliTooltipLabel>
                    <BliTooltipContent>
                      {{$t('ra_product.wholesale_tooltip')}}
                    </BliTooltipContent>
                  </BliTooltip>
                </div>
                <div>
                  <BliLabelSuccess v-if="validator[index+startVariantIndex]['pickupPoints'][0].wholesalePriceActivated"> {{$t('wholesale-section.active')}} </BliLabelSuccess>
                  <BliLabelDanger v-else> {{$t('wholesale-section.inactive')}} </BliLabelDanger>
                  <div @click="toggleWholesaleSection()">
                    <BliIconChevronRight fill="rgba(0, 0, 0, 0.38)"/>
                  </div>
                </div>
              </div>
              <div class="gap__line"></div>
              <div class="other__section">
                <div class="other__section_item">
                  <div class="field__label">{{$t('ra_product.normal_price')}}</div>
                  <div class="element__wrapper">
                    <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA',
                        READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                      :type="validator[index+startVariantIndex]['pickupPoints'][0]['normalPrice'].error ? 'danger' : ''"
                      hide-counter leading-unit>
                      <BliInput
                        name="normal-price"
                        maxlength="10"
                        v-digits-only
                        v-model="validator[index+startVariantIndex]['pickupPoints'][0]['normalPrice'].value"
                        :id="`normalPrice-${index}-0`"
                        :key="currentLanguage.locale"
                        :disabled="variant.pickupPoints[0].priceEditDisabled || variant.pickupPoints[0].priceUpdateCriteria.includes('NOT_ALLOWED')"
                        @focus="changeToNormalPrice(index, 0, 'normalPrice'); focusInput = `normalPrice-${index}-0`"
                        @blur="convertToLangPrice(index, 0, 'normalPrice'); focusInput = '', updateProductItems(index, 0)"
                        @keyup="normalPriceAndSellingPriceUpdation(index, 0)" />
                      <span slot="leading-unit">Rp</span>
                    </BliField>
                    <div
                      v-if="validator[index+startVariantIndex]['pickupPoints'][0]['normalPrice'].error
                        && focusInput === `normalPrice-${index}-0`" class="err_msg">
                      {{$t(validator[index+startVariantIndex]['pickupPoints'][0]['normalPrice'].error)}}
                      {{validator[index+startVariantIndex]['pickupPoints'][0]['normalPrice'].error
                        === 'wholesale-section.min-price-error' ? getMinimumPrice : ''}}
                    </div>
                    <div v-if="getPasteHereFlagForCalculator"
                      @click="pastePriceToIndividualVariants(index, 0), updateProductItems(index, 0)" class="copyLabel">
                      {{$t('calculator-pricing.paste-here')}}
                    </div>
                  </div>
                </div>
                <div class="other__section_item">
                  <div class="field__label">{{$t('ra_product.discount')}}</div>
                  <div class="element__wrapper">
                    <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA',
                        READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                      hide-counter trailing-unit>
                      <BliInput
                        name="discount"
                        max="100"
                        min="0"
                        v-digits-only
                        v-model="validator[index+startVariantIndex]['pickupPoints'][0].discount"
                        :disabled="variant.pickupPoints[0].priceEditDisabled || variant.pickupPoints[0].priceUpdateCriteria.includes('NOT_ALLOWED')"
                        @blur="updateProductItems(index, 0)"
                        @keyup="calculateDiscountedPrice(index, 0)" />
                      <span slot="trailing-unit">%</span>
                    </BliField>
                  </div>
                </div>
                <div class="other__section_item">
                  <div class="field__label">{{$t('ra_product.selling_price')}}<sup class="asterisk">*</sup></div>
                  <div class="element__wrapper">
                    <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA',
                        READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                      :type="validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].error ? 'danger' : ''"
                      hide-counter leading-unit>
                      <BliInput
                        name="selling-price"
                        maxlength="10"
                        class="long__input input__box"
                        v-digits-only
                        v-model="validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].value"
                        :id="`sellingPrice-${index}-0`"
                        :key="currentLanguage.locale"
                        :disabled="variant.pickupPoints[0].priceEditDisabled || variant.pickupPoints[0].priceUpdateCriteria.includes('NOT_ALLOWED')"
                        @focus="changeToNormalPrice(index, 0, 'sellingPrice'); focusInput = `sellingPrice-${index}-0`"
                        @blur="convertToLangPrice(index, 0, 'sellingPrice'); focusInput = '', updateProductItems(index, 0)"
                        @keyup="modifyDiscountedValueBySellingPrice(index, 0)" />
                      <span slot="leading-unit">Rp</span>
                    </BliField>
                    <div v-if="validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].error
                      && focusInput === `sellingPrice-${index}-0`" class="err_msg err_msg_width">
                      {{$t(validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].error)}}
                      {{validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].error
                        === 'wholesale-section.min-price-error' ? getMinimumPrice : ''}}
                    </div>
                  </div>
                </div>
                <!-- Copy to all functionality -->
                <div
                  v-if="index+startVariantIndex === 0 && variantListData.length > 1 && pageName !== 'edit'"
                  class="mweb__price_stock_copy_all">
                  <BliButton outline color="info" @click="copyToAll('all-variants', index+startVariantIndex, 0)">{{$t('wholesale-section.copy-to-all-variants')}}</BliButton>
                  <BliButton outline color="info" @click="copyToAll('empty-fields', index+startVariantIndex, 0)">{{$t('wholesale-section.fill-empty-field')}}</BliButton>
                </div>
              </div>
            </div>
          </div>

          <div
            v-if="!isMultiPickupPoint
              && validator[index+startVariantIndex]['pickupPoints'][0]">
            <wholesale-section-mobile
              v-if="isWholesaleSectionOpen"
              :key="wholesaleUpdate"
              :index="index"
              :variantIndex="index"
              :variantName="validator[index+startVariantIndex].generatedItemName"
              :freeSampleValue="freeSampleValue"
              :priceEditDisabled="false"
              :wholesalePriceActivated="validator[index+startVariantIndex]['pickupPoints'][0].wholesalePriceActivated"
              :wholesaleValidator="validator[index+startVariantIndex]['pickupPoints'][0].wholesaleObj"
              :sellingPrice="validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].value"
              :isOpenWholesaleSection="getIsOpenWholesaleSection && getWholesaleErrorArr[index]"
              @show-wholesale-discount-warning="checkWholesaleDiscountWarning"
              @close-wholesale-section="toggleWholesaleSection"/>
          </div>

          <BliTicker
            v-if="!isMultiPickupPoint && variant.showWholesaleDiscountError && variant.showWholesaleDiscountError.show"
            type="warning"
            class="discount__warning" aria-close-label="Close notification" closeable has-icon
            @close="closeDiscountTicker(index)">
            <div class="ticker__content">{{$t('ra_product.wholesale_discount_warning')}}</div>
          </BliTicker>
          <div v-if="!isMultiPickupPoint && getIsWholesaleConfigEnabled && getCategoryConfig"
            class="wholesale__link" @click="toggleConfigPopup()">
            {{$t('wholesale-section.check-recommend')}}
          </div>

          <div v-if="isMultiPickupPoint" class="discount__wholesale_mobile_columns_mobile pickup__point_mobile">
            <div>
              {{validator[index+startVariantIndex].generatedItemName}}
            </div>
            <div v-for="(pickupPoint, pickupPointIndex) in variant.pickupPoints" :key="pickupPointIndex">
              <div class="pickup__point_mobile_item" :class="{'pickup__point_mobile_removed': pickupPoint.deleted, 'pickup__point_mobile_newly_added': pickupPoint.newlyAdded}">
                <div class="pickup__point_mobile_item_data" :id="`variant_pickuppoint_${index}_${pickupPointIndex}`">
                  <div class="pickup__point_mobile_location">
                    <div class="location__icon"><BliIconLocation fill="#fff"/></div>
                    <div class="location__name">{{`${pickupPoint.pickupPointName}`}}</div>
                  </div>
                  <div class="gap__line"></div>
                  <div class="pickup__point_mobile_other">
                    <div class="pickup__point_mobile_other_item wholesale__price">
                      <div>
                        <div class="field__label">{{$t('product-detail.wholesale-price')}}</div>
                        <BliTooltip type="bottom-left">
                          <BliTooltipLabel>
                            <BliIconInformation fill="rgba(0, 0, 0, 0.38)" />
                          </BliTooltipLabel>
                          <BliTooltipContent>
                            {{$t('ra_product.wholesale_tooltip')}}
                          </BliTooltipContent>
                        </BliTooltip>
                      </div>
                      <div>
                        <BliLabelSuccess
                          v-if="
                            validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].wholesalePriceActivated">
                          {{$t('wholesale-section.active')}}
                        </BliLabelSuccess>
                        <BliLabelDanger v-else> {{$t('wholesale-section.inactive')}} </BliLabelDanger>
                        <div @click="toggleWholesaleSection()">
                          <BliIconChevronRight fill="rgba(0, 0, 0, 0.38)"/>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="gap__line"></div>
                  <div class="pickup__point_mobile_other">
                    <div class="pickup__point_mobile_other_item">
                      <div class="field__label">{{$t('ra_product.normal_price')}}</div>
                      <div class="element__wrapper">
                        <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA',
                            READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                          :type="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['normalPrice'].error
                            ? 'danger' : ''"
                          hide-counter>
                          <BliInput
                            name="normal-price"
                            maxlength="10"
                            v-digits-only
                            v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP :
                              pickupPointIndex]['normalPrice'].value"
                            :id="`normalPrice-${index}-${pickupPointIndex}`"
                            :key="currentLanguage.locale"
                            :disabled="pickupPoint.priceEditDisabled || pickupPoint.priceUpdateCriteria.includes('NOT_ALLOWED')"
                            @focus="changeToNormalPrice(index, pickupPointIndex, 'normalPrice'); focusInput = `normalPrice-${index}-${pickupPointIndex}`"
                            @blur="convertToLangPrice(index, pickupPointIndex, 'normalPrice'); focusInput = '', updateProductItems(index, pickupPointIndex)"
                            @keyup="normalPriceAndSellingPriceUpdation(index, pickupPointIndex)" />
                        </BliField>
                        <div
                          v-if="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['normalPrice'].error
                            && focusInput === `normalPrice-${index}-${pickupPointIndex}`" class="err_msg">
                          {{$t(validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['normalPrice'].error)}}
                          {{validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['normalPrice'].error
                            === 'wholesale-section.min-price-error' ? getMinimumPrice : ''}}
                        </div>
                        <div v-if="getPasteHereFlagForCalculator"
                          @click="pastePriceToIndividualVariants(index, pickupPointIndex), updateProductItems(index, pickupPointIndex)" class="copyLabel">
                          {{$t('calculator-pricing.paste-here')}}
                        </div>
                      </div>
                    </div>
                    <div class="pickup__point_mobile_other_item">
                      <div class="field__label">{{$t('ra_product.discount')}}</div>
                      <div class="element__wrapper">
                        <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA',
                            READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                          hide-counter>
                          <BliInput
                            name="discount"
                            max="100"
                            min="0"
                            v-digits-only
                            v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].discount"
                            :disabled="pickupPoint.priceEditDisabled || pickupPoint.priceUpdateCriteria.includes('NOT_ALLOWED')"
                            @blur="updateProductItems(index, pickupPointIndex)"
                            @keyup="calculateDiscountedPrice(index, pickupPointIndex)" />
                        </BliField>
                      </div>
                    </div>
                    <div class="pickup__point_mobile_other_item">
                      <div class="field__label">{{$t('ra_product.selling_price')}}<sup class="asterisk">*</sup></div>
                      <div class="element__wrapper">
                        <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA',
                            READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                          :type="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['sellingPrice'].error
                            ? 'danger' : ''"
                          hide-counter>
                          <BliInput
                            name="selling-price"
                            maxlength="10"
                            class="long__input input__box"
                            v-digits-only
                            v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP :
                              pickupPointIndex]['sellingPrice'].value"
                            :id="`sellingPrice-${index}-${pickupPointIndex}`"
                            :key="currentLanguage.locale"
                            :disabled="pickupPoint.priceEditDisabled || pickupPoint.priceUpdateCriteria.includes('NOT_ALLOWED')"
                            @focus="changeToNormalPrice(index, pickupPointIndex, 'sellingPrice'); focusInput = `sellingPrice-${index}-${pickupPointIndex}`"
                            @blur="convertToLangPrice(index, pickupPointIndex, 'sellingPrice'); focusInput = '', updateProductItems(index, pickupPointIndex)"
                            @keyup="modifyDiscountedValueBySellingPrice(index, pickupPointIndex)" />
                        </BliField>
                        <div
                          v-if="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['sellingPrice'].error
                            && focusInput === `sellingPrice-${index}-${pickupPointIndex}`"
                          class="err_msg err_msg_width">
                          {{$t(validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['sellingPrice'].error)}}
                          {{validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['sellingPrice'].error
                            === 'wholesale-section.min-price-error' ? getMinimumPrice : ''}}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <wholesale-section-mobile
                    v-if="isWholesaleSectionOpen"
                    :key="wholesaleUpdate"
                    :index="pickupPointIndex"
                    :variantIndex="index"
                    :variantName="`${validator[index+startVariantIndex].generatedItemName} ${pickupPoint.pickupPointName}`"
                    :priceEditDisabled="false"
                    :freeSampleValue="freeSampleValue"
                    :wholesalePriceActivated="
                      validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].wholesalePriceActivated"
                    :wholesaleValidator="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].wholesaleObj"
                    :sellingPrice="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP :
                      pickupPointIndex]['sellingPrice'].value"
                    :isOpenWholesaleSection="getIsOpenWholesaleSection && getWholesaleErrorArr[pickupPointIndex]"
                    @show-wholesale-discount-warning="checkWholesaleDiscountWarning"
                    @close-wholesale-section="toggleWholesaleSection"/>
                </div>
                <div v-if="index+startVariantIndex === 0 && pickupPointIndex === 0 && variant.pickupPoints.length > 1 && pageName !== 'edit'" class="mweb__price_stock_copy_all">
                  <BliButton outline color="info" @click="copyPrice('variant', index+startVariantIndex, pickupPointIndex)">{{$t('wholesale-section.copy-to-all-variants')}}</BliButton>
                  <BliButton outline color="info" @click="copyPrice('pickupPoint', index+startVariantIndex, pickupPointIndex)">{{$t('wholesale-section.copy-to-all-pickup-points')}}</BliButton>
                </div>
              </div>
            </div>
          </div>
          <div v-if="isMultiPickupPoint && getIsWholesaleConfigEnabled && getCategoryConfig"
            class="wholesale__link" @click="toggleConfigPopup()">
            {{$t('wholesale-section.check-recommend')}}
          </div>
        </div>
      </div>
    </div>
    <wholesale-config-popup v-if="isWholesaleConfigPopup" @toggle-config-popup="toggleConfigPopup"/>
    <div v-if="!variantListData.length" class="no__variant">
      <img :src="$imgPath.noResult" alt="">
      <div>{{searchText ? $t('ra_product.no_variant_state.not_found') : $t('ra_product.no_variant_state.variant_needed')}}</div>
      <div>{{searchText ? $t('ra_product.no_variant_state.not_found_subheading') : $t('ra_product.no_variant_state.variant_needed_subheading')}}</div>
    </div>
  </div>
</template>

<script>
import shared from '../js/price-stock-discount-and-wholesale'
export default Object.assign({}, shared)
</script>

<style lang="scss" scoped>
  @import '@/assets/css/sass/components/_wholesaleSection.scss';
  .wholesale__ticker {
    @include font-normal(-2, 100);
  }
  .discount__wholesale_mobile {
    &_item {
      background: $white;
      border-radius: 8px;
    }
    &_main_section {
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
      .price__container {
        box-shadow: 0px 0px 16px $black-12;
        border-radius: 8px;
        margin-top: 10px;
        .wholesale__section {
          display: flex;
          justify-content: space-between;
          padding: 16px;
          > div {
            display: flex;
            column-gap: 10px;
          }
          > div:nth-child(2) {
            align-items: center;
          }
        }
        .gap__line {
          height: 6px;
          background: $silver-one;
        }
        .other__section {
          padding: 10px 16px;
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
    }
    &_list {
      padding: 16px 12px;
      border: 1px solid $silver-nine;
      border-radius: 8px;
      .discount__warning {
        margin-top: 12px;
      }
      .copyLabel {
        @include font-semibold(-6, 100);
        color: $cerulean-two;
        cursor: pointer;
      }
      .pickup__point_mobile {
        display: flex;
        flex-direction: column;
        row-gap: 16px;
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
        &_status {
          display: flex;
          flex-direction: column;
          row-gap: 16px;
          padding: 10px 16px;
          &_shipping, &_cnc {
            display: flex;
            justify-content: space-between;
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
          .wholesale__price {
            > div {
              display: flex;
              column-gap: 10px;
            }
            > div:nth-child(2) {
              align-items: center;
            }
          }
          &_item {
            display: flex;
            justify-content: space-between;
          }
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
    .wholesale__link {
      margin-top: 7px;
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
