<template>
  <div id="excluded-category-popup" class="excluded__category">
    <BliModal :active="true" width="medium">
      <BliModalHeader @close="closeExcludedCategoryPopUp">
        <template #title>
          {{$t('add-bulk-product.excluded-category-list')}}
        </template>
      </BliModalHeader>
      <BliModalBody class="excluded__category_content">
        <div class="excluded__category_content_tree">
          <ul v-for="(parent, index) in getCategoryListForGenericTemplate" :key="index">
            <excluded-category-tree
              :nodes="parent.children"
              :label="getCategoryName(parent)"/>
          </ul>
        </div>
      </BliModalBody>
      <BliModalFooter>
        <BliButton @click="closeExcludedCategoryPopUp">
          {{$t('add-new-product.back')}}
        </BliButton>
      </BliModalFooter>
    </BliModal>
  </div>
</template>
<script src="./js/excluded-category-pop-up.js"></script>
<style lang="scss" scoped>
.excluded__category {
  &_content {
    position: relative;
    &_tree {
      max-height: 295px;
      overflow-y: auto;
    }
  }
}
</style>
