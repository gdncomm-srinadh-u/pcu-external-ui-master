<template>
  <div
    id="brand-authorisation-filters"
    class="dls__container brand__authorisation_filters"
  >
    <div class="brand__authorisation_filters_left_container">
      <BliDropdown
        v-if="$route.name !== 'upcoming-brands'"
        v-model="selectedStatus">
        <template #trigger>
          <BliDropdownTrigger
            prominence="secondary"
            size="small"
            v-model="selectedStatusText"
            :label="$t('brand_authorisation.status')"
          >
          </BliDropdownTrigger>
        </template>
        <template #tray>
          <BliLists v-model="selectedStatus">
            <BliList
              v-for="(option, index) in getStatusList()"
              mandatory
              :key="index"
              :value="option"
              @click="changeStatus(`brand_authorisation.${option}`)"
            >
              {{$t(`brand_authorisation.${option}`)}}
            </BliList>
          </BliLists>
        </template>
      </BliDropdown>
      <BliSearchBar
        clearable
        prominence="secondary"
        size="small"
        @clear="clearSearchText"
      >
        <BliTextField
          :placeholder="$t('brand_authorisation.search_brand_name')"
          v-model="searchText"
          @keyup="callOnDebounce"
        />
      </BliSearchBar>
      <div
        class="brand__reset_btn"
        :class="{'brand__reset_btn_disabled': !(searchText || selectedStatusText)}"
        @click="resetFilters"
      >
        {{$t('bundle_product.reset')}}
      </div>
    </div>
    <BliTooltip
      v-if="!isBrandAuthCreateEligible"
      position="bottom-left"
    >
      <template #label>
        <BliButton
          size="small"
          :disabled="!isBrandAuthCreateEligible"
          @click="goToBrandAuthorisationDetail"
        >
          <template #item-leading>
            <BliIconSiPlus/>
          </template>
          {{$t('brand_authorisation.request_brand_authorisation')}}
        </BliButton>
      </template>
      <template #content>
        {{$t('brand_authorisation.brand_auth_limit_reached')}}
      </template>
    </BliTooltip>
    <div v-else>
      <BliButton
        size="small"
        @click="goToBrandAuthorisationDetail"
      >
        <template #item-leading>
          <BliIconSiPlus/>
        </template>
        {{$t('brand_authorisation.request_brand_authorisation')}}
      </BliButton>
    </div>
  </div>
</template>
<script type="text/javascript" src="./js/brand-authorisation-filters.js"></script>

<style type="text/css" lang="scss" scoped>
.brand__authorisation_filters {
  padding: 16px 0;
  display: flex;
  column-gap: 16px;
  justify-content: space-between;
  &_left_container {
    display: flex;
    column-gap: 16px;
    .brand__reset_btn {
      @include font-semibold(-2, 100);
      color: $cerulean;
      cursor: pointer;
      padding-top: 8px;
      &_disabled {
        color: $gray-9;
        cursor: not-allowed;
      }
    }
  }
}
</style>