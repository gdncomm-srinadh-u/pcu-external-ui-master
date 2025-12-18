<template>
  <div id="product-qr-popup" class="product__qr_popup">
    <BliModal :active="true" :width="step === 2 ? 'large':'medium'">
    <BliModalHeader @close="closeProductQr()">
      <template #title>
        <div v-if="isBulkQr && step !== 1">
          {{$t('promote-store.create-product-qr-bulk-title')}}
        </div>
        <div v-else>
          {{$t('promote-store.create-product-qr-title')}}
        </div>
      </template>
    </BliModalHeader>
    <BliModalBody>
        <div class="product__qr_popup_body">
          <div class="product__qr_popup_body_step">
            {{ $t(productQRInstruction[`step${step}`]) }}
          </div>
          <div v-if="step" class="product__qr_popup_body_content">
            <product-qr-popup-step1 v-if="step === 1"
              :options="productQRType"
              :isBulkQr="isBulkQr"
              @selectOption="selectedProductQROption"/>
            <product-qr-popup-step2
              v-else-if="step === 2"
              class="product__qr_popup_body_content_step2"
              :productTableData="productTableData"
              :l3ApiSuccess="l3ApiSuccess"
              :isBulkQr="isBulkQr"
              :uploadedExcelFile="uploadFile"
              :selectedProducts="selectedProducts"
              :selectedFulfillmentType="selectedFulfillmentType"
              :selectedProductQrType="selectedProductQrType"
              @uploadedFile="uploadedFile"
              @setL3Request="setL3Request"
              @getVariantData="getVariantData"
              @selectAllProducts="selectAllProducts"
              @selectProduct="selectProduct"
              @selectItem="selectItem"
              @maxSelectionThresholdReached="maxSelectionThresholdReached"
              @resetFilters="resetFilters"/>
            <store-qr-popup-template v-else :sizes="sizes" @selectTemplate="selectTemplate" :showPrice="showPrice" :selectedProductQrType="selectedProductQrType"/>
          </div>
        </div>
    </BliModalBody>
    <BliModalFooter>
      <div class="product__qr_popup_footer">
        <div v-if="step===2">
          <div v-if="productTableData.metadata && productTableData.metadata.totalItems >= productTableData.metadata.size" class="product__qr_popup_pagination">
            <BliPagination
              v-model:current="currentPage"
              :total="getTotalPages"
              size="small"
              @update:current="getPaginatedData"
            />
            <BliPaginationInput
              label=""
              v-model:current="currentPage"
              :total="getTotalPages"
              size="small"
            />
          </div>
        </div>
        <div v-if="step === 3" class="product__qr_popup_footer_checkbox">
          <BliCheckbox v-model="showPrice">
            {{$t('promote-store.show-product-price')}}
          </BliCheckbox>
          <BliTooltip position="bottom-center">
            <template #label>
              <BliIconSiCircleInfo widht="18" height="18" fill="#00000061"/>
            </template>
            <template #content>
              {{$t('promote-store.show-product-price-tooltip')}}
            </template>
          </BliTooltip>
        </div>
        <div class="product__qr_popup_footer_actions">
          <BliButton size="small"
            prominence="secondary"
            class="product__qr_popup_footer_actions_button"
            @click="secondaryAction()">
            {{$t(`promote-store.${step === 1 ? 'cancel' : 'back'}`)}}
          </BliButton>
          <BliButton size="small"
            :disabled="step === 2 && ((!uploadFile.name && isBulkQr ) || ((Object.keys(selectedProducts).length === 0 || maxSelectedProductThreshold)&& !isBulkQr))"
            class="product__qr_popup_footer_actions_button"
            @click="primaryAction()">
            {{$t(`promote-store.${step === 3 ? 'create' : 'next'}`)}}
          </BliButton>
        </div>
      </div>
    </BliModalFooter>
    </BliModal>
  </div>
</template>

<script type="text/javascript" src="./js/product-qr-popup.js"></script>

<style lang="scss" scoped>
.product__qr_popup {
  &_body {
    &_step {
      margin-top: 4px;
      @include font-normal(-2, 100);
      color: $black-60;
    }
    &_content {
      margin: 12px 0;
    }
  }
  &_footer {
    display: flex;
    width: 100%;
    &_checkbox {
      @include font-normal(-2, 100);
      color: $black-60;
      display: flex;
      align-items: center;
    }
    &_actions {
      display: flex;
      margin-left: auto;
      gap: 12px;
      margin-top: 8px;
      &_button {
        min-width: 96px;
      }
    }
  }
  &_pagination {
    display: flex;
    margin: 8px 8px 0 0;
  }
}
</style>
