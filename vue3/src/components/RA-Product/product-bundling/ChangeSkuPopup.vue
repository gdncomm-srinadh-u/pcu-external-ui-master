<template>
  <div class="change__sku_popup" id="change-sku-popup">
    <BliModal :active="true" width="large">
      <BliModalHeader @close="closeChangeSkuPopup(false)">
        <template #title>
          {{$t('bundle_product.select_sku')}}
        </template>
      </BliModalHeader>
      <BliModalBody>
        <div class="change__sku_popup_filter">
          <BliSearchBar prominence="secondary" size='small'>
            <BliTextField v-model="changeSkuParams.searchKey" :placeholder="$t('product_assembly.search_product_sku')"
            @update:modelValue="callOnDebounce(changeSkuParams.searchKey)"/>
          </BliSearchBar>
          <BliButton prominence="tertiary" width="36" :disabled="!changeSkuParams.searchKey" @click="resetProductData">{{$t('bundle_product.reset')}}</BliButton>
        </div>
        <div class="change__sku_popup_sku_count">{{$t('bundle_product.select_sku_count', {visibleSku: productData.length, totalSku: pageMetaData?.totalRecords})}}</div>
        <BliTable>
          <thead>
            <tr>
              <th scope="col" v-for="title in titles" :key="title">{{$t(title)}}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="productData.length" v-for="item in productData" :key="item.itemSku" @click="selectRow(item)"
             :class="{'change__sku_popup_disable_row': (!item.tdSeller || item.archivedAtL3 || item.archivedAtL4 ||item.suspended), 'b-table-info': item?.state}">
              <td>
                <span class="change__sku_popup_item_sku">{{item.itemSku}}</span>
              </td>
              <td>
                <span class="change__sku_popup_item_name">{{item.itemName}}</span>
              </td>
              <td>
                <BliBadge v-if="item.archivedAtL3 || item.archivedAtL4" color="gray" prominence="secondary"> {{$t('product-listing.archived')}}</BliBadge>
                <BliBadge v-if="item.suspended" color="red" prominence="secondary">{{$t('product-listing.suspended')}}</BliBadge>
              </td>
            </tr>
            <BliEmptyState v-else :image-src="$imgPath.brandNotFound" image-alt="no result">
              <template #empty-state-title>
                {{$t('product-listing.search-not-found')}}
              </template>
              <template #empty-state-description>
                {{$t('product-listing.search-not-found-text_keyword')}}
              </template>
            </BliEmptyState>
          </tbody>
        </BliTable>
      </BliModalBody>
      <BliModalFooter class="change__sku_popup_footer"
        :class="{'change__sku_popup_footer_select_product' : !(pageMetaData && (pageMetaData.totalRecords > pageMetaData.pageSize))}">
        <BliPagination
          v-if="pageMetaData && (pageMetaData.totalRecords > pageMetaData.pageSize)"
          size="small"
          :current="pageMetaData.pageNumber + 1"
          :total="Math.ceil(pageMetaData.totalRecords / pageMetaData.pageSize)"
          @update:current="changePage"/>
        <BliButton width="170" :disabled="!selectedItem" @click="closeChangeSkuPopup(true)">{{$t('bundle_product.select_product')}}</BliButton>
      </BliModalFooter>
    </BliModal>
  </div>
</template>

<script type="text/javascript" src="./js/change-sku-popup.js"></script>

<style type="text/css" lang="scss" scoped>
.change__sku_popup {
  max-height: 700px;
  &_filter {
    width: 404px;
    display: flex;
    align-items: center;
  }
  &_sku_count {
    @include font-blue3-normal(-4,100);
    color: $gray-2;
    margin-bottom: 8px;
  }
  &_item_sku {
    @include font-semibold(-4, 100);
    color: $black-modal;
  }
  &_item_name {
    @include font-blue3-normal (-2,100);
    word-break: break-all;
  }
  &_footer {
    display: flex;
    justify-content: space-between;
    width: 800px;
  }
  &_footer_select_product {
    width: unset;
  }
  &_disable_row {
    pointer-events: none;
    cursor: not-allowed;
    opacity: 0.3;
  }
}
</style>
