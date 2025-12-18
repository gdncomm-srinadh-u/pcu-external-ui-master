<template>
  <div id="price-stock-basic-info">
    <promo-popup v-if="isPromoPoupOpen" :itemData="promoPopupData" @closePromoPopup="togglePromoPopup"/>
    <dls-dialog-box v-if="openScheduleConfirmationDialog"
      :dialogData="dialogData"/>
    <multi-pickup-popup v-if="isMultiPickupPointPopupOpen"
      :pageName="pageName"
      :isNeedCorrection="isNeedCorrection"
      :previousSelectedPickupPoint="JSON.parse(JSON.stringify(validator[variantIndex + startVariantIndex]['pickupPoints']))"
      :storeFulfillmentObj="defaultShippingConfig"
      :isArchived="isArchived"
      :pickupPointDetailsByPPCodes="pickupPointDetailsByPPCodesData"
      :selectedFbbPP="fbbPickupDetails"
      :isEditPickupPoint="isMultiPickupPointPopupOpen"
      :variantIndex="this.variantIndex + this.startVariantIndex"
      :initalFbbPickupPointLength="getFbbPickupPointList.metadata.totalItems"
      :pickupPointItemsMappingRes="getPickupPointMapping"
      @save-selected-pickup-point-l4="saveSelectedMutliPp"
      @valid-pickup-points="validPickupPoints"
      @close-pickup-point-popup="toggleEditPickupPoint"/>
    <div :class="['basic__info_header', 'basic__info_columns', getTableClass('basic__info_columns')]">
      <div>{{$t('ra_product.variant')}}</div>
      <div></div>
      <div>{{$t('ra_product.seller_sku')}}<span v-if="isRanchMarketEnabled" class="asterisk">*</span></div>
      <div>{{$t('ra_product.selling_price')}}<span class="asterisk">*</span></div>
      <div>{{$t('ra_product.stock')}}</div>
      <div v-if="showPreOrderColumn" class="preorder">
        {{ $t('ra_product.po_quota') }}                 
        <BliTooltip v-if="pageName === 'edit'">
          <template #label>
            <BliIconSiCircleInfo width="16" height="16" fill="rgba(121, 127, 133, 1)"/>
          </template>
          <template #content>
            <span v-html="$t('ra_product.po_quota_tooltip')"></span>
          </template>
        </BliTooltip>
      </div>
      <div>{{$t('ra_product.status')}}</div>
    </div>
    <div id="basic-info-container" class="basic__info_content">
      <div v-for="(variant, index) in variantListData" :key="index" class="basic__info_item" :class="{'basic__info_new_item': variant.newlyAddedItem && !isAllNewlyAddedItems}">
        <div class="basic__info_list" :id="`variant_${index}`">
          <div :class="['basic__info_columns', getTableClass('basic__info_columns')]">
            <div v-if="showUploadImgIcon(index)" class="main__image"
              @click="openUploadImagePopup(index, variant.itemSku)">
              <div class="main__image_icon">
                <BliIconSiUpload width="18" height="18" fill="rgba(25, 34, 42, 0.4)" />
              </div>
              <div class="main__image_text">{{$t('ra_product.upload')}}</div>
            </div>
            <div v-else class="img__box"
              :class="{'img__box_need_revision': isNeedRevision(variant.itemSku) && !isRevised(variant.itemSku),
                'img__box_revised': isNeedRevision(variant.itemSku) && isRevised(variant.itemSku), 'disable__l3_fields':isArchived}"
              @click="openUploadImagePopup(index, variant.itemSku)">
              <img :src="getMainImage(index)" class="img__box_main_image" alt=""/>
              <div class="img__box_number">
                <Component v-if="isNeedRevision(variant.itemSku)"
                  :is="isRevised(variant.itemSku) ? 'BliIconSiCircleCheck' : 'BliIconSiAlert'"
                  :fill="isRevised(variant.itemSku) ? '#9FCE62' : '#F7931E'" class="img__box_number_icon"/>
                <BliIconSiImage v-else fill="rgba(121, 127, 133, 1)" width="16" height="16" class="img__box_number_icon"/>
                <span class="text">{{validator[index+startVariantIndex].Images.length}}</span>
              </div>
            </div>
            <div>
              {{validator[index+startVariantIndex].generatedItemName}}
              <div v-if="pageName === 'edit' && !isMultiPickupPoint && variant.pickupPoints[0] && !variant.newlyAddedItem
                && isPromoActive(variant.itemSku, variant.pickupPoints[0])">
                <promo-labels :skuCode="variant.itemSku" :pickupPointCode="variant.pickupPoints[0].pickupPointId" @open-promo-popup="togglePromoPopup"/>
              </div>
            </div>
            <div>
              <BliField v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-SELLER-SKU_CHANGE-DATA',
                READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-SELLER-SKU_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                prominence="secondary"
                size="small"
                :error="validator[index+startVariantIndex]?.sellerSku?.error.length"
                :help-text-status="'error'"
                :clearable="false"
                :disabled="isArchived || isDistributionL5(index, startVariantIndex, 0)">
                <BliTextField
                  name="merchant-sku"
                  v-model="validator[index+startVariantIndex].sellerSku.value"
                  @blur="updateProductItems(index); sanitizeSellerSku(index, startVariantIndex)"
                  @keyup="sanitizeSellerSku(index, startVariantIndex); callOnDebounce(index+startVariantIndex)"/>
                  <template #help-text>
                    <div v-if="validator[index+startVariantIndex]?.sellerSku?.error?.length">
                      {{$t(validator[index+startVariantIndex].sellerSku.error, {itemSku: validator[index+startVariantIndex].sellerSku.existingItemSku})}}
                    </div>
                  </template>
              </BliField>
            </div>
            <div v-if="false && isMultiPickupPoint">
              <BliButton @click="toggleEditPickupPoint(index)" class="edit__pickup_point" size="small">
                <BliIconSiLocation width="16" height="16" />{{$t('ra_product.edit_pickup_point_button')}}
              </BliButton>
            </div>
            <div v-if="!isMultiPickupPoint && validator[index+startVariantIndex]['pickupPoints'][0]" class="element__wrapper">
              <BliTooltip position="bottom-right" label-full-width>
                <template #label>
                  <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA',
                    READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                    prominence="secondary"
                    size="small"
                    :clearable="false"
                    :error="!!validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].error"
                    :help-text-status="(validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].error && focusInput === `sellingPrice-${index}-0`) ? 'error' : ''"
                    :disabled="(variant.pickupPoints[0].priceUpdateCriteria && isPriceEditNotAllowed(variant.pickupPoints[0])) ||
                      isL5Disabled(variant.pickupPoints[0].pickupPointId) ||
                      checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA') ||
                      isDistributionL5(index, startVariantIndex, 0)">
                    <BliTextField
                      max-length="10"
                      name="selling-price"
                      v-digits-only
                      v-model="validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].value"
                      :id="`sellingPrice-${index}-0`"
                      :key="currentLanguage.locale"
                      @focus="changeToNormalPrice(index, 0, 'sellingPrice'); focusInput = `sellingPrice-${index}-0`"
                      @blur="convertToLangPrice(index, 0, 'sellingPrice'); focusInput = '', updateProductItems(index, 0, 'price')"
                      v-keyup-handler="[modifyDiscountedValueBySellingPrice, index, 0]"/>
                      <template #help-text>
                        <div v-if="validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].error && focusInput === `sellingPrice-${index}-0`">
                          {{$t(validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].error)}}
                          {{validator[index+startVariantIndex]['pickupPoints'][0]['sellingPrice'].error === 'wholesale-section.min-price-error' ? getMinimumPrice : ''}}
                        </div>
                        <div v-if="(variant.pickupPoints[0].campaignCurrentPrice
                          && !validator[index+startVariantIndex]['pickupPoints'][index===0 ? previousPageRemainingPP : 0]['sellingPrice'].error)"
                          class="blibli__price">
                          {{$t('campaign_promo.blibli-promo-price')}}{{getFormattedPrice(variant.pickupPoints[0].campaignCurrentPrice)}}
                        </div>
                      </template>
                  </BliField>
                </template>
                <template #content v-if="checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA')">
                  {{$t('accessibility.price_tooltip')}}
                </template>
              </BliTooltip>
            </div>
            <div v-if="!isMultiPickupPoint && validator[index+startVariantIndex]['pickupPoints'][0]" class="element__wrapper">
              <BliTooltip position="bottom-right" label-full-width>
                <template #label>
                  <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA',
                    READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                    :error="!validator[index+startVariantIndex]['pickupPoints'][0]['stock'].isValid || validatePenaltySellerIncreasingStock(index+startVariantIndex, 0)"
                    prominence="secondary"
                    size="small"
                    :help-text-status="!validator[index+startVariantIndex]['pickupPoints'][0]['stock'].isValid && focusInput === `stock-${index}-0` && !validatePenaltySellerIncreasingStock(index+startVariantIndex, 0) ? 'error' : ''"
                    :disabled="showPreOrderColumn || 
                      isStockDisabled(validator[index+startVariantIndex]['pickupPoints'][0], index) || 
                      isL5Disabled(variant.pickupPoints[0].pickupPointId) ||
                      checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA') ||
                      isDistributionL5(index, startVariantIndex, 0)"
                    :clearable="false">
                    <BliTextField v-if="validator[index+startVariantIndex]['pickupPoints'][0].webSyncStock"
                      type="number"
                      name="stock"
                      v-model="validator[index+startVariantIndex]['pickupPoints'][0].warehouseStock"
                      v-digits-only
                      @focus="focusInput = `stock-${index}-0`"
                      @update:modelValue="maxStockValueValidation(index, 0)"
                      @blur="updateProductItems(index, 0)"/>
                    <BliTextField v-else
                      type="number"
                      name="stock"
                      min="0"
                      v-model="validator[index+startVariantIndex]['pickupPoints'][0]['stock'].value"
                      v-digits-only
                      @focus="focusInput = `stock-${index}-0`"
                      @update:modelValue="maxStockValueValidation(index, 0)"
                      @blur="updateProductItems(index, 0)"/>
                      <template #help-text>
                        <div v-if="!validator[index+startVariantIndex]['pickupPoints'][0]['stock'].isValid && focusInput === `stock-${index}-0` && !validatePenaltySellerIncreasingStock(index+startVariantIndex, 0)">
                          {{`${$t('add-new-product.max-stock')} ${getFeatureSwitchData.maxStockLimit}`}}
                        </div>
                        <div v-if="validatePenaltySellerIncreasingStock(index+startVariantIndex, 0) && focusInput === `stock-${index}-0`">
                          {{$t('seller_penalty.cannot_add_stock')}}
                          <span class="seller__penalty_reset_stock" @click="resetStock(index+startVariantIndex, 0)">
                            {{$t('seller_penalty.reset')}}
                          </span>
                        </div>
                      </template>
                  </BliField>
                </template>
                <template #content v-if="!getBusinessPartner.faasActivated && isFbbSeller && validator[index+startVariantIndex]['pickupPoints'][0].fbbActivated && pageName !=='edit'">
                  {{$t('ra_product.fbb_stock_disable_tooltip')}}
                </template>
                <template  #content v-if="checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA')">
                  {{$t('accessibility.stock_tooltip')}}
                </template>
              </BliTooltip>
              <div v-if="isWarehouseMerchant && !getBusinessPartner.faasActivated && pageName === 'edit' && ((isFbbSeller && validator[index+startVariantIndex]['pickupPoints'][0].fbbActivated) || !isFbbSeller)">
                <div v-if="getIsSyncStockAndProductPermission" class="warehouse__stock warehouse__stock_nonmpp">
                  <BliCheckbox v-model="validator[index+startVariantIndex]['pickupPoints'][0].webSyncStock" @click="updateProductItems(index, 0)" :disabled="isL5Disabled(variant.pickupPoints[0].pickupPointId) || isDistributionL5(index, startVariantIndex, 0)" size="small">
                    {{validator[index+startVariantIndex]['pickupPoints'][0].webSyncStock ? $t('product-listing.using_warehouse_stock') :
                      $t('product-listing.table_heading_columns.WAREHOUSE_STOCK')}} : {{validator[index+startVariantIndex]['pickupPoints'][0].warehouseStock}}
                  </BliCheckbox>
                </div>
                <div v-else class="warehouse__stock">
                  {{validator[index+startVariantIndex]['pickupPoints'][0].webSyncStock ?
                  $t('product-listing.using_warehouse_stock')
                  : $t('product-listing.table_heading_columns.WAREHOUSE_STOCK')}} : {{validator[index+startVariantIndex]['pickupPoints'][0].warehouseStock}}
                </div>
              </div>
            </div>
            <div v-if="showPreOrderColumn && !isMultiPickupPoint && validator[index+startVariantIndex]['pickupPoints'][0]" class="element__wrapper">
              <div>
                <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA',
                  READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                  prominence="secondary"
                  :size="pageName !== 'edit' ? 'small': ''"
                  :error="!validator[index+startVariantIndex]['pickupPoints'][0]['preOrderQuota'].isValid"
                  help-text-status="error"
                  :disabled="isL5Disabled(variant.pickupPoints[0].pickupPointId) || isDistributionL5(index, startVariantIndex, 0)"
                  :clearable="false"
                  :label="pageName === 'edit' ? $t('product-detail.remaining'): ''">
                  <BliTextField
                    type="number"
                    name="preOrderQuota"
                    v-model="validator[index+startVariantIndex]['pickupPoints'][0].preOrderQuota.pending"
                    v-digits-only
                    @focus="focusInput = `preOrderQuota-${index}-0`"
                    @update:modelValue="maxStockValueValidation(index, 0, 'preOrderQuota')"
                    @blur="updateProductItems(index, 0)"/>
                  <template #help-text v-if="!validator[index+startVariantIndex]['pickupPoints'][0]['preOrderQuota'].isValid && focusInput === `preOrderQuota-${index}-0`">
                    {{`${$t('add-new-product.max-stock')} ${getFeatureSwitchData.maxStockLimit}`}}
                  </template>
                </BliField>
              </div>
              <BliBadge v-if="pageName === 'edit'" prominence="secondary" color="gray" class="element__wrapper_initial_po">
                <span v-html="$t('product-detail.initial_preorder_quota', { value: getNewInitialStock(validator[index+startVariantIndex]['pickupPoints'][0])})"></span>
              </BliBadge>
            </div>
            <div v-if="!isMultiPickupPoint && validator[index+startVariantIndex]['pickupPoints'][0]">
              <div>
                <div :key="loadProductStatus">
                  <product-status
                    dropDownType="DEFAULT"
                    :dropDownStatusName="validator[index+startVariantIndex].pickupPoints[0].dropdownStatusName"
                    :isAnyChannelBuyableOrTeaser="isAnyChannelBuyableOrTeaser(validator[index+startVariantIndex]['pickupPoints'][0])"
                    :configData="validator[index+startVariantIndex]['pickupPoints'][0]"
                    :currentProductStatusData="getConfigData(validator[index+startVariantIndex]['pickupPoints'][0])"
                    :item="{'freeSample': freeSampleValue}"
                    :shippingConfig="(!defaultShippingConfig.regular.isShown || defaultShippingConfig.regular.value) && !getB2BMerchantAndShipping && validator[index+startVariantIndex]['pickupPoints'][0].delivery"
                    :defaultShippingConfig="defaultShippingConfig"
                    :isShowPureB2bSellerTooltip="isPureB2bSeller"
                    :disabled="isL5Disabled(variant.pickupPoints[0].pickupPointId) || isDistributionL5(index, startVariantIndex, 0)"
                    :variantIndex="index"
                    :pickupPointIndex="0"
                    :cncDisabled="(defaultShippingConfig.cnc && defaultShippingConfig.cnc.value === false) || (!validator[index+startVariantIndex]['pickupPoints'][0].cncActivated)"
                    :cncVisible="checkMultiPickupEnabled && getBusinessPartner.company.cncActivated && validator[index+startVariantIndex]['pickupPoints'][0]"
                    :isB2cActivated="isB2cActivated"
                    :pageName="pageName"
                    containerId="basic-info-container"
                    width="120px"
                    @syncStatusToggles="syncStatusToggles"
                    @setDropdownStatusName="setDropdownStatusName"/>
                <div v-if="getFeatureSwitchData.enableSchedulesAtL5" class="status__schedules">
                  {{getScheduleInfo(validator[index+startVariantIndex]['pickupPoints'][0].buyableSchedule,
                    validator[index+startVariantIndex]['pickupPoints'][0].discoverableSchedule)}}
                </div>
                <multi-status-toggle
                    v-if="getBusinessPartner.company.cncActivated || (!isAmphiUser && !isAnyChannelBuyableOrTeaser(validator[index+startVariantIndex]['pickupPoints'][0]))"
                    :key="loadProductStatus"
                    :configData="getConfigData(validator[getValidatorIndex(index)]['pickupPoints'][getValidatorPickupPointIndex(index, 0)])"
                    :currentProductStatusData="getConfigData(validator[index+startVariantIndex]['pickupPoints'][0])"
                    :item="{'freeSample': freeSampleValue}"
                    :shippingConfig="(!defaultShippingConfig.regular.isShown || defaultShippingConfig.regular.value) && !getB2BMerchantAndShipping && validator[index+startVariantIndex]['pickupPoints'][0].delivery"
                    :disabled="isL5Disabled(variant.pickupPoints[0].pickupPointId) || isDistributionL5(index, startVariantIndex, 0)"
                    :cncDisabled="(defaultShippingConfig.cnc && defaultShippingConfig.cnc.value === false) || (!validator[index+startVariantIndex]['pickupPoints'][0].cncActivated) || isL5Disabled(variant.pickupPoints[0].pickupPointId)"
                    :cncVisible="checkMultiPickupEnabled && getBusinessPartner.company.cncActivated && validator[index+startVariantIndex]['pickupPoints'][0]"
                    :variantIndex="index"
                    :pickupPointIndex="0"
                    :isB2cActivated="isB2cActivated"
                    :defaultShippingConfig="defaultShippingConfig"
                    :pageName="pageName"
                    @syncStatusToggles="syncStatusToggles"
                    @setDropdownStatusName="setDropdownStatusName"/>
                </div>
              </div>
            </div>
          </div>
          <div v-if="pageName === 'edit' && !isMultiPickupPoint && variant.pickupPoints[0] && !variant.newlyAddedItem
            && isPromoActive(variant.itemSku, variant.pickupPoints[0])" class="promo__details_wpr">
            <div v-if="isPriceEditNotAllowed(validator[index+startVariantIndex]['pickupPoints'][0])">
              <span v-if="getPromoTypeForPriceDisableMessage(variant.itemSku, variant.pickupPoints[0])"
                class="edit__disable_msg">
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
                <div v-if="pageName === 'edit' && !isMultiPickupPoint && !variant.newlyAddedItem && showPriceCalculationMsg(variant.pickupPoints[0])" class="price__not_editable price__calculation"
                  :class="{'price__not_editable_width': variant.pickupPoints[0].campaignCurrentPrice}">
                  {{$t('product-detail.more_info_about')}} 
                  <a :href="priceSimulationArticle" aria-label="Price Simulation guide link" target="_blank" rel="noopener noreferrer">
                    {{$t('product-detail.price_edit_conditions')}}
                  </a>
                </div>
              </span>
            </div>
          </div>
          <div v-if="pageName === 'edit' && !isMultiPickupPoint && !variant.newlyAddedItem && variant.pickupPoints[0] && variant.pickupPoints[0].itemCampaignMapped">
            <div v-if="variant.pickupPoints[0].priceUpdateCriteria && isPriceEditAllowed(variant.pickupPoints[0])"
              class="promo__message">
              <BliBanner v-if="!variant.pickupPoints[0].priceNeedRevision" full-width>
                <div>
                  {{$t('product-listing.campaign_flashsale_info')}}
                    {{getFormattedPrice(Number(variant.pickupPoints[0].campaignMinPrice))}} - {{getFormattedPrice(Number(variant.pickupPoints[0].campaignMaxPrice))}}.
                  <a :href="priceLockUrl" aria-label="price lock tutorial" target="_blank" rel="noopener noreferrer"
                    class="promo__message_link">{{$t('product-listing.view_details')}}</a>
                </div>
              </BliBanner>
              <BliBanner v-else status="alert" full-width>
                <div>
                  {{$t('ra_product.revise_the_price_warning_ticker', {allowedMinPrice: getFormattedPrice(Number(variant.pickupPoints[0].campaignMinPrice)),
                    allowedMaxPrice: getFormattedPrice(Number(variant.pickupPoints[0].campaignMaxPrice))})}}
                  <a :href="campaignWarningTickerUrl" aria-label="price lock campaign warning" target="_blank" rel="noopener noreferrer"
                    class="promo__message_link">{{$t('ra_product.update_promo_price')}}</a>
                </div>
              </BliBanner>
            </div>
            <div v-else class="promo__message">
              <BliBanner v-if="variant.pickupPoints[0].itemCampaignActivated" full-width>
                <div>
                  {{$t('product-listing.campaign_flashsale_live_info')}}
                  <a :href="priceLockUrl" aria-label="price lock tutorial" target="_blank" rel="noopener noreferrer"
                    class="promo__message_link">{{$t('product-listing.view_details')}}</a>
                </div>
              </BliBanner>
            </div>
          </div>
          <div v-if="variantListData.length > 1 && !isMultiPickupPoint && !searchText" class="copy__all">
            <!-- Copy to all functionality -->
            <div>{{$t('wholesale-section.copy-each-detail')}}</div>
            <BliButton color="inverted" size="small" width="150" @click="copyPrice('variant', index+startVariantIndex, 0)">{{$t('wholesale-section.copy-to-all-variants')}}</BliButton>
          </div>
          <div v-if="isMultiPickupPoint" class="pickup__point">
            <div v-for="(pickupPoint, pickupPointIndex) in variant.pickupPoints" :key="pickupPointIndex">
              <div v-if="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]" class="pickup__point_item"
                :id="`variant_pickuppoint_${index}_${pickupPointIndex}`"
                :class="[getTableClass('pickup__point_item'), {'pickup__point_removed': pickupPoint.deleted, 'pickup__point_newly_added': pickupPoint.newlyAdded && !variant.newlyAddedItem}]">
                <div class="variant__name" :class="{'fbb__logo': getFeatureSwitchData.mppForWhEnabled}">
                  <span>
                    {{!getFeatureSwitchData.mppForWhEnabled ? (isFbbSeller && pickupPoint.fbbActivated ? $t('ra_product.fbb_heading') : pickupPoint.pickupPointName) : pickupPoint.pickupPointName}}
                  </span>
                  <img v-if="getFeatureSwitchData.mppForWhEnabled && isFbbSeller && pickupPoint.fbbActivated" :src="$imgPath.newFbbLogo" alt="fbbLogo"/>
                  <BliBadge color="blue" prominence="secondary" v-if="isRanchMarketEnabled && pickupPoint.distribution" class="distribution__badge">
                    {{$t('ranch_market.distribution')}}
                  </BliBadge>
                  <div v-if="pageName === 'edit' && !variant.newlyAddedItem && isPromoActive(variant.itemSku, variant.pickupPoints[pickupPointIndex])">
                    <promo-labels :skuCode="variant.itemSku" :pickupPointCode="variant.pickupPoints[0].pickupPointId" @open-promo-popup="togglePromoPopup"/>
                  </div>
                </div>
                <div class="element__wrapper">
                  <BliTooltip position="bottom-right" label-full-width>
                    <template #label>
                      <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA',
                        READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                        size="small"
                        prominence="secondary"
                        :clearable="false"
                        :error="!!validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['sellingPrice'].error"
                        :disabled="(pickupPoint.priceUpdateCriteria && isPriceEditNotAllowed(pickupPoint)) ||
                          isL5Disabled(pickupPoint.pickupPointId) ||
                          checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA') ||
                          isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                        :help-text-status="(validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['sellingPrice'].error
                          && focusInput === `sellingPrice-${index}-${pickupPointIndex}`) ? 'error' : ''">
                        <BliTextField
                          max-length="10"
                          v-digits-only
                          v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['sellingPrice'].value"
                          :id="`sellingPrice-${index}-${pickupPointIndex}`"
                          :key="currentLanguage.locale"
                          @focus="changeToNormalPrice(index, pickupPointIndex, 'sellingPrice'); focusInput = `sellingPrice-${index}-${pickupPointIndex}`"
                          @blur="convertToLangPrice(index, pickupPointIndex, 'sellingPrice'); focusInput = '', updateProductItems(index, pickupPointIndex, 'price')"
                          v-keyup-handler="[modifyDiscountedValueBySellingPrice, index, pickupPointIndex]" />
                          <template #help-text>
                            <div v-if="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['sellingPrice'].error
                              && focusInput === `sellingPrice-${index}-${pickupPointIndex}`">
                              {{$t(validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['sellingPrice'].error)}}
                              {{validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['sellingPrice'].error
                              === 'wholesale-section.min-price-error' ? getMinimumPrice : ''}}
                            </div>
                            <div v-if="variant.pickupPoints[pickupPointIndex].campaignCurrentPrice && !validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['sellingPrice'].error"
                              class="blibli__price">
                              {{$t('campaign_promo.blibli-promo-price')}}
                              {{getFormattedPrice(Number(variant.pickupPoints[pickupPointIndex].campaignCurrentPrice))}}
                            </div>
                          </template>
                      </BliField>
                    </template>
                    <template #content v-if="checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA')">
                      {{$t('accessibility.price_tooltip')}}
                    </template>
                  </BliTooltip>
                </div>
                <div class="element__wrapper">
                  <BliTooltip position="bottom-right">
                    <template #label>
                      <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA',
                        READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                        prominence="secondary"
                        size="small"
                        :clearable="false"
                        :help-text-status="!validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['stock'].isValid
                          && focusInput === `stock${index}-${pickupPointIndex}` && !validatePenaltySellerIncreasingStock(index+startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex) ? 'error' : ''"
                        :error="(!validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['stock'].isValid) || validatePenaltySellerIncreasingStock(index+startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                        :disabled="showPreOrderColumn ||
                          (isStockDisabled(validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex], index)) || 
                          isL5Disabled(pickupPoint.pickupPointId) ||
                          checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA') ||
                          isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)">
                        <BliTextField v-if="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].webSyncStock"
                          type="number"
                          name="stock"
                          v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].warehouseStock"
                          v-digits-only
                          @focus="focusInput = `stock${index}-${pickupPointIndex}`"
                          @update:modelValue="maxStockValueValidation(index, pickupPointIndex)"
                          @blur="updateProductItems(index, pickupPointIndex)"/>
                        <BliTextField v-else
                          type="number"
                          name="stock"
                          v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['stock'].value"
                          v-digits-only
                          @focus="focusInput = `stock${index}-${pickupPointIndex}`"
                          @update:modelValue="maxStockValueValidation(index, pickupPointIndex)"
                          @blur="updateProductItems(index, pickupPointIndex)"/>
                          <template #help-text>
                            <div v-if="!validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['stock'].isValid
                              && focusInput === `stock${index}-${pickupPointIndex}` && !validatePenaltySellerIncreasingStock(index+startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)">
                              {{`${$t('add-new-product.max-stock')} ${getFeatureSwitchData.maxStockLimit}`}}
                            </div>
                            <div v-if="validatePenaltySellerIncreasingStock(index+startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)">
                              {{$t('seller_penalty.cannot_add_stock')}}
                              <span class="seller__penalty_reset_stock" @click="resetStock(index+startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)">
                                {{$t('seller_penalty.reset')}}
                              </span>
                            </div>
                          </template>
                      </BliField>
                    </template>
                    <template #content v-if="!getBusinessPartner.faasActivated && isFbbSeller && validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP :
                      pickupPointIndex].fbbActivated && (pageName !== 'edit' ||
                      (validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].newlyAdded &&
                      pageName === 'edit'))">
                      {{ $t('ra_product.fbb_stock_disable_tooltip') }}
                    </template>
                    <template  #content v-if="checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA')">
                      {{$t('accessibility.stock_tooltip')}}
                    </template>
                  </BliTooltip>
                  <div v-if="isWarehouseMerchant && !getBusinessPartner.faasActivated && pageName === 'edit' && ((isFbbSeller &&
                    validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].fbbActivated &&
                    !validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].newlyAdded
                    && !validator[index+startVariantIndex].newlyAddedItem)
                    || !isFbbSeller)">
                    <div v-if="getIsSyncStockAndProductPermission" class="warehouse__stock">
                      <BliCheckbox v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].webSyncStock"
                        :disabled="isL5Disabled(pickupPoint.pickupPointId) || isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)" @click="updateProductItems(index, pickupPointIndex)" size="small">
                        {{validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].webSyncStock ?
                          $t('product-listing.using_warehouse_stock') : $t('product-listing.table_heading_columns.WAREHOUSE_STOCK')}} :
                          {{validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].warehouseStock}}
                      </BliCheckbox>
                    </div>
                    <div v-else class="warehouse__stock">
                      {{validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].webSyncStock ?
                      $t('product-listing.using_warehouse_stock')
                      : $t('product-listing.table_heading_columns.WAREHOUSE_STOCK')}} : {{validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].warehouseStock}}
                    </div>
                  </div>
                </div>
                <div v-if="showPreOrderColumn" class="element__wrapper">
                  <div>
                    <BliField v-accessibility="{WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA',
                      READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit'}"
                      prominence="secondary"
                      :size="pageName !== 'edit' ? 'small': ''"
                      :error="!validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['preOrderQuota'].isValid"
                      help-text-status="error"
                      :disabled="isL5Disabled(pickupPoint.pickupPointId) || isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                      :clearable="false"
                      :label="pageName === 'edit' ? $t('product-detail.remaining'): ''">
                      <BliTextField
                        type="number"
                        name="preOrderQuota"
                        v-model="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].preOrderQuota.pending"
                        v-digits-only
                        @focus="focusInput = `preOrderQuota${index}-${pickupPointIndex}`"
                        @update:modelValue="maxStockValueValidation(index, pickupPointIndex, 'preOrderQuota')"
                        @blur="updateProductItems(index, pickupPointIndex)"/>
                      <template #help-text v-if="!validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]['preOrderQuota'].isValid
                        && focusInput === `preOrderQuota${index}-${pickupPointIndex}`">
                        {{`${$t('add-new-product.max-stock')} ${getFeatureSwitchData.maxStockLimit}`}}
                      </template>
                    </BliField>
                  </div>
                  <BliBadge v-if="pageName === 'edit'" prominence="secondary" color="gray" class="element__wrapper_initial_po">
                    <span v-html="$t('product-detail.initial_preorder_quota', { value: getNewInitialStock(validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]) })"></span>
                  </BliBadge>
                </div>
                <div>
                  <div>
                    <div :key="loadProductStatus">
                      <product-status
                        dropDownType="DEFAULT"
                        :dropDownStatusName="validator[index+startVariantIndex].pickupPoints[index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].dropdownStatusName"
                        :isAnyChannelBuyableOrTeaser="isAnyChannelBuyableOrTeaser(validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex])"
                        :configData="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]"
                        :currentProductStatusData="getConfigData(validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex])"
                        :item="{'freeSample': freeSampleValue}"
                        :shippingConfig="(!defaultShippingConfig.regular.isShown || defaultShippingConfig.regular.value) && !getB2BMerchantAndShipping &&
                          validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].delivery"
                        :defaultShippingConfig="defaultShippingConfig"
                        :disabled="isL5Disabled(pickupPoint.pickupPointId) || isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                        :isShowPureB2bSellerTooltip="isPureB2bSeller"
                        :variantIndex="index"
                        :pickupPointIndex="pickupPointIndex"
                        :cncDisabled="(defaultShippingConfig.cnc && defaultShippingConfig.cnc.value === false) || (!validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].cncActivated)"
                        :cncVisible="checkMultiPickupEnabled && getBusinessPartner.company.cncActivated"
                        :isB2cActivated="isB2cActivated"
                        :pageName="pageName"
                        containerId="basic-info-container"
                        width="120px"
                        @syncStatusToggles="syncStatusToggles"
                        @setDropdownStatusName="setDropdownStatusName"/>
                    </div>
                    <div v-if="getFeatureSwitchData.enableSchedulesAtL5" class="status__schedules">
                      {{
                      getScheduleInfo(validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].buyableSchedule,
                        validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].discoverableSchedule)
                      }}
                    </div>
                    <multi-status-toggle
                      v-if="getBusinessPartner.company.cncActivated || (!isAmphiUser && !isAnyChannelBuyableOrTeaser(validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]))"
                      :key="loadProductStatus"
                      :configData="getConfigData(validator[getValidatorIndex(index)]['pickupPoints'][getValidatorPickupPointIndex(index, pickupPointIndex)])"
                      :currentProductStatusData="getConfigData(validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex])"
                      :item="{'freeSample': freeSampleValue}"
                      :shippingConfig="(!defaultShippingConfig.regular.isShown || defaultShippingConfig.regular.value) && !getB2BMerchantAndShipping &&
                        validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].delivery"
                      :disabled="isL5Disabled(pickupPoint.pickupPointId) || isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                      :cncDisabled="(defaultShippingConfig.cnc && defaultShippingConfig.cnc.value === false) || (!validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].cncActivated)  || isL5Disabled(pickupPoint.pickupPointId)"
                      :cncVisible="checkMultiPickupEnabled && getBusinessPartner.company.cncActivated"
                      :variantIndex="index"
                      :pickupPointIndex="pickupPointIndex"
                      :isB2cActivated="isB2cActivated"
                      :defaultShippingConfig="defaultShippingConfig"
                      :pageName="pageName"
                      @syncStatusToggles="syncStatusToggles"
                      @setDropdownStatusName="setDropdownStatusName"/>
                  </div>
                </div>
              </div>
              <div v-if="pageName === 'edit' && !variant.newlyAddedItem && isPromoActive(variant.itemSku, variant.pickupPoints[pickupPointIndex])" class="promo__details_wpr">
                <div v-if="isPriceEditNotAllowed(variant.pickupPoints[pickupPointIndex])">
                  <span v-if="getPromoTypeForPriceDisableMessage(variant.itemSku, variant.pickupPoints[pickupPointIndex])" class="edit__disable_msg">
                    {{$t('product-detail.selling_price_not_editable_discount_text')}}
                  </span>
                  <span v-else-if="variant.pickupPoints[pickupPointIndex].merchantPromoDiscountActivated"
                    class="edit__disable_msg">
                    {{$t('product-detail.ongoing_promo_discount_text')}}
                  </span>
                  <span v-else-if="variant.pickupPoints[pickupPointIndex].itemCampaignMapped
                    && !variant.pickupPoints[pickupPointIndex].itemCampaignActivated"
                    class="edit__disable_msg">
                    {{$t('product-detail.selling_price_not_editable_text')}}
                    <div v-if="pageName === 'edit' && showPriceCalculationMsg(variant.pickupPoints[pickupPointIndex])" class="price__not_editable price__calculation"
                      :class="{'price__not_editable_width': variant.pickupPoints[pickupPointIndex].campaignCurrentPrice}">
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
                  <BliBanner v-if="!pickupPoint.priceNeedRevision" full-width>
                    <div>
                      {{$t('product-listing.campaign_flashsale_info')}}
                        {{getFormattedPrice(Number(variant.pickupPoints[pickupPointIndex].campaignMinPrice))}}
                          - {{getFormattedPrice(Number(variant.pickupPoints[pickupPointIndex].campaignMaxPrice))}}.
                      <a :href="priceLockUrl" aria-label="price lock tutorial" target="_blank" rel="noopener noreferrer"
                        class="promo__message_link">{{$t('product-listing.view_details')}}</a>
                    </div>
                  </BliBanner>
                  <BliBanner v-else status="alert" class="promo__message" full-width>
                    <div>
                      {{$t('ra_product.revise_the_price_warning_ticker', {allowedMinPrice: getFormattedPrice(Number(variant.pickupPoints[pickupPointIndex].campaignMinPrice)),
                        allowedMaxPrice: getFormattedPrice(Number(variant.pickupPoints[pickupPointIndex].campaignMaxPrice))})}}
                      <a :href="campaignWarningTickerUrl" aria-label="price lock campaign warning" target="_blank" rel="noopener noreferrer"
                        class="promo__message_link">{{$t('ra_product.update_promo_price')}}</a>
                    </div>
                  </BliBanner>
                </div>
                <div v-else class="promo__message">
                  <BliBanner v-if="pickupPoint.itemCampaignActivated" full-width>
                    <div>
                      {{$t('product-listing.campaign_flashsale_live_info')}}
                      <a :href="priceLockUrl" aria-label="price lock tutorial" target="_blank" rel="noopener noreferrer"
                        class="promo__message_link">{{$t('product-listing.view_details')}}</a>
                    </div>
                  </BliBanner>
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
import shared from './js/price-stock-basic-info'
export default Object.assign({}, shared)
</script>

