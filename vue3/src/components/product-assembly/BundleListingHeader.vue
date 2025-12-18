<template>
  <div class="bundle__listing_header" id="bundle-listing-header">
    <div v-if="isBreadcrumbs" class="bundle__listing_header_breadcrumbs">
      <breadcrumbs-component
        :breadcrumbsList="getBreadcrumbsPath"/>
    </div>
    <div class="bundle__listing_header_content container">
      <div class="header__title" :class="{'header_width': getLanguageKey !== 'en'}">
        {{$t(`bundle_product.${headerTitle}`)}}
      </div>
      <BliTabs v-if="showHeaderTabs" class="bundle__listing_header_tabs" v-model="selectedTab" size="medium" variant="fixed">
        <BliTab v-for="(tab, idx) in listingTabs"
          :key="idx"
          :value="idx+1"
          :title="$t(`bundle_product.${tab.tabId}`)"
          @click="tabClick(idx)">
        </BliTab>
      </BliTabs>
    </div>
    <hr :class="{'transfer__request': !showHeaderTabs}">
  </div>
</template>

<script src="./js/bundle-listing-header.js"></script>

<style lang="scss" scoped>
.bundle__listing_header {
  &_content {
    display: flex;
  }
  hr {
    margin-top: -1px;
    border: 1px solid $light-border-grey;
  }
  &_tabs {
    width: 420px;
  }
  &_breadcrumbs {
    padding-top: 12px;
    @include font-normal(-4, 100);
  }
  .transfer__request {
    margin-top: 8px;
  }
  .header__title {
    margin-top: 16px;
    width: 228px;
    @include font-semibold(4,100);
  }
  .header_width {
    width: 294px
  }
}
</style>
