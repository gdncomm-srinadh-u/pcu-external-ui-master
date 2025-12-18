<template>
  <div id="history-component">
    <BliModal :active="visibleModal" width="large">
      <BliModalHeader @close="closeHistoryPopUp">
        <template #title>
          <div>{{$t('product-listing.product-history')}}</div>
        </template>
      </BliModalHeader>
      <BliModalBody class="history__modal">
        <div class="history__product_name">
          {{productData.productName}}
        </div>
        <div>
          <div class="history__searchwpr">
            <div class="history__searchwpr_daterange">
              <div class="label">{{$t('product-listing.filter')}}</div>
              <BliSwitch size="small" v-model="isMoreThan1Month"
                class="toggle" @update:modelValue="updateDatesForDatePicker">
                {{$t('product-listing.more-than-1-month')}}
              </BliSwitch>
              <div class="datepicker">
                <BliDropdown v-model:active="showDatePicker" :auto-position="true" flexible-tray-width>
                  <template #trigger>
                    <BliDropdownTrigger :label="$t('product-listing.select_date_range')" v-model="date" prominence="secondary" size="small">
                      <template #item-trailing>
                        <BliIconSiCalendar />
                      </template>
                    </BliDropdownTrigger>
                  </template>
                  <template #tray>
                    <BliDatePicker
                      :ranged="true"
                      :i18n="getLanguageKey === 'en' ? 'EN' : 'ID'"
                      :calendar-start-date="new Date(Date.UTC(startDateArray[2], startDateArray[1]-1, startDateArray[0]))"
                      :calendar-end-date="new Date(Date.UTC(endDateArray[2], endDateArray[1], endDateArray[0]))"
                      ref="datepicker"
                      @submit="updateValue"
                      @reset="resetDate"
                      @close="closeDatePicker">
                    </BliDatePicker>
                  </template>
                </BliDropdown>
              </div>
            </div>
            <div class="history__searchwpr_filter">
              <div class="label">{{$t('search-product.search')}}</div>
              <BliDropdown v-if="isMoreThan1Month" v-model="filterValue" @input="resetSearchData">
                <template #trigger>
                  <BliDropdownTrigger v-model="filterValueText" prominence="secondary" size="small">
                  </BliDropdownTrigger>
                </template>
                <template #tray>
                  <BliLists v-model="filterValue">
                    <BliList v-for="(item, index) in dropdownList" :key="index" :value="item.value" @listClick="updateFilterValue(item)">
                      {{$t(item.text)}}
                    </BliList>
                  </BliLists>
                </template>
              </BliDropdown>

              <BliSearchBar :clearable="false" :disabled="isMoreThan1Month && !filterValue.length"
                prominence="secondary" size="small">
                <BliTextField
                  v-model="searchString"
                  :placeholder="isMoreThan1Month ? $t('product-listing.search-variant-name-activity') : $t('product-listing.search-variant-name-id-activity')"
                  @keypress="searchHistory($event)"/>
              </BliSearchBar>
              <BliButton prominence="primary" size="small" @click="getL5ProductHistory(0)">
                <template #item-leading>
                  <BliIconSiSearch />
                </template>
              </BliButton>
              <BliButton v-if="showResetButton" prominence="tertiary" size="small" @click="resetFilters">
                {{$t('product-suspension.reset')}}
              </BliButton>
            </div>
          </div>

          <div v-if="productHistory.metadata" class="history__count" >
            {{convertSearchCount(productHistory.metadata.totalItems)}} {{$t('product-listing.result_found')}}
          </div>
          <div v-if="productHistory?.content?.length" class="history__table">
            <BliTable
              ref="table-body"
              no-border-wrapper
              no-border-radius-wrapper>
              <thead>
                <tr>
                  <th v-for="(title, titleIndex) in titles" :key="titleIndex" scope="col"
                    class="history__table_col">{{$t(`product-listing.${title}`)}}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in historyData" :key="index">
                  <td class="history__table_col">
                    <div class="history__date">
                      <div>
                        {{getDateAndTime(item.accessTime).date}},
                      </div>
                      <div class="time">
                        {{getDateAndTime(item.accessTime).time}}
                      </div>
                    </div>
                  </td>
                  <td class="history__variantName history__table_col">
                    <div v-if="item.variantName.gdnName === 'All variants'">
                      {{$t('add-new-product.all-variant')}}
                    </div>
                    <div v-else>
                      <div>{{item.variantName.gdnSku}}</div>
                      <div>{{item.variantName.gdnName}}</div>
                      <div class="pickup__point">{{item.variantName.pickUpPointName}}</div>
                    </div>
                  </td>
                  <td class="history__activity history__table_col">
                    <div v-if="item.activity.activity !== 'Image Link'">
                      <div class="history__table_desc sample">
                        {{showHistoryActivity(item.activity.activity)}}
                      </div>
                      <div>
                        {{$t('product-listing.old')}}:
                        <span v-if="wholesaleActivities[index]">
                          <span v-if="!wholesaleActivities[index].oldValues.length"> - </span>
                          <div v-for="(activity, i) in wholesaleActivities[index].oldValues" :key="i"
                            class="wholesale__table">
                            <span><img :src="imageGte" alt="" class="gte__icon">{{activity.quantity}}
                            </span>
                            <span>{{activity.wholesaleDiscount}}%</span>
                            <span>Rp {{activity.afterDiscountSellingPrice}}</span>
                          </div>
                        </span>
                        <span v-else v-html="$sanitize(item.activity.previous)"></span>
                      </div>
                      <div>
                        {{$t('product-listing.new')}}:
                        <span v-if="wholesaleActivities[index]">
                          <span v-if="!wholesaleActivities[index].newValues.length"> - </span>
                          <div v-for="(activity, i) in wholesaleActivities[index].newValues" :key="i"
                            class="wholesale__table">
                            <span><img :src="imageGte" alt="" class="gte__icon">{{activity.quantity}}</span>
                            <span>{{activity.wholesaleDiscount}}%</span>
                            <span>Rp {{activity.afterDiscountSellingPrice}}</span>
                          </div>
                        </span>
                        <span v-else v-html="$sanitize(item.activity.current)"></span>
                      </div>
                    </div>
                    <div v-else>
                      <div v-for="(link, i) in getImageUrlList(item.activity.current)" :key="i" class="m-b-5">
                        <label class="label_color">{{$t('product-listing.image')}} {{i+1}} - </label>
                        <a :href="link" aria-label="Image list Url" target="_blank" class="link_style" rel="noopener noreferrer"> {{link}} </a>
                      </div>
                    </div>
                  </td>
                  <td class="history__user history__table_col">
                    <div>{{item.changedBy}}</div>
                  </td>
                </tr>
              </tbody>
            </BliTable>
          </div>

          <div v-if="!showReload && !showLoader && !productHistory?.content?.length" class="no__result">
            <img :src="$imgPath.brandNotFound" alt="">
            <div class="no__data_title">{{$t('product-listing.we_couldnt_find')}}</div>
            <div class="no__data_text">{{$t('product-listing.try_again')}}</div>
          </div>
          <div v-if="showReload && !showLoader && !productHistory?.content?.length" class="no__result">
            <img :src="$imgPath.cannotLoadData" alt="">
            <div class="no__data_title">{{$t('product-listing.cannot_load_data')}}</div>
            <div class="no__data_text">{{$t('product-listing.cannot_load_data_text')}}</div>
            <BliButton @click="reloadProductHistory()">{{$t('product-listing.refresh')}}</BliButton>
          </div>
        </div>
      </BliModalBody>
      <BliModalFooter v-if="!showReload && productHistory && productHistory.metadata
            && productHistory.metadata.totalItems && productHistory.metadata.totalItems > 10">
        <BliPagination
          :current="productHistory.metadata.page + 1"
          :total="Math.ceil(productHistory.metadata.totalItems/productHistory.metadata.size)"
          size="small"
          @update:current="getPaginatedData"/>
      </BliModalFooter>
    </BliModal>
  </div>
