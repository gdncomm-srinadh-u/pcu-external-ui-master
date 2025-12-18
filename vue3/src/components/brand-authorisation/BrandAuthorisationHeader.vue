<template>
  <div
    id="brand-authorisation-header"
    class="brand__authorisation_header"
  >
    <div class="dls__container brand__authorisation_header_data"> 
      <div class="brand__authorisation_header_data_title">
        {{$t('brand_authorisation.brand_authorisation')}}
      </div>
      <BliTabs
        v-model="selectedTab"
        variant="fixed"
        class="brand__authorisation_header_data_tabs"
      >
        <BliTab
          v-for="(item, index) in tabsList"
          :key="index"
          :value="index+1"
          :title="$t(`brand_authorisation.${item.value}`)"
          @click="tabClick(index)"
        >
        </BliTab>
      </BliTabs>
    </div>
  </div>
</template>
<script type="text/javascript" src="./js/brand-authorisation-header.js"></script>

<style type="text/css" lang="scss" scoped>
.brand__authorisation_header {
  border-bottom: 1px solid $border-gray;
  &_data {
    display: flex;
    height: 40px;
    &_title {
      @include font-semibold(4,100);
      padding: 8px 13px 0 0;

    }
    &_tabs {
      width: 500px;
    }
  }
}
</style>
