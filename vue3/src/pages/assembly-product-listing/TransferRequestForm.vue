<template>
  <div id="trasfer-request-form" class="request__form">
    <dls-dialog-box v-if="isDialogBoxOpen" :dialogData="dialogData"/>
    <transfer-request-popup v-if="isOpenTransferRequestPopup"
      @closeTransferRequestPopup="toggleTransferRequestPopup"/>
    <bundle-listing-header
      :headerTitle="'transfer_request'"/>
    <mass-upload-popup v-if="isOpenMassUploadPopup"
      :requestPageName="{'requestType': 'TRANSFER_REQUEST'}"
      @close-popup="isOpenMassUploadPopup = false"/>
    <div class="request__form_wrpr dls__container">
      <div class="request__form_wrpr_header">
        <div class="left__container">
          <div>{{$t('product_assembly.product_bundle')}}</div>
          <div class="left__container_subtext">
            {{$t('product_assembly.select_product_for_transfer')}}
          </div>
        </div>
        <div class="right__container">
          <BliButton prominence="secondary" size="small" @click="checkBulkProcessInQueue()" class="action__product_btn">
            {{$t('product_assembly.mass_upload')}}
          </BliButton>
          <BliButton prominence="secondary" size="small" class="action__product_btn" @click="toggleTransferRequestPopup">
            {{$t('product_assembly.select_product')}}
          </BliButton>
        </div>
      </div>
      <div class="empty__space">
      </div>
      <div v-if="selectedProducts && !selectedProducts.selectedProductAtStep1" class="select__product">
        {{$t('product_assembly.no_product_yet')}}
      </div>
      <transfer-request-table v-else
        :selectedProducts="selectedProducts"
        :showErrors="showErrors"
        @updateTransferredStock="updateTransferredStock"
        @selectedWarehouseCode="updateSelectedWarehouseCode"/>
    </div>
    <div class="request__form_submit_button">
      <div class="footer__button dls__container">
        <BliButton v-if="selectedProducts && selectedProducts.selectedProductAtStep1"
          prominence="secondary"
          size="small"
          width="124"
          @click="callOnClick('cancel')">
          {{$t('ra_product.cancel_btn')}}
        </BliButton>
        <BliButton :disabled="selectedProducts && !selectedProducts.selectedProductAtStep1"
          size="small"
          width="124"
          @click="callOnClick('submit')">
          {{$t('product_assembly.submit')}}
        </BliButton>
      </div>
    </div>
  </div>
</template>
<script src="./js/transfer-request-form.js"></script>

<style type="text/css" lang="scss" scoped>
.request__form {
  &_wrpr {
    margin: 24px auto;
    border: 1px solid $light-border-grey;
    border-radius: 16px;
    padding: 24px 24px 0 24px;
    .empty__space {
      margin-top: 24px;
      border-top: 1px solid $gray-6;
    }
    &_header {
      display: flex;
      justify-content: space-between;
      @include font-semibold(2, 100);
      color: $black-modal;
      line-height: 24px;
      .left__container {
        &_subtext {
          @include font-blue3-normal(-2, 100);
          margin-top: 4px;
          line-height: 18px;
          color: $gray-8;
        }
      }
      .right__container {
        display: flex;
        column-gap: 8px;
      }
    }
    .select__product {
      height: 82px;
      margin: 24px 0 16px 0;
      padding: 32px 0;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 8px;
      background: $gray-6;
      @include font-blue3-normal(-2, 100);
      line-height: 18px;
      color: $gray-8;
    }
  }
  &_submit_button {
    box-shadow: 0px 1px 6px 0px $black-12;
    padding: 24px 0;
    .footer__button {
      display: flex;
      column-gap: 8px;
      justify-content: flex-end;
    }
  }
}
</style>
