<template>
  <div id="bulk-product-sub-tab" class="bulk__sub_tabs">
    <BliChips v-model="selectedTab" :mandatory="true" single-select>
      <BliChip v-for="(subTab, index) in bulkProductSubTabs" :key="index" :value="subTab.routeName" @selectChip="pageSelected"
        class="bulk__sub_tabs_tab">
        {{$t(`bulk_product.${subTab.subTabId}`)}}
        <template #item-trailing>
          <BliBadge notification v-if="checkMultiPickupEnabled()  && index === 1 && mainTabId === 'upload_product'">
            {{$t('add-new-product.new')}}
          </BliBadge>
        </template>
      </BliChip>
    </BliChips>
    <ProductLimit v-if="getBusinessPartner.productLimitEnabled && getFeatureSwitchData.productLimitThreshold && getPrimaryFilterCounts"/>
  </div>
</template>

<script type="text/javascript" src="./js/bulk-product-sub-tabs.js"></script>

<style lang="scss" scoped>
.bulk__sub_tabs {
  width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  column-gap: 5px;
}
</style>
