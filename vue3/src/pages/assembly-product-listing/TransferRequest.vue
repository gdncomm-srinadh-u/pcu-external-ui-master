<template>
  <div id="transfer-request-listing">
    <dls-dialog-box v-if="isDialogBoxOpen" :dialogData="dialogData"/>
    <bundle-listing-header
      :headerTitle="'transfer_request'"/>
    <bundle-listing-filters
      @updateFilterRequest="updateFilterRequest"/>
    <div v-if="tableContent.length">
      <bundle-history-popup v-if="isBundleHistoryPopupOpen"
        :requestFormNumber="actionobj.requestFormNumber"
        @closeHistoryPopup="toggleHistoryPopup"/>
      <div class="transfer__request_listing dls__container">
        <div class="transfer__request_listing_total_count">
          {{$t('product_assembly.total_request', {totalItemCount: tableContentMetadata.totalRecords})}}
        </div>
        <div class="transfer__request_listing_table">
          <BliTable>
            <thead>
              <tr class="transfer__request_listing_table_columns">
                <th v-for="(title, index) in transferRequestTitles"
                  :key="index" scope="col">
                  {{this.$t(`product_assembly.${title}`) ? this.$t(`product_assembly.${title}`) : title}}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, itemIndex) in tableContent" :key="itemIndex" class="transfer__request_listing_table_columns">
                <td>{{item.requestFormNumber}}</td>
                <td>
                  <a
                    :href="getRedirectionLink(item.transferFrom.transferFromProductSku, item.transferFrom.bundleProduct)"
                    aria-label="Product detail page link" target="_blank" rel="noopener noreferrer">
                    <span class="transfer__request_product_item_sku">{{item.transferFrom.itemSku}}</span>
                  </a>
                  <div>{{item.transferFrom.itemName}}</div>
                </td>
                <td>{{item.warehouseCode}}</td>
                <td>
                  <a
                    :href="getRedirectionLink(item.transferTo.productSku, item.transferTo.bundleProduct)"
                    aria-label="Product detail page link" target="_blank" rel="noopener noreferrer">
                    <span class="transfer__request_product_item_sku">{{item.transferTo.itemSku}}</span>
                  </a>
                  <div>{{item.transferTo.itemName}}</div>
                </td>
                <td>{{item.usedStock}}</td>
                <td>{{item.createdDate}}</td>
                <td>{{item.confirmedDate}}</td>
                <td>
                  <BliBadge v-if="getStatusMessage(item.status) === 'rejected' || getStatusMessage(item.status) === 'failed'" color="red"> {{$t(`product_assembly.${getStatusMessage(item.status)}`)}}</BliBadge>
                  <BliBadge v-else-if="getStatusMessage(item.status) === 'submitted'" color="yellow" prominence="secondary"> {{$t(`product_assembly.${getStatusMessage(item.status)}`)}}</BliBadge>
                  <BliBadge v-else-if="getStatusMessage(item.status) === 'approved'" color="green" prominence="secondary"> {{$t(`product_assembly.${getStatusMessage(item.status)}`)}}</BliBadge>
                  <BliBadge v-else-if="getStatusMessage(item.status) === 'in_process'" color="blue" prominence="secondary"> {{$t(`product_assembly.${getStatusMessage(item.status)}`)}}</BliBadge>
                  <BliBadge v-else-if="getStatusMessage(item.status) === 'canceled'" color="gray" prominence="secondary"> {{$t(`product_assembly.${getStatusMessage(item.status)}`)}}</BliBadge>
                </td>
                <td>
                  <BliDropdown flexible-tray-width v-model:active=activeActionDropdown>
                    <template #trigger>
                      <BliButton
                        @click="showMoreActionValues(itemIndex)"
                        v-click-outside="'hideMoreActionValues'"
                        prominence="tertiary"
                        size="small">
                        <template #item-leading>
                          <BliIconSiMore fill="#0072FF" width="18" height="18"/>
                        </template>
                      </BliButton>
                    </template>
                    <template #tray>
                      <BliLists v-if="showMoreDropDown && selectedProductIndex === itemIndex" v-model="value">
                        <BliList v-for="(action, actionindex) in actions" :key="actionindex"
                          :disabled="disableDropDownValue(item.status, action.value)"
                          @listClick="performAction(action.value, item.requestFormNumber)">
                          {{$t(`product_assembly.${action.text}`)}}
                        </BliList>
                      </BliLists>
                    </template>
                  </BliDropdown>
                </td>
              </tr>
            </tbody>
          </BliTable>
        </div>
        <div v-if="Object.keys(tableContentMetadata).length && tableContentMetadata.totalRecords > tableContentMetadata.pageSize"
          class="transfer__request_listing_pagination">
          <BliPagination
            size="small"
            :total="Math.ceil(tableContentMetadata.totalRecords/tableContentMetadata.pageSize)"
            :current.sync="tableContentMetadata.pageNumber + 1"
            @update:current="getPaginatedData"/>
        </div>
      </div>
    </div>
    <BliEmptyState v-if="!tableContent.length && !showTextLoader" :image-src="$imgPath.noTransaction" image-alt="illustration no results image">
      <template #empty-state-title>
        {{$t('product_assembly.no_transfer_request')}}
      </template>
      <template #empty-state-description>
        {{$t('product_assembly.no_transfer_request_result_helper_text')}}
      </template>
    </BliEmptyState>
  </div>
</template>

<script>
import shared from './js/product-assembly.js'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss" scoped>
.transfer__request_listing {
  @include font-blue3-normal(-2, 100);
  &_total_count {
    color: $gray-8;
    line-height: 18px;
    margin: 16px 0;
  }
  &_table {
    padding-bottom: 24px;
    .transfer__request_product_item_sku {
      color: $blue-2;
    }
    &_columns {
      display: grid;
      grid-template-columns: 13% 16.6% 11.2% 16.6% 8% 10% 10% 6.4% auto;
      word-break: break-word;
    }
  }
  &_pagination {
    display: flex;
    flex-direction: row-reverse;
    padding-bottom: 24px;
  }
}
</style>
