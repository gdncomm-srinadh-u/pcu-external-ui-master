<template>
  <div id="failed-upload-product-popup">
    <BliModal :active="true" type="status" status="danger" width="medium">
    <BliModalHeader keep-alive>
      <template #title>
        {{$t('add-new-product.cant-upload-product')}}
      </template>
    </BliModalHeader>
    <BliModalBody>
      {{getUserDetails.customFields['postliveStatus'] === 'LEGAL_REVIEW' ?
          $t('add-new-product.payment-legal-in-review') : (!getUserDetails.customFields['onboardingSteps'].includes('PICKUP-POINT') ?
          $t('add-new-product.complete-pickupoint'): $t('add-new-product.complete-payment-legal'))}}
    </BliModalBody>
    <BliModalFooter>
      <BliButton :prominence="getUserDetails.customFields['postliveStatus'] === 'LEGAL_REVIEW' ? 'primary': 'tertiary'" @click="redirectOnAction('later')">
        {{!isOnListingPage ? $t('add-new-product.back-to-dashboard'): $t('add-new-product.close')}}
      </BliButton>
      <BliButton v-if="getUserDetails.customFields['postliveStatus'] !== 'LEGAL_REVIEW'" prominence="primary"
        @click="redirectOnAction('completePickupPoint')">
        {{$t('add-new-product.complete-now')}}
      </BliButton>
    </BliModalFooter>
  </BliModal>
  </div>
</template>

<script src="./js/failed-upload-product-popup.js"></script>

