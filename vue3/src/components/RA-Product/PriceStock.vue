<template>
  <div id="price-stock" class="price__stock">
    <variant-dialog-box v-if="showVariantDialog" :previouslySelectedVariant="variantList" :defaultShippingConfig="defaultShippingConfig" :pageName="pageName"
      :previouslyAddedVariants="newlyAddedVariantsforWarehouseMerchantInEdit" :currentPageVariantItemMap="variantItemMap"
      :familyColorGroupMapPropData="familyColorGroupMap"
      @update-family-color-group-map="updateFamilyColorGroup"
      @close="closeVariantDialog"
      @load-distribution-section="loadDistributionSection"
      @newly-added-variants-warehouse-merchant-edit="newlyAddedVariantsInEditForWarehouseMerchant"/>
    <dls-dialog-box v-if="isDLSDialogBoxOpen" :dialogData="dlsDialogData" />
    <calculator v-if="isCalculatorPopupOpen && priceMarginData"
      :getPriceMarginDetail = "priceMarginData"
      @get-profit-margin="getProfitCalculatorMargin"
      @copyToAll="pastePriceToAllVariants"
      @close="closeCalculator()"/>
    <div class="price__stock_info">
      <div class="price__stock_info_heading">
        <BliIconSiMoney fill="rgba(121, 127, 133, 1)"/>
        <div class="price__stock_info_heading_text">
          {{$t('ra_product.price-stock')}}
        </div>
      </div>
      <BliBanner v-if="showSizeAttributeError" status="error" full-width>
        {{$t('ra_product.size_variant_error')}}
      </BliBanner>
      <BliBanner v-if="getSizeTypeNotSelectedError" status="error" full-width>
        {{$t('ra_product.variant_errors.no_size_type_selected')}}
      </BliBanner>
      <div v-if="pageName!=='view'">
        <div v-if="isMandatoryAttribute && !variantListData.length" class="mandatory__ticker">
          <!-- show this ticker if variant is mandatory to add for selected category -->
          <BliBanner status="error" size="small" full-width>
            <div class="ticker__content">{{$t('ra_product.variant_errors.no_variant_error')}}</div>
          </BliBanner>
        </div>
        <div v-if="pageName === 'edit'" class="helper__banner">
          <BliBanner v-if="isNewPickupPointsAdded && !isPickupPointRemoved" status="success" full-width>
            {{$t('ra_product.new_pickup_point_added')}}
          </BliBanner>
          <BliBanner v-if="isPickupPointRemoved && !isNewPickupPointsAdded" status="alert" full-width>
            {{$t('ra_product.pickup_point_deleted')}}
          </BliBanner>
          <BliBanner v-if="isNewPickupPointsAdded && isPickupPointRemoved" status="success" full-width>
            {{$t('ra_product.new_pickup_point_added_and_deleted')}}
          </BliBanner>
        </div>
        <div class="variant__info_section">
          <!-- variant details section   -->
          <div v-if="pageName==='flow1'" class="variant__info">
            <div>{{$t('ra_product.complete_variant_info')}}</div>
            <div class="variant__info_description_text">
              {{$t('ra_product.complete_variant_helper_text')}}
            </div>
          </div>
          <div v-if="pageName==='edit' || pageName === 'copyProduct' || pageName === 'flow2'" class="selected__variant">
            <div class="selected__variant_heading">{{$t('product-detail.selected_variant')}}</div>
            <div class="variant__details">
              <div>{{$t('product-detail.variants')}}: {{validator.length}}</div>
              <div v-for="(attributeValues, attributeName) in getSelectedAttrValues" :key="attributeName" class="attribute__name">
                <div v-if="attributeValues.values.length">{{(getLanguageKey==='en' && getProductItemAttributes.find(obj => obj.name === attributeName) &&
                  getProductItemAttributes.find(obj => obj.name === attributeValues.name).nameEnglish) || attributeValues.name}}  ({{attributeValues.values.length}}):</div>
                <div>{{String(attributeValues.values)}}</div>
              </div>
            </div>
          </div>
          <div v-if="!isNeedCorrection && checkVariantCreationAttribute && (pageName !== 'edit' || (getFeatureSwitchData.editVariantSwitch && isPresentInEditVariantMerchantList))"
            class="variant__action">
            <!-- distributionInfoResponse?.productName will only be there for pure or partial Distribution Products -->
            <BliButton size="small" :disabled="pageName==='edit' && isDistributionPPSelected()" @click="openVariantDialog">
              <template #item-leading>
                <BliIconSiPlus /> {{pageName==='edit' ? $t('ra_product.edit_variant') : $t('ra_product.add_variant')}}
              </template>
            </BliButton>
          </div>
        </div>
      </div>
      <div v-else class="selected__variant">
        <div class="selected__variant_heading">{{$t('product-detail.selected_variant')}}</div>
        <div class="variant__details">
          <div>{{$t('product-detail.variants')}}: {{variantsCount}}</div>
          <div v-for="(attribute, attributeCode) in attributesData" :key="attributeCode" class="attribute__name">
            <div>{{getLanguageKey==='en' && attribute.attributeNameEN ? attribute.attributeNameEN : attribute.attributeName}}  ({{attribute.values.length}}):</div>
            <div>{{String(attribute.values)}}</div>
          </div>
        </div>
      </div>
      <div v-if="isBundleProduct">
        <bundle-recipe v-if="pageName!=='view'" id="bundle-recipe-section" :key="updatePriceStockSection"
          :bundleDetailsSectionCountKey="bundleDetailsSectionCountKey"
          :pageName="pageName"
          :isVariantUpdatedInEdit="isVariantUpdatedInEdit"
          :isNeedCorrection="isNeedCorrection"
          :selectedBundleRadio="selectedBundleRadio"
          :selectedExistingProductData="selectedExistingProductData"/>
        <bundle-recipe-view v-else :isNeedCorrection="isNeedCorrection"/>
      </div>
      <div>
        <div v-if="pageName==='edit' && isPPAccessFeatureAndMultiPickupEnabled() && isAccessToasterVisible" class="pp__access_msg">
          <BliOnboardingTooltip :isActive="ppAccessOnboardingFlag" class="dls__container" position="bottom-center" with-mask>
            <template #onboarding-tooltip-highlight>
              <BliBanner status="info" full-width>
                {{ $t('product-listing.mpp_ticker.onboarding_text_ticker_text_pdp') }}
              </BliBanner>
            </template>
            <template #onboarding-tooltip-title>
              {{ $t('product-listing.mpp_ticker.onboarding_title_pdp') }}
            </template>
            <template #onboarding-tooltip-desc>
              {{ $t('product-listing.mpp_ticker.onboarding_text_ticker_text_pdp') }}
            </template>
            <template #onboarding-tooltip-action>
              <BliButton size="small" @click="closeOnboardingPpAccess">
                {{ $t('assistance.gotIt') }}
              </BliButton>
            </template>
          </BliOnboardingTooltip>
        </div>
        <div class="tabs__search">
          <!-- tabs section tabs -->
          <div class="tabs__section">
            <BliTabs v-model="selectedTab" ref="tabsRef">
              <template v-for="(item, idx) in tabList">
                <BliTooltip v-if="idx === 2 && isScheduleTabDisable" position="bottom-center" :floatParentContainer="tabs">
                  <template #label>
                    <BliTab :key="$t(item.name)" :title="$t(item.name)" :value="idx+1" :disabled="idx === 2 && isScheduleTabDisable">
                    </BliTab>
                  </template>
                  <template #content>
                    {{$t('schedule.schedule_tab_disable_tooltip')}}
                  </template>
                </BliTooltip>
                <BliTab v-else :key="$t(item.name)" :title="$t(item.name)" :value="idx+1" @click="tabClick">
                </BliTab>
              </template>
            </BliTabs>
          </div>
          <div class="search__input">
            <div class="search__container">
              <BliSearchBar prominence="secondary" size="small" @clear="clearSearchText()">
                <BliTextField v-model="searchText" :placeholder="$t('ra_product.search_name_attribute')" @keyup="filterVariants()"/>
              </BliSearchBar>
            </div>
          </div>
        </div>
        <div class="price__stock_info_tab_section">
          <div v-if="selectedTab === 1">
            <BliBanner v-if="showPreOrderColumn && pageName==='edit'" status="info" full-width class="price__stock_info_tab_section_preorder_banner">
              <span class="price__stock_info_tab_section_preorder_banner_text">
                {{ $t('product-detail.preorder_banner_basic_info') }}
              </span>
            </BliBanner>
            <price-stock-basic-info
              v-if="pageName!=='view' || isArchived"
              :isArchived="isArchived"
              :key="updatePriceStockSection"
              :variantList="variantListData"
              :searchText="searchText"
              :freeSampleValue="freeSampleValue"
              :pageName="pageName"
              :defaultShippingConfig="defaultShippingConfig"
              :isNeedCorrection="isNeedCorrection"
              :vendorNeedCorrectionMap="vendorNeedCorrectionMap"
              :startVariantIndex="startVariantIndex"
              :previousPageRemainingPP="previousPageRemainingPP"
              :variantListItems="variantItemMap"
              :previousSelectedPickupPoint="previousSelectedPickupPoint"
              :pickupPointDetailsByPPCodes="pickupPointDetailsByPPCodes"
              :fbbPickupPointDetailsByPPCodes="fbbPickupPointDetailsByPPCodes"
              :isB2cActivated="isB2cActivated"
              @valid-pickup-points="validPickupPoints"
              @copy-price="copyPrice($event, 'basic-info')"
              @open-upload-image-popup="openUploadImagePopup"/>
            <price-stock-basic-info-view
              v-if="pageName==='view' && !isArchived && getL5Variants && getL5Variants.content && getL5Variants.content.length"
              :variantListItems="variantItemMap"/>
          </div>
          <div v-if="selectedTab === 2">
            <price-stock-discount-and-wholesale
              v-if="pageName!=='view' || isArchived"
              :key="updatePriceStockSection"
              :variantList="variantListData"
              :searchText="searchText"
              :freeSampleValue="freeSampleValue"
              :wholesaleUpdate="wholesaleUpdate"
              :pageName="pageName"
              :startVariantIndex="startVariantIndex"
              :previousPageRemainingPP="previousPageRemainingPP"
              @copy-price="copyPrice($event, 'discount-wholesale')"/>
            <price-stock-discount-view v-if="selectedTab === 2 && pageName==='view' && !isArchived" :variantListItems="variantItemMap"/>
          </div>
          <div v-if="selectedTab === 3 && isScheduleTabEnabled">
            <price-stock-schedule-info v-if="pageName==='edit'"
              :isArchived="isArchived"
              :key="updatePriceStockSection"
              :variantList="variantListData"
              :searchText="searchText"
              :pageName="pageName"
              :startVariantIndex="startVariantIndex"
              :previousPageRemainingPP="previousPageRemainingPP"
              @copy-price="copyPrice($event, 'schedule-info')"/>
            <price-stock-scheduler-view v-if="pageName=='view' && !isArchived" :variantListItems="variantItemMap"/>
          </div>
          <div v-if="isOnlyB2bSeller && (selectedTab === 4 && isScheduleTabEnabled || selectedTab === 3 && !isScheduleTabEnabled)">
            <PriceStockB2bInfo
              v-if="pageName!=='view' || isArchived"
              :isArchived="isArchived"
              :key="updatePriceStockSection"
              :variantList="variantListData"
              :searchText="searchText"
              :pageName="pageName"
              :startVariantIndex="startVariantIndex"
              :previousPageRemainingPP="previousPageRemainingPP"
              :isB2bActivated="isB2bActivated"
              @copy-price="copyPrice($event, 'b2b-info')"/>
            <price-stock-b2b-info-view v-else :variantListItems="variantItemMap"/>
          </div>
          <div v-if="(isOnlyB2bSeller && ((selectedTab === 5 && isScheduleTabEnabled) || (selectedTab === 4 && !isScheduleTabEnabled))) ||
            (!isOnlyB2bSeller && ((selectedTab === 4 && isScheduleTabEnabled) || (selectedTab === 3 && !isScheduleTabEnabled)))">
            <price-stock-other-info
              v-if="pageName!=='view' || isArchived"
              :isArchived="isArchived"
              :key="updatePriceStockSection"
              :variantList="variantListData"
              :searchText="searchText"
              :pageName="pageName"
              :startVariantIndex="startVariantIndex"
              :previousPageRemainingPP="previousPageRemainingPP"
              @copy-price="copyPrice($event, 'other-info')"/>
            <price-stock-other-info-view v-if="selectedTab >= 3 && pageName==='view' && !isArchived" :variantListItems="variantItemMap"/>
          </div>
        </div>
      </div>
      <div class="price__stock_info_footer">
        <!-- profit estimation button goes here -->
        <div v-if="!getFeatureSwitchData.hideCalculator && variantListData.length && !getCategoryData.b2bExclusive">
          <BliButton v-if="pageName!=='view' || isArchived" prominence="secondary" size="small" @click="showCalculator()">
            <template #item-leading>
              <BliIconSiCalculator />
            </template>
            {{$t('calculator-pricing.profit-estimation')}}
          </BliButton>
        </div>
        <!-- pagination goes here -->
        <div>
          <BliTooltip position="bottom-center">
            <template #label>
              <div :class="{'disable__pagination': isNewVariantAddedOrDeleted}">
                <BliPagination v-if="(pageName==='view' || pageName==='edit') && getL5Variants.metadata.totalItems > getL5Variants.metadata.size"
                  size="small"
                  :current="currentPage"
                  :total="Math.ceil(getL5Variants.metadata.totalItems/getL5Variants.metadata.size)"
                  @update:current="gotoPage"/>
                <BliPagination v-else-if="!(pageName==='view' || pageName==='edit') && (variantList.length * selectedPickupPoints.length) > pageSize"
                  size="small"
                  :current="currentPage"
                  :total="Math.ceil((variantList.length * selectedPickupPoints.length)/pageSize)"
                  @update:current="gotoPage"/>
              </div>
            </template>
            <template v-if="isNewVariantAddedOrDeleted" #content>
              {{$t('ra_product.save_changes_tooltip')}}
            </template>
          </BliTooltip>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import shared from './js/price-stock'
