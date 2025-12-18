<template>
  <div id="multi-pickup-popup" class="multi__pickup_popup">
    <dls-dialog-box v-if="isDialogBoxOpen" :dialogData="dialogData"/>
    <BliModal id="multi-pickup-popup" :active="visibleModal" ref="modalContainer" width="large">
      <BliModalHeader @close="closePopup()">
        <template #title>
          <div>{{$t('ra_product.pickup_point_heading')}}</div>
          <div class="subheading">
            <span v-if="isCncMerchant">
              {{$t('ra_product.mpp_pickup_info')}}
            </span>
            <span v-else>
              {{$t('ra_product.set_pickup_info')}}
              <a target="_blank" :href="pickupPointUrl" aria-label="Pickup point Url" rel="noopener noreferrer">{{$t('ra_product.here')}}</a>
            </span>
          </div>
        </template>
      </BliModalHeader>
      <BliModalBody class="multi__pickup_popup_wpr">
        <BliBanner v-if="checkAccessiblityBasedOnPageName" class="warning__banner" status="alert" size="small" full-width>
          {{$t('accessibility.warning_banner_in_pp')}}
        </BliBanner>
        <BliTabs v-if="isFbbSeller() && storeFulfillmentObj.fbb.value &&
          initalFbbPickupPointLength > 1 && !getFeatureSwitchData.mppForWhEnabled">
          <BliTab v-for="(item, idx) in tabList" :key="$t(item.name)" :title="$t(item.name)" :value="idx" @click="updatePickupPointType(idx)">
          </BliTab>
        </BliTabs>
        <div v-if="isFbbSeller() && storeFulfillmentObj.fbb.value &&
          initalFbbPickupPointLength > 1 && !getFeatureSwitchData.mppForWhEnabled">
          <div v-if="selectedTab===0">
            <div class="selected__pickup_points">
              <div>
                <BliCheckbox v-model="allPickupSelected"
                  :indeterminate="isPartialSelected()"
                  @update:modelValue="clickAllPickupcheckbox()">
                  {{getSelectedPickupPointsLength}} {{$t('ra_product.selected')}}
                </BliCheckbox>
              </div>
              <div class="search__input">
                <BliSearchBar size="small" prominence="secondary" :clearable="false">
                  <BliTextField v-model="searchKey"
                    :placeholder="$t('ra_product.search_pickup')"
                    @keyup.enter="searchPickupPoint()"/>
                </BliSearchBar>
              </div>
            </div>
            <div class="pickup__point_table">
              <div class="pickup__point_table_heading">
                <div>{{$t('ra_product.pickup_point_heading')}}</div>
                <div>{{$t('ra_product.cnc_heading')}}</div>
              </div>
              <div v-if="allPickupPoints.length" class="pickup__point_table_content">
                <div v-for="(item, index) in allPickupPoints" :key="index" class="pickup__point_table_content_row">
                  <BliBanner v-if="(!item.pickupPoint.geolocation || !item.pickupPoint.geolocation.placeId)"
                    status="alert" size="small" full-width :key="`pickupPoint-${index}`">
                    <div class="ticker__content">
                      {{$t('add-new-product.pin-point-not marked')}}
                      <a :href="getPinPointPageUrl(item.pickupPoint.code)" aria-label="Pin-point page Url" target="_blank" rel="noopener noreferrer">
                        {{$t('add-new-product.warning-pin-point-link-text')}}
                      </a>
                    </div>
                  </BliBanner>
                  <div class="pickup__point_table_content_data">
                    <div class="pickup__point_table_content_data_col1">
                      <div>
                        <BliCheckbox v-model="pickupPointSelected[index]" @update:modelValue="selectPickupPoint(index)"/>
                      </div>
                      <div class="pickup__item">
                        <div class="pickup__item_name">{{item.pickupPoint.name}}</div>
                        <BliBadge color="blue" prominence="secondary" v-if="isRanchMarketEnabled && item.pickupPoint.distribution">
                          {{$t('ranch_market.distribution')}}
                        </BliBadge>
                      </div>
                    </div>
                    <div :key="`cncStatus-${index}`" class="pickup__point_table_content_col2">
                      <div class="pickup__point_table_image">
                        <BliBadge v-if="item.cncStatus" color="green">{{$t('ra_product.active_label')}}</BliBadge>
                      </div>
                      <a :href="`${pickupPointUrl}/${item.pickupPoint.code}`" aria-label="Pickup point url" target="_blank" rel="noopener noreferrer">
                        <BliIconSiOpenNew fill="#0072ff"/>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div v-else class="no__search_results">
                <img :src="$imgPath.noResult" class="no__search_results_img" alt=""/>
                <div class="no__search_results_text1">{{$t('product-listing.we_couldnt_find')}}</div>
                <div class="no__search_results_text2">{{$t('product-listing.try_again_keyword')}}</div>
              </div>
            </div>
          </div>
          <div v-if="selectedTab===1">
            <fbb-pickup-point
              :key="updateFbbPpItemTable"
              :fbbPickupPointDetails="pageName === 'edit' ? getFbbPickupList : fbbPickupPopupDetails"
              :pageName="pageName"
              :isNeedCorrection="isNeedCorrection"
              :pickupPointDetailsByPPCodes="fbbPickupPointDetailsByPPCodes"
              :isEditPickupPoint="isEditPickupPoint"
              :variantIndex="variantIndex || 0"
              :fbbPickupPointVariantMap="fbbPickupPointMap"
              :pageChanged="pageChanged"
              @save-selected-fbb-pickup-point="selectedFbbPickupPoint"
              @get-l4-items="getL4Items"
              @get-pickup-point-list='getPickupPointList'
              @get-pickup-point-item-mapping="getPickupPointItemMapping"
              @close-popup="closePopup"
              @update-fbb-pickup-point-map="updateFbbPickupPointMap"
              @valid-pickup-points="validPickupPoints()"
              @update-pickup-point-fail="updatePickupPointFail"
              @radio-changed-emit="radioChangedEmit"/>
          </div>
        </div>
        <div v-else>
          <div class="selected__pickup_points">
            <div>
              <BliCheckbox v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT_CHANGE-DATA',
                  READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit' }"
                v-model="allPickupSelected"
                :indeterminate="isPartialSelected()"
                :disabled="!this.allPickupSelected  && checkAccessibiltyForAllCheckBox()"
                @update:modelValue="clickAllPickupcheckbox()">
                {{getSelectedPickupPointsLength}} {{$t('ra_product.selected')}}
              </BliCheckbox>
            </div>
            <div class="selected__pickup_points_filter">
              <div v-if="getFeatureSwitchData.mppForWhEnabled && (isCncMerchant && isFbbSeller()) && isShowPpTypeFilter" class="pickup__point_filter">
                <BliDropdown v-model="pickupPointFilterSelectedValue"
                  :clearable="false">
                  <template #trigger>
                    <BliDropdownTrigger size="small" prominence="secondary"
                      v-model="pickupPointFilterSelectedValue"
                      :label="$t('ra_product.pickup_point_type')">
                    </BliDropdownTrigger>
                  </template>
                  <template #tray>
                    <BliLists v-model="pickupPointFilterSelectedValue">
                      <BliList v-for="(item, index) in pickupPointType" :key="index" :value="$t(`ra_product.${item}`)"
                        @click="selectPickupPointFilter()">
                        {{$t(`ra_product.${item}`)}}
                      </BliList>
                    </BliLists>
                  </template>
                </BliDropdown>
              </div>
              <div class="search__input">
                <BliSearchBar size="small" prominence="secondary" :clearable="false">
                  <BliTextField v-model="searchKey"
                    :placeholder="$t('ra_product.search_pickup')"
                    @keyup.enter="searchPickupPoint()"/>
                </BliSearchBar>
              </div>
            </div>
          </div>
          <div class="pickup__point_table">
            <div class="pickup__point_table_heading">
              <div>{{$t('ra_product.pickup_point_heading')}}</div>
              <div class="pickup__point_table_heading_type">{{$t('ra_product.pickup_point_type')}}</div>
            </div>
            <div v-if="allPickupPoints.length" class="pickup__point_table_content">
              <div v-for="(item, index) in allPickupPoints" :key="index" class="pickup__point_table_content_row">
                <BliBanner v-if="(!item.pickupPoint.geolocation || !item.pickupPoint.geolocation.placeId)"
                  size="small" full-width
                  status="alert" :key="`pickupPoint-${index}`">
                  <div class="ticker__content">
                    {{$t('add-new-product.pin-point-not marked')}}
                    <a :href="getPinPointPageUrl(item.pickupPoint.code)" aria-label="Pin-point page Url" target="_blank" rel="noopener noreferrer">
                      {{$t('add-new-product.warning-pin-point-link-text')}}
                    </a>
                  </div>
                </BliBanner>
                <div class="pickup__point_table_content_data">
                  <div class="pickup__point_table_content_data_col1">
                    <div>
                      <BliTooltip position="bottom-right">
                        <template #label>
                          <BliCheckbox 
                            v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT_CHANGE-DATA',
                              READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PICKUP-POINT_VIEW-ONLY', ESCAPE_IT: pageName !== 'edit' }"
                            :disabled="getWarehouseStockPickupPoints.includes(item.pickupPoint.code) || checkAccessiblityForEachPP(item.pickupPoint.code) || isDistributionPPSelected(item.pickupPoint)"
                            v-model="pickupPointSelected[index]"
                            @update:modelValue="selectPickupPoint(index)"/>
                        </template>
                        <template v-if="getWarehouseStockPickupPoints.includes(item.pickupPoint.code)" #content>
                          {{$t('warehouse_stock.pp_disable_tooltip')}}
                        </template>
                        <template v-else-if="checkAccessiblityForEachPP(item.pickupPoint.code)" #content>
                          {{$t('accessibility.disable_tooltip_in_pp')}}
                        </template>
                      </BliTooltip>
                    </div>
                    <div class="pickup__item">
                      <div class="pickup__item_name">{{item.pickupPoint.name}}</div>
                      <BliBadge color="blue" prominence="secondary" v-if="isRanchMarketEnabled && item.pickupPoint.distribution">
                        {{$t('ranch_market.distribution')}}
                      </BliBadge>
                    </div>
                  </div>
                  <div :key="`cncStatus-${index}`" class="pickup__point_table_content_col2">
                    <div class="pickup__point_table_cnc-fbb">
                      <div v-if="item.fbbStatus" class="pickup__point_table_image img"><img :src="$imgPath.newFbbLogo" alt="fbbLogo"/></div>
                      <div v-if="item.cncStatus" class="pickup__point_table_image img"><img :src="$imgPath.newCncLogo" alt="cnc image"/></div>
                    </div>
                    <a :href="`${pickupPointUrl}/${item.pickupPoint.code}`" aria-label="Pickup point url" target="_blank" rel="noopener noreferrer">
                      <BliIconSiOpenNew fill="#0072ff"/>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div v-else class="no__search_results">
              <BliEmptyState :image-src="$imgPath.brandNotFound" image-alt="no result">
                <template #empty-state-title>
                  {{$t('product-listing.search-not-found')}}
                </template>
                <template #empty-state-description>
                  {{$t('product-listing.search-not-found-text_keyword')}}
                </template>
              </BliEmptyState>
            </div>
          </div>
        </div>
        <div v-if="totalPickupPoints > 20 && selectedTab===0" class="pagination__section">
          <BliPagination
            :total="Math.ceil(totalPickupPoints/pageParams.size)"
            :current="pageParams.page + 1"
            @update:current="changePage"/>
        </div>
      </BliModalBody>
      <BliModalFooter v-if="selectedTab===0">
        <BliButton prominence="tertiary" @click="closePopup()">{{$t('ra_product.cancel_btn')}}</BliButton>
        <BliButton prominence="primary" @click="saveSelectedPickupPoints()"
          :disabled="getFeatureSwitchData.mppForWhEnabled ? !selectedPickupPoints.length : (!storeFulfillmentObj.fbb.value && !selectedPickupPoints.length)">
          {{$t('ra_product.save_btn')}}
        </BliButton>
      </BliModalFooter>
    </BliModal>
  </div>
