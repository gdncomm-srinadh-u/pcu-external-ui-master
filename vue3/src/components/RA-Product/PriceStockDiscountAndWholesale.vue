<template>
  <div id="price-stock-discount-and-wholesale">
    <promo-popup v-if="isPromoPoupOpen" :itemData="promoPopupData" @closePromoPopup="togglePromoPopup"/>
    <div v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA'}">
      <BliBanner v-if="pageName !== 'edit'" status="info" full-width class="helper__banner">
        {{$t('ra_product.wholesale_ticker_content')}}
        <a :href="wholesaleTutorialUrl" aria-label="Wholesale tutorial Url" target="_blank" rel="noopener noreferrer">
          {{$t('ra_product.wholesale_ticker_link')}}
        </a>
      </BliBanner>
    </div>
    <div class="discount__wholesale_header discount__wholesale_columns">
      <div>{{$t('ra_product.variant')}}</div>
      <div>{{$t('ra_product.normal_price')}}</div>
      <div>{{$t('ra_product.discount')}}</div>
      <div>{{$t('ra_product.selling_price')}}<span class="asterisk">*</span></div>
      <div class="wholesale__heading">
        <span>
          {{$t('ra_product.wholesale')}}
        </span>
        <span>
          <BliTooltip position="bottom-center">
            <template #label>
              <BliIconSiCircleInfo fill="rgba(0, 0, 0, 0.38)" width="16" height="16"/>
            </template>
            <template #content>
              {{$t('ra_product.wholesale_tooltip')}}
            </template>
          </BliTooltip>
        </span>
      </div>
    </div>
    <div class="discount__wholesale_main_section">
      <div v-for="(variant, index) in variantListData" :key="index" class="discount__wholesale_list" :id="variant.generatedItemName"
        :class="{'discount__wholesale_list_new_item': variant.newlyAddedItem && !isAllNewlyAddedItems}">
        <div v-if="isMultiPickupPoint" class="discount__wholesale_columns discount__wholesale_sticky">
          <div class="variant__name">
            {{validator[index+startVariantIndex].generatedItemName}}
          </div>
        </div>
        <div v-else class="discount__wholesale_columns">
          <div class="variant__name">
            {{validator[index+startVariantIndex].generatedItemName}}
          </div>
          <div v-if="validator[index+startVariantIndex]['pickupPoints'][0]" class="element__wrapper">
            <BliTooltip position="bottom-right" label-full-width>
              <template #label>
                <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA',
                  READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                  prominence="secondary"
                  size="small"
                  :error="!!validator[index+startVariantIndex]['pickupPoints'][0]['normalPrice'].error"
                  :help-text-status="validator[index+startVariantIndex]['pickupPoints'][0]['normalPrice'].error && focusInput === `normalPrice-${index}-0` ? 'error' : ''"
                  :disabled="(variant.pickupPoints[0].priceUpdateCriteria && isPriceEditNotAllowed(variant.pickupPoints[0])) ||
                    isL5Disabled(variant.pickupPoints[0].pickupPointId) ||
                    checkAccessiblityBasedOnPageName() ||
                    isDistributionL5(index, startVariantIndex, 0)"
                  :clearable="false">
                  <BliTextField
                    name="normal-price"
                    max-length="10"
                    v-digits-only
                    v-model="validator[index+startVariantIndex]['pickupPoints'][0]['normalPrice'].value"
                    :id="`normalPrice-${index}-0`"
                    :key="currentLanguage.locale"
                    @focus="changeToNormalPrice(index, 0, 'normalPrice'); focusInput = `normalPrice-${index}-0`"
                    @blur="convertToLangPrice(index, 0, 'normalPrice'); focusInput = '', updateProductItems(index, 0)"
                    v-keyup-handler="[normalPriceAndSellingPriceUpdation, index, 0]" />
                  <template #help-text>
                    <div v-if="validator[index+startVariantIndex]['pickupPoints'][0]['normalPrice'].error && focusInput === `normalPrice-${index}-0`">
                      {{$t(validator[index+startVariantIndex]['pickupPoints'][0]['normalPrice'].error)}}
                      {{validator[index+startVariantIndex]['pickupPoints'][0]['normalPrice'].error
                        === 'wholesale-section.min-price-error' ? getMinimumPrice : ''}}
                    </div>
                    <div v-if="getPasteHereFlagForCalculator"
                      @click="pastePriceToIndividualVariants(index, 0), updateProductItems(index, 0)" class="copyLabel">
                      {{$t('calculator-pricing.paste-here')}}
                    </div>
                  </template>
                </BliField>
              </template>
              <template #content v-if="checkAccessiblityBasedOnPageName()">
                {{$t('accessibility.price_tooltip')}}
              </template>
            </BliTooltip>
          </div>
          <div v-if="validator[index+startVariantIndex]['pickupPoints'][0]" class="element__wrapper">
            <BliTooltip position="bottom-right" label-full-width>
              <template #label>
                <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA',
                  READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                  prominence="secondary"
                  size="small"
                  :disabled="(variant.pickupPoints[0].priceUpdateCriteria && isPriceEditNotAllowed(variant.pickupPoints[0])) ||
                    isL5Disabled(variant.pickupPoints[0].pickupPointId) ||
                    checkAccessiblityBasedOnPageName() ||
                    isDistributionL5(index, startVariantIndex, 0)"
                  :clearable="false">
                  <BliTextField
                    name="discount"
                    max="100"
                    min="0"
                    v-digits-only
                    v-model="validator[index+startVariantIndex]['pickupPoints'][0].discount"
                    @blur="updateProductItems(index, 0)"
                    v-keyup-handler="[calculateDiscountedPrice, index, 0]" />
                </BliField>
              </template>
              <template #content v-if="checkAccessiblityBasedOnPageName()">
                {{$t('accessibility.discount_tooltip')}}
              </template>
            </BliTooltip>
          </div>
          <div v-if="validator[index+startVariantIndex]['pickupPoints'][0]" class="element__wrapper">
            <BliTooltip position="bottom-left" label-full-width>
              <template #label>
                <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA',
                  READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                  prominence="secondary"
                  size="small"
                  :error="!!validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].error"
                  :help-text-status="validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].error && focusInput === `sellingPrice-${index}-0` ? 'error' : ''"
                  :disabled="(variant.pickupPoints[0].priceUpdateCriteria && isPriceEditNotAllowed(variant.pickupPoints[0])) ||
                    isL5Disabled(variant.pickupPoints[0].pickupPointId) ||
                    checkAccessiblityBasedOnPageName() ||
                    isDistributionL5(index, startVariantIndex, 0)"
                  :clearable="false">
                  <BliTextField
                    name="selling-price"
                    max-length="10"
                    class="long__input input__box"
                    v-digits-only
                    v-model="validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].value"
                    :id="`sellingPrice-${index}-0`"
                    :key="currentLanguage.locale"
                    @focus="changeToNormalPrice(index, 0, 'sellingPrice'); focusInput = `sellingPrice-${index}-0`"
                    @blur="convertToLangPrice(index, 0, 'sellingPrice'); focusInput = '', updateProductItems(index, 0)"
                    v-keyup-handler="[modifyDiscountedValueBySellingPrice, index, 0]" />
                    <template #help-text>
                      <div v-if="validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].error && focusInput === `sellingPrice-${index}-0`">
                        {{$t(validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].error)}}
                        {{validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].error
                          === 'wholesale-section.min-price-error' ? getMinimumPrice : ''}}
                      </div>
                      <div v-if="variant.pickupPoints[0].campaignCurrentPrice && !validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].error"
                        class="blibli__price">
                        {{$t('campaign_promo.blibli-promo-price')}}
                        {{getFormattedPrice(Number(variant.pickupPoints[0].campaignCurrentPrice))}}
                      </div>
                    </template>
                </BliField>
              </template>
              <template #content v-if="checkAccessiblityBasedOnPageName()">
                {{$t('accessibility.price_tooltip')}}
              </template>
            </BliTooltip>
          </div>
          <div v-if="validator[index+startVariantIndex]['pickupPoints'][0]" class="wholesale__switch">
            <BliTooltip position="bottom-left">
              <template #label>
                <BliSwitch v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA',
                  READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_VIEW-ONLY' }"
                  :disabled="freeSampleValue ||
                    isL5Disabled(variant.pickupPoints[0].pickupPointId) ||
                    checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA') ||
                    isDistributionL5(index, startVariantIndex, 0)"
                  size="medium"
                  v-model="validator[index+startVariantIndex]['pickupPoints'][0].wholesalePriceActivated"
                  @input="updateProductItems(index, 0)"/>
              </template>
              <template v-if="freeSampleValue" #content>
                {{$t('wholesale-section.status-tooltip')}}
              </template>
              <template v-if="checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA')" #content>
                {{$t('accessibility.status_tooltip')}}
              </template>
            </BliTooltip>
          </div>
        </div>
        <div v-if="pageName === 'edit' && !isMultiPickupPoint && validator[index+startVariantIndex]['pickupPoints'][0] && !variant.newlyAddedItem && isPromoActive(validator[index+startVariantIndex].itemSku, validator[index+startVariantIndex]['pickupPoints'][0])"
          class="promo__details__wholesale_wpr">
          <promo-labels :skuCode="validator[index+startVariantIndex].itemSku" :pickupPointCode="validator[index+startVariantIndex]['pickupPoints'][0].pickupPointId" @open-promo-popup="togglePromoPopup"/>
          <div v-if="isPriceEditNotAllowed(validator[index+startVariantIndex]['pickupPoints'][0])">
            <span v-if="getPromoTypeForPriceDisableMessage(validator[index+startVariantIndex].itemSku, validator[index+startVariantIndex]['pickupPoints'][0])" class="edit__disable_msg">
              {{$t('product-detail.selling_price_not_editable_discount_text')}}
            </span>
            <span v-else-if="validator[index+startVariantIndex]['pickupPoints'][0].merchantPromoDiscountActivated"
              class="edit__disable_msg">
              {{$t('product-detail.ongoing_promo_discount_text')}}
            </span>
            <span v-else-if="validator[index+startVariantIndex]['pickupPoints'][0].itemCampaignMapped
              && !validator[index+startVariantIndex]['pickupPoints'][0].itemCampaignActivated"
              class="edit__disable_msg">
              {{$t('product-detail.selling_price_not_editable_text')}}
              <div v-if="pageName === 'edit' && !isMultiPickupPoint && showPriceCalculationMsg(variant.pickupPoints[0])" class="price__not_editable price__calculation"
                :class="{'price__not_editable_width': variant.pickupPoints[0].campaignCurrentPrice}">
                {{$t('product-detail.more_info_about')}} 
                <a :href="priceSimulationArticle" aria-label="Price Simulation guide link" target="_blank" rel="noopener noreferrer">
                  {{$t('product-detail.price_edit_conditions')}}
                </a>
              </div>
            </span>
          </div>
        </div>
        <div v-if="pageName === 'edit' && !isMultiPickupPoint && !variant.newlyAddedItem && validator[index+startVariantIndex]['pickupPoints'][0] && validator[index+startVariantIndex]['pickupPoints'][0].itemCampaignMapped">
          <div v-if="validator[index+startVariantIndex]['pickupPoints'][0].priceUpdateCriteria && isPriceEditAllowed(validator[index+startVariantIndex]['pickupPoints'][0])"
            class="promo__message">
            <BliBanner v-if="!validator[index+startVariantIndex]['pickupPoints'][0].priceNeedRevision" full-width status="info">
              {{$t('product-listing.campaign_flashsale_info')}} {{getFormattedPrice(Number(validator[index+startVariantIndex]['pickupPoints'][0].campaignMinPrice))}} - {{
                getFormattedPrice(Number(validator[index+startVariantIndex]['pickupPoints'][0].campaignMaxPrice))}}.
              <a :href="priceLockUrl" aria-label="price lock tutorial" target="_blank" rel="noopener noreferrer"
                class="promo__message_link">{{$t('product-listing.view_details')}}</a>
            </BliBanner>
            <BliBanner v-else full-width status="alert">
              {{$t('ra_product.revise_the_price_warning_ticker',
              {allowedMinPrice: getFormattedPrice(Number(validator[index+startVariantIndex]['pickupPoints'][0].campaignMinPrice)),
              allowedMaxPrice: getFormattedPrice(Number(validator[index+startVariantIndex]['pickupPoints'][0].campaignMaxPrice))})}}
              <a :href="campaignWarningTickerUrl" aria-label="price lock campaign warning" target="_blank" rel="noopener noreferrer"
                class="promo__message_link">{{$t('ra_product.update_promo_price')}}</a>
            </BliBanner>
          </div>
          <div v-else class="promo__message">
            <BliBanner v-if="validator[index+startVariantIndex]['pickupPoints'][0].itemCampaignActivated" status="info" full-width>
              {{$t('product-listing.campaign_flashsale_live_info')}}
              <a :href="priceLockUrl" aria-label="price lock tutorial" target="_blank" rel="noopener noreferrer"
                class="promo__message_link">{{$t('product-listing.view_details')}}</a>
            </BliBanner>
          </div>
        </div>
        <div v-if="!isMultiPickupPoint && validator[index+startVariantIndex]['pickupPoints'][0]" class="wholesale__area">
          <wholesale-section
            :key="wholesaleUpdate"
            :index="index"
            :pickupPointIndex=0
            :variantIndex="index"
            :disabledStatus="disableStatus || isL5Disabled(variant.pickupPoints[0].pickupPointId) || isDistributionL5(index, startVariantIndex, 0)"
            :isInfoTickerHide="true"
            :pageName="pageName"
            :priceEditDisabled="false"
            :wholesaleValidator="validator[index+startVariantIndex]['pickupPoints'][0].wholesaleObj"
            :sellingPrice="validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].value"
            :isOpenWholesaleSection="getIsOpenWholesaleSection && getWholesaleErrorArr[index]"
            @wholesale-price-updated="updateProductItems(index, 0)"
            @show-wholesale-discount-warning="checkWholesaleDiscountWarning"/>
        </div>
        <div :key="discountGreaterThan60Ticker">
          <BliBanner
            v-if="!isMultiPickupPoint && variant.pickupPoints[0] && variant.pickupPoints[0].showWholesaleDiscountError && variant.pickupPoints[0].showWholesaleDiscountError.show
              && !variant.pickupPoints[0].showWholesaleDiscountError.closed"
            status="alert"
            full-width
            class="discount__warning" removable
            @close="closeDiscountTicker(index, 0)">
            {{$t('ra_product.wholesale_discount_warning')}}
          </BliBanner>
        </div>
        <div v-if="!isMultiPickupPoint && getIsWholesaleConfigEnabled && getCategoryConfig"
          class="wholesale__link" @click="toggleConfigPopup()">
          {{$t('wholesale-section.check-recommend')}}
        </div>
        <div v-if="variantListData.length > 1 && !isMultiPickupPoint && !searchText"
          class="copy__all">
          <!-- Copy to all functionality -->
          <div>{{$t('wholesale-section.copy-each-detail')}}</div>
          <BliButton color="inverted" size="small" width="150" @click="copyPrice('variant', index+startVariantIndex, 0)">{{$t('wholesale-section.copy-to-all-variants')}}</BliButton>
        </div>
        <div v-if="isMultiPickupPoint" class="pickup__point">
          <div v-for="(pickupPoint, pickupPointIndex) in variant.pickupPoints" :key="pickupPointIndex"
            class="p-b-12" :class="{'pickup__point_removed': pickupPoint.deleted, 'pickup__point_newly_added': pickupPoint.newlyAdded && !variant.newlyAddedItem}">
            <div v-if="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]"
              class="pickup__point_item" :id="`variant_pickuppoint_${index}_${pickupPointIndex}`">
              <div class="variant__name" :class="{'fbb__logo': getFeatureSwitchData.mppForWhEnabled}">
                <span>
                  {{!getFeatureSwitchData.mppForWhEnabled ? (isFbbSeller && pickupPoint.fbbActivated ? $t('ra_product.fbb_heading') : pickupPoint.pickupPointName) : pickupPoint.pickupPointName}}
                </span>
                <img v-if="getFeatureSwitchData.mppForWhEnabled && isFbbSeller && pickupPoint.fbbActivated" :src="$imgPath.newFbbLogo" alt="fbbLogo"/>
                <BliBadge color="blue" prominence="secondary" v-if="isRanchMarketEnabled && pickupPoint.distribution" class="distribution__badge">
                  {{$t('ranch_market.distribution')}}
                </BliBadge>
              </div>
              <div class="element__wrapper">
                <BliTooltip position="bottom-right" label-full-width>
                  <template #label>
                    <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA',
                      READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                      prominence="secondary"
                      size="small"
                      :clearable="false"
                      :error="!!validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['normalPrice'].error"
                      :help-text-status="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['normalPrice'].error
                        && focusInput === `normalPrice-${index}-${pickupPointIndex}` ?  'error' : ''"
                      :disabled="(pickupPoint.priceUpdateCriteria && isPriceEditNotAllowed(pickupPoint)) ||
                        isL5Disabled(pickupPoint.pickupPointId) || 
                        checkAccessiblityBasedOnPageName() ||
                        isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                      >
                      <BliTextField
                        name="normal-price"
                        max-length="10"
                        v-digits-only
                        v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['normalPrice'].value"
                        :id="`normalPrice-${index}-${pickupPointIndex}`"
                        :key="currentLanguage.locale"
                        @focus="changeToNormalPrice(index, pickupPointIndex, 'normalPrice'); focusInput = `normalPrice-${index}-${pickupPointIndex}`"
                        @blur="convertToLangPrice(index, pickupPointIndex, 'normalPrice'); focusInput = '', updateProductItems(index, pickupPointIndex)"
                        v-keyup-handler="[normalPriceAndSellingPriceUpdation, index, pickupPointIndex]" />
                        <template #help-text>
                          <div v-if="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['normalPrice'].error
                            && focusInput === `normalPrice-${index}-${pickupPointIndex}`">
                            {{$t(validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['normalPrice'].error)}}
                            {{validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['normalPrice'].error
                              === 'wholesale-section.min-price-error' ? getMinimumPrice : ''}}
                          </div>
                          <div v-if="getPasteHereFlagForCalculator"
                            @click="pastePriceToIndividualVariants(index, pickupPointIndex), updateProductItems(index, pickupPointIndex)" class="copyLabel">
                            {{$t('calculator-pricing.paste-here')}}
                          </div>
                        </template>
                    </BliField>
                  </template>
                  <template #content v-if="checkAccessiblityBasedOnPageName()">
                    {{$t('accessibility.price_tooltip')}}
                  </template>
                </BliTooltip>
              </div>
              <div class="element__wrapper">
                <BliTooltip position="bottom-right" label-full-width>
                  <template #label>
                    <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA',
                      READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                      prominence="secondary"
                      size="small"
                      :clearable="false"
                      :disabled="(pickupPoint.priceUpdateCriteria && isPriceEditNotAllowed(pickupPoint)) ||
                        isL5Disabled(pickupPoint.pickupPointId) ||
                        checkAccessiblityBasedOnPageName() ||
                        isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)">
                      <BliTextField
                        name="discount"
                        max="100"
                        min="0"
                        v-digits-only
                        v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].discount"
                        @blur="updateProductItems(index, pickupPointIndex)"
                        v-keyup-handler="[calculateDiscountedPrice, index, pickupPointIndex]" />
                    </BliField>
                  </template>
                  <template #content v-if="checkAccessiblityBasedOnPageName()">
                    {{$t('accessibility.discount_tooltip')}}
                  </template>
                </BliTooltip>
              </div>
              <div class="element__wrapper">
                <BliTooltip position="bottom-left" label-full-width>
                  <template #label>
                    <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA',
                      READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                      prominence="secondary"
                      size="small"
                      :clearable="false"
                      :error="!!validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['sellingPrice'].error"
                      :help-text-status="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['sellingPrice'].error
                        && focusInput === `sellingPrice-${index}-${pickupPointIndex}` ? 'error' : ''"
                      :disabled="(pickupPoint.priceUpdateCriteria && isPriceEditNotAllowed(pickupPoint)) ||
                        isL5Disabled(pickupPoint.pickupPointId) ||
                        checkAccessiblityBasedOnPageName() ||
                        isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                      >
                      <BliTextField
                        name="selling-price"
                        max-length="10"
                        class="long__input input__box"
                        v-digits-only
                        v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['sellingPrice'].value"
                        :id="`sellingPrice-${index}-${pickupPointIndex}`"
                        :key="currentLanguage.locale"
                        @focus="changeToNormalPrice(index, pickupPointIndex, 'sellingPrice'); focusInput = `sellingPrice-${index}-${pickupPointIndex}`"
                        @blur="convertToLangPrice(index, pickupPointIndex, 'sellingPrice'); focusInput = '', updateProductItems(index, pickupPointIndex)"
                        v-keyup-handler="[modifyDiscountedValueBySellingPrice, index, pickupPointIndex]" />
                        <template #help-text>
                          <div v-if="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['sellingPrice'].error
                            && focusInput === `sellingPrice-${index}-${pickupPointIndex}`">
                            {{$t(validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['sellingPrice'].error)}}
                            {{validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['sellingPrice'].error
                              === 'wholesale-section.min-price-error' ? getMinimumPrice : ''}}
                          </div>
                          <div v-if="variant.pickupPoints[pickupPointIndex].campaignCurrentPrice &&
                            !validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['sellingPrice'].error"
                            class="blibli__price">
                            {{$t('campaign_promo.blibli-promo-price')}}
                            {{getFormattedPrice(Number(variant.pickupPoints[pickupPointIndex].campaignCurrentPrice))}}
                          </div>
                        </template>
                    </BliField>
                  </template>
                  <template #content v-if="checkAccessiblityBasedOnPageName()">
                    {{$t('accessibility.price_tooltip')}}
                  </template>
                </BliTooltip>
              </div>
              <div class="wholesale__switch">
                <BliTooltip position="bottom-left">
                  <template #label>
                    <BliSwitch v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA',
                      READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_VIEW-ONLY'}"
                      v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].wholesalePriceActivated"
                      size="medium"
                      :disabled="freeSampleValue ||
                        isL5Disabled(pickupPoint.pickupPointId) ||
                        checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA') ||
                        isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                      @input="updateProductItems(index, pickupPointIndex)"/>
                  </template>
                  <template v-if="freeSampleValue" #content>
                    {{$t('wholesale-section.status-tooltip')}}
                  </template>
                  <template v-if="checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA')" #content>
                    {{$t('accessibility.status_tooltip')}}
                  </template>
                </BliTooltip>
              </div>
            </div>
            <div v-if="pageName === 'edit' && !variant.newlyAddedItem && isPromoActive(variant.itemSku, variant.pickupPoints[pickupPointIndex])" class="promo__details__wholesale_wpr">
              <promo-labels :skuCode="variant.itemSku" :pickupPointCode="variant.pickupPoints[pickupPointIndex].pickupPointId" @open-promo-popup="togglePromoPopup"/>
              <div v-if="isPriceEditNotAllowed(pickupPoint)">
                <span v-if="showPriceDisableMessage(variant.itemSku, variant.pickupPoints[pickupPointIndex])" class="edit__disable_msg">
                  {{$t('product-detail.selling_price_not_editable_discount_text')}}
                </span>
                <span v-else-if="pickupPoint.merchantPromoDiscountActivated"
                  class="edit__disable_msg">
                  {{$t('product-detail.ongoing_promo_discount_text')}}
                </span>
                <span v-else-if="pickupPoint.itemCampaignMapped
                  && !pickupPoint.itemCampaignActivated"
                  class="edit__disable_msg">
                  {{$t('product-detail.selling_price_not_editable_text')}}
                  <div v-if="pageName === 'edit' && showPriceCalculationMsg(pickupPoint)" class="price__not_editable price__calculation"
                    :class="{'price__not_editable_width': pickupPoint.campaignCurrentPrice}">
                    {{$t('product-detail.more_info_about')}} 
                    <a :href="priceSimulationArticle" aria-label="Price Simulation guide link" target="_blank" rel="noopener noreferrer">
                      {{$t('product-detail.price_edit_conditions')}}
                    </a>
                  </div>
                </span>
              </div>
            </div>
            <div v-if="pageName === 'edit' && !variant.newlyAddedItem && pickupPoint.itemCampaignMapped">
              <div v-if="pickupPoint.priceUpdateCriteria && isPriceEditAllowed(pickupPoint)" class="promo__message">
                <BliBanner v-if="!pickupPoint.priceNeedRevision" status="info" full-width>
                  {{$t('product-listing.campaign_flashsale_info')}} {{getFormattedPrice(Number(pickupPoint.campaignMinPrice))}}
                    - {{getFormattedPrice(Number(pickupPoint.campaignMaxPrice))}}.
                  <a :href="priceLockUrl" aria-label="price lock tutorial" target="_blank" rel="noopener noreferrer"
                    class="promo__message_link">{{$t('product-listing.view_details')}}</a>
                </BliBanner>
                <BliBanner v-else status="alert" full-width>
                  {{$t('ra_product.revise_the_price_warning_ticker', {allowedMinPrice: getFormattedPrice(Number(pickupPoint.campaignMinPrice)),
                    allowedMaxPrice: getFormattedPrice(Number(pickupPoint.campaignMaxPrice))})}}
                  <a :href="campaignWarningTickerUrl" aria-label="price lock campaign warning" target="_blank" rel="noopener noreferrer"
                    class="promo__message_link">{{$t('ra_product.update_promo_price')}}</a>
                </BliBanner>
              </div>
              <div v-else class="promo__message">
                <BliBanner v-if="pickupPoint.itemCampaignActivated" status="info" full-width>
                  {{$t('product-listing.campaign_flashsale_live_info')}}
                  <a :href="priceLockUrl" aria-label="price lock tutorial" target="_blank" rel="noopener noreferrer"
                    class="promo__message_link">{{$t('product-listing.view_details')}}</a>
                </BliBanner>
              </div>
            </div>
            <div v-if="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]" class="wholesale__area">
              <wholesale-section
                :key="wholesaleUpdate"
                :index="pickupPointIndex"
                :pickupPointIndex="pickupPointIndex"
                :variantIndex="index"
                :disabledStatus="disableStatus || isL5Disabled(pickupPoint.pickupPointId) || isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                :isInfoTickerHide="true"
                :pageName="pageName"
                :priceEditDisabled="false"
                :wholesaleValidator="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].wholesaleObj"
                :sellingPrice="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['sellingPrice'].value"
                :isOpenWholesaleSection="getIsOpenWholesaleSection && getWholesaleErrorArr[pickupPointIndex]"
                @wholesale-price-updated="updateProductItems(index, pickupPointIndex)"
                @show-wholesale-discount-warning="checkWholesaleDiscountWarning"/>
            </div>
            <div :key="discountGreaterThan60Ticker" class="discount__ticker">
              <BliBanner v-if="pickupPoint.showWholesaleDiscountError && pickupPoint.showWholesaleDiscountError.show && !pickupPoint.showWholesaleDiscountError.closed"
                status="alert" full-width removable @close="closeDiscountTicker(index, pickupPointIndex)">
                {{$t('ra_product.wholesale_discount_warning')}}
              </BliBanner>
            </div>
            <div class="copy__all_at_variant">
              <BliButton color="inverted" size="small" width="272" @click="copyPrice('variant', index+startVariantIndex, pickupPointIndex)">{{$t('wholesale-section.copy-to-all-variants')}}</BliButton>
              <BliButton color="inverted" size="small" width="272" @click="copyPrice('pickupPoint', index+startVariantIndex, pickupPointIndex)">{{$t('wholesale-section.copy-to-all-pickup-points')}}</BliButton>
            </div>
          </div>
        </div>
        <div v-if="isMultiPickupPoint && getIsWholesaleConfigEnabled && getCategoryConfig"
          class="wholesale__link" @click="toggleConfigPopup()">
          {{$t('wholesale-section.check-recommend')}}
        </div>
      </div>
    </div>
    <wholesale-config-popup v-if="isWholesaleConfigPopup" @toggle-config-popup="toggleConfigPopup"/>
    <wholesale-config-popup-mobile v-if="isWholesaleConfigPopupMobile" @toggle-config-popup="toggleConfigPopup"/>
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
import shared from './js/price-stock-discount-and-wholesale'
export default Object.assign({}, shared)
</script>