<style lang="scss">
.basic__info {
  &_item {
    &:last-of-type {
      .basic__info_list {
        border-radius: 0 0 8px 8px;
      }
    }
    .promo__details_wpr {
      display: grid;
      align-items: center;
      margin-top: 5px;
      grid-template-columns: 38% 42% auto;
      .edit__disable_msg {
        @include font-normal(-4, 100);
        color: $breadcrumb-color;
        .link {
          color: $cerulean;
          cursor: pointer;
        }
      }
    }
  }
  &_new_item {
    background-color: $light-green-4;
  }
  &_columns {
    display: grid;
    align-items: start;
    grid-column-gap: 8px;
    word-break: break-word;
    @include font-normal(-2, 100);
    .warehouse__stock.warehouse__stock_nonmpp {
      word-break: normal;
      align-items: start;
      justify-content: start;
      .blu-checkbox__content {
        @include font-blue3-normal(-4, 100);
        color: $gray-8;
        line-height: 16px;
      }
    }
    .variant__name {
      margin-top: 5px;
    }
    .preorder {
      display: flex;
      align-items: center;
      gap: 5px;
    }
    &_amphi_without_preorder {
      grid-template-columns: 7.5% 28% 11.04% 14.072% 12.072% 22%;
    }
    &_amphi_with_preorder {
      grid-template-columns: 7.5% 28% 11% 11% 11.072% 11% 22%;
    }
    &_pure_external_without_preorder {
      grid-template-columns: 10% 21.5% 11.04% 15.098% 13.15% 21.773% auto;
    }
    &_pure_external_with_preorder {
      grid-template-columns: 10% 21.5% 11.04% 13.098% 12.15% 11% 21.773% auto;
    }
  }
  &_header {
    background: $white;
    border-radius: 8px 8px 0 0;
    border: 1px solid $silver-nine;
    padding: 12px;
    & div {
      color: $gray-8;
    }
  }
  &_content {
    max-height: 418px;
    overflow: scroll;
  }
  &_list {
    .disable__l3_fields {
      pointer-events: none;
    }
    padding: 8px 12px;
    border: 1px solid $silver-nine;
    border-top: unset;
    .main__image {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      width: 48px;
      height: 48px;
      border: 1px dashed $silver-nine;
      border-radius: 8px;
      background-color: $background-grey;
      cursor: pointer;
      &_text {
        @include font-normal(-4, 100);
        color: $gray-1;
      }
    }
    .promo__message {
      padding: 10px;
      &_link {
        @include font-semibold(-2, 100);
        color: $cerulean-two;
        cursor: pointer;
      }
    }
    .img__box {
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
        padding: 0 2px;
        background: $background-gray;
        border-radius: 4px;
        width: 33px;
        height: 16px;
        position: absolute;
        bottom: 2px;
        right: 2px;
        display: flex;
        column-gap: 1px;
        align-items: center;
        .text {
          @include font-semibold(-4, 100);
          line-height: 16px;
          color: $black-modal;
        }
      }
      &_main_image {
        width: 46px;
        height: 46px;
      }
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
        align-items: start;
        grid-column-gap: 8px;
        word-break: break-word;
        @include font-normal(-2, 100);
        grid-template-columns: 47.3% 14.3% 12.3% 22.211%;
        padding: 16px 0 12px 12px;
        .warehouse__stock {
          word-break: normal;
          align-items: start;
          .blu-checkbox__content {
            @include font-blue3-normal(-4, 100);
            color: $gray-8;
            line-height: 16px;
          }
        }
        &_amphi_without_preorder {
          grid-template-columns: 47.3% 14.3% 12.3% 22.211%;
        }
        &_amphi_with_preorder {
          grid-template-columns: 47.3% 10.7% 10.7% 11% 22.211%;
        }
        &_pure_external_without_preorder {
          grid-template-columns: 41.723% 15.398% 15.411% 22.067% auto;
        }
        &_pure_external_with_preorder {
          grid-template-columns: 43.2% 13.398% 12.2% 11.067% auto;
        }
      }
      .copy__all, .copy__all_at_variant {
        margin: 16px 12px 12px;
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
      .variant__name {
        .distribution__badge {
          margin: 0 4px;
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
  }
}
.element__wrapper {
  display: flex;
  flex-direction: column;
  position: relative;
  gap: 4px;
  .seller__penalty_reset_stock {
    color: $cerulean;
    cursor: pointer;
  }
  &_initial_po {
    margin-top: 3px;
    width: fit-content;
  }
}
.edit__pickup_point {
  width: 292px;
}
</style>
