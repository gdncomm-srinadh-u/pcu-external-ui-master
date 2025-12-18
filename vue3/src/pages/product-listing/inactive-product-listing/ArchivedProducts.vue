<template>
  <div id="archived-products">
    <filter-component
      mainPageName="InActivePage"
      :components="filters"
      :searchData="searchData"
      :pageActionsData="pageActionsData"
      :totalItems="getActiveProductList.metadata.totalItems"
      @filterActions="filterActions"
      @updateElementsHeight="updateHeaderAndBoxShadowTop"
      @pageActions="pageActions"
    />
    <table-component
      mainPageName="InActivePage"
      :boxShadowClassName="getBoxShadowClassName()"
      :key="getActiveProductList.requestId"
      :requestId="getActiveProductList.requestId"
      :columns="getBusinessPartner.company && getBusinessPartner.company.inventoryFulfillment === 'BL' ? columnsWithWarehouseStock : columns"
      :actions="actions"
      :sortingColumns="sortingColumns"
      :options="options"
      :tableItems="getActiveProductList.content"
      :totalSelectedItems="selectedSku.length"
      :tableClass="getTableClass()"
      :getIsSyncStockAndProductPermission="getIsSyncStockAndProductPermission"
      :isUpdateElementHeight="isUpdateElementsHeight"
      :company="getBusinessPartner.company"
      @callActions="tableActions"
    />
    <product-history v-if="openProductHistory"
    :productData="productData"
    :isLoadDLS="true"
    @closeHistoryPopUp="closeHistoryPopUp"/>
    <div v-if="numberOfPages > 1" class="pagination__position">
      <BliPagination v-model:current="currentPage" size="small"
        :total="Math.ceil(getActiveProductList.metadata.totalItems/getActiveProductList.metadata.size)"
        @update:current="getPaginatedData">
      </BliPagination>
      <BliPaginationInput v-model:current="currentPage" size="small"
        :total="Math.ceil(getActiveProductList.metadata.totalItems/getActiveProductList.metadata.size)"
        @update:current="getPaginatedData">
      </BliPaginationInput>
    </div>
   </div>
</template>

<script type="text/javascript" src="./js/archived-products.js"></script>
