<template>
  <div id="price-stock-b2b-info">
    <div class="b2b__info_header b2b__info_columns">
      <div>{{$t('ra_product.variant')}}</div>
      <div class="b2b__info_heading">
        <div>
          {{$t('b2b.base_price')}}
          <span class="asterisk">*</span>
        </div>
        <BliTooltip position="bottom-center">
          <template #label>
            <BliIconSiCircleInfo fill="rgba(0, 0, 0, 0.38)" height="16" width="16"/>
          </template>
          <template #content>
            {{$t('b2b.base_price_tooltip')}}
          </template>
        </BliTooltip>
      </div>
      <div class="b2b__info_heading">{{$t('b2b.managed')}}
        <BliTooltip position="bottom-center">
          <template #label>
            <BliIconSiCircleInfo fill="rgba(0, 0, 0, 0.38)" height="16" width="16"/>
          </template>
          <template #content>
            {{$t('b2b.managed_tooltip')}}
          </template>
        </BliTooltip>
      </div>
      <div class="b2b__info_heading">{{isMode('STORE') && isMultiMode ? $t('ra_product.status') : $t('b2b.buyable')}}
        <BliTooltip position="bottom-center">
          <template #label>
            <BliIconSiCircleInfo fill="rgba(0, 0, 0, 0.38)" height="16" width="16"/>
          </template>
          <template #content>
            {{$t('b2b.buyable_tooltip')}}
          </template>
        </BliTooltip>
      </div>
    </div>
    <div id="b2b-info-container" class="b2b__info_content">
      <div v-for="(variant, index) in variantListData" :key="index" class="b2b__info_list" :id="`variant_${index}`"
        :class="{'b2b__info_list_new_item': variant.newlyAddedItem && !isAllNewlyAddedItems}">
        <div class="b2b__info_columns">
          <div class="variant__name">
            {{validator[index+startVariantIndex].generatedItemName}}
          </div>
          <div v-if="!isMultiPickupPoint" class="element__wrapper">
            <BliField prominence="secondary" size="small"
              :error="!!validator[index+startVariantIndex]['pickupPoints'][0]['b2bPrice'].error"
              :help-text-status="validator[index+startVariantIndex]['pickupPoints'][0]['b2bPrice'].error && focusInput === `basePrice-${index}-0` ? 'error' : ''"
              :clearable="false"
              :disabled="isArchived || isL5Disabled(validator[index+startVariantIndex]['pickupPoints'][0].pickupPointId) || isDistributionL5(index, startVariantIndex, 0)">
              <BliTextField
                v-digits-only
                v-model="validator[index+startVariantIndex]['pickupPoints'][0]['b2bPrice'].value"
                name="base-price"
                max-length="10"
                :id="`basePrice-${index}-0`"
                :key="currentLanguage.locale"
                @focus="changeToBasePrice(index, 0); focusInput = `basePrice-${index}-0`"
                @blur="convertToLangPrice(index, 0); focusInput = '', updateProductItems(index, 0)"
                @keyup="validateB2bPrice(index, 0)"/>
                <template v-if="validator[index+startVariantIndex]['pickupPoints'][0]['b2bPrice'].error && focusInput === `basePrice-${index}-0`" #help-text>
                  {{$t(validator[index+startVariantIndex]['pickupPoints'][0]['b2bPrice'].error)}}
                    {{getMinimumPrice}}
                </template>
            </BliField>
          </div>
          <div v-if="!isMultiPickupPoint
            && validator[index+startVariantIndex]['pickupPoints'][0]" class="managed__switch">
            <BliSwitch size="medium" v-model="validator[index+startVariantIndex]['pickupPoints'][0].b2bManaged"
              :disabled="isL5Disabled(validator[index+startVariantIndex]['pickupPoints'][0].pickupPointId) || isDistributionL5(index, startVariantIndex, 0)"
              @input="updateProductItems(index, 0)"/>
          </div>
          <div v-if="!isMultiPickupPoint">
            <product-status
              dropDownType="B2B"
              :configData="validator[index+startVariantIndex]['pickupPoints'][0] ? {buyable: validator[index+startVariantIndex]['pickupPoints'][0].b2bBuyable,
                display: validator[index+startVariantIndex]['pickupPoints'][0].b2bDisplay} : {}"
              :currentProductStatusData="validator[index+startVariantIndex]['pickupPoints'][0] ? {buyable: validator[index+startVariantIndex]['pickupPoints'][0].b2bBuyable,
                display: validator[index+startVariantIndex]['pickupPoints'][0].b2bDisplay} : {}"
              :item="{}"
              :shippingConfig="!(isPureB2BSeller || (isB2bSeller && !b2bActivated))"
              :pageName="pageName"
              :disabled="isDistributionL5(index, startVariantIndex, 0)"
              containerId="b2b-info-container"
              @getUpdatedProductStatus="updateBuyableFlags($event, index, 0), updateProductItems(index, 0)"/>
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
              class="pickup__point_item" :id="`variant_pickuppoint_${index}_${pickupPointIndex}`">
              <div class="variant__name" :class="{'fbb__logo': getFeatureSwitchData.mppForWhEnabled}">
                <span>
                  {{!getFeatureSwitchData.mppForWhEnabled ? (isFbbSeller && pickupPoint.fbbActivated ? $t('ra_product.fbb_heading') : pickupPoint.pickupPointName) : pickupPoint.pickupPointName}}
                </span>
                <img v-if="getFeatureSwitchData.mppForWhEnabled && isFbbSeller && pickupPoint.fbbActivated" :src="$imgPath.newFbbLogo" alt="fbbLogo"/>
              </div>
              <div class="element__wrapper">
                <BliField prominence="secondary" size="small"
                  :error="!!validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['b2bPrice'].error"
                  :clearable="false"
                  :help-text-status="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['b2bPrice'].error
                    && focusInput === `basePrice-${index}-${pickupPointIndex}` ? 'error' : ''"
                  :disabled="isL5Disabled(validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].pickupPointId) ||
                    isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)">
                  <BliTextField
                    v-digits-only
                    v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['b2bPrice'].value"
                    max-length="10"
                    name="base-price"
                    :id="`basePrice-${index}-${pickupPointIndex}`"
                    :disabled="isArchived"
                    @focus="changeToBasePrice(index, pickupPointIndex); focusInput = `basePrice-${index}-${pickupPointIndex}`"
                    @blur="convertToLangPrice(index, pickupPointIndex); focusInput = '', updateProductItems(index, pickupPointIndex)"
                    @keyup="validateB2bPrice(index, pickupPointIndex)"/>
                    <template v-if="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['b2bPrice'].error
                      && focusInput === `basePrice-${index}-${pickupPointIndex}`" #help-text>
                      {{$t(validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['b2bPrice'].error)}}
                      {{getMinimumPrice}}
                    </template>
                </BliField>
              </div>
              <div class="managed__switch">
                <BliSwitch v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].b2bManaged"
                  :disabled="isL5Disabled(validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].pickupPointId) ||
                    isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                  @input="updateProductItems(index, pickupPointIndex)" />
              </div>
              <div>
                <product-status
                  dropDownType="B2B"
                  :configData="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex] ?
                    {buyable: validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].b2bBuyable,
                    display: validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].b2bDisplay} : {}"
                  :currentProductStatusData="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex] ?
                    {buyable: validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].b2bBuyable,
                    display: validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].b2bDisplay} : {}"
                  :item="{}"
                  :shippingConfig="!(isPureB2BSeller || (isB2bSeller && !b2bActivated))"
                  :pageName="pageName"
                  :disabled="isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                  containerId="b2b-info-container"
                  @getUpdatedProductStatus="updateBuyableFlags($event, index, pickupPointIndex), updateProductItems(index, pickupPointIndex)"/>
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

