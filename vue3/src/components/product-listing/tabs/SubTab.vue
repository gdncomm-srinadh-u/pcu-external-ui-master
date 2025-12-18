<template>
  <div class="subtabs__menu" id="subTabs">
    <div class="subtabs__menu_wrpr">
      <BliChips v-model="selectedTab" single-select class="subtabs__menu_wrpr_tab">
      <BliChip v-for="(tabItem,index) in subTabItems" :key="index" :value="tabItem.routeName" @selectChip="tabClick(tabItem.routeName)">
         {{$t('product-listing.'+tabItem.name)}} {{tabItem.name !== 'suspicious-product-list' ? `(${convertCurrency(stockCounts[tabItem.StockCode])})`: ''}}
      </BliChip>
    </BliChips>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.product__creation {
  position: absolute;
  top: 17px;
  right: 5px;
  background-color: $cerulean-two;
  border-radius: 4px;
}
.subtabs__menu {
  position: sticky;
  padding-top: 26px;
  display: flex;
  justify-content: space-between;
  width: 600px;
  background: $white;
  &_rejectedtab {
    padding-bottom: 10px;
  }
  &_wrpr {
    display: flex;
    height: 33px;
    &_tab {
      margin-right: 4px;
    }
  }
}
</style>

<script src="./js/sub-tab.js"></script>