<style lang="scss">
@import '@/assets/css/sass/components/_wholesaleSection.scss';
.discount__wholesale {
  &_header {
    background: $white;
    border-radius: 8px 8px 0 0;
    border: 1px solid $silver-nine;
    padding: 12px;
    & div {
      color: $gray-8;
    }
    .wholesale__heading {
      display: flex;
      flex-direction: row;
      align-items: start;
      column-gap: 4px;
      .blu-tooltip {
        .blu-tooltip__content {
          z-index: 2;
        }
      }
    }
  }
  &_main_section {
    max-height: 418px;
    overflow: scroll;
  }
  &_sticky {
    position: sticky;
    top: 0;
    background: $white;
    z-index: 1;
  }
  &_columns {
    display: grid;
    grid-column-gap: 8px;
    word-break: break-word;
    @include font-normal(-2, 100);
    grid-template-columns: 45% 13% 13% 13% auto;
  }
  &_list {
    padding: 16px 12px;
    border: 1px solid $silver-nine;
    border-top: unset;
    &:last-of-type {
      border-radius: 0 0 8px 8px;
    }
    .discount__warning {
      margin-top: 12px;
    }
    .discount__ticker {
      margin: 12px 12px 0 12px;
    }
    .wholesale__area {
      margin-top: 16px;
      border-radius: 8px;
      border: 1px solid $light-border-grey;
    }
    .copy__all, .copy__all_at_variant {
      display: none;
      justify-content: space-between;
      gap: 8px;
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
    .copyLabel {
      @include font-semibold(-6, 100);
      color: $cerulean-two;
      cursor: pointer;
    }
    .promo__message {
      @include font-normal(-4, 100);
      color: $breadcrumb-color;
      margin: 14px;
      &_link {
        @include font-semibold(-2, 100);
        color: $cerulean-two;
        cursor: pointer;
      }
    }
    .pickup__point {
      background-color: $light-silver-background;
      border-radius: 8px;
      margin-top: 12px;
      >div {
        padding-bottom: 1px;
      }
      &>div:not(:last-child) {
        border-bottom: 1px solid $silver-nine;
      }
      &_item {
        display: grid;
        align-items: start;
        grid-column-gap: 8px;
        word-break: break-word;
        @include font-normal(-2, 100);
        grid-template-columns: 45% 13% 13% 13% auto;
        padding: 16px 0 0 12px;
        .distribution__badge {
          margin: 0 4px;
        }
      }
      .wholesale__area, .copy__all, .copy__all_at_variant {
        margin: 16px 12px 0;
      }
      &>:first-child {
        border-radius: 8px 8px 0 0;
      }
      &>:last-child {
        border-radius: 0 0 8px 8px;
      }
      .p-b-12 {
        padding-bottom: 12px;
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
.promo__details__wholesale_wpr {
  margin: 5px 0;
  width: 1180px;
  display: flex;
  .edit__disable_msg {
    @include font-normal(-4, 100);
    color: $breadcrumb-color;
    margin: 10px 0 0 5px;
    .link {
      color: $cerulean;
      cursor: pointer;
    }
  }
}
.wholesale__link {
  margin-top: 7px;
}
.wholesale__switch {
  display: flex;
  align-items: center;
  height: 32px;
}
.element__wrapper {
  display: flex;
  flex-direction: column;
  position: relative;
  width: 100px;
}
.helper__banner {
  margin-bottom: 16px;
}
</style>
