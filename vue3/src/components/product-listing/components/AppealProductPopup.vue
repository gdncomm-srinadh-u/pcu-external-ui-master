<template>
  <div id="appeal-product-popup" class="appeal__product_popup">
    <BliModal type="status" :active="true" width="small" status="alert">
      <BliModalHeader>
        <template #title>
          {{maxLimitReached ? $t('appeal_product.maximum_limit') : $t('appeal_product.submit_appeal')}}
        </template>
      </BliModalHeader>
      <BliModalBody>
        {{maxLimitReached ? $t('appeal_product.maximum_limit_description') : $t('appeal_product.appeal_helptext')}}
        <BliField
          v-if="!maxLimitReached"
          prominence="secondary"
          class="appeal__product_popup_text_field"
          :label="appealReason ? $t('appeal_product.reason') : ''">
          <BliTextArea
            v-model="appealReason"
            :placeholder="$t('appeal_product.appeal_placeholder')"/>
        </BliField>
      </BliModalBody>
      <BliModalFooter>
        <div v-if="!maxLimitReached">
          <BliButton prominence="tertiary" color="common" @click="closeAppealPopup(false)">
            {{$t('appeal_product.close')}}
          </BliButton>
          <BliButton @click="appealProduct">
            {{$t('appeal_product.appeal')}}
          </BliButton>
        </div>
        <div v-else class="appeal__product_popup_footer">
          <BliButton full-width @click="closeAppealPopup(false)">
            {{$t('appeal_product.close')}}
          </BliButton>
        </div>
      </BliModalFooter>
    </BliModal>
  </div>
</template>

<script src="./js/appeal-product-popup.js"></script>

<style lang="scss" scoped>
.appeal__product_popup {
  &_text_field {
    padding-top: 8px;
  }
  &_footer {
    display: contents;
  }
}
</style>
