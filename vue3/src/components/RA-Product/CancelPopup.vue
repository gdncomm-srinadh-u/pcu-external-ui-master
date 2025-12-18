<template>
  <div id="cancel-popup" class="cancel__popup">
  <BliModal type="status" :active="visibleModal" status="alert" width="small">
    <BliModalHeader @close="$emit('closeCancelPopup', 'back')">
      <template #title>
        {{$t('ra_product.cancel_all_info')}}
      </template>
    </BliModalHeader>
    <BliModalBody>
      {{$t('ra_product.cancel_text')}}
    </BliModalBody>
    <BliModalFooter>
      <BliButton prominence="tertiary" color="common" @click="$emit('closeCancelPopup', 'back'); trackUserAction('back')">
        {{ $t("add-new-product.back") }}
      </BliButton>
      <BliButton prominence="primary" color="common" @click="$emit('closeCancelPopup', 'cancel'); trackUserAction('cancel')">
        {{$t('add-new-product.cancel-btn')}}
      </BliButton>
    </BliModalFooter>
  </BliModal>
  </div>
</template>
<script src="./js/cancel-popup.js"></script>
<style type="text/css" lang="scss" scoped>
  .cancel__popup {
    &_content {
      max-width: 375px;
      padding: 24px;
      .title {
        @include font-semibold(2, 100);
        margin-bottom: 8px;
      }
      .text {
        @include font-normal(-2, 100);
        color: $breadcrumb-color;
        margin-bottom: 40px;
      }
    }
    &_footer {
      display: flex;
      justify-content: flex-end;
      .back_btn {
        margin-right: 30px;
      }
    }
  }
</style>
