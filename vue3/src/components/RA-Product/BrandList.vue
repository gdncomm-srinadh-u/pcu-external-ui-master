<template>
  <div class="brand__list_popup">
    <BliModal :active="visibleModal" width="large">
      <BliModalHeader @close="hideBrandListPopUp()">
        <template #title>
          {{$t('add-brand.view-active-brands')}}
        </template>
      </BliModalHeader>
      <BliModalBody>
        <div class="brand__list_popup_info">
          {{`${$t('add-brand.active-brand-count')} ${getAvailableBrandList.metadata.totalItems} ${$t('add-brand.check-brand')}`}}
        </div>
        <div class="brand__list_popup_search">
          <BliField prominence="secondary" size="small" :clearable="false">
            <template #item-leading>
              <BliIconSiSearch />
            </template>
            <BliTextField v-model="brandListObj.searchValue" :placeholder="$t('add-brand.brand-list-placeholder')"
              @keyup.enter="searchBrand()" />
          </BliField>
        </div>
        <div v-if="showLoader" class="brand__list_popup_loader">
          <section-loader></section-loader>
        </div>
        <div v-else class="brand__list_popup_detail">
          <div class="brand__list_popup_detail_item"
            v-for="(brand, index) in getAvailableBrandList.content"
            :key="index">
            <div class="brand__list_popup_detail_item_name">
              {{brand.brandName}}
            </div>
          </div>
        </div>
      </BliModalBody>
      <BliModalFooter>
        <BliPagination size="small"
          :current="brandListObj.page"
          :total="Math.ceil(getAvailableBrandList.metadata.totalItems / getAvailableBrandList.metadata.size)"
          :endless="false"
          @update:current="getBrandList" >
        </BliPagination>
        <BliPaginationInput size="small"
          :clearable="false"
          :current="brandListObj.page"
          :total="Math.ceil(getAvailableBrandList.metadata.totalItems / getAvailableBrandList.metadata.size)"
          @update:current="getBrandList">
        </BliPaginationInput>
      </BliModalFooter>
    </BliModal>
  </div>
</template>

<script type="text/javascript" src="./js/brand-list.js"></script>

<style lang="scss" scoped>
.brand__list_popup {
  &_info {
    @include font-blue3-normal(-2, 100);
    color: $black-modal;
  }
  &_search {
    margin-top: 20px;
    width: 304px;
  }
  &_detail {
    margin-top: 8px;
    &_item {
      padding: 6px 0;
      border-bottom: 1px solid $border-light-gray;
      &_name {
        padding: 8px 0 8px 8px;
        border-radius: 8px;
        &:hover {
          background: $selected-background-color;
        }
      }
    }
  }
}
</style>