<script src="./js/price-stock-b2b-info.js"></script>

<style lang="scss">
  .b2b__info {
    &_header {
      background: $white;
      border-radius: 8px 8px 0 0;
      border: 1px solid $silver-nine;
      padding: 12px;
      .asterisk {
        color: $red;
      }
      & div {
        color: $gray-8;
      }
    }
    &_content {
      max-height: 418px;
      overflow: scroll;
      .managed__switch {
        margin-top: 5px;
      }
    }
    &_heading {
      display: flex;
      column-gap: 8px;
    }
    &_columns {
      display: grid;
      grid-column-gap: 8px;
      word-break: break-word;
      @include font-normal(-2, 100);
      grid-template-columns: 52% 14.8% 11.9% auto;
      .eanupc__rules {
        li {
          list-style: disc;
          margin-left: 17px;
        }
      }
    }
    &_list {
      padding: 16px 12px;
      border-left: 1px solid $silver-nine;
      border-bottom: 1px solid $silver-nine;
      border-right: 1px solid $silver-nine;
      &:last-of-type {
        border-radius: 0 0 8px 8px;
      }
      .copy__all, .copy__all_at_variant {
        display: none;
        justify-content: space-between;
        align-items: center;
        @include font-normal(-2, 100);
        margin: 8px 0 4px;
        padding: 6px 12px;
        background: $selected-background-color;
        color: $black-11;
        border-radius: 8px;
        column-gap: 8px;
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
        &_item {
          display: grid;
          align-items: center;
          grid-column-gap: 8px;
          word-break: break-word;
          @include font-normal(-2, 100);
          grid-template-columns: 51% 14.8% 12% auto;
          padding: 16px 0 16px 12px;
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
  .element__wrapper {
    display: flex;
    position: relative;
    .err__msg {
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
