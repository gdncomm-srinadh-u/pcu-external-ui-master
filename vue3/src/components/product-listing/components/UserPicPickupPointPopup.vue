<template>
  <div id="pickup-point-filter-popup" class="pickup__point_filter_popup">
    <BliModal :active="visibleModal" width="medium">
      <BliModalHeader @close="closePopUp">
        <template #title>
          <div> {{ $t('product-listing.pp_pop_up.title') }} </div>
        </template>
      </BliModalHeader>
      <BliModalBody>
        <BliBanner v-if="isPPAccessFeatureAndMultiPickupEnabled" full-width>
          <span class="pickup__point_filter_popup_banner">
            {{ $t('product-listing.pp_pop_up.ticker') }}
          </span>
        </BliBanner>
        <div class="pickup__point_filter_popup_search">
          <BliSearchBar prominence="secondary" :clearable="false">
            <BliTextField
              :placeholder="$t('product-listing.pp_pop_up.search_placeholder')"
              v-model="ppSearchKeyword"
              @keyup="callOnDebounce"/>
          </BliSearchBar>
        </div>
        <div class="pickup__point_filter_popup_select_all">
          <BliCheckbox
            v-model="selectAll"
            @update:modelValue="toggleSelectAll"
          />
          <span class="pickup__point_filter_popup_select_all_text">
           {{ $t('promote-store.pickup-point-option-all-label')}}
          </span>
        </div>
        <div
          class="pickup__point_filter_popup_selection"
        >
          <div v-if="pickupPointList.metadata" class="no__of_pp">
            {{$t('product-listing.pp_pop_up.no_of_pp', { ppCount: pickupPointList.metadata.totalItems })}}
          </div>
          <div class="selected__wpr">
            <div
              v-if="isLimitReached"
              class="error__msg"
            >
              {{ $t('product-listing.pp_pop_up.max_limit') }}
            </div>
            <div class="selected" :class="{'limit__reached': isLimitReached}">
              <span v-if="selectAll && pickupPointList.metadata">
                {{ $t('product-listing.pp_pop_up.no_selected') }}
                </span>
                <span v-else>
                  {{ noOfSelectedItems }} {{ $t('add-new-product.selected') }}
                </span>
            </div>
          </div>
        </div>
        <div v-if="showMinimumLengthText" class="pickup__point_filter_popup_empty">
          {{ $t('product-listing.pp_pop_up.min_character') }}
        </div>
        <div v-else-if="pickupPointList.content && pickupPointList.content.length">
          <div class="pickup__point_filter_popup_list">
            <div v-for="(item, index) in pickupPointList.content" :key="index" class="pickup__point_filter_popup_list_item">
              <div
                class="pickup__point_filter_popup_select_all"
                :class="{'ineligible': isLimitReached && !getPickuppointSelectedStatus(item.code)}"
              >
                <BliCheckbox
                  :model-value="getPickuppointSelectedStatus(item.code)"
                  @update:modelValue="toggleCheckBox(item)"
                />
                <div class="pickup__point_filter_popup_select_all_text">
                  <div class="pickup__point_name">
                    {{item.name}}
                  </div>
                  <BliBadge color="blue" prominence="secondary" v-if="isRanchMarketEnabled && item.distribution">
                    {{$t('ranch_market.distribution')}}
                  </BliBadge>
                </div>
              </div>
            </div>
          </div>
          <div v-if="pickupPointList.metadata" class="pickup__point_filter_popup_pagination">
            <BliPagination
              :current="pickupPointList.metadata.page + 1"
              :total="Math.ceil(pickupPointList.metadata.totalItems/pickupPointList.metadata.size)"
              size="small"
              @update:current="getPaginatedData"
            />
          </div>
        </div>
      </BliModalBody>
      <BliModalFooter>
        <BliButton prominence="tertiary" @click="closePopUp()">
          {{ $t('product-detail.save-to-continue-cancel') }}
        </BliButton>
        <BliButton prominence="primary" :disabled="!selectAll && Object.keys(currentPickupPoints).length === 0" @click="clickApply()">
          {{ $t('product-detail.apply') }}
        </BliButton>
      </BliModalFooter>
    </BliModal>
  </div>
</template>

<script src="./js/user-pic-pickup-point-popup.js"></script>

<style lang="scss" scoped>
.pickup__point_filter_popup {
  &_search {
    margin-top: 8px;
  }
  &_banner {
    @include font-normal(-2, 100);
  }
  &_select_all {
    display: flex;
    margin: 8px 0;
    &_text {
      padding-top: 4px;
      width: 100%;
      display: flex;
      justify-content: space-between;
      .pickup__point_name {
        @include font-normal(-2, 100);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        width: 290px;
      }
    }
  }
  &_selection {
    @include font-normal(-2, 100);
    display: flex;
    justify-content: space-between;
    .no__of_pp {
      color: $gray-modal;
    }
    .selected {
      @include font-semibold(-4, 100);
      background-color: $gray-6;
      padding: 0 4px;
      border-radius: 4px;
    }
    .selected__wpr {
      display: flex;
      gap: 4px;
    }
    .error__msg {
      @include font-normal(-4, 100);
      color: $red-1;
    }
    .limit__reached {
      @include font-semibold(-4, 100);
      border-radius: 8px;
      background-color: $light-red;
      color: $red-1;
    }
  }
  &_list {
    max-height: 200px;
    overflow-y: scroll;
    &_item {
      border-bottom: 1px solid $gray-4;
      &:last-child {
        border-bottom: none;
      }
    }
    .ineligible {
      opacity: 0.4;
      pointer-events: none;
    }
  }
  &_pagination {
    display: flex;
    justify-content: right;
  }
  &_empty {
    text-align: center;
    padding: 16px 0;
  }
}
</style>
