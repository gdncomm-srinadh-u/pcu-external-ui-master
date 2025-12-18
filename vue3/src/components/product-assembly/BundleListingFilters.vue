<template>
  <div class="bundle__listing_filters container" id="bundle-listing-filters">
    <div class="bundle__listing_filters_wrpr">
      <div class="left__filter_container">
        <BliDropdown v-model="filterRequestObject.statusSelectedValue">
          <template #trigger>
            <BliDropdownTrigger prominence="secondary" size="small"
              :label="$t('ra_product.status')" v-model="filterRequestObject.statusDropdownValue">
            </BliDropdownTrigger>
          </template>
          <template #tray>
            <BliLists v-model="filterRequestObject.statusSelectedValue">
              <BliList v-for="(item, index) in statusValues" :key="index" :value="item.value"
                @click="getRequestedListing(item.text)">{{$t(item.text)}}</BliList>
            </BliLists>
          </template>
        </BliDropdown>
        <div>
          <BliDropdown v-model:active="showDatePicker" :auto-position="true" flexible-tray-width>
            <template #trigger>
              <BliDropdownTrigger :label="$t('bundle_product.start_date_and_end_date')" v-model="filterRequestObject.dateValue"
                prominence="secondary" size="small" class="date__selection">
                <template #item-trailing>
                  <BliIconSiCalendar />
                </template>
              </BliDropdownTrigger>
            </template>
            <template #tray>
              <BliDatePicker :ranged="true"
                :calendar-end-date="currentDate"
                :i18n="getLanguageKey === 'en' ? 'EN': 'ID'"
                :selected-start-date="selectedStartDate"
                :selected-end-date="selectedEndDate"
                @submit="updateValue" @reset="resetDate"
                @close="toggleDatePicker">
              </BliDatePicker>
            </template>
          </BliDropdown>
        </div>
        <div class="search__field">
          <BliSearchBar clearable prominence="secondary" size="small" @clear="filterRequestObject.searchedText=''; getRequestedListing()">
            <BliTextField :placeholder="$t('bundle_product.search_placeholder')"
              v-model="filterRequestObject.searchedText"
              @keyup.enter="getRequestedListing"
              @input="callOnDebounce()"/>
          </BliSearchBar>
        </div>
        <BliButton class="reset__btn" prominence="tertiary" size="small" :disabled="!enableReset" @click="resetFilters">
          {{$t('bundle_product.reset')}}
        </BliButton>
      </div>
      <div class="right__filter_container">
        <BliButton @click="openCreatePopup" size="small">
          <template #item-leading>
            <BliIconSiPlus fill="#FFFFFF"/>
          </template>
          {{$t(`bundle_product.${getPageNameBasedOnCurrentRoute}`)}}
        </BliButton>
      </div>
    </div>
  </div>
</template>

<script src="./js/bundle-listing-filters.js"></script>

<style lang="scss" scoped>

.bundle__listing_filters {
  display: flex;
  flex-direction: column;
  padding-top: 16px;
  &_wrpr {
    display: flex;
    .left__filter_container {
      width: 75%;
      display: flex;
      column-gap: 12px;
      font-size: 14px;
      .status__option {
        width: 140px;
      }
      .date__selection {
        width: 220px;
      }
      .search__field {
        width: 340px;
        cursor: pointer;
      }
      .reset__btn {
        padding: unset;
      }
    }
    .right__filter_container {
      width: 25%;
      display: flex;
      justify-content: end;
    }
  }
}
</style>
