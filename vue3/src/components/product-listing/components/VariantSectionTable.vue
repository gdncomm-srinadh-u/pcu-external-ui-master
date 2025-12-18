
<template>
  <div id="variant-section-table-item" class="product__variant_section">
    <promo-popup v-if="isPromoPopupOpen"
      :itemData="selectedPromoVariantData"
      @closePromoPopup="togglePromoPopup"/>
    <div>
      <dls-dialog-box v-if="openScheduleConfirmationDialog"
        :dialogData="dialogData"/>
      <dls-dialog-box v-if="openDialog"
        :dialogData="dialogData"
        @closeDialogBox="closeWarehouseStockPopup"/>
      <table-dialog v-if="isOpenTableDialog"
        :tableDialogData="dialogData"/>
      <wholesale-price-change-pop-up v-if="openWholesaleDialog"
        :tableDialogData="dialogData" />
      <consignment-form-popup v-if="toggleConsignmentPopup"
        :itemSku="itemSku"
        @close-consignment-popup="showConsignmentPopup"/>
      <div class="variant__section_wpr" v-for="(variant, index) in variantRowData"
        :key="index">
        <div class="variant__section_table" :class="[variantClass, {'variant__section_table_edit': isEdit,'variant__section_table_disabled' : !isEdit && isL5Disabled(variant.pickupPointCode)}]">
          <div class="flex__column table__columns">
            <div class="flex__row variant__details">
              <img :src="getMainImage(variant)" class="variant__main_img" alt=""/>
              <div class="flex__column">
                <div class="flex__column item__details">
                  <div
                    class="item__code"
                    :class="{'item__code_show_link': !isEdit}"
                  >
                  <div>
                    {{variant.itemSku}}
                  </div>
                  <div v-if="!isEdit" class="link">
                    <BliTooltip position="bottom-center">
                      <template #label>
                        <BliIconSiLink class="item__code_icon" @click="copyToClipboard(variant.pdpUrl)"/>
                      </template>
                      <template #content>
                        {{ $t('product-listing.link_tooltip')}}
                      </template>
                    </BliTooltip>
                  </div>
                </div>
                  <div class="item__name" :class="{'item__name_width': (variant.ongoingPromo || variant.registeredPromo) && isEdit}">{{variant.itemName}}</div>
                </div>
                <div v-if="isRanchMarketEnabled" class="merchant__sku">
                  {{`${$t('ra_product.seller_sku')} : ${variant.merchantSku || '-'}`}}
                </div>
                <div class="itempromo__labels label__wpr" :class="{'itempromo__labels_margin': (variant.ongoingPromo || variant.registeredPromo) && isEdit}">
                  <div v-if="(variant.ongoingPromo || variant.registeredPromo)" class="promos" @click="togglePromoPopup(variant)">
                    <BliTooltip v-if="variant.priceNeedRevision" position="bottom-right">
                      <template #label>
                        <BliIconSiAlert fill="rgba(188, 110, 6, 1)" width="18" height="18"/>
                      </template>
                      <template #content>{{ $t('ra_product.revise_the_price_tooltip') }}</template>
                    </BliTooltip>
                    <div class="promos__text">
                      <BliIconSiDiscount width="12" height="12"/>
                        {{$t(getPromoName(variant))}}
                    </div>
                  </div>
                </div>
                <span v-if="variant.wholesalePriceActivated">
                  <BliBadge color="green" prominence="secondary">
                    {{$t('product-detail.wholesale-price')}}
                  </BliBadge>
                </span>
              </div>
            </div>
          </div>
          <div class="pickup__point_name table__columns" :class="{'promo__pp_name': (variant.ongoingPromo || variant.registeredPromo) && isEdit}">
            {{!getFeatureSwitchData.mppForWhEnabled ? (isFbbSeller && variant.fbbActivated ? $t('ra_product.fbb_heading') : variant.pickupPointName) : variant.pickupPointName}}
            <span v-if="variant.pickupPointCncActive"><img :src="$imgPath.newCncLogo" alt="cnc"/></span>
            <span v-if="isFbbSeller && variant.fbbActivated"><img :src="$imgPath.newFbbLogo" alt="fbb"/></span>
            <div v-if="isRanchMarketEnabled && variant.distribution" class="distribution__badge">
              <BliBadge color="blue" prominence="secondary">
                {{$t('ranch_market.distribution')}}
              </BliBadge>
            </div>
          </div>
          <div v-if="isEdit">
            <div class="price__column">
              <div>
                <BliTooltip position="bottom-right" label-full-width>
                  <template #label>
                    <div v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA', READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY' }">
                      <BliField prominence="secondary" :clearable="false"
                        :disabled="isPriceEditNotAllowed(variant) ||
                          isL5Disabled(variant.pickupPointCode) ||
                          checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA') ||
                          isDistributionL5(variant.distribution)"
                        :label="$t('product-listing.table_heading_columns.NORMAL_PRICE_RP')"
                        :error="variant.validator && !variant.validator.price?.isValid && isPriceEditAllowed(variant)"
                        :help-text-status="variant.validator && !variant.validator.price?.isValid && focusInput === `price${index}` ? 'error' : ''">
                        <template #item-leading>Rp</template>
                        <BliTextField
                          type="number"
                          :max-length="10"
                          v-model="variant.prices[0].price"
                          :id="`price${index}`"
                          @focus="focusInput=`price${index}`"
                          @blur="focusInput=''"
                          @keypress="checkAllowedKeys($event)"
                          v-keyup-handler="[updateNormalPriceData, index]"
                        />
                        <template #help-text v-if="variant.validator && !variant.validator.price?.isValid && focusInput === `price${index}`">
                          {{variant.validator.price.errorMessage}}
                        </template>
                      </BliField>
                    </div>
                  </template>
                  <template #content v-if="checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA')">
                    {{$t('accessibility.price_tooltip')}}
                  </template>
                </BliTooltip>
                <div v-if="isEdit && isPriceEditNotAllowed(variant)" class="price__not_editable"
                  :class="{'price__not_editable_width': variant.campaignCurrentPrice}">
                  <span v-if="variant.merchantPromoDiscount && !variant.merchantPromoDiscountActivated">
                    {{$t('product-detail.selling_price_not_editable_discount_text')}}
                  </span>
                  <span v-else-if="variant.merchantPromoDiscountActivated">
                    {{$t('product-detail.ongoing_promo_discount_text')}}
                  </span>
                  <span v-else-if="variant.itemCampaignMapped && !variant.itemCampaignActivated">{{$t('product-detail.selling_price_not_editable_text')}}</span>
                </div>
                <div v-if="isEdit && showPriceCalculationMsg(variant)" class="price__not_editable price__calculation"
                  :class="{'price__not_editable_width': variant.campaignCurrentPrice}">
                  {{$t('product-detail.more_info_about')}} <a target="_blank" aria-label="Price Simulation guide link"
                    :href="priceSimulationArticle" rel="noopener noreferrer">{{$t('product-detail.price_edit_conditions')}}</a>
                </div>
              </div>
              <BliTooltip position="bottom-right" label-full-width>
                <template #label>
                  <div
                    v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA', READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY' }">
                    <BliField prominence="secondary" :clearable="false"
                      :disabled="isPriceEditNotAllowed(variant) ||
                        isL5Disabled(variant.pickupPointCode) ||
                        checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA') ||
                        isDistributionL5(variant.distribution)"
                      :label="$t('product-listing.discount')"
                      :error="variant.validator && !variant.validator.price?.isValid && isPriceEditAllowed(variant)">
                      <template #item-trailing>%</template>
                      <BliTextField
                        type="number"
                        :max-length="10"
                        v-model="variant.prices[0].discountPercentage"
                        @keypress="checkAllowedKeys($event)"
                        v-keyup-handler="[updateDiscountData, index]"
                        />
                    </BliField>
                  </div>
                </template>
                <template #content v-if="checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA')">
                  {{$t('accessibility.discount_tooltip')}}
                </template>
              </BliTooltip>
              <BliTooltip position="bottom-right" label-full-width>
                <template #label>
                  <div
                    v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA', READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY' }">
                    <BliField v-if="isEdit" prominence="secondary" :clearable="false"
                      :disabled="isPriceEditNotAllowed(variant) ||
                        isL5Disabled(variant.pickupPointCode) ||
                        checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA') ||
                        isDistributionL5(variant.distribution)"
                      :label="$t('product-listing.table_heading_columns.SELLING_PRICE_RP')"
                      :error="variant.validator && !variant.validator.salePrice?.isValid && isPriceEditAllowed(variant)"
                      :help-text-status="variant.validator && !variant.validator.salePrice?.isValid && focusInput === `salePrice${index}` ? 'error' : ''">
                      <template #item-leading>Rp</template>
                      <BliTextField
                        type="number"
                        :max-length="10"
                        v-model="variant.prices[0].salePrice"
                        :id="`salePrice${index}`"
                        @focus="focusInput=`salePrice${index}`"
                        @blur="focusInput=''"
                        @keypress="checkAllowedKeys($event)"
                        v-keyup-handler="[updateSalePriceData, index]"/>
                      <template #help-text v-if="variant.validator && !variant.validator.salePrice?.isValid && focusInput === `salePrice${index}`">
                        <div>{{variant.validator.salePrice.errorMessage}}</div>
                      </template>
                    </BliField>
                    <div v-if="variant.campaignCurrentPrice"
                      class="blibli__price">
                      {{$t('campaign_promo.blibli-promo-price')}}
                      {{getFormattedPrice(Number(variant.campaignCurrentPrice))}}
                    </div>
                  </div>
                </template>
                <template #content v-if="checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA')">
                  {{$t('accessibility.price_tooltip')}}
                </template>
              </BliTooltip>
            </div>
            <div>
              <div v-if="variant.itemCampaignMapped">
                <div v-if="isPriceEditAllowed(variant)">
                  <BliBanner v-if="!variant.priceNeedRevision" full-width>
                    {{$t('product-listing.campaign_flashsale_info')}} {{getFormattedPrice(Number(variant.campaignMinPrice))}} -
                      {{getFormattedPrice(Number(variant.campaignMaxPrice))}}.
                    <a :href="priceLockUrl" aria-label="price lock tutorial" target="_blank" rel="noopener noreferrer"
                      >{{$t('product-listing.view_details')}}</a>
                  </BliBanner>
                  <BliBanner v-else status="alert" full-width>
                    {{$t('ra_product.revise_the_price_warning_ticker', {allowedMinPrice: getFormattedPrice(Number(variant.campaignMinPrice)),
                      allowedMaxPrice: getFormattedPrice(Number(variant.campaignMaxPrice))})}}
                    <a :href="campaignWarningTickerUrl" aria-label="price lock campaign warning" target="_blank" rel="noopener noreferrer"
                      >{{$t('ra_product.update_promo_price')}}</a>
                  </BliBanner>
                </div>
                <div v-else>
                  <BliBanner v-if="variant.itemCampaignActivated" full-width>
                    {{$t('product-listing.campaign_flashsale_live_info')}}
                    <a :href="priceLockUrl" aria-label="price lock tutorial" target="_blank" rel="noopener noreferrer"
                      >{{$t('product-listing.view_details')}}</a>
                  </BliBanner>
                </div>
              </div>
            </div>
          </div>
          <div v-if="!isEdit" class="table__columns">
            <div
              v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_CHANGE-DATA', READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRICE_VIEW-ONLY' }">
              <div>
                <div>{{convertCurrency(variant.prices[0].salePrice)}}</div>
                <div v-if="variant.prices[0].discountPercentage > 0" class="discount__percent">
                  Disc {{variant.prices[0].discountPercentage}} %
                </div>
              </div>
              <div v-if="variant.campaignCurrentPrice"
                class="blibli__price">
                {{$t('campaign_promo.blibli-promo-price')}}
                {{getFormattedPrice(Number(variant.campaignCurrentPrice))}}
              </div>
            </div>
          </div>
          <div v-if="isEdit" class="flex__column table__columns">
            <div>
              <BliTooltip position="bottom-right" label-full-width>
                <template #label>
                  <div
                    v-accessibility="{ WRITE_KEY:
                    'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA',
                    READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_VIEW-ONLY' }">
                    <BliField v-if="isEdit" prominence="secondary" 
                      :help-text-status="isMaxStockValueReached(variant) ? 'error': ''"
                      :clearable="false"
                      :error="isMaxStockValueReached(variant) || isPenaltySellerIncreasingStock(index)"
                      :disabled="isStockDisabled(variant) ||
                        isL5Disabled(variant.pickupPointCode) ||
                        checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK_CHANGE-DATA') ||
                        isDistributionL5(variant.distribution)"
                      :label="$t('product-listing.table_heading_columns.STOCK')">
                      <BliTextField v-if="variant.webSyncStock"
                        v-digits-only
                        type="number"
                        min="0"
                        v-model="variant.availableStockLevel1"
                        @keyup="updateVariantRowData(index)"
                      />
                      <BliTextField v-else
                        v-digits-only
                        type="number"
                        min="0"
                        v-model="variant.availableStockLevel2"
                        @keyup="updateVariantRowData(index)"
                      />
                      <template #help-text>
                        <div v-if="isMaxStockValueReached(variant)">
                          {{`${$t('add-new-product.max-stock')} ${getFeatureSwitchData.maxStockLimit}`}}
                        </div>
                        <div v-if="isPenaltySellerIncreasingStock(index)">
                          {{$t('seller_penalty.cannot_add_stock')}}
                          <span class="seller__penalty_reset_stock" @click="resetStockValue(index)">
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
            <span class="stock__message">
              <div v-if="showReservedStock(variant)"
                class="reserved__stock_edit"
                @click="showReservedStockInfo(variant.itemSku, isWarehouseMerchant && variant.fbbActivated, variant.pickupPointCode)">
                <BliBadge color="gray" prominence="secondary">
                  <template #item-leading>
                    <BliIconSiCircleInfo class="info__icon" fill="#797F85" height="12" width="12"/>
                  </template>
                  <span class="reserved__stock_data">
                    {{`${!getBusinessPartner.faasActivated && isWarehouseMerchant ? variant.reservedStockLevel1: variant.reservedStockLevel2}`}}
                    <span>{{$t('product-detail.reserved')}}</span>
                  </span>
                </BliBadge>
              </div>
              <div v-if="!getBusinessPartner.faasActivated && isWarehouseMerchant && ((isFbbSeller && variant.fbbActivated) || !isFbbSeller)">
                <div v-if="getIsSyncStockAndProductPermission" class="warehouse__stock"
                  :class="{'warehouse__stock_top': !showReservedStock(variant)}">
                  <div v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK-SYNCHRONIZATION_CHANGE-DATA',
                    READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-STOCK-SYNCHRONIZATION_VIEW-ONLY' }" class="item__flags">
                    <BliCheckbox size="small" v-model="variant.webSyncStock" class="item__flags_warehouse_stock" 
                      :disabled="isL5Disabled(variant.pickupPointCode) || isDistributionL5(variant.distribution)" @update:modelValue="updateVariantRowData(index)">
                      <label class="warehouse__stock_msg">{{variant.webSyncStock ? $t('product-listing.using_warehouse_stock') :
                        $t('product-listing.table_heading_columns.WAREHOUSE_STOCK')}}: {{variant.availableStockLevel1}}</label>
                    </BliCheckbox>
                  </div>
                </div>
                <div v-else class="warehouse__stock_view"
                  :class="{'warehouse__stock_top': !showReservedStock(variant)}">
                  {{variant.webSyncStock ? $t('product-listing.using_warehouse_stock') :
                  $t('product-listing.table_heading_columns.WAREHOUSE_STOCK')}}: {{variant.availableStockLevel1}}
                </div>
              </div>
            </span>
          </div>
          <div v-else class="table__columns">
            {{variant.webSyncStock && isWarehouseMerchant ? variant.availableStockLevel1 : variant.availableStockLevel2}}
            <div v-if="showReservedStock(variant)"
              class="reserved__stock"
              @click="showReservedStockInfo(variant.itemSku, isWarehouseMerchant && variant.fbbActivated, variant.pickupPointCode)">
              <BliBadge color="gray" prominence="secondary">
                <template #item-leading>
                  <BliIconSiCircleInfo class="info__icon" fill="#797F85" height="12" width="12"/>
                </template>
                <span class="reserved__stock_data">
                  {{`${isWarehouseMerchant && variant.webSyncStock ? variant.reservedStockLevel1 : variant.reservedStockLevel2}`}}
                  <span>{{$t('product-detail.reserved')}}</span>
                </span>
              </BliBadge>
            </div>
            <div v-if="!getBusinessPartner.faasActivated && isWarehouseMerchant && ((isFbbSeller && variant.fbbActivated) || !isFbbSeller)" class="warehouse__stock_view">
              {{variant.webSyncStock ? $t('product-listing.using_warehouse_stock'):
              $t('product-listing.table_heading_columns.WAREHOUSE_STOCK')}} : {{variant.availableStockLevel1}}
              <span v-if="isFbbSeller && variant.fbbActivated && variant.availableStockLevel1 === 0" @click="openWarehouseStockPopup" class="warning__icon">
                <BliIconSiAlert fill="#f7931e"/>
              </span>
            </div>
            <div v-if="variant.inProgressConsignmentCount && variant.fbbActivated"
              class="consignment__form_count" @click="showConsignmentPopup(index)">
              {{$t(variant.inProgressConsignmentCount === 1 ? 'ra_product.single_consignment_in_progress' :
                'ra_product.multi_consignment_in_progress', {consignmentCount: variant.inProgressConsignmentCount})}}
            </div>
          </div>
          <div class="table__columns">
            <div v-if="isEdit" class="m-l-16">
              <product-status
                dropDownType="DEFAULT"
                :key="loadProductStatus"
                :dropDownStatusName="dropDownStatusNameMap[`${variant.itemSku}_${variant.pickupPointCode}`]"
                :isAnyChannelBuyableOrTeaser="isAnyChannelBuyableOrTeaser(index, 'variantData')"
                :configData="getChannelInfo('variantRowData', index)"
                :currentProductStatusData="getChannelInfo('variantData', index)"
                :item="item"
                :pageName="'PLP'"
                :variantIndex="index"
                :disabled="isL5Disabled(variant.pickupPointCode) || isDistributionL5(variant.distribution)"
                :distributionPp="variant.distribution"
                :shippingConfig="!isPureB2bSeller && variant.pickupPointDeliveryActive"
                :isShowPureB2bSellerTooltip="isPureB2bSeller"
                :dimensionsMissing="variant.dimensionsMissing"
                :cncDisabled="!variant.pickupPointCncActive || (item.promoLabels && item.promoLabels.includes('FREESAMPLE') || isPureB2bSeller) || variant.productType === 3"
                :cncVisible="checkMultiPickupEnabled() && getBusinessPartner.company.cncActivated"
                containerId="variant-section-table-item"
                width="120px"
                @updateStatusChange="updateVariantRowData(index)"
                @syncStatusToggles="syncStatusToggles"
                @setDropdownStatusName="setDropdownStatusName"/>
            </div>
            <div v-else-if="!getFeatureSwitchData.enableSchedulesAtL5 || !/until|hingga/.test(getScheduleInfo(variant.viewConfigs))" class="product__status">
              <ProductStatusLabel :viewConfigs="variant.viewConfigs" :cncVisible="checkMultiPickupEnabled() && getBusinessPartner.company.cncActivated" />
            </div>
            <div v-if="getFeatureSwitchData.enableSchedulesAtL5" class="status__schedules">
              {{getScheduleInfo(variant.viewConfigs)}}
            </div>
            <multi-status-toggle 
              v-if="isEdit && (getBusinessPartner.company.cncActivated || (!isAmphiUser && !isAnyChannelBuyableOrTeaser(index, 'variantData')))"
              :configData="getConfigData(index, 'variantRowData')"
              :currentProductStatusData="getConfigData(index, 'variantData')"
              :item="item"
              :pageName="'PLP'"
              :shippingConfig="!isPureB2bSeller && variant.pickupPointDeliveryActive"
              :variantIndex="index"
              :isShowPureB2bSellerTooltip="isPureB2bSeller"
              :productType="variant.productType"
              :dimensionsMissing="variant.dimensionsMissing"
              :disabled="isL5Disabled(variant.pickupPointCode) || isDistributionL5(variant.distribution)"
              :distributionPp="variant.distribution"
              :cncDisabled="!variant.pickupPointCncActive || (item.promoLabels && item.promoLabels.includes('FREESAMPLE') || isPureB2bSeller || isL5Disabled(variant.pickupPointCode)) || variant.productType === 3"
              :cncVisible="checkMultiPickupEnabled() && getBusinessPartner.company.cncActivated"
              @updateStatusChange="updateVariantRowData(index)"
              @syncStatusToggles="syncStatusToggles"
              @setDropdownStatusName="setDropdownStatusName"
            />
          </div>
          <div v-if="isB2bSeller" class="b2b__info table__columns">
            <div v-if="isEdit" class="b2b__info_edit">
              <div class="b2b__info_edit_price">
                <BliField prominence="secondary" :clearable="false"
                  :label="$t('b2b.base_price')"
                  :error="variant.validator && !variant.validator.b2bBasePrice?.isValid"
                  :help-text-status="variant.validator && !variant.validator.b2bBasePrice?.isValid && focusInput === `basePrice${index}` ? 'error' : ''"
                  :disabled="isL5Disabled(variant.pickupPointCode) || isDistributionL5(variant.distribution)">
                  <template #item-leading>Rp</template>
                  <BliTextField
                    v-model="variant.b2bFields.basePrice"
                    type="number"
                    :max-length="10"
                    :id="`basePrice${index}`"
                    @keypress="checkAllowedKeys($event)"
                    @update:modelValue="resetB2bBasePrice(index); validatePrice(index); updateVariantRowData(index)"
                    @focus="focusInput=`basePrice${index}`"
                    @blur="focusInput=''"/>
                  <template #help-text v-if="variant.validator && !variant.validator.b2bBasePrice?.isValid && focusInput === `basePrice${index}`">
                    {{variant.validator.b2bBasePrice.errorMessage}}
                  </template>
                </BliField>
              </div>
              <div class="b2b__info_edit_status">
                <product-status
                  dropDownType="B2B"
                  :configData="getChannelInfo('variantRowData', index, 'B2B')"
                  :currentProductStatusData="getChannelInfo('variantData', index, 'B2B')"
                  :width="'140px'"
                  :item="{}"
                  :pageName="'PLP'"
                  :dimensionsMissing="variant.dimensionsMissing"
                  :disabled="isDistributionL5(variant.distribution)"
                  :distributionPp="variant.distribution"
                  @updateStatusChange="updateVariantRowData(index)"
                  @getUpdatedProductStatus="getUpdatedProductStatus($event, index, 'B2B')"/>
                <div v-if="(isMode('STORE') && !isMultiMode) &&
                  (getStatusImage(index, 'variantData', 'B2B') === 'offline' ||
                  getStatusImage(index, 'variantData', 'B2B') === 'online')"
                  class="b2b__info_edit_status_text">
                  {{$t('add-existing-product.product-data.buyable')}}
                </div>
              </div>
              <div class="b2b__info_edit_managed">
                <BliCheckbox size="small" v-model="variant.b2bFields.managed"
                  :disabled="isL5Disabled(variant.pickupPointCode) || isDistributionL5(variant.distribution)" @update:modelValue="updateVariantRowData(index)"/>
                <div class="b2b__info_edit_managed_text">{{$t('b2b.managed')}}</div>
              </div>
            </div>
            <div v-if="!isEdit">
              <div class="b2b__info_flags">
                <div class="b2b__info_flags_managed">
                  <BliBadge v-if="variant.b2bFields.managed" color="green">
                    {{$t('b2b.managed')}}
                  </BliBadge>
                  <BliBadge v-else color="gray" prominence="secondary">
                    {{$t('b2b.unmanaged')}}
                  </BliBadge>
                </div>
                <div class="b2b__info_flags_status">
                  <div>
                    <BliBadge v-if="getStatusImage(index, 'variantData', 'B2B') === 'success'" color="green">
                      {{$t(getSkuStatus(index, 'variantData', 'B2B'))}}
                    </BliBadge>
                    <BliBadge v-else-if="getStatusImage(index, 'variantData', 'B2B') === 'offline'" color="gray" prominence="secondary">
                      {{$t(getSkuStatus(index, 'variantData', 'B2B'))}}
                    </BliBadge>
                    <BliBadge v-else color="gray">
                      {{$t(getSkuStatus(index, 'variantData', 'B2B'))}}
                    </BliBadge>
                  </div>
                </div>
              </div>
              <div class="b2b__info_price">
                <div class="b2b__info_price_heading">{{$t('b2b.base_price')}}:</div>
                <div>Rp {{convertCurrency(variant.b2bFields.basePrice)}}</div>
              </div>
            </div>
          </div>
          <div class="m-r-1 table__columns">
            <div class="flex__column" v-if="isEdit">
              <div v-if="variant.wholesalePriceActivated !== null">
                <div>
                  <BliTooltip position="bottom-left">
                    <template #label>
                      <div v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA',
                        READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_VIEW-ONLY' }" class="item__flags"
                        :class="{'wholesale__disabled': (wholesalePromoStatus[`${variant.itemSku}${checkMultiPickupEnabled() ? `_${variant.pickupPointCode}` : ''}`])
                          || (getFeatureSwitchData.freeSampleWorkflowSwitch && item.freeSample)}">
                        <BliCheckbox size="small" v-model="variant.wholesalePriceActivated"
                          :disabled="isL5Disabled(variant.pickupPointCode) ||
                            checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA') ||
                            isDistributionL5(variant.distribution)"
                          @update:modelValue="updateVariantRowData(index)">
                          {{$t('product-listing.COLUMN_INFORMATION_TYPES.WHOLESALE_PRICE')}}
                        </BliCheckbox>
                      </div>
                    </template>
                    <template v-if="checkAccessiblityBasedOnPageName('STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-WHOLESALE-CONFIG_CHANGE-DATA')" #content>
                      {{$t('accessibility.wholesale_switch_tooltip')}}
                    </template>
                  </BliTooltip>
                  <div v-if="(wholesalePromoStatus[`${variant.itemSku}${checkMultiPickupEnabled() ? `_${variant.pickupPointCode}` : ''}`]) ||
                    (getFeatureSwitchData.freeSampleWorkflowSwitch && item.freeSample)" class="wholesale__warning">
                    <BliTooltip position="left-middle">
                      <template #label><BliIconSiAlert fill="#F7931E"/></template>
                      <template #content>
                        {{wholesalePromoStatus[`${variant.itemSku}${checkMultiPickupEnabled() ? `_${variant.pickupPointCode}` : ''}`]
                        ?$t('product-listing.wholesale-warning-tooltip'):$t('product-listing.wholesale-warning-freesample-tooltip')}}
                      </template>
                    </BliTooltip>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="variant__btn" v-if="isEdit">
      <BliButton width="130" size="small" @click="updateVariantDetails()">{{$t('product-listing.TABLE_ACTIONS.SAVE')}}</BliButton>
      <BliButton width="130" size="small" prominence="secondary" @click="cancelVariantEdit()">{{$t('product-listing.TABLE_ACTIONS.CANCEL')}}</BliButton>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/variant-section-table.js"></script>

