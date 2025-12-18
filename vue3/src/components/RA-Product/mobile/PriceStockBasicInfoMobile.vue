<template>
  <div id="price-stock-basic-info">
    <promo-popup v-if="isPromoPoupOpen" :itemData="promoPopupData" @closePromoPopup="togglePromoPopup"/>
    <div class="basic__info_mobile_content">
      <div v-for="(variant, index) in variantListData" :key="index" class="basic__info_mobile_item">
        <div class="basic__info_mobile_list" :id="`variant_${index}`">
          <div class="basic__info_mobile_columns_mobile">
            <div class="img__section">
              <div v-if="showUploadImgIcon(index)" class="main__image"
                @click="openUploadImagePopup(index, variant.itemSku)">
                <div class="main__image_icon">
                  <BliIconPicture fill="#006DEA"/>
                </div>
                <div class="main__image_text">{{$t('ra_product.upload')}}</div>
              </div>
              <div v-else class="img__box"
                :class="{'img__box_need_revision': isNeedRevision(variant.itemSku) && !isRevised(variant.itemSku),
                  'img__box_revised': isNeedRevision(variant.itemSku) && isRevised(variant.itemSku), 'disable__l3_fields':isArchived}"
                @click="openUploadImagePopup(index, variant.itemSku)">
                <img :src="getMainImage(index)" alt=""/>
                <div class="img__box_number">
                  <Component v-if="isNeedRevision(variant.itemSku)"
                    :is="isRevised(variant.itemSku) ? 'BliIconSuccess' : 'BliIconWarning'"
                    :fill="isRevised(variant.itemSku) ? '#9FCE62' : '#F7931E'" class="img__box_number_icon"/>
                  <BliIconPicture v-else fill="rgba(0, 0, 0, 0.38)" class="img__box_number_icon"/>
                  <span class="text">{{validator[index+startVariantIndex].Images.length}}</span>
                </div>
              </div>
              <div class="img__section_item_name">
                {{validator[index+startVariantIndex].generatedItemName}}
              </div>
            </div>
            <div v-if="!isMultiPickupPoint" class="non__image_section">
              <div class="status__section">
                <div v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE_CHANGE-DATA',
                    READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit' }"
                    class="status__section_shipping">
                  <div class="field__label">{{getBusinessPartner.company.cncActivated ? $t('ra_product.shipping') : $t('ra_product.status')}}</div>
                  <product-status-mobile
                    :configData="validator[index+startVariantIndex]['pickupPoints'][0]"
                    :currentProductStatusData="validator[index+startVariantIndex]['pickupPoints'][0]"
                    :item="{'freeSample': freeSampleValue}"
                    :shippingConfig="!defaultShippingConfig.regular.isShown || defaultShippingConfig.regular.value"
                    @getUpdatedProductStatus="updateProductStatusFlags($event, index, 0), updateProductItems(index, 0)"
                    @show-tooltip="showTooltip"/>
                </div>

                <div v-if="checkMultiPickupEnabled && getBusinessPartner.company.cncActivated"
                  class="status__section_cnc">
                  <div class="field__label">{{$t('product-detail.cnc')}}</div>
                  <BliSwitch v-model="validator[index+startVariantIndex]['pickupPoints'][0].cncActive"
                    :disabled="defaultShippingConfig.cnc && defaultShippingConfig.cnc.value === false"
                    @input="updateProductItems(index, 0)"/>
                </div>
              </div>
              <div class="gap__line"></div>
              <div class="other__section">
                <div class="other__section_item">
                  <div class="field__label">{{$t('ra_product.seller_sku')}}</div>
                  <div class="element__wrapper">
                    <BliField v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-SELLER-SKU_CHANGE-DATA',
                      READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-SELLER-SKU_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}">
                      <BliInput
                        :disabled="isArchived"
                        name="merchant-sku"
                        v-sanitize
                        v-model="validator[index+startVariantIndex].sellerSku.value"
                        @blur="updateProductItems(index, 0)"/>
                    </BliField>
                  </div>
                </div>

                <div v-if="validator[index+startVariantIndex]['pickupPoints'][0]">
                  <div class="other__section_item">
                    <div class="field__label">{{$t('ra_product.selling_price')}}<sup class="asterisk">*</sup></div>
                    <div class="element__wrapper">
                      <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA',
                          READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                        :type="validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].error ? 'danger' : ''"
                        hide-counter leading-unit>
                        <BliInput
                          maxlength="10"
                          name="selling-price"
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
                        {{validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].error === 'wholesale-section.min-price-error'
                          ? getMinimumPrice : ''}}
                      </div>
                      <div v-if="(variant.pickupPoints[0].campaignCurrentPrice
                        && !validator[index+startVariantIndex]['pickupPoints'][index===0 ? previousPageRemainingPP : 0]['sellingPrice'].error)"
                        class="blibli__price">
                        {{$t('campaign_promo.blibli-promo-price')}}{{getFormattedPrice(variant.pickupPoints[0].campaignCurrentPrice)}}
                      </div>
                    </div>
                  </div>
                </div>

                <div v-if="validator[index+startVariantIndex]['pickupPoints'][0]">
                  <div class="other__section_item">
                    <div class="field__label">{{$t('ra_product.stock')}}</div>
                    <div class="element__wrapper">
                      <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA',
                          READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                        :type="!validator[index+startVariantIndex]['pickupPoints'][0]['stock'].isValid ? 'danger' : ''">
                        <BliInput v-if="validator[index+startVariantIndex]['pickupPoints'][0].webSyncStock"
                          type="number"
                          name="stock"
                          min="0"
                          v-model="validator[index+startVariantIndex]['pickupPoints'][0].warehouseStock"
                          v-digits-only
                          :disabled="isStockDisabled(validator[index+startVariantIndex]['pickupPoints'][0].webSyncStock,
                            validator[index+startVariantIndex]['pickupPoints'][0].webSyncStockOldVal)"
                          @focus="focusInput = `stock-${index}-0`"
                          @input.native="maxStockValueValidation(index, 0)"
                          @blur="updateProductItems(index, 0)"/>
                        <BliInput v-else
                          type="number"
                          name="stock"
                          min="0"
                          v-model="validator[index+startVariantIndex]['pickupPoints'][0]['stock'].value"
                          v-digits-only
                          :disabled="isStockDisabled(validator[index+startVariantIndex]['pickupPoints'][0].webSyncStock,
                            validator[index+startVariantIndex]['pickupPoints'][0].webSyncStockOldVal)"
                          @focus="focusInput = `stock-${index}-0`"
                          @input.native="maxStockValueValidation(index, 0)"
                          @blur="updateProductItems(index, 0)"/>
                      </BliField>
                      <div
                        v-if="!validator[index+startVariantIndex]['pickupPoints'][0]['stock'].isValid && focusInput === `stock-${index}-0`"
                        class="err_msg">
                        {{`${$t('add-new-product.max-stock')} ${getFeatureSwitchData.maxStockLimit}`}}
                      </div>
                    </div>
                  </div>

                  <div v-if="getIsSyncStockAndProductPermission && pageName === 'edit' && !isNeedCorrection" class="warehouse__stock">
                    <BliCheckbox v-model="validator[index+startVariantIndex]['pickupPoints'][0].webSyncStock" @input="updateProductItems(index, 0)">
                        {{$t('product-listing.COLUMN_INFORMATION_TYPES.USE_WAREHOUSE_STOCK')}}: {{validator[index+startVariantIndex]['pickupPoints'][0].warehouseStock}}
                    </BliCheckbox>
                  </div>
                </div>

                <!-- Copy to all functionality -->
                <div v-if="index+startVariantIndex === 0 && variantListData.length > 1 && pageName !== 'edit'"
                  class="mweb__price_stock_copy_all">
                  <BliButton outline color="info" @click="copyToAll('all-variants', index+startVariantIndex, 0)">{{$t('wholesale-section.copy-to-all-variants')}}</BliButton>
                  <BliButton outline color="info" @click="copyToAll('empty-fields'), index+startVariantIndex, 0">{{$t('wholesale-section.fill-empty-field')}}</BliButton>
                </div>
              </div>
            </div>
          </div>

          <!-- For PDP only we need to show this -->
          <div v-if="pageName === 'edit'
            && !isMultiPickupPoint
            && isPromoActive(variant.itemSku, variant.pickupPoints[0])" class="promo__details_wpr">
            <promo-labels :skuCode="variant.itemSku" :pickupPointCode="variant.pickupPoints[0].pickupPointId" @open-promo-popup="togglePromoPopup"/>
            <span v-if="getPromoTypeForPriceDisableMessage(variant.itemSku, variant.pickupPoints[0])"
              class="edit__disable_msg">
              {{$t('product-detail.selling_price_not_editable_text')}}
            </span>
          </div>

          <div v-if="isMultiPickupPoint" class="pickup__point_mobile_other pickup__point_mobile_seller_sku">
            <div class="pickup__point_mobile_dashed_line"></div>
            <div class="pickup__point_mobile_other_item">
              <div class="field__label">{{$t('ra_product.seller_sku')}}</div>
              <div class="element__wrapper">
                <BliField v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-SELLER-SKU_CHANGE-DATA',
                  READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-SELLER-SKU_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}">
                  <BliInput
                    :disabled="isArchived"
                    name="merchant-sku"
                    v-sanitize
                    v-model="validator[index+startVariantIndex].sellerSku.value"
                    @blur="updateProductItems(index, 0)"/>
                </BliField>
              </div>
            </div>
          </div>

          <div v-if="isMultiPickupPoint" class="basic__info_mobile_columns_mobile pickup__point_mobile">
            <div v-for="(pickupPoint, pickupPointIndex) in variant.pickupPoints" :key="pickupPointIndex" class="pickup__point_mobile_item">
              <div class="pickup__point_mobile_item_data"
                :id="`variant_pickuppoint_${index}_${pickupPointIndex}`"
                :class="{'pickup__point_mobile_removed': pickupPoint.deleted, 'pickup__point_mobile_newly_added': pickupPoint.newlyAdded}">
                <div class="pickup__point_mobile_location">
                  <div class="location__icon"><BliIconLocation fill="#fff"/></div>
                  <div class="location__name">{{`${pickupPoint.pickupPointName}`}}</div>
                </div>
                <div class="gap__line"></div>
                <div class="pickup__point_mobile_status">
                  <div v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE_CHANGE-DATA',
                    READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-DISPLAYABLE-BUYABLE_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit' }"
                    class="pickup__point_mobile_status_shipping">
                    <div class="field__label">{{getBusinessPartner.company.cncActivated ? $t('ra_product.shipping') : $t('ra_product.status')}}</div>
                    <product-status-mobile
                      :configData="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]"
                      :currentProductStatusData="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]"
                      :item="{'freeSample': freeSampleValue}"
                      :shippingConfig="!defaultShippingConfig.regular.isShown || defaultShippingConfig.regular.value"
                      @getUpdatedProductStatus="updateProductStatusFlags($event, index, pickupPointIndex), updateProductItems(index, pickupPointIndex)"
                      @show-tooltip="showTooltip"/>
                  </div>
                  <div v-if="checkMultiPickupEnabled && getBusinessPartner.company.cncActivated" class="pickup__point_mobile_status_cnc">
                    <div class="field__label">{{$t('product-detail.cnc')}}</div>
                    <BliSwitch v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].cncActive"
                      :disabled="defaultShippingConfig.cnc && defaultShippingConfig.cnc.value === false"
                      @input="updateProductItems(index, pickupPointIndex)"/>
                  </div>
                </div>
                <div class="gap__line"></div>
                <div class="pickup__point_mobile_other">
                  <div class="pickup__point_mobile_other_item">
                    <div class="field__label">{{$t('ra_product.selling_price')}}<sup class="asterisk">*</sup></div>
                    <div class="element__wrapper">
                      <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA',
                          READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                        :type="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['sellingPrice'].error
                          ? 'danger' : ''"
                        hide-counter>
                        <BliInput
                          maxlength="10"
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
                      <div v-if="variant.pickupPoints[pickupPointIndex].campaignCurrentPrice && !validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['sellingPrice'].error"
                        class="blibli__price">
                        {{$t('campaign_promo.blibli-promo-price')}}
                        {{getFormattedPrice(Number(variant.pickupPoints[pickupPointIndex].campaignCurrentPrice))}}
                      </div>
                    </div>
                  </div>
                  <div class="pickup__point_mobile_other_item">
                    <div class="field__label">{{$t('ra_product.stock')}}</div>
                    <div class="element__wrapper">
                      <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA',
                          READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                        :type="!validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['stock'].isValid
                          ? 'danger' : ''">
                        <BliInput
                          type="number"
                          name="stock"
                          min="0"
                          v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['stock'].value"
                          v-digits-only
                          @focus="focusInput = `stock${index}-${pickupPointIndex}`"
                          @blur="updateProductItems(index, pickupPointIndex)"
                          @input.native="maxStockValueValidation(index, pickupPointIndex)"/>
                      </BliField>
                      <div
                        v-if="!validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['stock'].isValid
                          && focusInput === `stock${index}-${pickupPointIndex}`" class="err_msg">
                        {{`${$t('add-new-product.max-stock')} ${getFeatureSwitchData.maxStockLimit}`}}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div v-if="pageName === 'edit' && isPromoActive(variant.itemSku, variant.pickupPoints[pickupPointIndex])" class="promo__details_wpr">
                <promo-labels :skuCode="variant.itemSku" :pickupPointCode="variant.pickupPoints[pickupPointIndex].pickupPointId" @open-promo-popup="togglePromoPopup"/>
                <span class="edit__disable_msg">{{$t('product-detail.selling_price_not_editable_discount_text')}}</span>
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
import shared from '../js/price-stock-basic-info'
export default Object.assign({}, shared)
</script>

