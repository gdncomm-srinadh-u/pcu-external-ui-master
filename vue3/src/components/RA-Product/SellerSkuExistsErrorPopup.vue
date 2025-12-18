<template>
  <BliModal id="seller-sku-exists-error-popup" 
    type="status"
    status="danger"
    class="seller__sku_exists_error_popup"
    :active="true"
    :width="sellerSkuInfo.length ? 'medium' : 'small'">
    <BliModalHeader>
      <template #title>
        {{$t('ranch_market.duplicate_seller_sku')}}
      </template>
    </BliModalHeader>
    <BliModalBody>
      {{$t('ranch_market.duplicate_seller_sku_text')}}
      <BliTable v-if="sellerSkuInfo.length" class="seller__sku_exists_error_popup_table" type="secondary">
        <BliTableHeader :headers="tableHeaders.map(header => ({title: $t(header.title)}))" />
        <BliTableBody :items="sellerSkuInfo"/>
      </BliTable>
    </BliModalBody>
    <BliModalFooter>
      <BliButton full-width prominence="primary" color="common" @click="closeSellerSkuExistsErrorPopup">
        {{$t('ranch_market.change_seller_sku')}}
      </BliButton>
    </BliModalFooter>
  </BliModal>
</template>
<script src="./js/seller-sku-exists-error-popup.js"></script>

<style type="text/css" lang="scss" scoped>
.seller__sku_exists_error_popup {
  &_table {
    margin-top: 16px;
  }
}
</style>