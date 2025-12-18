<template>
  <div class="fbb__pickup_point_dropdown" id="fbb-pickuppoint-dropdown">
    <BliDropdown v-model="selectedPickupName"
        v-model:active="dropdownActiveNew"
        autoclose
        class="dropdown__select_btn"
        :fixed-tray-height=300
        :float-parent-container="modalContainerRef"
        :ref="'devDropdownFloat' + index">
        <template #trigger>
          <BliDropdownTrigger prominence="secondary"
            v-model="selectedPickupName"
            :label="$t('product-listing.bulk_update.pickup_point')"
            @focus="checkDropdownStatus()">
          </BliDropdownTrigger>
        </template>
        <template #tray-search-bar>
          <BliSearchBar size="small" prominence="secondary">
            <BliTextField :placeholder="$t('product-listing.search-store-warehouse')"
              v-model="searchText"
              @input="callOnDebounce(searchText)"/>
          </BliSearchBar>
        </template>
        <template #tray>
          <BliLists>
            <BliList v-for="(item, index) in allFbbPickupPoints.content" :key="index"
              :value="item.code"
              @click="selectPickupPoint(item)">
              <label>{{item.name}}</label>
              <div>
                {{item.address1}} {{item.address2}}
                {{item.cityName}} {{item.provinceName}}
                {{item.districtName}} {{item.subDistrictName}}
                {{item.zipCode}}
              </div>
            </BliList>
          </BliLists>
        </template>
    </BliDropdown>
    <div v-if="fbbPickupPointDetails.content.length <= 1" class="address">{{address}}</div>
    <div v-if="fbbPickupPointDetails.content.length > 1" class="address">{{address}}</div>
  </div>
</template>
<script type="text/javascript" src="./js/fbb-pickup-point-dropdown.js"></script>
<style type="text/css" lang="scss" scoped>
@import "@/assets/css/sass/components/_wholesaleSection.scss";
.fbb__pickup_point_dropdown {
  .dropdown__select_btn {
    width: 544px;
  }
  .address {
    @include font-normal(-2, 100);
    width: 100%;
    max-width: 340px;
    color: $black-11;
    padding-top: 8px;
    line-height: 1.29
  }
  .error__section {
    @include font-normal(-4, 100);
    color: $red;
    padding: 2px 4px;
  }
  .no__selected {
    color: $breadcrumb-color;
  }
  .pickup__label {
    @include font-semibold(-4, 100);
    color: $cerulean-two;
    border: 1px solid $cerulean-two;
    background-color: $light-blue-background;
    width: 132px;
    border-radius: 8px;
    padding: 0 10px;
    cursor: pointer;
    margin: 0 8px;
  }
}
</style>
