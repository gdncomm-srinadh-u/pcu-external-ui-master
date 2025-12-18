<template>
  <div id="brand-list-mobile" class="brand__list_mobile">
    <BliModal :bli-active.sync="visibleModal" placement="mobile-bottom">
      <BliModalContainer class="brand__list_mobile_container">
        <BliModalClose @close="closeBrandListMobile()"/>
        <BliField custom-icon @iconClick="searchBrand()">
          <BliIconSearch slot="icon" />
          <BliInput
            v-model="brandListObj.searchValue"
            :placeholder="$t('add-brand.brand-list-placeholder')"
            @keyup.enter="searchBrand()" />
        </BliField>
        <div id="available-brands-list" @scroll="scrollBrandsMore()">
          <BliList>
            <BliListContent
              v-for="(brand, index) in getAvailableBrandList.content"
              :key="index">
              {{brand.brandName}}
            </BliListContent>
          </BliList>
        </div>
      </BliModalContainer>
    </BliModal>
  </div>
</template>

<script>
import shared from '../js/brand-list'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss">
.brand__list_mobile {
  z-index: 101;
  position: relative;
  &_container {
    padding: 16px;
  }
  #available-brands-list {
    overflow-y: scroll;
    height: 286px;
  }
}
</style>
