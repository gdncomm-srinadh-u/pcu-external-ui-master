<template>
  <BliModal :active="true" type="status" status="danger" width="small">
    <BliModalHeader>
      <template #title>
        {{ $t('seller_penalty.failed_to_add_product')}}
      </template>
    </BliModalHeader>
    <BliModalBody>
      {{ $t('seller_penalty.error_popup_text')}}
    </BliModalBody>
    <BliModalFooter>
      <BliButton prominence="tertiary" size="small" color="common" @click="closeSellerPenaltyErrorPopup">
        {{$t(cancelBtnText)}}
      </BliButton>
      <BliButton prominence="primary" size="small" color="common" @click="navigateToPenaltyPage">
        {{$t('error-messages.view-details')}}
      </BliButton>
    </BliModalFooter>
  </BliModal>
</template>
<script src="./js/seller-penalty-error-popup.js"></script>