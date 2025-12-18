<template>
  <div id="restricted-keyword-popup" class="restricted__keyword_popup">
    <BliModal :active="visibleModal" type="status" status="info" width="small">
      <BliModalHeader>
        <template #title>
          {{$t('ra_product.contains_restricted_keyword')}}
        </template>
      </BliModalHeader>
      <BliModalBody>
        <div class="restricted__keyword_popup_container_help_text">{{$t('ra_product.please_change_words')}}</div>
        <div class="restricted__keyword_popup_container_list">
          <div v-for="(keyword, index) in restrictedKeywords" :key="index"
            class="keywords">
            {{keyword.toUpperCase()}}
          </div>
        </div>
        <div class="restricted__keyword_popup_container_help_text">{{$t('ra_product.check_terms_and_conditions')}}</div>
      </BliModalBody>
      <BliModalFooter>
        <BliButton @click="closePopup">
          {{$t('add-new-product.close')}}
        </BliButton>
      </BliModalFooter>
    </BliModal>
  </div>
</template>

<script>
import shared from './js/restricted-keyword-warning-popup'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss" scoped>

  .restricted__keyword_popup_container {
    &_help_text {
      @include font-blue3-normal(-2, 100);
      color: $gray-modal;
    }
    &_list {
      border: 1px solid $light-border-grey;
      border-radius: 8px;
      margin: 16px 0;
      max-height: 168px;
      overflow-y: scroll;
      .keywords {
        padding: 12px 8px;
        @include font-blue3-normal(-2, 100);
        border-bottom: 1px solid $light-border-grey;
        color: $gray-modal;
        &:last-child {
          border-bottom: unset;
        }
      }
    }
  }
</style>
