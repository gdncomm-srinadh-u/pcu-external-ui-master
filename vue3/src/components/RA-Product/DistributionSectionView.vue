<template>
  <div id="distribution-section-view" class="distribution__section_view">
    <uom-popup-view v-if="isUomPopupViewOpen"
      :uomData="uomDetails"
      @close-uom-popup-view="toggleUomViewPopup"/>
    <div class="title">
      <BliIconSiOrder fill="rgba(0, 0, 0, 0.38)" height="24" width="24"/>
      <div class="title__text">{{$t('ranch_market.distribution_info')}}</div>
    </div>
    <div class="product__details">
      <div class="product__details_info">
        <div class="product__details_info_label">{{$t('campaign_promo.product-name')}}</div>
        <div class="product__details_info_value product__name">{{getItemSkuInfo?.distributionInfoResponse?.productName}}</div>
      </div>
      <div class="product__details_info">
        <div class="product__details_info_label">{{$t('product-detail.category')}}</div>
        <div class="product__details_info_value">{{getItemSkuInfo?.distributionInfoResponse?.categoryName}}</div>
      </div>
    </div>
    <div class="distribution__section_view_accordion">
      <div>
        {{$t('ranch_market.uom_and_ean_upc')}}
        <span class="asterisk">*</span>
      </div>
      <div @click="toggleDistributionTableView">
        <Component
          :is="isDistributionTableVisible ? 'BliIconSiChevronUp' : 'BliIconSiChevronDown'"
          fill="#0072FF"
          height="18" width="18"/>
      </div>
    </div>
    <div v-if="isDistributionTableVisible">
      <div v-if="!getDistributionDetailApiFail">
        <div class="distribution__section_view_table">
          <BliTable>
            <thead>
              <tr>
                <th v-for="(header, index) in distributionTableHeader" :key="index">
                  <div>
                    {{ $t(`ranch_market.${header}`) }}
                    <span v-if="['expiry', 'origin', 'uom_and_ean_upc'].includes(header)" class="asterisk">*</span>
                    <span v-if="header === 'uom_and_ean_upc'">
                      <BliTooltip position="bottom-left">
                        <template #label>
                          <BliIconSiCircleInfo fill="#797F85" width="18" height="18"/>
                        </template>
                        <template #content>
                          <div v-html="$t('ranch_market.uom_and_ean_upc_tooltip')"></div>
                        </template>
                      </BliTooltip>
                    </span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              <template v-for="(rowData, skuCode) in distributionDetails" :key="skuCode">
                <tr>
                  <td class="variant__name">
                    {{getItemBasicDetailsByProductSkuItemCodeMap[skuCode]?.itemName}}
                  </td>
                  <td>
                    {{rowData.distributionItemInfoRequest.omniChannelSku || '-'}}
                  </td>
                  <td>
                    <Component
                      :is="rowData.distributionItemInfoRequest.expiry ? 'BliIconSiCircleCheck' : 'BliIconSiCircleCross'"
                      :fill="rowData.distributionItemInfoRequest.expiry ? '#1F912E' : '#E93C3C'"
                      height="18" width="18"/>
                  </td>
                  <td>
                    {{ rowData.distributionItemInfoRequest.origin === 'LOCAL' ? $t('ranch_market.local') : $t('ranch_market.import')}}
                  </td>
                  <td class="view__details">
                    <div>
                      {{$t('ranch_market.uom_and_ean_created', {totalUom: rowData?.dimensionsAndUOMRequest?.length, totalEanUpc: getTotalEanUpc(rowData.dimensionsAndUOMRequest)})}}
                    </div>
                    <div @click="toggleUomViewPopup(rowData.dimensionsAndUOMRequest)" class="view__details_link">
                      {{$t('error-messages.view-details')}}
                    </div>
                  </td>
                </tr>
              </template>
            </tbody>
          </BliTable>
        </div>
        <div v-if="distributionDetailsMetaData.totalItems > distributionListingParams.size" class="distribution__section_view_pagination">
          <BliPagination
            size="small"
            :current="distributionListingParams.page + 1"
            :total="Math.ceil(distributionDetailsMetaData.totalItems/distributionListingParams.size)"
            @update:current="getPaginatedDistributionDetails"
            />
        </div>
      </div>
      <div v-else class="distribution__section_view_empty_state">
        <div>{{$t('ranch_market.api_fail_text')}}</div>
        <BliButton size="small" @click="getDistributionDetails">{{$t('ranch_market.try_again')}}</BliButton>
      </div>
    </div>
  </div>
</template>

<script src="./js/distribution-section-view.js"></script>

<style type="text/css" lang="scss" scoped>
.distribution__section_view {
  background: $white;
  padding: 24px;
  border: 1px solid $light-border-grey;
  border-radius: 16px;
  width: $pdp-new-width;
  margin: 24px 0;
  .title {
    display: flex;
    align-items: center;
    &__text {
      @include font-semibold(2, 100);
      color: $black-modal;
      margin-left: 8px;
    }
  }
  .product__details {
    display: flex;
    flex-direction: column;
    row-gap: 18px;
    padding: 16px 0;
    border-bottom: 1px solid $light-border-grey;
    &_info {
      display: flex;
      &_label {
        @include font-blue3-normal(-2, 100);
        color: $gray-8;
        line-height: 18px;
        width: 251px;
        flex: none;
      }
      &_value {
        word-break: break-word;
        @include font-blue3-normal(-2, 100);
        color: $black-modal;
        line-height: 18px;
      }
      .product__name {
        @include font-semibold(2, 100);
        line-height: 20px;
      }
    }
  }
  &_accordion {
    padding-top: 24px;
    @include font-semibold(0, 100);
    color: $sticky-tab-color;
    line-height: 20px;
    display: flex;
    justify-content: space-between;
  }
  &_table {
    margin-top: 12px;
    max-height: 350px;
    overflow-y: auto;
    border: 1px solid $light-border-grey;
    border-radius: 8px;
    .variant__name {
      word-break: break-word;
      width: 288px;
    }
    .view__details {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      column-gap: 4px;
      @include font-blue3-normal(-2, 100);
      color: $black-modal;
      line-height: 18px;
      &_link {
        @include font-semibold(-2, 100);
        color: $blue-2;
        cursor: pointer
      }
    }
  }
  &_pagination {
    margin-top: 12px;
    display: flex;
    justify-content: flex-end;
  }
  &_empty_state {
    margin-top: 12px;
    @include font-blue3-normal(-2, 100);
    color: $black-modal;
    border: 1px solid $light-border-grey;
    border-radius: 8px;
    display: flex;
    padding: 16px 8px;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    row-gap: 8px;
  }
  .asterisk {
    color: $red;
  }
}
</style>
