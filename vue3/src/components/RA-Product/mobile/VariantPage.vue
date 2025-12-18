<template>
  <div id="variant-page">
    <BliModal mobile-fullscreen :active="visibleModal">
      <BliModalBody>
        <variant-search-page v-if="openSearchPage" :requestBody="l5ListRequest" :isNeedCorrection="isNeedCorrection"
          @closeSearchPage="closeSearchPage"/>
        <BliHeaderSimple has-back-button @backButtonClick="$emit('closeVariantPage')">
          <template #label>
            <span>{{$t('product-detail.price-stock')}}</span>
          </template>
          <template #trailing-icon>
            <div v-if="getDeviceType() !== 'Mobileweb'" @click="editVariantSection()">
              <BliButton prominence="tertiary" class="variant__page_edit" color="info"> {{$t('product-detail.edit')}} </BliButton>
            </div>
            <div @click="openVariantSearchPage()">
              <BliIconSiSearch />
            </div>
          </template>
        </BliHeaderSimple>
        <div class="variant__page_count">
          ({{getItemSkuInfo.itemCount}}) {{$t('product-detail.variants')}}
        </div>
        <div v-for="(item, index) in variantItemMap" :key="index" b-overflow-y>
          <variant-section-mpp-off v-if="!checkMultiPickupEnabled()" :item="item" :index="index" />
          <variant-section-mpp-on v-else :item="item" :index="index" />
        </div>
        <div class="variant__page_pagination">
          <BliPagination v-if="getL5Variants.metadata.totalItems >= getL5Variants.metadata.size"
            v-model="pageNumber"
            size="small"
            :total="Math.ceil(getL5Variants.metadata.totalItems/getL5Variants.metadata.size)"
            @update:current="gotoPage"/>
        </div>
      </BliModalBody>
    </BliModal>
  </div>
</template>
<script type="text/javascript" src="../js/mobile/variant-page.js"></script>
<style lang="scss">
.variant__page {
  overflow-y: scroll ;
  &_edit {
    @include font-semibold(2, 100);
    color: $cerulean-two;
  }
  &_count {
    padding: 16px 16px 0;
    color: $black-11;
  }
  &_header {
    display: inline-block;
    z-index: 1 !important;
  }
  &_pagination {
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
.pdp__viewmode_header {
  display: none;
}
.mweb__pdp {
  overflow-y: unset;
}
.variant__details_img {
  width: 19.1%;
  img {
    width: 60px;
    height: 60px;
  }
}
</style>
