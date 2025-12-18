<template>
  <div id="mweb-pdp-header" class="pdp__viewmode_header">
    <BliHeaderSimple has-back-button @backButtonClick="triggerAction('back')">
      <template #label>
        <div class="pdp__viewmode_header_title">
          <span class="pdp__viewmode_header_title_text">{{title}}</span>
        </div>
      </template>
      <template #trailing-icon>
        <div class="pdp__viewmode_header_title">
          <BliIconSiOpenNew v-if="isPreviewPresent" fill="rgba(0, 0, 0, 0.38)" @click="triggerAction('preview')" />
          <BliIconSiSearch v-if="isSearchPresent" fill="rgba(0, 0, 0, 0.38)" @click="triggerAction('search')"/>
          <div v-if="isEditPresent" class="edit__option" @click="triggerAction('edit')">{{$t('product-detail.edit')}}</div>
        </div>
      </template>
    </BliHeaderSimple>
  </div>
</template>

<script src=".././js/mobile/mweb-pdp-header.js"></script>

<style lang="scss" scoped>
.pdp__viewmode_header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  &_title {
    display: flex;
    align-items: center;
    &_text {
      @include font-bold(0, 100);
      color: $black-modal;
      padding: 4px;
    }
  }
  .edit__option {
    @include font-semibold(3,100);
    margin-left: 5px;
    color: $blue-2;
  }
}
</style>