export default Object.assign({}, shared)
</script>

<style lang="scss">
  .price__stock {
    display: flex;
    column-gap: 18px;
    &_info {
      background: $white;
      border: 1px solid $light-border-grey;
      border-radius: 16px;
      width: $pdp-new-width;
      padding: 24px;
      display: flex;
      flex-direction: column;
      row-gap: 16px;
      &_heading {
        display: flex;
        align-items: center;
        column-gap: 8px;
        &_text {
          @include font-semibold(2, 100);
          color: $black-modal;
        }
      }
      .mandatory__ticker:has(div), .helper__banner:has(div) {
        margin: 16px 0;
      }
      .selected__variant {
        width: 100%;
        &_heading {
          margin-bottom: 8px;
          @include font-semibold(0, 100);
          color: $black-modal;
        }
        .variant__details {
          word-break: break-all;
          @include font-blue3-normal(-2, 100);
          color: $gray-8;
          .attribute__name {
            display: flex;
            flex-direction: row;
            column-gap: 10px;
            :nth-child(1) {
              width: 16%;
            }
            :nth-child(2) {
              width: 85%;
              word-break: break-word;
            }
          }
        }
      }
      .variant__info_section {
        display: flex;
        justify-content: space-between;
        .variant__info {
          @include font-semibold(2, 100);
          line-height: 20px;
          color: $black-modal;
          width: 459px;
          &_description_text {
            @include font-blue3-normal(-2, 100);
            margin-top: 8px;
            line-height: 18px;
            color: $gray-8;
          }
        }
        .variant__action {
          width: 324px;
          display: flex;
          justify-content: flex-end;
          button {
            width: 186px;
          }
        }
      }
      &_tab_section {
        margin-top: 16px;
        .blu-tab.secondary {
          padding: 0;
        }
        &_preorder_banner {
          margin-bottom: 16px;
          &_text {
            @include font-normal(-2, 100);
            color: $gray-modal;
          }
        }
      }
      &_footer {
        display: flex;
        justify-content: space-between;
        img {
          padding-right: 10px;
        }
        .disable__pagination {
          cursor: not-allowed;
          pointer-events: none;
          opacity: 0.5;
        }
      }
    }
    &_ticker {
      width: 288px;
      .ticker__title {
        @include font-semibold(-2, 100);
      }
      .ticker__content {
        margin-left: 24px;
        list-style: disc;
        li {
          list-style: disc;
        }
      }
    }
    .tabs__search {
      display: flex;
      width: 100%;
      .tabs__section, .blu-tabs.b-primary {
        width: 760px;
      }
      .search__input {
        width: 186px;
        position: relative;
        border-bottom: 1px solid #c8cbcd;
        .search__container {
          position: absolute;
          padding-left: 10px;
          right: 0;
          bottom: 5px;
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
    .asterisk {
      color: $red;
    }
    .fbb__logo {
      span, img {
        display: inline;
      }
      img {
        height: 17px;
        width: 45px;
        margin-bottom: -3px;
      }
    }
    .status__schedules:not(:empty) {
      max-width: 91px;
      padding: 2px;
      border-radius: 4px;
      @include font-blue3-normal(-4, 100);
      line-height: 16px;
      color: $gray-8;
      margin-top: 4px;
      background-color: $light-blue-3;
      word-break: break-word;
    }
    .pp__access_msg {
      margin-bottom: 12px;
    }
  }
</style>
