<template>
  <div id="suspicious-products" class="suspicious__products">
    <submit-evidence-popup v-if="isSubmitEvidencePopup"
      :productDetails="productDetails"
      @close-submit-evidence-popup="toggleSubmitEvidencePopup"/>
    <see-evidence-popup v-if="isSeeEvidencePopupOpen"
      :productDetails="productDetails"
      @close-see-evidence-popup="toggleSeeEvidencePopup"/>
    <dls-dialog-box v-if="openDLSDialog" :dialogData="dialogData"/>
    <table-component
      mainPageName="InProcessPage"
      :boxShadowClassName="!suspiciousProductList?.content.length ? 'noresult__box_shadow' : ''"
      :key="suspiciousProductList?.requestId"
      :requestId="suspiciousProductList?.requestId"
      :columns="columns"
      :actions="actions"
      :options="options"
      :sortingColumns="sortingColumns"
      :tableItems="suspiciousProductList?.content"
      :totalSelectedItems="selectedItems.length"
      :tableClass="'suspicious-products'"
      :company="getBusinessPartner.company"
      @callActions="tableActions"
    />
    <div  v-if="suspiciousProductList?.metadata?.totalItems > suspiciousProductList?.metadata?.size" class="pagination__position">
      <BliPagination v-model:current="currentPage" size="small"
        :total="Math.ceil(suspiciousProductList.metadata.totalItems/suspiciousProductList.metadata.size)"
        @update:current="getPaginatedData">
      </BliPagination>
      <BliPaginationInput v-model:current="currentPage" size="small"
        :total="Math.ceil(suspiciousProductList.metadata.totalItems/suspiciousProductList.metadata.size)"
        @update:current="getPaginatedData">
      </BliPaginationInput>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/suspicious-products.js"></script>
<style type="text/css" lang="scss" scoped>
.suspicious__products {
  margin-top: 20px;
}
</style>
