<template>
  <div class="pickup__point_dropdown" id="pickuppoint-dropdown">
    <div class="dropdown__select">
      <BliDropdown v-model="selectedPickupName"
        v-model:active="dropdownActiveNew"
        autoclose
        class="dropdown__select_btn"
        flexible-tray-width	
        :fixed-tray-height=300
        :float-parent-container="modalContainerRef"
        :ref="'devDropdownFloat' + index"
        :class="{'same__pp': selectedRadioIndex}"
        :auto-position="true"
        :disabled="isDropdownDisabled"
        @endOfScroll="getUpdatedPickupPointsOnscroll()">
        <template #trigger>
          <BliDropdownTrigger prominence="secondary"
            v-model="selectedPickupName"
            :label="$t('product-listing.bulk_update.pickup_point')"
            :error="showError[index]" help-text-status="error"
            @focus="checkDropdownStatus()">
            <template v-if="showError[index]" #help-text>
              {{$t('product-detail.empty-error')}}
            </template>
          </BliDropdownTrigger>
        </template>
        <template #tray-search-bar>
          <BliSearchBar :clearable="false" size="small" prominence="secondary">
            <BliTextField :placeholder="$t('product-listing.search-store-warehouse')"
              v-model="searchText"
              @input="callOnDebounce"/>
          </BliSearchBar>
        </template>
        <template #tray>
          <BliLists class="dropdown__list" :class="{'dropdown__list_same__pp': !selectedRadioIndex}"
            v-model="selectedPickupName">
            <BliList v-for="(item, index) in allPickupPointsInfo.content" :key="index"
              :value="item.name"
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
      <div v-if="showNoPinPointWarning && selectedRadioIndex" class="pin__point_warning">
        {{$t('add-new-product.pin-point-not marked')}}
        <a :href="getPinPointPageUrl(selectedPickupCode)" aria-label="Pin-point page url" target="_blank" rel="noopener noreferrer">
          {{$t('add-new-product.warning-pin-point-link-text')}}
        </a>
      </div>
      <div class="address">{{address}}</div>
      <div v-if="showDefaultCheckbox" class="pickup__point_dropdown_default"
        :class="{'pickup__point_dropdown_single': singlePickupPopupDetails.content.length <= 1}">
        <BliCheckbox v-model="checkDefaultCheckbox"
          @update:modelValue="updateDefaultAddress(checkDefaultCheckbox)"
          :disabled="!selectedPickupName || isDefaultAddress">
          {{$t('product-detail.default-location')}}
        </BliCheckbox>
      </div>
    </div>
  </div>
</template>
<script type="text/javascript" src="./js/pickup-point-dropdown.js"></script>
<style type="text/css" lang="scss" scoped>
.pickup__point_dropdown {
  .dropdown__select {
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    margin: 10px 0 0 4px;
    &_btn {
      width: 544px;
    }
    .same__pp {
      width: 288px;
    }
    .pin__point_warning {
      @include font-normal(-4, 100);
      color: $turmeric-yellow;
      line-height: 16px;
    }
  }
  &_default {
    @include font-normal(0, 100);
    color: $breadcrumb-color;
    margin-top: 8px;
    cursor: pointer;
    &_below {
      display: flex;
    }
  }
  &_single {
    margin-left: 0px;
  }
  .address {
    @include font-normal(-2, 100);
    width: 100%;
    max-width: 340px;
    color: $black-11;
    padding-top: 8px;
    line-height: 1.29
  }
  .dropdown__list {
    width: 274px;
    &_same__pp {
      width: 527px;
    }
  }
}
</style>
