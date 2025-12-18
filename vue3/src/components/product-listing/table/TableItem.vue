<template>
  <div :id="'product-listing-table-item-'+itemIndex" class="listing__table"
    :class="{'m-t-40': mainPageName === 'ActivePage' || mainPageName === 'InActivePage',
    'listing__table_opacity': editRowIndex !== null && editRowIndex !== itemIndex,
    'listing__table_edit': editRowIndex === itemIndex,
    'listing__table_variant': item[getTheVariantCountOrL5CountKey()] > 1}">
    <dls-dialog-box v-if="openDialog" :dialogData="dialogData" @closeDialogBox="productAction"/>
    <dls-dialog-box v-if="showQuickEditDisallowedPopup" :dialogData="dialogData" @closeDialogBox="toggleQuickEditDisallowedPopup"/>
    <dls-dialog-box v-if="openScheduleConfirmationDialog"
      :dialogData="dialogData"/>
      <dialog-box v-if="showWholesalePriceUpdatePopup"
      :dialogBox="dialogData" />
      <dialog-box v-if="showWholesaleUpdatePopup"
      :dialogBox="dialogData" />
    <dls-dialog-box v-if="warehouseWarningDialog" :dialogData="warehouseStockDialogData" @closeDialogBox="toggleWarehouseStockPopup"/>
    <table-dialog v-if="isOpenTableDialog"
    :tableDialogData="dialogData" />
    <consignment-form-popup v-if="toggleConsignmentPopup"
      :itemSku="rowData.itemPickupPointSummary.itemSku"
      @close-consignment-popup="showConsignmentPopup"/>
    <reserved-stock-pop-up
      v-if="isOpenReservedStockPopup"
      :reservedStockObj="reservedStockObj"
      @closeReservedPopUp="closeReservedPopUp"/>
    <promo-popup v-if="isPromoPopupOpen"
      :itemData="item.itemPickupPointSummary"
      @closePromoPopup="togglePromoDetailPopUp"/>
    <div class="product__table_list"
      :class="{'product__table_list_edit': isRowEdit,
        'product__table_list_faulty': isShowOption('faulty_image_check') && item.forceReview && item.forceReviewImageViolations && item.forceReviewImageViolations.length}">
      <div v-if="isRowEdit && promoLabelType" class="table__columns">
        <BliBanner status="alert" full-width>
          {{promoLabelType === 'both' ? $t('promo_banners.registered_ongoing_promo') : promoLabelType === 'ongoing' ? $t('promo_banners.ongoing_promo') :
            $t('promo_banners.registered_promo')}}
          <span class="itempromo__banner_link" @click="togglePromoDetailPopUp()">{{$t('promo_banners.view_promo')}}</span>
        </BliBanner>
      </div>
      <div v-if="isShowOption('faulty_image_check') && item.forceReview && item.forceReviewImageViolations && item.forceReviewImageViolations.length"
        class="faulty__image_toaster">
        <BliBanner status="alert" size="small" full-width>
          {{$t('product-listing.faulty-image-message')}}
        </BliBanner>
      </div>
      <div
        class="product__table_list_item"
        ref="productTableRef"
        :class="[{'product__table_item_edit': isRowEdit,
          'product__table_item_with_reason': isShowAction('reason'),
          'product__table_item_with_faulty_image': isShowOption('faulty_image_check')},
          isTableEdit ? tableEditClass : tableClass]">
        <div v-if="isShowColumn('checkbox')" class="table__columns">
          <BliCheckbox v-model="isCheckboxSelected" @update:modelValue="selectedProducts(item)"/>
        </div>
        <div class="flex__column table__columns" v-if="isShowColumn('product_name')">
          <div class="flex__row product__details">
            <div v-if="isShowOption('image')" class="img__box">
              <img
                class="img-size" loading="lazy"
                :src="getImagePath(item.productMainImage || item.images, item.activeImage)" alt="" />
            </div>
            <div class="flex__column product__details_sku">
              <div class="flex__column sku__details">
                <a
                  v-if="isShowOption('productSku')"
                  :href="getRedirectionLink(true)"
                  aria-label="Product detail page link" target="_blank" rel="noopener noreferrer">
                  <span class="sku__code">{{item.productSku}}</span>
                  <div class="product__name ">{{item.productName || item.itemName}}</div>
                </a>
                <div v-else><div class="product__name_unselected">{{item.productName || item.itemName}}</div></div>
                <div v-if="item.l5Count === 1 && isRanchMarketEnabled" class="merchant__sku">
                  {{`${$t('ra_product.seller_sku')} : ${item.itemPickupPointSummary?.merchantSku || '-'}`}}
                </div>
                <div v-if="isShowOption('brand')" class="product__brand">{{item.brand}}</div>
                <BliBadge v-if="isShowOption('evidence_submitted_message') && isEvidencePresent" color="blue" prominence="secondary"
                  class="product__evidence">
                  {{$t('product-listing.evidence-submitted-message')}}
                </BliBadge>
              </div>
              <div v-if="isShowOption('showLabelsAtL3')" class="promo__labels">
                <div v-if="getFeatureSwitchData.appealProductEnable && item?.appealedProduct">
                  <BliBadge color="green" prominence="secondary">
                    {{$t('appeal_product.appealed')}}
                  </BliBadge>
                </div>
                <div v-if="isB2bSeller && (item.b2bActivated || item.b2cActivated) && getLabelValue">
                  <BliBadge color="gray">
                    {{getLabelValue}}
                  </BliBadge>
                </div>
                <div v-if="rowData && rowData.bundleProduct">
                  <BliBadge color="yellow" prominence="secondary">
                    {{$t('bundle_product.bundling')}}
                  </BliBadge>
                </div>
                <div v-if="getFeatureSwitchData.freeSampleWorkflowSwitch && promoLabels && promoLabels.length && promoLabels.includes('FREESAMPLE')">
                  <BliTooltip position="bottom-center">
                    <template #label>
                      <BliBadge color="green" prominence="secondary">
                        {{$t('product-detail.free_sample')}}
                      </BliBadge>
                    </template>
                    <template #content v-if="isMaximumProductLimitReached">
                      {{$t('add-new-product.free-sample-ticker')}}
                    </template>
                  </BliTooltip>
                </div>
                <div v-if="promoLabels && promoLabels.length && promoLabels.includes('PROMO')">
                  <BliTooltip position="bottom-center">
                    <template #label>
                      <BliBadge color="blue">
                        {{$t('product-listing.promo')}}
                      </BliBadge>
                    </template>
                    <template #content>
                      {{$t('product-listing.promo_bundling.have_promo')}}
                    </template>
                  </BliTooltip>
                </div>
                <div v-if="promoLabels && promoLabels.length && promoLabels.includes('WHOLESALE')">
                  <BliTooltip position="bottom-center">
                    <template #label>
                      <BliBadge color="green" prominence="secondary">
                        {{$t('product-listing.promo_bundling.WHOLESALE')}}
                      </BliBadge>
                    </template>
                    <template #content>
                      {{$t('product-listing.promo_bundling.have_whole_sale_price')}}
                    </template>
                  </BliTooltip>
                </div>
                <div v-if="promoLabels && promoLabels.length && promoLabels.includes('WHOLESALE_PRICE')">
                  <BliTooltip position="bottom-center">
                    <template #label>
                      <BliBadge color="green" prominence="secondary">
                        {{$t('product-listing.promo_bundling.WHOLESALE_PRICE')}}
                      </BliBadge>
                    </template>
                    <template #content>
                      {{$t('product-listing.promo_bundling.have_whole_sale_price')}}
                    </template>
                  </BliTooltip>
                </div>
                <div v-if="promoLabels && promoLabels.length && promoLabels.includes('INSTORE') &&
                  !isInStorePresentInOtherPromos && getBusinessPartner && getBusinessPartner.company && getBusinessPartner.company.offlineToOnlineFlag">
                  <div
                    v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_CHANGE-DATA',
                    READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_VIEW-ONLY' }">
                    <BliTooltip position="bottom-center">
                      <template #label>
                        <BliBadge color="magenta" prominence="secondary">
                          {{$t('product-detail.instore')}}
                        </BliBadge>
                      </template>
                      <template #content>
                        {{$t('product-listing.promo_bundling.o2o_active')}}
                      </template>
                    </BliTooltip>
                  </div>
                </div>
                <div v-if="promoLabels && promoLabels.length && promoLabels.includes('PREORDER') &&
                  !isPreOrderPresentInOtherPromos">
                  <BliTooltip position="bottom-center">
                    <template #label>
                      <BliBadge color="yellow" prominence="secondary">
                        {{$t('product-detail.preorder')}}
                      </BliBadge>
                    </template>
                    <template #content>
                      {{$t('product-listing.promo_bundling.preorder_item')}}
                    </template>
                  </BliTooltip>
                </div>
                <div v-if="isShowOption('showLabelsAtL3') && otherTagsPopupLabels.length"
                  @click.stop="toggleOtherStatusPopUp(true)"
                  v-click-outside="'toggleOtherStatusPopUp'">
                  <div class="promo__labels_seemore">
                    + {{otherTagsPopupLabels.length}} {{$t('product-listing.promo_bundling.other-tags')}}
                    <other-tags-popup v-if="showOtherStatusPopup"
                      :seeMorePromoLables="otherTagsPopupLabels"
                      class="other__tag_popup"/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-if="isShowColumn('product_score') &&
          ((!isRowEdit && isVariantSectionEdit.itemIndex !== itemIndex)
          || (isVariantSectionEdit.itemIndex && getActiveProductList.content[itemIndex].variants > 1))" class="table__columns">
          <div v-if="item.productScore">
            <div>
              <span class="product__score" :class="getClassBasedOnProductScore(Math.round(item.productScore.TOTAL_SCORE))['className']">
                {{Math.round(item.productScore.TOTAL_SCORE)}}
              </span>
              <span class="total__score">/100</span>
            </div>
            <div class="product__status">
              <span class="score__icon">
                <score-progress-bar
                  :hideInfoIcon="true"
                  :categoryCode="rowData.categoryCode"
                  :productScore="rowData.productScore"
                  :scoreName="$t(`product-listing['${getClassBasedOnProductScore(Math.round(item.productScore.TOTAL_SCORE))['status']}']`)"/>
              </span>
            </div>
          </div>
        </div>
        <div v-else-if="isShowColumn('product_score') && !isRowEdit && item.l5Count === 1"></div>
        <div v-if="isShowColumn('category') && ((!isRowEdit && isVariantSectionEdit.itemIndex !== itemIndex)
          || (isVariantSectionEdit.itemIndex && getActiveProductList.content[itemIndex].variants > 1))" class="category__name table__columns">
          {{item.categoryName}}
        </div>
        <div v-else-if="isShowColumn('category') && !isRowEdit && item.l5Count === 1"></div>
        <div v-if="isShowColumn('l5_location') && isPPAccessFeatureAndMultiPickupEnabled() && !isAnyPickupointAccessible" class="table__columns">{{$t('product-listing.not-available-in-your-pp')}}</div>
        <div v-else-if="isShowColumn('l5_location') && item.itemPickupPointSummary" class="location__name table__columns">
          {{!getFeatureSwitchData.mppForWhEnabled ? (isFbbSeller && item.fbbActivated ? $t('ra_product.fbb_heading') : item.itemPickupPointSummary.pickupPointName) : item.itemPickupPointSummary.pickupPointName}}
          <span v-if="rowData.itemPickupPointSummary.pickupPointCncActive">
            <img :src="$imgPath.newCncLogo" alt="cnc" class="cnc__logo"/>
          </span>
          <span v-if="isFbbSeller && item.fbbActivated">
            <img :src="$imgPath.newFbbLogo" alt="fbb" class="fbb__logo"/>
          </span>
          <div v-if="isRanchMarketEnabled && item?.itemPickupPointSummary?.distribution" class="distribution__badge">
            <BliBadge color="blue" prominence="secondary">
              {{$t('ranch_market.distribution')}}
            </BliBadge>
          </div>
        </div>
        <div v-else-if="isShowColumn('l5_location') && !item.itemPickupPointSummary"></div>
        <div v-if="isShowColumn('normal_price') && isRowEdit"
          class="flex__column font__14 table__columns">
          <div class="price__column">
            <div>
              <div class="flex__column">
                <div v-if="isRowEdit && rowData.itemPickupPointSummary">
                  <BliTooltip position="bottom-right" label-full-width>
                    <template #label>
                      <div
                      v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA', READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY' }">
                        <BliField prominence="secondary" :clearable="false"
                          :disabled="isPriceEditNotAllowed(item.itemPickupPointSummary) || checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA')"
                          :label="$t('product-listing.table_heading_columns.NORMAL_PRICE_RP')"
                          :error="!priceValidator.price.isValid">
                          <template #item-leading>Rp</template>
                          <BliTextField v-model="rowData.itemPickupPointSummary.prices[0].price"
                            type="number"
                            :max-length="10"
                            @keypress="checkAllowedKeys($event)"
                            v-keyup-handler="updateNormalPrice"
                            @focus="focusInput='price'"
                            @blur="focusInput=''"/>
                        </BliField>
                      </div>
                    </template>
                    <template #content v-if="checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA')">
                      {{$t('accessibility.price_tooltip')}}
                    </template>
                  </BliTooltip>
                </div>
                <div v-if="!priceValidator.price.isValid && focusInput === 'price'"
                  class="input_error__message">
                  {{priceValidator.price.errorMessage}}
                </div>
              </div>
              <div v-if="isRowEdit && item.itemPickupPointSummary &&
                isPriceEditNotAllowed(item.itemPickupPointSummary)" class="price__not_editable"
                :class="{'price__not_editable_width': item.itemPickupPointSummary.campaignPrice}">
                <span v-if="item.itemPickupPointSummary.merchantPromoDiscount && !item.itemPickupPointSummary.merchantPromoDiscountActivated">
                  {{$t('product-detail.selling_price_not_editable_discount_text')}}
                </span>
                <span v-else-if="item.itemPickupPointSummary.merchantPromoDiscountActivated">
                  {{$t('product-detail.ongoing_promo_discount_text')}}
                </span>
                <span v-else-if="item.itemPickupPointSummary.itemCampaignMapped && !item.itemPickupPointSummary.itemCampaignActivated">
                  {{$t('product-detail.selling_price_not_editable_text')}}
                </span>
              </div>
              <div v-if="isRowEdit && showPriceCalculationMsg(item)" class="price__not_editable price__calculation"
                :class="{'price__not_editable_width': item.itemPickupPointSummary?.campaignPrice}">
                {{$t('product-detail.more_info_about')}} 
                <a :href="priceSimulationArticle" aria-label="Price Simulation guide link" target="_blank" rel="noopener noreferrer">
                  {{$t('product-detail.price_edit_conditions')}}
                </a>
              </div>
            </div>
            <div v-if="isRowEdit && item.itemPickupPointSummary" class="flex__column">
              <div class="flex__column">
                <BliTooltip position="bottom-right" label-full-width>
                  <template #label>
                    <div v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA', READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY' }">
                      <BliField prominence="secondary" :clearable="false"
                        :disabled="isPriceEditNotAllowed(item.itemPickupPointSummary) || checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA')"
                        :label="$t('product-listing.discount')">
                        <template #item-trailing>%</template>
                        <BliTextField v-model="discountPercent"
                          type="number"
                          v-keyup-handler="updateDiscount"/>
                      </BliField>
                    </div>
                  </template>
                  <template #content v-if="checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA')">
                    {{$t('accessibility.discount_tooltip')}}
                  </template>
                </BliTooltip>
              </div>
            </div>
            <div v-if="isShowColumn('selling_price')">
              <div class="flex__column">
                <BliTooltip position="bottom-right" label-full-width>
                  <template #label>
                    <div
                      v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA', READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY' }">
                      <BliField v-if="isRowEdit && item.itemPickupPointSummary"
                        prominence="secondary" :clearable="false"
                        :disabled="isPriceEditNotAllowed(item.itemPickupPointSummary) || checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA')"
                        :label="$t('product-listing.table_heading_columns.SELLING_PRICE_RP')"
                        :error="!priceValidator.salePrice.isValid">
                        <template #item-leading>Rp</template>
                        <BliTextField v-model="rowData.itemPickupPointSummary.prices[0].salePrice"
                          type="number"
                          :max-length="10"
                          @keypress="checkAllowedKeys($event)"
                          v-keyup-handler="updateSalePriceData"
                          @focus="focusInput='salePrice'"
                          @blur="focusInput=''"/>
                      </BliField>
                    </div>
                  </template>
                  <template #content v-if="checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA')">
                    {{$t('accessibility.price_tooltip')}}
                  </template>
                </BliTooltip>
                <div v-if="!priceValidator.salePrice.isValid && focusInput === 'salePrice'"
                  class="input_error__message">
                  {{priceValidator.salePrice.errorMessage}}
                </div>
                <div v-if="item[getTheVariantCountOrL5CountKey()] === 1 && item.itemPickupPointSummary &&
                  item.itemPickupPointSummary.campaignPrice"
                  class="blibli__price">
                  {{$t('campaign_promo.blibli-promo-price')}}
                  {{getFormattedPrice(Number(item.itemPickupPointSummary.campaignPrice))}}
                </div>
              </div>
            </div>
          </div>
          <div>
            <div v-if="isRowEdit && rowData.itemPickupPointSummary?.itemCampaignMapped">
              <div v-if="isPriceEditAllowed(rowData.itemPickupPointSummary)" class="promo__message">
                <BliBanner v-if="!rowData.itemPickupPointSummary?.priceNeedRevision" size="small">
                  {{$t('product-listing.campaign_flashsale_info')}} {{getFormattedPrice(Number(rowData.itemPickupPointSummary?.minAllowedPrice))}}
                      - {{getFormattedPrice(Number(rowData.itemPickupPointSummary?.maxAllowedPrice))}}.
                    <a :href="priceLockUrl" aria-label="price lock tutorial" target="_blank" rel="noopener noreferrer"
                      class="promo__message_link">{{$t('product-listing.view_details')}}</a>
                </BliBanner>
                <BliBanner v-else status="alert" size="small">
                  {{$t('ra_product.revise_the_price_warning_ticker', {allowedMinPrice: getFormattedPrice(Number(rowData.itemPickupPointSummary?.minAllowedPrice)),
                      allowedMaxPrice: getFormattedPrice(Number(rowData.itemPickupPointSummary?.maxAllowedPrice))})}}
                    <a :href="campaignWarningTickerUrl" aria-label="price lock campaign warning" target="_blank" rel="noopener noreferrer"
                      class="promo__message_link">{{$t('ra_product.update_promo_price')}}</a>
                </BliBanner>
              </div>
              <div v-else class="promo__message">
                <BliBanner v-if="rowData.itemPickupPointSummary?.itemCampaignActivated" size="small">
                  {{$t('product-listing.campaign_flashsale_live_info')}}
                    <a :href="priceLockUrl" aria-label="price lock tutorial" target="_blank" rel="noopener noreferrer"
                      class="promo__message_link">{{$t('product-listing.view_details')}}</a>
                </BliBanner>
              </div>
            </div>
          </div>
        </div>
        <div v-if="isRowEdit"></div>
        <div v-if="isShowColumn('selling_price') && !isRowEdit" class="flex__column table__columns">
          <BliTooltip class="pp__access_tooltip" position="bottom-left">
            <template #label>
              <div class="flex__column selling__price_column">
                <label v-if="!isRowEdit" class="m-r-2 font__14">
                  {{getSellingPriceAtL3()}}
                </label>
                <div v-if="!isRowEdit && item[getTheVariantCountOrL5CountKey()] ===1 &&
                  discountPercent > 0">
                  <BliBadge color="blue" prominence="secondary">
                    Disc {{discountPercent}} %
                  </BliBadge>
                </div>
                <div v-if="item[getTheVariantCountOrL5CountKey()] === 1 && item.itemPickupPointSummary &&
                  item.itemPickupPointSummary.campaignPrice">
                  <BliBadge color="blue" prominence="secondary">
                    {{$t('campaign_promo.blibli-promo-price')}}
                    {{getFormattedPrice(Number(item.itemPickupPointSummary.campaignPrice))}}
                  </BliBadge>
                </div>
              </div>
            </template>
            <template #content v-if="isPPAccessFeatureAndMultiPickupEnabled() && (getSessionPickupPoints && !isPickupPointThresholdReached())">
              {{$t('product-listing.selling-price-mpp-tooltip')}}
            </template>
          </BliTooltip>
        </div>
        <div v-if="isTableEdit && item.l5Count > 1 && isVariantSectionEdit['itemIndex']!==null"></div>
        <div v-if="isShowColumn('stock')" class="table__columns stock__column">
          <div v-if="isRowEdit && item.itemPickupPointSummary">
            <div>
              <BliTooltip position="bottom-right" label-full-width>
                <template #label>
                  <div class="flex__column" v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA',
                    READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_VIEW-ONLY' }">
                    <BliField v-if="rowData.itemPickupPointSummary"
                      :help-text-status="isMaxStockValueReached(rowData.itemPickupPointSummary) ? 'error' : ''"
                      prominence="secondary" :clearable="false"
                      :error="isMaxStockValueReached(rowData.itemPickupPointSummary) || isPenaltySellerIncreasingStock"
                      :disabled="isStockDisabled() || checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA')"
                      :label="$t('product-listing.table_heading_columns.STOCK')">
                      <BliTextField v-if="rowData.itemPickupPointSummary.webSyncStock"
                        v-digits-only
                        v-model="rowData.itemPickupPointSummary.availableStockLevel1"
                        type="number"
                        min="0"
                      />
                      <BliTextField v-else
                        v-digits-only
                        v-model="rowData.itemPickupPointSummary.availableStockLevel2"
                        type="number"
                        min="0"
                      />
                      <template #help-text>
                        <div v-if="isMaxStockValueReached(rowData.itemPickupPointSummary)">
                          {{`${$t('add-new-product.max-stock')} ${getFeatureSwitchData.maxStockLimit}`}}
                        </div>
                        <div v-if="isPenaltySellerIncreasingStock">
                          {{$t('seller_penalty.cannot_add_stock')}}
                          <span class="seller__penalty_reset_stock" @click="resetStock()">
                            {{$t('seller_penalty.reset')}}
                          </span>
                        </div>
                      </template>
                  </BliField>
                  </div>
                </template>
                  <template #content v-if="checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA')">
                    {{$t('accessibility.stock_tooltip')}}
                  </template>
                </BliTooltip>
            </div>
            <div v-if="!getBusinessPartner.faasActivated && isRowEdit && isWarehouseMerchant  && ((isFbbSeller && rowData.fbbActivated) || !isFbbSeller)">
              <div v-if="isRowEdit && getIsSyncStockAndProductPermission && isWarehouseMerchant">
                <div v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK-SYNCHRONIZATION_CHANGE-DATA',
                  READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK-SYNCHRONIZATION_VIEW-ONLY' }"
                  class="product__flags">
                  <BliCheckbox v-if="rowData.itemPickupPointSummary" v-model="rowData.itemPickupPointSummary.webSyncStock" size="small" @change="updateStock()"/>
                  <div class="product__flags_value product__flags_value_warehouse">
                    {{rowData.itemPickupPointSummary.webSyncStock ? $t('product-listing.using_warehouse_stock') :
                      $t('product-listing.table_heading_columns.WAREHOUSE_STOCK')}}: {{rowData.itemPickupPointSummary.availableStockLevel1}}
                  </div>
                </div>
              </div>
              <div v-else class="product__flags_value product__flags_value_warehouse warehouse__stock_view">
                {{rowData.itemPickupPointSummary.webSyncStock ? $t('product-listing.using_warehouse_stock')
                : $t('product-listing.table_heading_columns.WAREHOUSE_STOCK')}}: {{rowData.itemPickupPointSummary.availableStockLevel1}}
              </div>
            </div>
          </div>
          <BliTooltip position="bottom-center">
            <template #label>
              <label v-if="!isRowEdit" class="m-b-6 font__14"
                :class="{'red__stock_colour': isShowOption('red_stock_colour') &&
                !(item[getTheVariantCountOrL5CountKey()] === 1 && item.itemPickupPointSummary && item.itemPickupPointSummary.webSyncStock)}">
                  <span v-if="item[getTheVariantCountOrL5CountKey()] > 1">
                    {{getFeatureSwitchData.showTotalStockAtL3OnListing ? item.totalStock : $t('product-listing.view-stock')}}
                  </span>
                  <span v-if="item[getTheVariantCountOrL5CountKey()] === 1 && item.itemPickupPointSummary">
                    {{!getBusinessPartner.faasActivated && isWarehouseMerchant && item.itemPickupPointSummary && item.itemPickupPointSummary.webSyncStock ?
                      item.itemPickupPointSummary.availableStockLevel1 || 0 : item.itemPickupPointSummary.availableStockLevel2 || 0}}
                    <div v-if="!getBusinessPartner.faasActivated && isWarehouseMerchant && ((isFbbSeller && rowData.fbbActivated) || !isFbbSeller)" class="warehouse__stock_view">
                      {{item.itemPickupPointSummary.webSyncStock ? $t('product-listing.using_warehouse_stock') :
                        $t('product-listing.table_heading_columns.WAREHOUSE_STOCK')}} : {{item.itemPickupPointSummary.availableStockLevel1 || 0}}
                      <span v-if="isFbbSeller && rowData.fbbActivated && item.itemPickupPointSummary.availableStockLevel1 === 0" @click="toggleWarningIcon" class="warning__icon">
                        <BliIconSiAlert fill="#f7931e"  width="18" height="18"/>
                      </span>
                    </div>
                  </span>
                <div v-if="showReservedStock()">
                  <div v-if="item[getTheVariantCountOrL5CountKey()] === 1 &&
                    item.itemPickupPointSummary && item.itemPickupPointSummary.webSyncStock && item.itemPickupPointSummary.reservedStockLevel1 !== null"
                    :class="{'reserved__stock_edit': isRowEdit}"
                    @click="openReservedStockPopup({itemSku: rowData.itemPickupPointSummary.itemSku,
                      isWareHouse: isWarehouseMerchant && rowData.fbbActivated, pickUpPointCode: rowData.itemPickupPointSummary.pickupPointCode})">
                    <BliBadge color="gray" prominence="secondary">
                      <template #item-leading>
                        <BliIconSiCircleInfo class="info__icon" fill="#797F85"/>
                      </template>
                      <span class="reserved__stock_data">{{`${rowData.itemPickupPointSummary.reservedStockLevel1} ${$t('product-detail.reserved')}`}}</span>
                    </BliBadge>
                  </div>
                  <div v-if="item[getTheVariantCountOrL5CountKey()] === 1 && item.itemPickupPointSummary && !item.itemPickupPointSummary.webSyncStock &&
                  item.itemPickupPointSummary.reservedStockLevel2 !== null"
                    :class="{'reserved__stock_edit': isRowEdit}"
                    @click="openReservedStockPopup({itemSku: rowData.itemPickupPointSummary.itemSku,
                      isWareHouse: isWarehouseMerchant && rowData.fbbActivated, pickUpPointCode: rowData.itemPickupPointSummary.pickupPointCode})">
                    <BliBadge color="gray" prominence="secondary">
                      <template #item-leading>
                        <BliIconSiCircleInfo class="info__icon" fill="#797F85"/>
                      </template>
                      <span class="reserved__stock_data">{{`${rowData.itemPickupPointSummary.reservedStockLevel2} ${$t('product-detail.reserved')}`}}</span>
                    </BliBadge>
                  </div>
                </div>
              </label>
            </template>
            <template #content v-if="isPPAccessFeatureAndMultiPickupEnabled() && (getSessionPickupPoints && !isPickupPointThresholdReached())">
              {{$t('product-listing.stock-mpp-tooltip')}}
            </template>
          </BliTooltip>
          <div v-if="showReservedStock() && isRowEdit"
            @click="openReservedStockPopup({itemSku: rowData.itemPickupPointSummary.itemSku,
              isWareHouse: isWarehouseMerchant && rowData.fbbActivated, pickUpPointCode: rowData.itemPickupPointSummary.pickupPointCode})">
            <BliBadge color="gray" prominence="secondary">
              <template #item-leading>
                <BliIconSiCircleInfo class="info__icon" fill="#797F85"/>
              </template>
              <span class="reserved__stock_data">
                {{`${rowData.itemPickupPointSummary.webSyncStock ? rowData.itemPickupPointSummary.reservedStockLevel1 : rowData.itemPickupPointSummary.reservedStockLevel2}
                ${$t('product-detail.reserved')}`}}
              </span>
            </BliBadge>
          </div>
          <div v-if="!isRowEdit && rowData.itemPickupPointSummary && rowData.itemPickupPointSummary.inProgressConsignmentCount"
            class="consignment__form_count" @click="showConsignmentPopup()">
            {{$t(rowData.itemPickupPointSummary.inProgressConsignmentCount === 1 ? 'ra_product.single_consignment_in_progress' :
              'ra_product.multi_consignment_in_progress', {consignmentCount: rowData.itemPickupPointSummary.inProgressConsignmentCount})}}
          </div>
        </div>
        <div v-if="isShowColumn('status') && item[getTheVariantCountOrL5CountKey()] === 1" class="flex__column table__columns">
          <div v-if="isRowEdit">
            <product-status
              dropDownType="DEFAULT"
              :key="loadProductStatus"
              :dropDownStatusName="dropDownStatusName"
              :isAnyChannelBuyableOrTeaser="isAnyChannelBuyableOrTeaser('item')"
              :configData="getChannelInfo('rowData')"
              :currentProductStatusData="getChannelInfo('item')"
              :item="item"
              :pageName="'PLP'"
              :shippingConfig="!isPureB2bSeller && rowData.itemPickupPointSummary.pickupPointDeliveryActive"
              :disabled="isL5Disabled(rowData.itemPickupPointSummary.pickupPointCode)"
              :distributionPp="rowData.itemPickupPointSummary.distribution"
              :isShowPureB2bSellerTooltip="isPureB2bSeller"
              :dimensionsMissing="rowData.dimensionsMissing"
              :cncDisabled="!rowData.itemPickupPointSummary.pickupPointCncActive || promoLabels.includes('FREESAMPLE') || isPureB2bSeller|| rowData.productType === 3"
              :cncVisible="checkMultiPickupEnabled() && getBusinessPartner.company.cncActivated && item[getTheVariantCountOrL5CountKey()] === 1"
              width="120px"
              @syncStatusToggles="syncStatusToggles"
              @setDropdownStatusName="setDropdownStatusName"/>
          </div>
          <div v-else-if="!getFeatureSwitchData.enableSchedulesAtL5 || !/until|hingga/.test(getScheduleInfo(rowData.itemPickupPointSummary.viewConfigs))"
            class="status" :class="{'status__disableStatus':getFeatureSwitchData.freeSampleWorkflowSwitch && item.freeSample}">
            <ProductStatusLabel :viewConfigs="rowData.itemPickupPointSummary.viewConfigs" :cncVisible="checkMultiPickupEnabled() && getBusinessPartner.company.cncActivated"/>
          </div>
          <div v-if="getFeatureSwitchData.enableSchedulesAtL5" class="status__schedules">
            {{getScheduleInfo(rowData.itemPickupPointSummary.viewConfigs)}}
          </div>
          <multi-status-toggle
            v-if="isRowEdit && (getBusinessPartner.company.cncActivated || (!isAmphiUser && !isAnyChannelBuyableOrTeaser('item')))"
            :configData="getConfigData('rowData')"
            :currentProductStatusData="getConfigData('item')"
            :item="item"
            :pageName="'PLP'"
            :shippingConfig="!isPureB2bSeller && rowData.itemPickupPointSummary.pickupPointDeliveryActive"
            :isShowPureB2bSellerTooltip="isPureB2bSeller"
            :distributionPp="rowData.itemPickupPointSummary.distribution"
            :productType="rowData.productType"
            :dimensionsMissing="rowData.dimensionsMissing"
            :disabled="isL5Disabled(rowData.itemPickupPointSummary.pickupPointCode)"
            :cncDisabled="!rowData.itemPickupPointSummary.pickupPointCncActive || promoLabels.includes('FREESAMPLE') || isPureB2bSeller || rowData.productType === 3"
            :cncVisible="checkMultiPickupEnabled() && getBusinessPartner.company.cncActivated && item[getTheVariantCountOrL5CountKey()] === 1"
            @syncStatusToggles="syncStatusToggles"
            @setDropdownStatusName="setDropdownStatusName"
          />
        </div>
        <div v-else-if="isShowColumn('status') && item[getTheVariantCountOrL5CountKey()] > 1"></div>
        <div v-if="isTableEdit && item.l5Count > 1 && isVariantSectionEdit['itemIndex']!==null"></div>
        <div v-if="isRowEdit && !isB2bSeller"></div>
        <div v-if="isShowColumn('b2b_info') && isB2bSeller && item[getTheVariantCountOrL5CountKey()] === 1"
          class="b2b__info table__columns">
          <div v-if="isRowEdit" class="b2b__info_edit">
            <div class="b2b__info_edit_price">
              <BliField prominence="secondary" :clearable="false"
                :label="$t('b2b.base_price')"
                :error="!priceValidator.b2bBasePrice.isValid">
                <template #item-leading>Rp</template>
                <BliTextField
                  v-model="rowData.itemPickupPointSummary.b2bFields.basePrice"
                  type="number"
                  class="base__price_input"
                  :max-length="10"
                  :id="`basePrice`"
                  @keypress="checkAllowedKeys($event)"
                  @update:modelValue="resetB2bBasePrice(); validatePrice()"
                  @focus="focusInput='basePrice'"
                  @blur="focusInput=''"/>
              </BliField>
            </div>
            <div v-if="!priceValidator.b2bBasePrice.isValid && focusInput === 'basePrice'"
              class="input_error__message">
              {{priceValidator.b2bBasePrice.errorMessage}}
            </div>
            <div class="b2b__info_edit_status">
              <product-status 
                dropDownType="B2B"
                :configData="getChannelInfo('rowData', 'B2B')"
                :currentProductStatusData="getChannelInfo('item', 'B2B')"
                :width="'140px'"
                :item="{}"
                :pageName="'PLP'"
                :distributionPp="rowData.itemPickupPointSummary.distribution"
                :dimensionsMissing="rowData.dimensionsMissing"
                @getUpdatedProductStatus="getUpdatedProductStatus($event, 'B2B')"/>
              <div v-if="(isMode('STORE') && !isMultiMode) &&
                (b2bStatus === 'product-detail.offline' || b2bStatus === 'product-detail.online' )"
                class="b2b__info_edit_status_text">
                {{$t('add-existing-product.product-data.buyable')}}
              </div>
            </div>
            <div class="b2b__info_edit_managed">
              <BliCheckbox size="small" v-model="rowData.itemPickupPointSummary.b2bFields.managed"/>
              <div class="b2b__info_edit_managed_text">{{$t('b2b.managed')}}</div>
            </div>
          </div>
          <div v-else>
            <div class="b2b__info_detail">
              <div v-if="rowData.itemPickupPointSummary && rowData.itemPickupPointSummary.b2bFields" class="b2b__info_detail_flags">
                <BliBadge v-if="rowData.itemPickupPointSummary?.b2bFields.managed" color="green">
                  {{$t('b2b.managed')}}
                </BliBadge>
                <BliBadge v-else color="gray" prominence="secondary">
                  {{$t('b2b.unmanaged')}}
                </BliBadge>
              </div>
              <div class="b2b__info_detail_status">
                <div>
                  <BliBadge v-if="b2bStatus === 'product-detail.online'"
                    color="green">
                    {{$t(`${b2bStatus}`)}}
                  </BliBadge>
                  <BliBadge v-else-if="b2bStatus === 'product-detail.offline'" color="gray" prominence="secondary">
                    {{$t(`${b2bStatus}`)}}
                  </BliBadge>
                  <BliBadge v-else color="gray">
                    {{$t(`${b2bStatus}`)}}
                  </BliBadge>
                </div>
              </div>
            </div>
            <div v-if="rowData.itemPickupPointSummary && rowData.itemPickupPointSummary.b2bFields" class="b2b__info_price">
              <div class="b2b__info_price_heading">{{$t('b2b.base_price')}}:</div>
              <div>Rp {{convertCurrency(rowData.itemPickupPointSummary.b2bFields.basePrice)}}</div>
            </div>
          </div>
        </div>
        <div v-if="isShowColumn('b2b_info') && isRowEdit && isB2bSeller && item[getTheVariantCountOrL5CountKey()] === 1">
        </div>
        <div v-if="isShowColumn('b2b_info') && isB2bSeller && item[getTheVariantCountOrL5CountKey()] > 1">
        </div>
        <div v-if="isShowColumn('brand')" class="table__columns">
          {{ item.brand }}
        </div>

        <div v-if="isShowColumn('submit_date')" class="font__14 table__columns">
          {{ getDate(item.createdDate) }}
        </div>

        <div v-if="isShowColumn('submission_date')" class="font__14 table__columns">
          {{ getDate(item.submittedDate) }}
        </div>
        
        <div v-if="isShowColumn('request_revision_date')" class="font__14 table__columns">
          {{ getDate(item.submittedDate) }}
        </div>

        <div v-if="isShowColumn('rejected_date')" class="font__14 table__columns">
          {{ getDate(item.updatedDate) }}
        </div>

        <div v-if="isShowColumn('activation_date')" class="font__14 table__columns">
          {{ getDate(item.expectedActivationDate) }}
        </div>

        <div v-if="isShowColumn('initiator')" class="font__14 table__columns initiator__name">
          {{ item.createdBy }}
        </div>

        <div v-if="isShowColumn('archived_date')" class="font__14 table__columns">
          {{ getDate(item.updatedDate) }}
        </div>

        <div v-if="isShowColumn('suspend_date')" class="font__14 table__columns">
          {{ getDate(item.updatedDate) }}
        </div>
        <div v-if="isShowColumn('reported_date')" class="font__14 table__columns">
          {{getDate(item.evidenceRequestedDate)}}
        </div>
        <div v-if="isShowColumn('reporter')" class="font__14 table__columns initiator__name">
          {{item.evidenceRequestedBy}}
        </div>
        <div class="flex__column table__columns" v-if="isShowColumn('action')">
          <template v-if="isVariantSectionEdit.itemIndex!==itemIndex">
            <div class="action__list"
              v-click-outside="'toggleActionDropdown'">
              <ul class="data">
                <li v-if="isShowAction('more') && isVariantSectionEdit.itemIndex!==itemIndex"
                  @click="toggleMoreActionDropDown(true)">
                    <span>
                      <BliIconSiMore fill="#006DEA"/>
                    </span>
                    <div v-if="showMoreDropDown" class="action__list_dropdown" v-click-outside="'toggleMoreActionDropDown'">
                      <div class="action__list_dropdown_item"
                        v-for="(dropdownValues, index) in moreDropDownValues" :key="index"
                        :class="{'disabled__copy_product': (dropdownValues.value === 'copy' && isMaximumProductLimitReached)}"
                        @click="clickOnMoreActionValue({data: item, type: dropdownValues.value})">
                        <div>
                          {{$t(dropdownValues.name)}}
                          <BliIconSiOpenNew v-if="dropdownValues.name === 'product-listing.TABLE_ACTIONS.PREVIEW'"
                            class="preview" fill="rgba(0, 0, 0, 0.38)" width="18" height="18"/>
                        </div>
                        <div v-if="dropdownValues.value === 'copy' && isMaximumProductLimitReached" class="action__list_dropdown_item_limit_reached disabled__copy_product">
                          {{$t('product_limits.product_limit_reached')}}
                        </div>
                      </div>
                    </div>
                </li>
                <li v-if="isShowAction('reActivate')">
                  <BliTooltip position="bottom-center" :hover-content="true">
                    <template #label>
                      <BliButton prominence="tertiary" size="small"
                        :disabled='isMaximumProductLimitReached'
                        @click="!item.l5Count && checkMultiPickupEnabled() ? goToArchiveDetailPage({type: 'reActivate', data: item}) : callActions({type: 'reActivate', data: item})">
                        {{$t('product-listing.TABLE_ACTIONS.REACTIVATE')}}
                      </BliButton>
                    </template>
                    <template #content v-if="isMaximumProductLimitReached">
                      <ProductLimitTooltip/>
                    </template>
                  </BliTooltip>
                </li>
                <li v-if="isShowAction('see_evidence') && isEvidencePresent">
                  <BliButton prominence="tertiary" size="small" @click="callActions({type: 'seeEvidence', data: item})">
                    {{$t('product-listing.TABLE_ACTIONS.SEE_EVIDENCE')}}
                  </BliButton>
                </li>
                <li v-if="isShowAction('upload_evidence') && !isEvidencePresent">
                  <BliButton prominence="tertiary" size="small" @click="callActions({type: 'uploadEvidence', data: item})">
                    {{$t('product-listing.TABLE_ACTIONS.UPLOAD_EVIDENCE')}}
                  </BliButton>
                  <div class="evidence__upload">
                    {{$t('product-listing.upload-evidence')}}
                    <div class="evidence__upload_date">
                      <BliIconSiCalendar fill="#BC6E06"/>
                      {{getSLAEndDate(item.evidenceRequestedDate)}}
                    </div>
                  </div>
                </li>
                <li v-if="isShowAction('history')">
                  <BliButton prominence="tertiary" size="small" @click="callActions({type: 'history', data: item})">
                    {{$t('product-listing.TABLE_ACTIONS.HISTORY')}}
                  </BliButton>
                </li>
                <li v-if="isShowAction('correction')">
                  <BliButton prominence="tertiary" size="small" @click="callActions({type: 'correction', data: item})">
                    {{$t('product-listing.correction')}}
                  </BliButton>
                </li>
                <li v-if="isShowAction('activate')">
                  <BliButton prominence="tertiary" size="small" @click="callActions({type: 'activate', data: item})">
                    <img :src="$imgPath.checkMarkBlue" class="check-mark" alt="check-mark-icon"/>
                    {{$t('product-listing.activate')}}
                  </BliButton>
                </li>
                <li v-if="isShowAction('delete')">
                  <BliButton prominence="tertiary" size="small" @click="callActions({type: 'delete', data: item})">
                    {{$t('product-listing.TABLE_ACTIONS.DELETE')}}
                  </BliButton>
                </li>
                <li v-if="isShowAction('appeal') && getFeatureSwitchData.appealProductEnable">
                  <div v-if="isActiveAppealTooltip && itemIndex === 0">
                    <div class="onboarding__wrapper">
                      <div class="onboarding__img">
                        <img :src="$imgPath.appealOnboarding" alt="OnBoarding Images"/>
                      </div>
                      <div class="onboarding__tooltip">
                        <BliOnboardingTooltip :isActive="isActiveAppealTooltip"
                          position="top-right">
                          <template #onboarding-tooltip-title>
                            {{$t('appeal_product.onboarding_title')}}
                          </template>
                          <template #onboarding-tooltip-desc>
                            {{$t('appeal_product.onboarding_text')}}
                          </template>
                          <template #onboarding-tooltip-action>
                            <BliButton size="small" @click="closeOnboardingTooltip">
                              {{$t('appeal_product.onboarding_close')}}
                            </BliButton>
                          </template>
                        </BliOnboardingTooltip>
                      </div>
                    </div>
                    <div class="onboarding__mask"></div>
                  </div>
                  <BliButton v-if="getFeatureSwitchData.appealProductEnable && (!isActiveAppealTooltip || itemIndex !==0)" prominence="tertiary" size="small"
                    :disabled="item?.appealedProduct"
                    @click="callActions({type: 'appeal', data: item})">
                    {{item?.appealedProduct ? $t('appeal_product.appealed') : $t('appeal_product.appeal')}}
                  </BliButton>
                </li>
              </ul>
            </div>
          </template>
          <template v-else>
            <div>
              <div v-if="company.offlineToOnlineFlag && isVariantSectionEdit.itemIndex===itemIndex">
                <div>
                  <BliTooltip position="bottom-center">
                    <template #label>
                      <BliSwitch 
                        v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_CHANGE-DATA',
                          READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_VIEW-ONLY' }" 
                        v-model="rowData.off2OnActiveFlag"
                        :disabled="rowData.freeSample || isPureB2bSeller || checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_CHANGE-DATA')"/>
                    </template>
                    <template #content v-if="isPureB2bSeller">
                      {{$t('b2b.disable_action_tooltip')}}
                    </template>
                    <template #content v-if="checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-OFFLINE-TO-ONLINE_CHANGE-DATA')">
                      {{$t('accessibility.status_tooltip')}}
                    </template>
                  </BliTooltip>
                </div>
                <BliBadge color="gray" prominence="secondary">
                  {{$t('product-detail.instore')}}
                </BliBadge>
              </div>
              <div v-if="isRowEdit && rowData.itemPickupPointSummary && rowData.itemPickupPointSummary.wholesalePriceActivated!==null">
                <div>
                  <BliTooltip position="bottom-left">
                    <template #label>
                      <div v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA',
                        READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_VIEW-ONLY' }"
                        class="product__flags"
                        :class="{'wholesale__disabled': isWholesalePromoActive || (getFeatureSwitchData.freeSampleWorkflowSwitch && item.freeSample)}">
                        <BliCheckbox size="small" v-model="rowData.itemPickupPointSummary.wholesalePriceActivated" 
                          :disabled="checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA')"/>
                        <div class="product__flags_value product__flags_value_wholesale">
                          {{$t('product-listing.COLUMN_INFORMATION_TYPES.WHOLESALE_PRICE')}}
                        </div>
                      </div>
                    </template>
                    <template v-if="checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA')" #content>
                      {{$t('accessibility.wholesale_switch_tooltip')}}
                    </template>
                  </BliTooltip>
                  <div v-if="isWholesalePromoActive || (getFeatureSwitchData.freeSampleWorkflowSwitch && item.freeSample)"
                    class="newtooltip__wpr wholesale__warning">
                    <img :src="$imgPath.exclamationTriangle" alt="warning-icon"/>
                    <span class="newtooltip__wpr_text">
                      {{isWholesalePromoActive?$t('product-listing.wholesale-warning-tooltip'):$t('product-listing.wholesale-warning-freesample-tooltip')}}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </template>
        </div>
        <div v-if="isShowAction('reason')" class="show__reason">
          <BliBanner status="general" size="small" full-width>
            <template #label>
              {{$t('product-listing.table_heading_columns.REASON')}}
            </template>
            <div v-if="isShowOption('reason_productCode')">
              {{`${getNeedCorrectionReason(item.reason)} - ${item.productCode}`}}
            </div>
            <div v-else>{{item.reason || item.suspensionReason}}</div>
          </BliBanner>
        </div>
        <div v-if="isShowAction('evidence_requested_reason')" class="show__reason">
          <BliBanner status="general" size="small" full-width>
            <template #label>
              {{$t('product-listing.table_heading_columns.REASON')}}
            </template>
            <div v-if="isShowOption('evidence_requested_reason')">
              {{`${getNeedCorrectionReason(item.evidenceRequestedReasons)}. ${$t('product-listing.notes')}: ${item.evidenceRequestedNotes}`}}
            </div>
          </BliBanner>
        </div>
      </div>
      <div class="btn-container" v-if="isRowEdit">
        <BliButton width="130" size="small" @click="saveRowData()"> {{$t('product-listing.TABLE_ACTIONS.SAVE')}} </BliButton>
        <BliButton width="130" size="small" prominence="secondary" @click="cancelRowData()"> {{$t('product-listing.TABLE_ACTIONS.CANCEL')}} </BliButton>
      </div>
    </div>
    <div v-if="isShowAction('showVariant') && item[getTheVariantCountOrL5CountKey()] > 1 && !(isPPAccessFeatureAndMultiPickupEnabled() && !isAnyPickupointAccessible)"
      class="variant__section"
      :class="{'no__pointer': isVariantSectionEdit.itemIndex===itemIndex,
        'variant__section_margin_bottom': isRowEdit,
        'variant__section_border_radius': isVariantSectionEdit.openVariantSection[itemIndex] &&
        getActiveProductList.content[itemIndex].variants && !openDialog}"
      @click="toggleVariantDetails(false)">
      {{$t('add-new-product.variant')}}
      <BliIconSiChevronUp v-if="isVariantSectionEdit.openVariantSection[itemIndex] && !openDialog" fill="#006DEA"/>
      <BliIconSiChevronDown v-else fill="#006DEA"/>
    </div>
    <variant-section-table
      v-if="isVariantSectionEdit.openVariantSection[itemIndex] &&
        getActiveProductList.content[itemIndex].variants && !openDialog"
      :isAmphiUser="isAmphiUser"
      :variantData="item.variants"
      :l3Instore="rowData.off2OnActiveFlag"
      :isEdit="isVariantSectionEdit.itemIndex===itemIndex && !openDialog"
      :variantClass="getVariantTableClass()"
      :item="item"
      :company="company"
      :itemIndex="itemIndex"
      :getIsSyncStockAndProductPermission="getIsSyncStockAndProductPermission"
      @closeVariantSection="closeVariantSection"
      @callFetchActiveList="productAction"
      @open-reserved-stock-popup="openReservedStockPopup"/>
  </div>
