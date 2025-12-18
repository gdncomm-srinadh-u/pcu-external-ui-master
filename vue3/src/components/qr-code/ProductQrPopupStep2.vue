<template>
  <div id="product-qr-popup-step2">
    <qr-type-options
      :isProductQr="true"
      :isBulkQr="isBulkQr"
      :options="productQrTypeOptions"
      :selectedOption="selectedProductQrType"
      :selectedFulfillmentType="selectedFulfillmentType"
      qrTypeName="selectedProductQrOption"
      fulfillmentTypeName="cncActivated"
      @selectOption="setL3Request"
      @selectFulfillmentType="setL3Request"/>
    <product-qr-bulk-download-upload
      v-if="isBulkQr"
      :selectedProductQrType="selectedProductQrType"
      :uploadedExcelFile="uploadedExcelFile"
      @uploadedFile="uploadedFile"/>
    <product-qr-table
      v-else
      categoryCodeName="categoryCodes"
      pageName="page"
      :selectedProductQrType="selectedProductQrType"
      :productTableData="productTableData"
      :selectedProducts="selectedProducts"
      :l3ApiSuccess="l3ApiSuccess"
      @getVariantData="getVariantData"
      @callActions="setL3Request"
      @selectProduct="selectProduct"
      @selectAllProducts="selectAllProducts"
      @selectItem="selectItem"
      @maxSelectionThresholdReached="maxSelectionThresholdReached"
      @resetFilters="resetFilters"/>
  </div>
</template>

<script type="text/javascript" src="./js/product-qr-popup-step2.js"></script>
