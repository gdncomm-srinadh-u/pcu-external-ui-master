<template>
  <div id="rejected-products">
    <table-component
      mainPageName="RejectedPage"
      boxShadowClassName="rejected__box_shadow"
      :key="getInactiveProductList.requestId"
      :requestId="getInactiveProductList.requestId"
      :columns="columns"
      :actions="actions"
      :options="options"
      :tableItems="getInactiveProductList.content"
      :tableClass="'inactive-rejected-product'"
      :sortingColumns="sortingColumns"
      :isUpdateElementHeight="1"
      :company="getBusinessPartner.company"
      @callActions="tableActions"
    />
    <div v-if="numberOfPages > 1" class="pagination__position">
      <BliPagination v-model:current="currentPage" size="small"
        :total="Math.ceil(getInactiveProductList.metadata.totalItems/getInactiveProductList.metadata.size)"
        @update:current="getPaginatedData">
      </BliPagination>
      <BliPaginationInput v-model:current="currentPage" size="small"
        :total="Math.ceil(getInactiveProductList.metadata.totalItems/getInactiveProductList.metadata.size)"
        @update:current="getPaginatedData">
      </BliPaginationInput>
    </div>
   </div>
</template>

<script type="text/javascript" src="./js/rejected-products.js"></script>
