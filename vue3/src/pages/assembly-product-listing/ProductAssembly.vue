<template>
  <div id="product-assembly">
    <dls-dialog-box v-if="isDialogBoxOpen" :dialogData="dialogData"/>
    <bundle-listing-header
      :headerTitle="'product_bundle_stock'"
      :showHeaderTabs="true"/>
    <bundle-listing-filters
      @updateFilterRequest="updateFilterRequest"/>
    <div v-if="tableContent.length">
      <bundle-history-popup v-if="isBundleHistoryPopupOpen"
        :requestFormNumber="actionobj.requestFormNumber"
        @closeHistoryPopup="toggleHistoryPopup"/>
      <div class="product__assembly container">
        <div class="product__assembly_total_count">
          {{$t('product_assembly.total_request', {totalItemCount: tableContentMetadata.totalRecords})}}
        </div>
        <div class="product__assembly_table">
          <BliTable>
            <thead>
              <tr>
                <th v-for="(title, index) in productAssemblyTitles"
                  :key="index" scope="col">
                  {{this.$t(`product_assembly.${title}`) ? this.$t(`product_assembly.${title}`) : title}}
                  <!-- {{this.$te(`product_assembly.${title}`) ? this.$t(`product_assembly.${title}`) : title}} -->
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, itemIndex) in tableContent" :key="itemIndex">
                <td>{{item.requestFormNumber}}</td>
                <td class="product__bundle_name">
                    <a
                      :href="getRedirectionLink(item.productBundleName.productSku, true)"
                      aria-label="Product detail page link" target="_blank" rel="noopener noreferrer">
                      <span class="product__assembly_table_item_sku">{{item.productBundleName.itemSku}}</span>
                    </a>
                    <div>{{item.productBundleName.itemName}}</div>
                </td>
                <td class="cat__and_warehouse_width">{{item.categoryName}}</td>
                <td class="cat__and_warehouse_width">{{item.warehouseCode}}</td>
                <td class="used__stock">
                  {{item.usedStock}}
                  <div class="bundle__type">
                    {{item.physicalBundle ? $t('product_assembly.physical_bundle') : $t('product_assembly.non_physical_bundle') }}
                  </div>
                </td>
                <td class="date__width">{{item.createdDate}}</td>
                <td class="date__width">{{item.confirmedDate}}</td>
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
          class="product__assembly_pagination">
            <BliPagination v-model="tableContentMetadata.pageNumber" size="small"
              :total="Math.ceil(tableContentMetadata.totalRecords/tableContentMetadata.pageSize)"
              @update:current="getPaginatedData">
            </BliPagination>
        </div>
      </div>
    </div>
    <BliEmptyState v-if="!tableContent.length && !showTextLoader" :image-src="$imgPath.noTransaction" image-alt="illustration no results image">
      <template #empty-state-title>
        {{getPageNameBasedOnCurrentRoute === 'ASSEMBLY_REQUEST' ? $t('product_assembly.no_assembly_request') : $t('product_assembly.no_disassembly_request')}}
      </template>
      <template #empty-state-description>
        {{getPageNameBasedOnCurrentRoute === 'ASSEMBLY_REQUEST' ? $t('product_assembly.no_assembly_result_helper_text') : $t('product_assembly.no_disassembly_result_helper_text')}}
      </template>
    </BliEmptyState>
  </div>
</template>

<script>
import shared from './js/product-assembly.js'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss" scoped>
.product__assembly {
  @include font-blue3-normal(-2, 100);
  &_total_count {
    color: $gray-8;
    line-height: 18px;
    margin: 16px 0;
  }
  &_table {
    padding-bottom: 24px;
    &_item_sku {
      color: $blue-2;
    }
    .product__bundle_name {
      word-break: break-word;
      width: 294px;
    }
    .cat__and_warehouse_width {
      word-break: break-word;
      width: 160px;
    }
    .used__stock {
      width: 120px;
      .bundle__type {
        background: $gray-6;
        color: $gray-1;
        border-radius: 8px;
        padding: 4px;
        margin-top: 4px;
      }
    }
    .date__width {
      width: 140px;
    }
  }
  &_pagination {
    display: flex;
    flex-direction: row-reverse;
    padding-bottom: 24px;
  }
}
</style>