</template>

<script type="text/javascript" src="./js/table-item.js"></script>

<style lang="scss">
@import '@/assets/css/sass/components/_promoLabels.scss';
.listing__table {
  max-width: 1200px;
  margin: 0 auto;
  border: 1px solid $light-border-grey;
  border-bottom: unset;
  &:hover {
    background: $light-blue-background-3;
  }
  &_edit {
    background-color: $selected-background-color;
    padding: unset;
  }
  &_variant {
    padding-bottom: 8px;
    &:hover {
      background: $light-blue-background-3;
    }
  }
  &:first-child {
    border-top: unset;
  }
  &:last-child {
    border-bottom: 1px solid $light-border-grey;
    border-bottom-left-radius: 8px;
    border-bottom-right-radius: 8px;
  }
  &_opacity {
    opacity: 0.4;
    pointer-events: none;
  }
  .product__table_list {
    .faulty__image_toaster {
      margin: 0 12px;
    }
    .table__columns {
      padding: 12px;
      .seller__penalty_reset_stock {
        color: $cerulean;
        cursor: pointer;
      }
      .pp__access_tooltip {
        justify-content: unset;
      }
    }
    .stock__column {
      row-gap: 8px;
    }
    .itempromo__banner_link {
      color: $blue-2;
      cursor: pointer;
    }
    .btn-container {
      display: flex;
      column-gap: 8px;
      flex-direction: row-reverse;
      background-color: $background-blue-shade;
      margin-top: 10px;
      padding: 12px;
    }
    .fbb__logo {
      height: 18px;
      width: 50px;
    }
    .cnc__logo {
      height: 18px;
      width: 40px;
    }
    .distribution__badge {
      padding-top: 2px;
    }
  }
  .product__table_list_faulty {
    padding-top: 12px;
  }
  .product__table_list_edit {
    display: flex;
    flex-direction: column;
    row-gap: 10px;
    padding: 0;
  }
  .product__table_list_item {
    font-size: 0.875rem;
    min-height: 63px;
    display: grid;
    .checkbox {
      width: 20px;
      height: 20px;
      cursor: pointer;
    }
  }
  .product__table_item_edit {
    min-height: 112px;
    background-color: $selected-background-color;
  }
  .product__table_item_with_reason {
    height: auto;
  }
  .product__table_item_with_faulty_image {
    min-height: 56px;
  }
  .show__reason {
    margin: 12px;
    width: 1164px;
    word-break: break-word;
  }
  .product__table_list_item > div {
    border-radius: 8px;
  }
  .warehouse__stock_view {
    margin-top: 4px;
    padding: 4px;
    @include font-normal(-4, 100);
    color: $gray-1;
    width: 130px;
    line-height: 16px;
    border-radius: 4px;
    background: $background-grey;
  }
  .warning__icon {
    cursor: pointer;
    position: relative;
    vertical-align: middle
  }
  .initiator__name {
    word-break: break-word;
  }
  .variant__section {
    @include font-semibold(-2, 100);
    height: 32px;
    width: 1128px;
    padding: 8px 12px;
    margin: 0 36px;
    background: $silver-one;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-radius: 8px;
    &_margin_bottom {
      margin-bottom: 12px;
    }
    &_border_radius {
      border-bottom-left-radius: unset;
      border-bottom-right-radius: unset;
    }
    cursor: pointer;
  }
  .no__pointer {
    pointer-events: none;
  }
  .flex__column {
    display: flex;
    flex-direction: column;
    position: relative;
    .price__column {
      width: 213px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .selling__price_column {
      row-gap: 4px;
    }
    .promo__message {
      margin-top: 12px;
      width: 582px;
      &_link {
        @include font-semibold(-2, 100);
        color: $blue-2;
        cursor: pointer;
      }
    }

    .red__stock_colour {
      color: $red;
    }
    .price__not_editable {
      width: 232px;
      @include font-normal(-4, 100);
      color: $breadcrumb-color;
      margin-top: 8px;
      line-height: 16px;
      &_width {
        width: 196px;
      }
    }
    .price__calculation {
      margin-top: 0;
      position: relative;
      z-index: 2;
      a {
        color: $cerulean-two;
        cursor: pointer;
      }
    }
    .reserved__stock {
      &_data {
        color: $gray-1;
        cursor: pointer;
      }
      &_edit {
        padding-top: 11px;
        display: flex;
      }
    }
    .consignment__form_count {
      @include font-semibold(-4, 100);
      color: $cerulean;
      cursor: pointer;
    }
    .info__icon {
      cursor: pointer;
    }
  }
  .input_error__message {
    @include font-normal(-4, 100);
    line-height: 1.33;
    position: absolute;
    padding: 8px 12px;
    max-width: 206px;
    background-color: $toaster-error-background;
    color: $red;
    border-radius: 8px;
    top: 38px;
    left: -3px;
    z-index: 1;
    width: max-content;
  }
  .flex__row {
    display: flex;
    flex-direction: row;
  }
  .promo__labels {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    padding-top: 5px;
    gap: 4px;
    &_banner {
      border-radius: 10px;
      @include font-semibold(-4, 100);
      color: $white;
      margin-right: 5px;
      padding: 0 6px;
      width: max-content;
      cursor: pointer;
    }
    &_seemore {
      @include font-semibold(-4, 100);
      padding-top: 5px;
      color: $blue-2;
      position: relative;
      width: max-content;
      cursor: pointer;
      .other__tag_popup {
        position: absolute;
        color: $black;
        margin-top: 4px;
      }
    }
  }
  .promo__labels > div {
    margin-right: 3px;
  }
  .product__details {
    align-items: flex-start;
    .img__box {
      padding: 3px;
      border: 1px solid $light-border-grey;
      border-radius: 4px;
      margin-left: 3px;
      margin-right: 12px;
    }
    &_sku {
      width: 100%;
    }
    .sku__details {
      .sku__code {
        @include font-semibold(-2, 100);
        color: $blue-2;
      }
    }
    .product__name {
      margin-top: 2px;
      word-break: break-word;
      padding-right: 20px;
      @include font-semibold(-2, 100);
      color: $breadcrumb-color;
      line-height: 18px;
      &:hover {
        color: $blue-2;
      }
      &_unselected {
        @include font-semibold(-2, 100);
        word-break: break-word;
        &:hover {
          color: $breadcrumb-color;
        }
      }
    }
  }
  .category__name {
    word-break: break-word;
    padding-right: 15px;
    @include font-normal(-2, 100);
  }
  .location__name {
    word-break: break-word;
    @include font-normal(-2, 100);
    line-height: 18px;
  }
  a {
    text-decoration: none;
    color: $curious-blue;
    cursor: pointer;
  }
  .img-size {
    width: 36px;
    height: 36px;
  }
  .m-b-6 {
    margin-bottom: 6px;
  }
  .m-r-2 {
    margin-right: 2px;
  }
  .icon-style {
    width: 22px;
    height: 22px;
  }
  .semi-bold {
    @include font-semibold(-4, 100);
    color: $pinkish-red;
  }
  .promo {
    position: relative;
  }
  .b2b__info {
    position: relative;
    &_detail {
      display: flex;
      flex-direction: column;
      row-gap: 4px;
      &_flags {
        @include font-semibold(-2, 100);
          color: $cerulean;
          margin-right: 8px;
      }
    }
    &_price {
      @include font-normal(-2, 100);
      margin-top: 8px;
      &_heading {
        color: $black-11;
      }
    }
    &_edit {
      &_price {
        @include font-normal(-4, 100);
        margin-bottom: 8px;
        width: 140px;
      }
      &_managed {
        margin: 8px 0 13px 0;
        display: flex;
        align-items: center;
        &_text {
          @include font-semibold(-4, 100);
          color: $black-medium;
        }
      }
      &_status {
        &_text {
          @include font-semibold(-4, 100);
          color: $breadcrumb-color;
        }
      }
    }
  }
}
label {
  vertical-align: top;
}
.sort-down {
  height: 14px;
  opacity: 0.38;
}
.action__list {
  cursor: pointer;
  .data {
    list-style-type: none;
    display: flex;
    flex-direction: column;
    row-gap: 5px;
    button.blu-button.b-tertiary {
      padding: 0;
      height: 12px;
    }
  }
  &_dropdown {
    background: $white;
    box-shadow: 0px 1px 6px $black-12;
    border-radius: 4px;
    padding: 11px 16px;
    width: 170px;
    z-index: 1;
    position: absolute;
    top: 30px;
    left: -20px;
    &_item {
      @include font-normal(-2, 100);
      color: $sticky-tab-color;
      border-bottom: 1px solid $light-border-grey;
      text-align: left;
      &:last-child {
        border-bottom: unset;
      }
      .preview {
        margin-left: 10px;
      }
      >div {
        display: flex;
        align-items: center;
        padding: 5px 3px;
        margin: 4px 0 3px 0;
        &:hover {
          border-radius: 8px;
          background: $silver-one;
        }
      }
      &_limit_reached {
        @include font-blue3-normal(-4,100);
        padding: unset;
      }
    }
  }
}
.product__score {
  line-height: 1.29;
  @include font-semibold(-2, 100);
  color: $sticky-tab-color;
}
.product__flags {
  display: inline-flex;
  cursor: pointer;
  margin-top: 5px;
  margin-left: -14px;
  &_value {
    text-align: left;
    margin-top: 8px;
    @include font-semibold(-4, 100);
    color: $breadcrumb-color;
    &_wholesale {
      margin-top: -1px;
    }
  }
}

.wholesale__disabled {
  opacity: 0.4;
  pointer-events: none;
}
.wholesale__warning {
  cursor: pointer;
  margin-bottom: 6px;
  .newtooltip__wpr {
    position: relative;
    &_text {
      transform: translate(-87%, 1%);
      display: none;
      background-color: $black;
      padding: 11px 16px;
      width: 214px;
      @include font-normal(-2, 100);
      color: $white;
      border: 1px solid $light-border-grey;
      border-radius: 8px;
      overflow-x: auto;
      line-height: 1.29;
      z-index: 2;
      .tooltip__box_title {
        @include font-semibold(-2, 100);
        color: $cerulean-two;
      }
      .tooltip__box_subtitle {
        margin: 4px 0 12px 0;
      }
      ul {
        margin-left: 16px;
      }
    }
    &:not(.nohover):hover {
      .newtooltip__wpr_text {
        display: block;
        position: absolute;
        top: 18px;
        left: 0;
      }
    }
  }
}
.font__14 {
  @include font-normal(-2, 100);
}
.status {
  display: flex;
  @include font-semibold(-2, 100);
  color: $black-medium;
  img {
    width: 20px;
    height: 14px;
    padding-right: 6px;
  }
  &__disableStatus {
    img {
      opacity: 0.5;
      color: $gray-faded;
      filter: brightness(0.5);
    }
    div {
      color: $black-18;
    }
  }
}
.status__schedules:not(:empty) {
  word-break: break-word;
  max-width: 101px;
  padding: 2px;
  border-radius: 4px;
  @include font-blue3-normal(-4, 100);
  line-height: 16px;
  color: $gray-8;
  margin-top: 4px;
  background-color: $light-blue-3;
}
.product__brand {
  margin-top: 2px;
  @include font-normal(-4, 100);
  color: $black-11;
}
.product__evidence {
  width: fit-content;
  margin-top: 5px;
  padding: 5px;
}
.evidence__upload, .evidence__error {
  border-radius: 8px;
  width: 118px;
  word-break: break-word;
  padding: 4px;
  margin-top: 10px;
  line-height: 16px;
  @include font-blue3-normal(-4, 100);
  color: $gray-2;
  background: $orange-2;
  &_date, &_timer {
    display: flex;
    column-gap: 4px;
    align-items: center;
    @include font-semibold(-4, 100);
    color: $alert-1;
  }
}
.evidence__error {
  background: $background-red;
  &_timer {
    color: $red-1;
  }
}
.total__score {
  @include font-normal(-2, 100);
  color: $gray-2;
}
.product__limit_tooltip {
  @include font-blue3-normal(-2,100);
  padding: 8px;
  &_helptext {
    margin-bottom: 16px;
  }
  &_rules_list {
    padding-left: 16px;
  }
  li::marker, &_store_link {
    color: $blue-2;
    cursor: pointer;
  }
}
.disabled__copy_product {
  pointer-events: none;
  color: $gray-9;
  padding: unset;
}
.product__status {
  display: flex;
  @include font-semibold(-2, 100);
  padding-top: 4px;
  margin-top: 4px;
  color: $breadcrumb-color;
  .score__icon {
    margin-left: -2px;
    margin-top: -1px;
  }
}
.red {
  color:  $red-1;
}
.green {
  color: $light-green-6;
}
.blue {
  color: $blue-2;
}
.orange {
  color: $alert-1;
}
progress {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  width: 74px;
  font-size: 6px;
  border-radius: 3px;
}
progress::-webkit-progress-bar {
  background-color: $light-border-grey;
  border-radius: 3px;
}
progress::-moz-progress-bar {
  background-color: $light-border-grey;
  border-radius: 3px;
}
progress::-webkit-progress-value {
  border-radius: 3px;
}
progress.red {
  color:$red;
}
progress.red[value] {color:$red} /* IE10 */
progress.red::-webkit-progress-bar-value {background-color:$red}
progress.red::-webkit-progress-value {background-color:$red}
progress.red::-moz-progress-bar {background-color:$red;}

progress.green[value] {color:$light-green-2} /* IE10 */
progress.green::-webkit-progress-bar-value {background-color:$light-green-2}
progress.green::-webkit-progress-value {background-color:$light-green-2}
progress.green::-moz-progress-bar {background-color:$light-green-2}
progress.green {
  color:$cerulean-two;
}
progress.blue[value] {color:$cerulean-two} /* IE10 */
progress.blue::-webkit-progress-bar-value {background-color:$cerulean-two}
progress.blue::-webkit-progress-value {background-color:$cerulean-two}
progress.blue::-moz-progress-bar {background-color:$cerulean-two}
progress.orange {
  color:$turmeric-yellow;
}
progress.orange[value] {color:$turmeric-yellow} /* IE10 */
progress.orange::-webkit-progress-bar-value {background-color:$turmeric-yellow}
progress.orange::-webkit-progress-value {background-color:$turmeric-yellow}
progress.orange::-moz-progress-bar {background-color:$turmeric-yellow}
.onboarding {
  &__wrapper {
    display: flex;
    flex-direction: row;
    position: fixed;
    z-index: 100;
    height: auto;
    width: 550px;
    column-gap: 10px;
    .onboarding__img {
      width: auto;
      position: relative;
    }
  }
  &__mask {
    position: fixed;
    z-index: 99;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: $thumbnail-background;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
  &__tooltip {
    width: auto;
  }
}
</style>
