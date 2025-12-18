<template>
  <div id="variant-pagination" class="variant_pagination">
    <div v-for="(page) in totalPages" :key="page">
      <button class="page__number_btn" :class="{'page__number_btn_selected': page-1 === pageMetaData.page}" @click="clickOnPageNumber(page)">
        <span v-if="page === 1 && totalPages > 1">{{page}}-{{page*pageMetaData.size}}</span>
        <span v-else-if="page <= totalPages-1">{{((page*pageMetaData.size)+1)-pageMetaData.size}}-{{page*pageMetaData.size}}</span>
        <span v-else-if="page === totalPages">
          <span v-if="((page*pageMetaData.size)+1)-pageMetaData.size === pageMetaData.totalItems">{{pageMetaData.totalItems}}</span>
          <span v-else>{{((page*pageMetaData.size)+1)-pageMetaData.size}}-{{pageMetaData.totalItems}}</span>
        </span>
      </button>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/variant-pagination.js"></script>

<style type="text/css" lang="scss" scoped>
.blu-page {
  .variant_pagination {
    display: flex;
    flex-flow: row wrap;
    justify-content: flex-start;
    padding-top: 20px;
    .page__number_btn {
      cursor: pointer;
      border-radius: 20px;
      border: 1px solid $cerulean;
      background-color: $white;
      color: $cerulean;
      padding: 5px 16px;
      margin-right: 10px;
      margin-bottom: 10px;
      &_selected {
        background-color: $endeavor;
      }
    }
  }
}
</style>
