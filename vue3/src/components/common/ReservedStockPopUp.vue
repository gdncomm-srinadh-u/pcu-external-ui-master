<template>
  <div id="reserved-popup" class="reserved__popup">
    <BliModal :key="refreshModal" :active="visibleModal" width="medium">
      <BliModalHeader @close="closeDialogBox()">
        <template #title>
          {{$t('product-detail.dialog_property.reserved_stock_title')}}
        </template>
      </BliModalHeader>
      <BliModalBody>
        {{ $t('product-detail.dialog_property.reserved_stock_text') }}
        <div class="stock__table">
          <BliTable :class="{'stock__table_mweb': isMobile}">
            <thead>
              <tr>
                <th v-for="(title, index) in titles" :key="index" scope="col">{{title}}</th>
              </tr>
            </thead>
            <tbody class="stock__table_content">
              <tr v-for="item in contents" :key="item">
                <td>{{item.title1}}</td>
                <td>{{item.title2}}</td>
              </tr>
            </tbody>
          </BliTable>
        </div>
        <BliModalFooter>
          <BliButton v-if="!isMobile" @click="closeDialogBox()">
            {{$t('product-detail.dialog_property.reserved_stock_btntext')}}
          </BliButton>
        </BliModalFooter>
      </BliModalBody>
    </BliModal>
  </div>
</template>
<script src="./js/reserved-stock-popup.js"></script>
<style lang="scss" scoped>
// .reserved__popup {
//   .tabs {
//     display: flex;
//     .warehouse, .web_stock {
//       width: fit-content;
//     }
//   }
// }
.stock__table {
  margin-top: 16px;
  &_mweb {
    border: unset !important;
  }
  &_content {
    @include font-blue3-normal(-2, 100);
    color: $black-modal;
  }
}
</style>
