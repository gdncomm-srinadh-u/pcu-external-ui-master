<template>
 <div id="bulk-process-failure-popup">
  <BliModal type="status" :active="visibleModal" status="alert" @blur="visibleModal = false">
    <BliModalHeader @close="visibleModal = false">
      <template #title>
        {{tableDialogData.title}}
      </template>
    </BliModalHeader>
    <BliModalBody>
      <BliTable>
        <thead>
          <tr>
            <th v-for="(title, index) in getTableColumns(tableDialogData.columns)" :key="index" scope="col">{{ title }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item , index) in tableDialogData.values" :key="index">
            <td class="bulk__process_failure_sku">{{item.productInfo[1]}}</td>
            <td>{{item.productInfo[0]}}</td>
          </tr>
        </tbody>
      </BliTable>
    </BliModalBody>
    <BliModalFooter>
      <BliButton v-if="tableDialogData.confirmBtnText" @click="visibleModal = false; callOnClick('confirm')">
        {{tableDialogData.confirmBtnText}}
      </BliButton>
      <BliButton v-if="tableDialogData.cancelBtnText" prominence="tertiary" @click="visibleModal = false; callOnClick('cancel')">
        {{tableDialogData.cancelBtnText}}
      </BliButton>
    </BliModalFooter>
  </BliModal>
 </div>
</template>
<script>
import shared from '../../common/js/table-dialog.js'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss" scoped>
.bulk__process_failure_sku {
    @include font-normal(-4, 100);
    color: $breadcrumb-color;
}
</style>
