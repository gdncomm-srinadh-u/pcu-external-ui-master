<template>
  <div id="distribution-table" class="distribution__table">
    <uom-popup v-if="isUomPopupOpen"
      :isUomPopupOpen="isUomPopupOpen"
      :uomData="uomData"
      :pageName="pageName"
      :skuCode="skuCode"
      @validate-uom-data="validateUomData"
      @close-uom-popup="toggleUomPopup"/>
    <div class="distribution__table_content">
      <BliTable>
        <thead>
          <tr>
            <th v-for="(header, index) in distributionTableHeader" :key="index">
              <div v-if="(header === 'omnichannel_sku' && (pageName === 'edit' || pageName === 'view')) || header !== 'omnichannel_sku'">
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
        <tbody v-if="distributionDetails.length">
          <template v-for="(rowData, rowIndex) in distributionDetails" :key="rowIndex">
            <tr>
              <td>
                <div>
                  {{rowData.itemName}}
                </div>
              </td>
              <td>
                <div v-if="pageName === 'edit' || pageName === 'view'">
                  {{rowData.distributionItemInfoRequest.omniChannelSku}}
                </div>
              </td>
              <td>
                <BliCheckbox v-model="rowData.distributionItemInfoRequest.expiry">
                  <span>{{rowData.distributionItemInfoRequest.expiry ? $t('product-detail.yes'): $t('add-new-product.no')}}</span>
                </BliCheckbox>
              </td>
              <td>
                <BliRadio class="template__download_header_radio" v-model="rowData.distributionItemInfoRequest.origin" :value="'LOCAL'">{{$t('ranch_market.local')}}</BliRadio>
                <BliRadio class="template__download_header_radio" v-model="rowData.distributionItemInfoRequest.origin" :value="'IMPORT'">{{$t('ranch_market.import')}}</BliRadio>
              </td>
              <td>
                <div v-if="rowData?.dimensionsAndUOMRequest?.length" class="uom__edit_button">
                  <div>
                    {{$t('ranch_market.uom_and_ean_created', {totalUom: rowData?.dimensionsAndUOMRequest?.length, totalEanUpc: getTotalEanUpc(rowData.dimensionsAndUOMRequest)})}}
                  </div>
                  <div class="uom__create_button" @click="toggleUomPopup(rowData, rowIndex)">
                    <BliButton prominence="secondary" size="extra-small">
                      <template #item-leading>
                        <BliIconSiEdit fill="#0072FF" width="16" height="16"/>
                      </template>
                    </BliButton>
                    {{$t('product-listing.TABLE_ACTIONS.EDIT')}}
                  </div>
                </div>
                <div v-else @click="toggleUomPopup(rowData, rowIndex)" class="uom__create_button">
                  <BliButton prominence="secondary" size="extra-small">
                    <template #item-leading>
                      <BliIconSiPlus fill="#0072FF" width="16" height="16"/>
                    </template>
                  </BliButton>
                  {{$t('ranch_market.add_uom_ean_upc')}}
                </div>
                <div v-if="!rowData.isDimensionsAndUOMRequestExist" class="uom__error_message">
                  {{$t('error-messages.must-be-filled')}}
                </div>
              </td>
            </tr>
          </template>
        </tbody>
        <tbody v-else-if="noVariantsEmptyState" class="distribution__table_content_empty_state">
          <tr>
            <td colspan="100%">
              <BliEmptyState :image-src="$imgPath.noProductYet" image-alt="no content">
                <template #empty-state-title>
                  {{$t('ranch_market.no_variant_yet')}}
                </template>
                <template #empty-state-description>
                {{$t('ranch_market.no_variant_yet_subtext')}}
                </template>
              </BliEmptyState>
            </td>
          </tr>
        </tbody>
      </BliTable>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/distribution-table.js"></script>

<style type="text/css" lang="scss" scoped>
.distribution__table {
  max-height: 435px;
  &_content {
    max-height: 350px;
    overflow-y: auto;
    border: 1px solid $silver-nine;
    border-radius: 8px;
    .asterisk {
      color: $red;
    }
    .uom__create_button {
      display: flex;
      align-items: center;
      column-gap: 4px;
      @include font-semibold(-2, 100);
      line-height: 18px;
      color: $blue-2;
      cursor: pointer;
    }
    .uom__edit_button {
      display: flex;
      flex-direction: column;
      row-gap: 8px;
    }
    .uom__error_message {
      @include font-blue3-normal(-2, 100);
      color: $red-1;
      line-height: 18px;
    }
  }
}
</style>
