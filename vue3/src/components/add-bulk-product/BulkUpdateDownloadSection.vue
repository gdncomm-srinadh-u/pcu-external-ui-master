<template>
  <div id="bulk-update-download" class="bulk__download_update">
    <user-pic-pickup-point-popup
      v-if="openPickupPointPopUp"
      :selectedPickupPoints="selectedPickUpPoint"
      @close="togglePickupPointPopup"
      @savePickupPoints="savePickupPointsFromPopup"
    />
    <div class="bulk__download_update_container">
      <div class="bulk__download_options">
        <div class="bulk__download_options_heading">{{$t('product-listing.bulk_update.radio_heading')}}</div>
        <div class="bulk__download_options_list">
          <div v-for="(item, index) in getUpdatedOptions(bulkUpdateOptions)" :key="index" class="list__item">
            <BliRadio v-if="!item.isDisabled" v-model="selectedValue" :value="item.value" @update:modelValue="resetFilterOnChangeBulkOption()">
              {{$t(item.text)}}
              <div v-if="item.text === 'product-listing.regular'" class="show__on_hover">
                <div v-for="(priceItem, index) in priceEditableInfoList" :key="index" class="show__on_hover_item">
                  <label :for="priceItem.name">{{ priceItem.name }}</label>
                  <BliBadge v-if="priceItem.isEditable" color="green" prominence="secondary">{{ $t('product-listing.bulk_update.editable') }}</BliBadge>
                </div>
              </div>
              <div v-if="item.text === 'product-listing.delete'" class="show__on_hover">
                <div v-for="(deleteItem, index) in deleteEditableInfoList" :key="index" class="show__on_hover_item">
                  <label :for="deleteItem.name">{{ deleteItem.name }}</label>
                  <BliBadge v-if="deleteItem.isEditable" color="green" prominence="secondary">{{ $t('product-listing.bulk_update.editable') }}</BliBadge>
                </div>
              </div>
              <div v-if="item.text === 'product-listing.basic-info'" class="show__on_hover">
                <div v-for="(basicInfoItem, index) in basicInfoEditableInfoList" :key="index" class="show__on_hover_item">
                  <label :for="basicInfoItem.name">{{ $t(`bulk_update.${basicInfoItem.name}`) }}</label>
                  <BliBadge v-if="basicInfoItem.isEditable" color="green" prominence="secondary">{{ $t('product-listing.bulk_update.editable') }}</BliBadge>
                </div>
              </div>
            </BliRadio>
          </div>
        </div>
      </div>
      <div v-if="selectedValue === 'regular' || selectedValue === 'basicInfo'" class="download__section">
        <div class="download__section_filters">
          <div class="download__section_filters_cat">
            <div>{{$t('product-listing.bulk_update.category')}}</div>
            <category-filter
              :key="selectedValue"
              :categoryCodes="selectedCategories"
              :selectedCategoryDetails="selectedCategoryDetails"
              :isNotShowLabel="true"
              :isNotShowTooltip="true"
              @categoryFilterData="setSelectedCategoryCode"/>
          </div>
          <div class="download__section_filters_filter">
            <div>{{$t('product-listing.bulk_update.filter')}}</div>
            <BliDropdown
              v-model="selectedPromos"
              :autoclose="false"
              @update:modelValue="setSelectedPromos">
              <template #trigger>
                <BliDropdownTrigger prominence="secondary"
                  size="small"
                  v-model="selectedPromos">
                </BliDropdownTrigger>
              </template>
              <template #tray>
                <BliLists v-if="promoListFilterValues.length" v-model="selectedPromos" multi-select>
                  <BliList
                    v-for="(promoItem, index) in promoListFilterValues"
                    :key="index"
                    :value="$t(promoItem.name)"
                    @listClick="selectedFilterValue(promoItem.code, 'selectedPromos')">
                    {{$t(promoItem.name)}}
                  </BliList>
                </BliLists>
              </template>
            </BliDropdown>
          </div>
          <div class="download__section_filters_pickup">
            <div>{{$t('product-listing.bulk_update.pickup_point')}}</div>
            <BliDropdown
              v-model="selectedPickUpPointName"
              :autoclose="false">
              <template #trigger>
                <BliDropdownTrigger prominence="secondary"
                  size="small"
                  v-model="selectedPickUpPointName"
                  @focus="togglePickupPointPopup()">
                </BliDropdownTrigger>
              </template>
            </BliDropdown>
          </div>
        </div>
      </div>
        <div class="download__section_action">
          <BliButton
            @click="selectedValue==='regular' || selectedValue==='basicInfo' ? checkDownloadInQueue() : downloadTemplateByType(selectedValue)"
            class="download__section_action_btn">
              <BliIconSiDownload height="24" width="24"/> {{$t('product-listing.download-template')}}
          </BliButton>
        </div>
    </div>
  </div>
</template>

<script src="./js/bulk-update-download-section.js"></script>

<style type="text/css" lang="scss">
.bulk__download_update {
  &_container {
    max-width: 896px;
    padding: 16px 24px;
    border: 1px solid $light-border-grey;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    row-gap: 16px;
  }
  .bulk__download_options {
    display: flex;
    flex-direction: row;
    column-gap: 24px;
    &_heading {
      @include font-semibold(0, 100);
      color: $black-87;
      display: flex;
      align-items: center;
    }
    &_list {
      display: flex;
      column-gap: 8px;
      &_item {
        position: relative;
      }
    }
    .show__on_hover {
      display: none;
      row-gap: 8px;
      @include font-normal(-2, 100);
      &_item {
        display: flex;
        justify-content: space-between;
      }
    }
    .blu-radio:hover .show__on_hover:has(div) {
      display: flex;
      flex-direction: column;
      position: absolute;
      z-index: 5;
      margin-top: 10px;
      box-shadow: 0 0 16px -4px $black-12;
      border-radius: 8px;
      width: 232px;
      background: $white;
      padding: 16px;
    }
  }
  .download__section {
    &_filters {
      display: flex;
      flex-direction: column;
      row-gap: 16px;
      &_cat, &_filter, &_pickup {
        display: flex;
        flex-direction: row;
        column-gap: 24px;
      }
      &_cat {
        .category_filter__wpr .category__menu {
          &_tree {
            min-width: 588px;
          }
        }
      }
      >div {
        display: flex;
        >:first-child {
          width: 235px;
          color: $breadcrumb-color;
          @include font-semibold(0, 100);
        }
        >:nth-child(2) {
          flex-grow: 1;
          max-width: 589px;
        }
      }
    }
    &_action {
      display: flex;
      justify-content: end;
      margin-top: 24px;
      &_btn {
        display: flex;
        column-gap: 8px;
        width: 186px;
      }
    }
  }
}
</style>
