<template>
  <div id="qr-pickup-point" class="store__pp">
    <div v-if="isFbbSeller" class="tab__wpr">
      <BliTabs class="tab_items"
        variant="fixed"
      >
        <BliTab v-for="(tab, idx) in storeTabs" :key="idx"
          :title="tab.name"
          :value="idx"
          @click="ppTabClick"
        />
      </BliTabs>
    </div>
    <div v-if="!showResetButton && pickupPointApiSuccess && !(getCountsBasedOnTab.content && getCountsBasedOnTab.content.length)">
      <BliEmptyState :image-src="$imgPath.noPickupPointNew" image-alt="no-pickup-point">
        <template #empty-state-title>
          {{$t('promote-store.empty-state-store-qr-text')}}
        </template>
        <template #empty-state-button>
          <BliButton @click="setPickupPoint()">{{$t('promote-store.empty-state-store-qr-button')}}</BliButton>
        </template>
      </BliEmptyState>
    </div>
    <div v-else >
      <div class="filter__select_all">
        <div class="filter__selection">
          <div class="selection">
            <BliCheckbox
              v-model="selectAll"
              :disabled="!(getCountsBasedOnTab.content && getCountsBasedOnTab.content.length)"
              :indeterminate="isPartiallySelected"
              @update:modelValue="toggleSelectAll"/>
            <div class="selection__count">
              <span v-if="selectAll"> {{selectAllTotalItemsCount}}</span>
              <span v-else>{{Object.keys(selectedPickupPoints).length}}</span> {{ $t('product-listing.selected') }}
              <span v-if="checkMaxSelectionLimit">
                <BliTooltip type="bottom-center">
                  <template #label>
                    <span class="selection__max_select">
                      <BliIconSiAlert height="20" width="20" fill="#FF7F00" class="icon"/>
                    </span>
                  </template>
                  <template #content v-if="!bulkQrInProgress">
                    {{$t('promote-store.pickup-point-threshold-reached')}}
                  </template>
                </BliTooltip>
              </span>
            </div>
          </div>
        </div>
        <div class="filter__wpr">
          <div class="filters">
            <div v-if="getBusinessPartner.company.cncActivated && selectedFilterData.selectedTab === 0" class="cnc__filter">
              <BliDropdown v-model="selectedFilterData.cncFilter" @update:modelValue="updateStoreList('cncFilter')">
                <template #trigger>
                  <BliDropdownTrigger
                    :model-value="$t(selectedFilterData.cncFilter[0].text)"
                    :label="$t('promote-store.click-and-collect')"
                    prominence="secondary"
                    size="small"
                  />
                </template>
                <template #tray>
                  <BliLists v-model="selectedFilterData.cncFilter">
                    <BliList v-for="(item, index) in cncFilterData" :value="item" :key="index">
                      {{$t(item.text)}}
                    </BliList>
                  </BliLists>
                </template>
              </BliDropdown>
            </div>
            <div class="pp__search">
              <BliSearchBar prominence="secondary" size="small" :clearable="false">
                <BliTextField
                  :placeholder="$t('ra_product.search_pickup')"
                  v-model="selectedFilterData.ppSearchValue"
                  @input="callOnDebounce($event)"
                />
              </BliSearchBar>
            </div>
            <div
              v-if="showResetButton"
              class="reset"
              @click="resetFilters()">
                {{$t('product-suspension.reset')}}
            </div>
          </div>
        </div>
      </div>
      <pickup-point-table
        :pickupPointsList="getCountsBasedOnTab.content"
        :selectedPickupPoints="selectedPickupPoints"
        :maxSelectionLimitReached="checkMaxSelectionLimit"
        @selectPickupPoint="selectPickupPoint"/>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/qr-pickup-point.js"></script>
<style type="text/css" lang="scss" scoped>
.store__pp {
  .tab__wpr {
    .tab_items{
      width: 295px;
    }
    border-bottom: 1px solid $border-light-gray;
  }
  .filter__select_all {
    display: flex;
    justify-content: space-between;
  }
  .filter__wpr {
    padding: 9px 0;
    .filters {
      display: flex;
      justify-content: end;
      .cnc__filter {
        @include font-normal(-2, 100);
        color: $black-medium;
        width: 132px;
        margin-right: 8px;
      }
      .pp__search {
        width: 210px;
      }
      .reset {
        @include font-semibold(-2, 100);
        color: $blue-2;
        margin: 6px 0 0 8px;
        cursor: pointer;
      }
    }
  }
  .filter__selection {
    padding: 10px 0;
    display: flex;
    justify-content: space-between;
    .selection {
      display: flex;
      @include font-normal(0, 100);
      &__count {
        color: $black-60;
        padding: 6px 5px 0 9px;
      }
      &__max_select {
        position: relative;
        .icon {
          position: absolute;
          bottom: -4px;
          left: 6px;
        }
      }
      .warning__content {
        @include font-normal(-2, 100);
      }
    }
  }
}
</style>