<style type="text/css" lang="scss">
  @import '@/assets/css/sass/components/_promoLabels.scss';
  .product__variant_section {
    max-height: 500px;
    overflow-y: scroll;
    overflow-x: hidden;
    .variant__section_wpr {
      &:last-child > .variant__section_table {
        border-bottom-left-radius: 8px;
        border-bottom-right-radius: 8px;
      }
      .variant__section_table {
        display: grid;
        min-height: 48px;
        width: 1128px;
        margin: 0 36px;
        background-color: $light-silver-background;
        @include font-normal(-2, 100);
        border-bottom: 1px solid $light-border-grey;;
        .m-r-1 {
          margin-right: 40px;
        }
        .table__columns {
          padding: 12px;
          line-height: 16px;
          .seller__penalty_reset_stock {
            color: $cerulean;
            cursor: pointer;
          }
        }
        .cnc__active_value {
          margin-top: 3px;
          padding-top: 4px;
        }
        .flex__column {
          display: flex;
          flex-direction: column;
          position: relative;
        }
        .flex__row {
          display: flex;
          flex-direction: row;
        }
        .variant__main_img {
          border: 1px solid $light-border-grey;
          border-radius: 4px;
          margin-left: 5px;
          padding: 3px;
          height: 42px;
          width: 42px;
          background: $white;
          cursor: pointer;
        }
        .pickup__point_name {
          word-break: break-word;
          @include font-normal(-2, 100);
          color: $sticky-tab-color;
          line-height: 18px;
          img {
            max-width: 51px;
            height: 18px;
          }
          .distribution__badge {
            padding-top: 2px;
          }
        }
        .promo__pp_name {
          padding-left: 20px;
          padding-right: unset;
        }
        .price__column {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 12px;
        }
        .variant__details {
          align-items: flex-start;
          column-gap: 12px;
          .item__details {
            .item__code {
              @include font-normal (-2, 100);
              color: $black-11;
              display: flex;
              gap: 5px;
              width: fit-content;
              .link {
                display: none;
                @include font-semibold (-2, 100);
                color: $cerulean-two;
              }
              &:hover {
                .link {
                  display: inline;
                }
              }
              &_show_link {
                height: 15px;
                &:hover {
                  @include font-semibold (-2, 100);
                  color: $cerulean-two;
                }
              }
              &_icon {
                height: 16px;
                width: 16px;
                cursor: pointer;
              }
            }
            .item__name {
              margin-top: 2px;
              @include font-semibold(-2, 100);
              color: $breadcrumb-color;
              word-break: break-word;
              line-height: 18px;
            }
            .item__name_width {
              max-width: 160px;
            }
          }
        }
        .input__box_tag {
          @include font-normal(-4, 100);
          width: max-content;
          top: -11px;
          position: absolute;
          color: $cerulean;
          background: $white;
          margin: 0 4px;
          &_error {
            color: $red;
          }
        }
        .discount__percent {
          margin-top: 8px;
          background: $toaster-error-background;
          border-radius: 8px;
          @include font-semibold(-4, 100);
          width: fit-content;
          padding: 2px 8px;
          color: $red;
        }
        .reserved__stock {
          display: flex;
          column-gap: 3px;
          &_edit {
            padding: 14px 0 0 10px;
          }
          &_data {
            display: flex;
            column-gap: 2px;
          }
          .info__icon {
            cursor: pointer;
          }
        }
        .warehouse__stock {
          padding-left: 10px;
          margin-top: 5px;
          @include font-semibold(-4, 100);
          color: $breadcrumb-color;
          display: flex;
          &_top {
            margin-top: 15px;
          }
          &_msg {
            width: fit-content;
            word-break: break-word;
          }
          &_view {
            width: 120px;
          }
        }
        .consignment__form_count {
          @include font-semibold(-4, 100);
          color: $cerulean;
          cursor: pointer;
        }
        .price__not_editable {
          width: 232px;
          @include font-normal(-4, 100);
          color: $breadcrumb-color;
          margin-top: 8px;
          line-height: 16px;
          &_width {
            width: 275px;
          }
        }
        .price__calculation {
          margin-top: 4px;
          position: relative;
          a {
            color: $cerulean-two;
            cursor: pointer;
          }
        }
        .label__wpr {
          display: flex;
          align-items: center;
        }
        .itempromo__labels {
          margin-top: 5px;
        }
        .itempromo__labels_margin {
          margin: 5px 0 0 -22px;
        }
        .b2b__info {
          position: relative;
          &_flags {
            @include font-semibold(-2, 100);
            &_managed {
              margin-right: 8px;
            }
            &_status {
              margin-top: 8px;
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
            &_status {
              &_text {
                @include font-semibold(-4, 100);
                color: $breadcrumb-color;
              }
            }
          }
        }
      }
      .variant__section_table_edit {
        min-height: 110px;
      }
      .variant__section_table_disabled {
        opacity: 0.4;
      }
    }
    .product__status {
      display: flex;
      img {
        width: 14px;
        height: 14px;
        padding-right: 6px;
      }
      &_offline {
        margin-left: 5px;
        color: $gray-faded;
      }
      &_online {
        margin-left: 5px;
        color: $light-green-2;
      }
    }
    .variant__btn {
      display: flex;
      flex-direction: row-reverse;
      column-gap: 8px;
      background: $light-blue-background-4;
      padding: 12px;
    }
    .item__flags {
      display: inline-flex;
      cursor: pointer;
      margin-left: -14px;
      &_value {
        margin: 4px 0 0 4px;
      }
    }
    .wholesale__disabled {
      opacity: 0.4;
      pointer-events: none;
    }
    .wholesale__warning {
      margin-bottom: 6px;
      cursor: pointer;
      .newtooltip__wpr_text {
        width: 214px;
        transform: translate(-87%, 1%);
      }
    }
    .variant-section-view-amphi-user {
      grid-template-columns: 48% 10.5% 11.5% 14.5% auto;
    }
    .variant-section-view-pure-external {
      grid-template-columns: 48% 8% 12.5% 14.5% auto;
    }
    .variant-section-view-amphi-user-b2b {
      grid-template-columns: 37.5% 9.5% 11.4% 11% 10% 11% auto;
    }
    .variant-section-view-pure-external-b2b {
      grid-template-columns: 43.5% 8.5% 9.5% 10% 10% 10% auto;
    }
    .variant-section-edit-pure-external {
      grid-template-columns: 23% 12.2% 20.5% 13% 14% 12% auto;
    }
    .variant-section-edit-amphi-user {
      grid-template-columns: 25% 10% 22.5% 12% 13.5% 10% auto;
    }
    .variant-section-edit-amphi-user-b2b {
      grid-template-columns: 19% 8% 19% 12% 13.8% 20% auto;
    }
    .variant-section-edit-pure-external-b2b {
      grid-template-columns: 23.2% 10% 18% 10% 13.5% 17.5% auto;
    }
  }
  .promos {
    display: flex;
    align-items: center;
    width: 236px;
    cursor: pointer;
    @include font-semibold(-4,100);
    margin: 4px 0 8px 0;
    &__text {
      display: flex;
      align-items: center;
      column-gap: 2px;
      color: $blue-2;
      background: $white;
      padding: 0px 4px;
      border-radius: 4px;
    }
  }
  .merchant__sku {
    display: flex;
    @include font-blue3-normal(-4,100);
    color: $gray-2;
    line-height: 16px;
  }
</style>
