<template>
  <div id="table-dialog">
    <BliModal type="status" :status="tableDialogData.type" :active="visibleModal">
      <BliModalHeader @close="visibleModal = false">
        <template #title>
          {{tableDialogData.title}}
        </template>
      </BliModalHeader>
      <BliModalBody >
        <BliTable>
          <thead>
            <tr>
              <th v-for="(title, index) in getTableColumns(tableDialogData.columns)" :key="index" scope="col">
                {{title}}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, itemIndex) in tableDialogData.values" :key="itemIndex">
              <td v-if="item.hasOwnProperty('productName')">{{item.productName}}</td>
              <td v-if="item.hasOwnProperty('price')">{{item.price}}</td>
              <td v-if="item.hasOwnProperty('discountPercent')">{{item.discountPercent}}</td>
              <td v-if="item.hasOwnProperty('salePrice')">{{item.salePrice}}</td>
              <td v-if="item.hasOwnProperty('itemSku')">{{item.itemSku}}</td>
              <td v-if="item.hasOwnProperty('pickupPointId')">{{item.pickupPointId}}</td>
              <td v-if="item.hasOwnProperty('itemName')">{{item.itemName}}</td>
              <td v-if="item.hasOwnProperty('details')">{{item.details}}</td>
            </tr>
          </tbody>
        </BliTable>
      </BliModalBody>
      <BliModalFooter>
        <BliButton v-if="tableDialogData.cancelBtnText" prominence="secondary" @click="visibleModal = false; callOnClick('cancel')">
          {{tableDialogData.cancelBtnText}}
        </BliButton>
        <BliButton v-if="tableDialogData.confirmBtnText" @click="visibleModal = false; callOnClick('confirm')">
          {{tableDialogData.confirmBtnText}}
        </BliButton>
      </BliModalFooter>
    </BliModal>
  </div>
</template>

<script>
import shared from './js/table-dialog.js'
export default Object.assign({}, shared)
</script>

<style lang="scss" scoped>
  .table__dialog {
    &_text {
      word-break: break-all;
    }
  }
</style>
