<template>
  <div v-if="!selectedFilterData && l3ApiSuccess && !(productTableData && productTableData.content && productTableData.content.length)">
    <BliEmptyState :image-src="$imgPath.brandNotFound" image-alt="brand-not-found">
      <template #empty-state-title>
        {{$t('promote-store.empty-state-product-qr-text')}}
      </template>
      <template #empty-state-button>
        <BliButton class="product__qr_empty_state_text" @click="addProduct()">{{$t('promote-store.empty-state-product-qr-button')}}</BliButton>
      </template>
    </BliEmptyState>
  </div>
  <div v-else id="product-qr-table" class="product__qr_table">
    <div class="product__qr_table_filter">
      <div class="product__qr_table_filter_search">
        <BliSearchBar :clearable="false" prominence="secondary" size="small">
          <BliTextField
            v-model="searchKeyword"
            :placeholder="$t('product-listing.search-by-product-name-or-sku')"
            @input="callOnDebounce($event)"
          />
        </BliSearchBar>
      </div>
      <category-filter class="product__qr_table_filter_category"
        :isNotShowTooltip="true"
        :categoryCodes="selectedCategories"
        :categoryHeight="'height: 310px;width: 328px;'"
        :categoryBtnPromoteStore="!selectedCategories.length? 'category__btn_promote_store': ''"
        @categoryFilterData="setSelectedCategoryCode"/>
      <div class="product__qr_table_filter_pickup_point">
        <BliDropdown
          class="product__qr_table_filter_pickup_point_dropdown"
          v-model="selectedPickUpPoint"
          :autoclose="false"
        >
          <template #trigger>
            <BliDropdownTrigger
              v-model="selectedPickUpPoint"
              prominence="secondary"
              size="small"
              :label="$t('ra_product.pickup_point_heading')"
              @focus="getPickUpPoints"
            >
            </BliDropdownTrigger>
          </template>
            <template #tray-search-bar>
            <BliSearchBar :clearable="false" size="small" prominence="secondary">
              <BliTextField
                v-model="searchKeyForPickupPoint"
                :placeholder="$t('search-product.search')"
                @input="callOnPickupPointDebounce($event)"
              />
            </BliSearchBar>
          </template>
          <template #tray>
            <BliLists
              v-if="pickUpPointFilterValues.length"
              v-model="selectedPickUpPoint"
              multi-select
            >
              <BliList
                v-for="(pickupPoint, index) in pickUpPointFilterValues"
                :key="index" :value="pickupPoint.code"
                @click="selectPickUpPoints(pickupPoint, 'selectPickupPoint')"
              >
                {{ pickupPoint.name}}
              </BliList>
            </BliLists>
          </template>
        </BliDropdown>
      </div>
      <div
        v-if="showResetButton"
        class="product__qr_table_filter_reset"
        @click="resetFilters()">
        {{$t('product-suspension.reset')}}
      </div>
    </div>
    <BliBanner v-if="searchKeyword.length" class="info__ticker" status="info" full-width>
       {{$t('promote-store.product-qr-ticker')}}
    </BliBanner>
    <div class="selected__limits">
      <div>{{ getTotalProductAndVariantSelectedCounts }} {{ $t('product-listing.selected') }}</div>
      <div v-if="getMaxSelectionStatus" class="limit__wpr">
        <BliTooltip position="bottom-right">
          <template #label>
            <span>
              <BliIconSiAlert height="20" width="20" fill="#FF7F00" />
            </span>
          </template>
          <template #content v-if="!bulkQrInProgress">
            {{$t('promote-store.product-threshold-reached')}}
          </template>
        </BliTooltip>
      </div>
    </div>
    <div class="product__qr_table_component">
      <product-qr-table-component
        :selectedProductQrType="selectedProductQrType"
        :productTableData="productTableData"
        :selectedProducts="selectedProducts"
        @getVariantData="getVariantData"
        @selectProduct="selectProduct"
        @selectAllProducts="selectAllProducts"
        @selectItem="selectItem"
      />
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/product-qr-table.js"></script>

<style lang="scss" scoped>
.product__qr_table {
  &_filter {
    margin: 15px 0;
    display: flex;
    gap: 12px;
    align-items: center;
    &_search {
      width: 214px;
    }
    &_category, &_pickup_point {
      width: 200px;
      z-index: 0;
    }
    &_pickup_point {
      @include font-normal(-2, 100);
    }
    &_reset {
      @include font-semibold(-2, 100);
      margin-left: 6px;
      color: $blue-2;
      cursor: pointer;
    }
  }
  .selected__limits {
    display: flex;
    justify-content: flex-start;
    @include font-normal(-1, 100);
    color: $black-60;
    padding: 0 0 9px 5px;
    .limit__wpr {
      padding-left: 9px;
    }
  }
  &_component {
    margin-bottom: 16px;
    max-height: 508px;
    overflow-y: scroll;
  }
  .info__ticker {
    margin-bottom: 12px;
  }
}
</style>
<style lang="scss">
.product__qr_table {
  &_filter {
    &_pickup_point {
      &_dropdown {
        .blu-dropdown__value {
          text-overflow: ellipsis;
          overflow: hidden;
        }
      }
    }
  }
}
</style>
