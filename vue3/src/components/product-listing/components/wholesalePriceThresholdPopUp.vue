<template>
  <div>
    <BliModal type="status" :active="visibleModal" status="alert">
      <BliModalHeader>
        <template #title>
          {{tableDialogData.title}}
        </template>
      </BliModalHeader>
      <div v-for="(item,key) in totalTables" :key="key" class="wholesale__table_content">
        <BliModalBody v-if="tableDialogData.values[item].tableData">
          <div class="wholesale__table_title">{{tableDialogData.values[item].title}}</div>
          <BliTable>
            <BliTableHeader :headers="getTableColumnsList(tableDialogData.columns)"/>
            <BliTableBody :items="tableDialogData.values[item].tableData" class="wholesale__table_text"/>
          </BliTable>
        </BliModalBody>
      </div>
      <BliModalFooter>
        <BliButton @click="callOnClick('confirm')">
          {{tableDialogData.confirmBtnText}}
        </BliButton>
      </BliModalFooter>
    </BliModal>
  </div>
</template>

<script src="./js/wholesale-price-threshold-pop-up.js"></script>

<style lang="scss" scoped>
  .wholesale__table {
    &_content {
      overflow-y: scroll;
    }
    &_title {
      padding: 10px 0;
    }
    &_text {
      word-break: break-all;
      max-width: 30px;
      &:first-child {
        width: 20px;
      }
      tr {
        th {
          &:first-child {
            width: 20px;
          }
        }
      }
    }
  }
</style>