</template>
<script src="./js/multi-pickup-popup.js"></script>
<style type="text/css" lang="scss" scoped>
#multi-pickup-popup {
  .subheading {
    @include font-normal(-2, 100);
    color: $breadcrumb-color;
    a {
      color: $blue-2;
    }
  }
}
.multi__pickup_popup {
  &_wpr {
    .warning__banner {
      margin-bottom: 16px;
    }
    .selected__pickup_points {
      margin-bottom: 10px;
      display: flex;
      justify-content: space-between;
      &_filter {
        display: flex;
        gap: 8px;
        .pickup__point_filter {
          @include font-normal(-2, 100);
        }
        .search__input {
          width: 240px;
        }
      }
    }
    .pickup__point_table {
      &_heading {
        border: 1px solid $light-border-grey;
        border-radius: 8px 8px 0 0px;
        border-bottom: unset;
        display: flex;
        justify-content: space-between;
        padding: 11px;
        @include font-normal(-2, 100);
        color: $black-11;
        :nth-child(1) {
          width: 75%;
        }
        :nth-child(2) {
          width: 25%;
        }
        &_type {
          display: flex;
          justify-content: end;
        }
      }
      &_content {
        border: 1px solid $light-border-grey;
        border-radius: 0 0 8px 8px;
        display: flex;
        flex-direction: column;
        overflow-y: scroll;
        max-height: 333px;
        &_row {
          border-bottom: 1px solid $light-border-grey;
          padding: 8px 12px;
          &:last-child {
            border-bottom: none;
          }
        }
        &_data {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 8px;
          &_col1 {
            display: flex;
            width: 75%;
            .pickup__item {
              padding-left: 5px;
              display: flex;
              align-items: center;
              column-gap: 6px;
              &_name {
                @include font-normal(-2, 100);
                color: $sticky-tab-color;
                word-break: break-word;
              }
              a {
                margin-left: 4px;
                padding-top: 2px;
              }
            }
          }
        }
        &_col2 {
          display: flex;
          justify-content: end;
          column-gap: 12px;
          width: 25%;
          align-items: center;
          .pickup__point_table_image img {
            width: 72px;
            height: 32px;
          }
        }
      }
      .no__search_results {
        display: flex;
        flex-direction: column;
        align-items: center;
        border: 1px solid $light-border-grey;
        padding-bottom: 33px;
        border-radius: 0 0 8px 8px;
        &_img {
          width: 219px;
          height: 190px;
        }
        &_text1 {
          margin-bottom: 8px;
          @include font-semibold(2, 100);
          color: $black-87;
        }
        &_text2 {
          @include font-normal(-2, 100);
          color: $breadcrumb-color;
        }
      }
      &_cnc-fbb {
        display: flex;
        gap: 10px;
      }
    }
    .pagination__section {
      margin-top: 16px;
      display: flex;
      justify-content: flex-end;
    }
  }
}
</style>
