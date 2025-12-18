<template>
  <div id="bundle-history-popup" class="bundle__history_popup">
    <BliModal :active="true" width="large">
      <BliModalHeader @close="closePopup()">
        <template #title>
          <div>{{$t('product-detail.history')}}</div>
          <div class="bundle__history_popup_request_form_num">{{requestFormNumber}}</div>
        </template>
      </BliModalHeader>
      <BliModalBody>
        <BliTable v-if="!tableContent.length">
          <thead>
            <tr>
              <td class="bundle__history_popup_no_history">{{$t('product_assembly.no_history')}}</td>
            </tr>
          </thead>
        </BliTable>
        <BliTable v-else type="secondary">
          <BliTableHeader :headers="titles" @sortClick="sortDate($event)"/>
          <tbody>
            <tr v-for="(item, index) in tableContent" :key="index">
              <td>{{item.date}}</td>
              <td>{{$t(`product_assembly.${item.activity}`)}}</td>
              <td>{{$t(`product-listing.history_activities.${item.description}`)}}</td>
              <td>{{item.action}}</td>
            </tr>
          </tbody>
        </BliTable>
      </BliModalBody>
      <BliModalFooter v-if="Object.keys(tableContent).length && tableContentMetadata.totalRecords > tableContentMetadata.pageSize"
        class="bundle__history_popup_pagination">
        <BliPagination size="small"
          v-modal="tableContentMetadata.pageNumber + 1"
          :total="Math.ceil(tableContentMetadata.totalRecords/tableContentMetadata.pageSize)"
          @update:current="getPaginatedData"/>
      </BliModalFooter>
    </BliModal>
  </div>
</template>

<script src="./js/bundle-history-popup.js"></script>

<style type="text/css" lang="scss">
.bundle__history_popup{
  &_no_history {
    padding: 8px;
    display: flex;
    justify-content: center;
  }
  &_request_form_num {
    @include font-blue3-normal(-2, 100);
    color: $gray-modal;
    padding: 8px 0 16px 0;
  }
  &_pagination {
    display: flex;
    padding-top: 24px;
  }
}
</style>