</template>

<script src="./js/product-history.js"></script>

<style lang="scss" scoped>
  .history__modal {
    min-height: 460px;
    .wholesale__table {
      display: grid;
      grid-template-columns: 30% 30% auto;
      margin-top: 2px;
      span {
        margin: 3px 0;
      }
      .gte__icon {
        filter: brightness(0.7);
        margin-right: 10px;
        width: 6px;
      }
    }
    .no__data {
      img {
        margin: auto;
        margin-top: 104px;
      }
    }
    .no__result {
      img {
        margin: auto;
        height: 216px;
      }
    }
    .no__data, .no__result {
      text-align: center;
      &_title {
        @include font-semibold(2, 100);
        color: $sticky-tab-color;
        line-height: 22px;
      }
      &_text{
        @include font-normal(-2, 100);
        color: $breadcrumb-color;
      }
      .btn-confirm {
        margin-top: 20px;
      }
    }
    .pickup__point {
      color: $black-11;
    }
    .history {
      &__variantName, &__user {
        width: 150px;
        word-wrap: break-word;
      }
      &__activity {
        width: 175px;
        word-wrap: break-word;
      }
      &__activity, &__user, &__date, &__variantName  {
        @include font-normal(-2, 100);
      }
      &__date {
        .time {
          color: $black-11;
        }
      }
      &__product_name {
        @include font-normal(-2, 100);
        color: $breadcrumb-color;
        padding-bottom: 10px;
      }
      &__count {
        padding: 16px 0 8px;
        @include font-normal(-2, 100);
      }
      &__table {
        margin: 0 -12px;
        border-top: 1px solid $light-border-grey;
        border-bottom: 1px solid $light-border-grey;
        &_desc {
          display: flex;
          -webkit-box-orient: vertical;
          -webkit-box-direction: normal;
          flex-direction: column;
          padding-bottom: 3px;
        }
        &_col {
          max-width: 233px;
          &:first-child {
            width: 90px;
          }
        }
      }
      &__searchwpr {
        background: $background-grey;
        @include font-normal(-2, 100);
        color: $breadcrumb-color;
        margin: 0 -16px;
        border-radius: 8px;
        .label {
          color: $black-87;
        }
        &_daterange {
          display: flex;
          align-items: center;
          border-bottom: 1px solid $light-border-grey;
          padding: 12px 16px;
          .label {
            color: $black-87;
            min-width: 78px;
          }
          .toggle {
            min-width: 224px;
          }
          .datepicker {
            width: 100%;
            >div {
              width: 100%;
            }
          }
        }
        &_filter {
          display: flex;
          align-items: center;
          column-gap: 8px;
          padding: 12px 16px;
          .label {
            min-width: 70px;
          }
          .dropdown {
            width:168px;
            height: 32px;
            margin-top: 12px;
            display: block;
            box-shadow: unset;
          }
          .searchbox {
            margin-top: 12px;
            margin-left: 13px;
            width: 254px;
            height: 32px;
          }
          .searchbox__nofilter {
            width: 430px;
            height: 32px;
            margin-top: 12px;
          }
          .reset {
            margin-top: 19px;
            margin-left:13px;
            @include font-normal(-2, 100);
            color:$cerulean-two;
            cursor: pointer;
          }
        }
      }
    }
  }
</style>
