<template>
  <div id="bulk-product-tab" class="bulk__product">
    <div class="bulk__product_wrapper container">
      <div class="bulk__product_content">
        <div class="bulk__product_content_heading">
          {{ $t(`bulk_product.mass_action`) }}
        </div>
        <BliTabs variant="scrollable" v-model="selectedTab"
          class="bulk__product_tabs"
          :class="[bulkProductMainTabs.length <= 2 ? 'bulk__product_tabs_2' : 'bulk__product_tabs_3']">
          <BliTab v-for="(tab, idx) in bulkProductMainTabs"
            :key="idx"
            :value="idx + 1"
            :title="$t(`bulk_product.${tab.tabId}`)"
            @click="tabClick(idx)">
            <template #trailing-area>
              <BliBadge notification v-if="tab.tabId === 'upload_from_marketplace'">{{$t('other_marketplace.new')}}</BliBadge>
          </template>
          </BliTab>
        </BliTabs>
      </div>
      <div v-if="isOtherMarketPlaceUploadEnabled && selectedTab === 2" class="bulk__product_banner">
        <div class="bulk__product_banner_content">
          <img :src="$imgPath.otherMarketPlaceLearning" width="24" height="24"/>
          <div>
            {{ $t('other_marketplace.learn_more') }}
            <span class="bulk__product_banner_content_link" @click="redirectToLearnMore">{{$t('other_marketplace.learn_more_link')}}</span>
          </div>
        </div>
      </div>
    </div>
    <hr>
    <bulk-product-sub-tabs v-if="tab !== 'upload_from_marketplace'" class="sub__tabs" :key="tab" :mainTabId="tab"/>
    <BliBanner v-if="isPPAccessFeatureAndMultiPickupEnabled() && tab !== 'upload_from_marketplace'"
      class="bulk__product_tabs_banner dls__container" full-width>
      {{$t('bulk_product.upload_template_access_ticker')}}
    </BliBanner>
  </div>
</template>

<script type="text/javascript" src="./js/bulk-product-tabs.js"></script>

<style lang="scss" scoped>

.bulk__product {
  &_wrapper {
    display: flex;
    justify-content: space-between;
  }
  &_content {
    display: flex;
    margin: 0;
    &_heading {
      align-self: center;
      width: 150px;
      @include font-semibold(4,100);
    }
  }
  hr {
    margin-top: -1px;
    border: 1px solid $light-border-grey;
  }
  &_tabs {
    &_2 {
      width: 320px;
    }
    &_3 {
      width: 510px;
    }
  }
  .sub__tabs {
    margin-top: 16px;
    margin-bottom: 16px;
  }
    &_banner {
      display: flex;
      margin: 8px 0;
      padding: 8px;
      gap: 8px;
      border-radius: 8px;
      border: 1px solid $border-low-blue;
      background: $selected-background-color;
      &_content {
        @include font-semibold(-2, 100);
        display: flex;
        align-items: center;
        gap: 8px;
        height: 24px;
        width: 356px;
        &_link {
          color: $blue-2;
          cursor: pointer;
        }
      }
    }
}
</style>