<style lang="scss" scoped>
  .basic__info_mobile {
    &_item {
      background: $white;
      border-radius: 8px;
      .promo__details_wpr {
        display: grid;
        align-items: center;
        margin-top: 5px;
        grid-template-columns: 38% 42% auto;
        .edit__disable_msg {
          @include font-normal(-4, 100);
          color: $breadcrumb-color;
          margin-top: -14px;
          .link {
            color: $cerulean;
            cursor: pointer;
          }
        }
      }
    }
    &_columns_mobile {
      word-break: break-word;
      @include font-normal(-2, 100);
      .field__label {
        @include font-semibold(-2, 100);
      }
      .img__section {
        display: flex;
        column-gap: 8px;
        &_item_name {
          width: 92%;
        }
      }
      .non__image_section {
        box-shadow: 0px 0px 16px $black-12;
        border-radius: 8px;
        .status__section {
          display: flex;
          flex-direction: column;
          row-gap: 16px;
          padding: 16px;
          margin-top: 16px;
          &_shipping, &_cnc {
            display: flex;
            justify-content: space-between;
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
      .warehouse__stock {
        word-break: normal;
        align-items: start;
        justify-content: start;
      }
    }
    &_content {
      display: flex;
      flex-direction: column;
      row-gap: 16px;
    }
    &_list {
      padding: 16px;
      border-radius: 8px;
      border: 1px solid $silver-nine;
      .disable__l3_fields {
        pointer-events: none;
      }
      .main__image {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        width: 48px;
        height: 48px;
        border: 1px dashed $silver-nine;
        border-radius: 4px;
        cursor: pointer;
        &_text {
          @include font-semibold(-6, 100);
          color: $cerulean-two;
        }
      }
      .img__box {
        border: 1px solid $light-grey-border;
        border-radius: 4px;
        width: 48px;
        height: 48px;
        overflow: hidden;
        cursor: pointer;
        position: relative;
        &_need_revision {
          border-color: $turmeric-yellow;
          .img__box_number {
            background: $warning-background;
          }
        }
        &_revised {
          border-color: $light-green-2;
          .img__box_number {
            background: $light-green-4;
          }
        }
        &_number {
          background: $background-gray;
          border-radius: 4px;
          width: 29px;
          height: 18px;
          position: absolute;
          bottom: 2px;
          right: 2px;
          display: flex;
          &_icon {
            margin: 0 0 2px 2px;
            width: 15px;
            height: 16px;
          }
          .text {
            @include font-semibold(-5, 100);
            color: $sticky-tab-color;
          }
        }
      }
      .pickup__point_mobile {
        display: flex;
        flex-direction: column;
        row-gap: 16px;
        margin-top: 16px;
        &_dashed_line {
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
          &_item {
            display: flex;
            justify-content: space-between;
          }
        }
        &_seller_sku {
          padding: unset;
          margin-top: 16px;
          .field__label {
            @include font-semibold(-2, 100);
          }
          .element__wrapper {
            width: 178px;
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
