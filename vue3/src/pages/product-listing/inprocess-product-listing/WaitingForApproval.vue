<template>
  <div id="waiting-for-approval-products">
    <filter-component
      mainPageName="InProcessPage"
      :components="filters"
      :searchData="searchData"
      :pageActionsData="pageActionsData"
      :totalItems="getInprocessProductList.metadata.totalItems"
      @filterActions="filterActions"
      @pageActions="pageActions"
      @updateElementsHeight="updateHeaderAndBoxShadowTop"
    />
    <dls-dialog-box v-if="openDialog" :dialogData="dialogData" />
    <appeal-product-popup v-if="openAppealPopup"
      :appealActionData=appealActionData
      @closeAppealPopup="closeAppealPopup"/>
    <table-component
      mainPageName="InProcessPage"
      :boxShadowClassName="!getInprocessProductList.content.length ? 'noresult__box_shadow' : ''"
      :key="getInprocessProductList.requestId"
      :requestId="getInprocessProductList.requestId"
      :columns="columns"
      :actions="actions"
      :options="options"
      :sortingColumns="sortingColumns"
      :infoColumns="infoColumns"
      :tableItems="getInprocessProductList.content"
      :totalSelectedItems="selectedItems.length"
      :tableClass="getTableClassName"
      :company="getBusinessPartner.company"
      :isUpdateElementHeight="isUpdateElementsHeight"
      @callActions="tableActions"
    />
    <div  v-if="numberOfPages > 1" class="pagination__position">
      <BliPagination v-model:current="currentPage" size="small"
        :total="Math.ceil(getInprocessProductList.metadata.totalItems/getInprocessProductList.metadata.size)"
        @update:current="getPaginatedData">
      </BliPagination>
      <BliPaginationInput v-model:current="currentPage" size="small"
        :total="Math.ceil(getInprocessProductList.metadata.totalItems/getInprocessProductList.metadata.size)"
        @update:current="getPaginatedData">
      </BliPaginationInput>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/waiting-for-approval.js"></script>
