<template>
  <div id="product-listing-table">
    <dls-dialog-box v-if="openDialog" :dialogData="dialogData"/>
    <table-dialog v-if="isOpenTableDialog"
      :tableDialogData="dialogData" />
    <wholesale-price-change-pop-up v-if="openWholesaleDialog"
      :tableDialogData="dialogData" />
    <div class="table__listing" id="table-listing" :style="{top: heightOfTableHeader}" :class="{'table__listing_rejected':  $route.name === 'RejectedProducts'}">
      <div class="table__listing_header"
        :class="[isTableEdit ? tableEditClass: tableClass]">
        <div v-if="isShowColumn('checkbox')">
          <BliCheckbox v-model="isCheckboxChecked" :indeterminate="!isSelectAll && multipleSelected" @update:modelValue="toggleSelectAll()"/>
        </div>
        <div v-if="isShowColumn('product_name')">{{$t('product-listing.table_heading_columns.PRODUCT_INFO')}}</div>
        <div v-if="isShowColumn('product_score') && !isTableEdit">
          {{$t('product-listing.table_heading_columns.PRODUCT_SCORE')}}</div>
        <div v-if="isShowColumn('category') && !isTableEdit">{{$t('product-listing.table_heading_columns.CATEGORY')}}</div>
        <div v-if="isShowColumn('l5_location')">{{$t('product-listing.table_heading_columns.LOCATION')}}</div>
        <div v-if="isShowColumn('normal_price') && isTableEdit">
          <div>{{$t('product-listing.price')}}</div>
        </div>
        <div v-if="isTableEdit"></div>
        <div v-if="isShowColumn('selling_price') && !isTableEdit" class="selling__price">
          <div>{{$t('product-listing.table_heading_columns.SELLING_PRICE_RP')}}</div>
          <div v-if="isShowSortIcon('selling_price')" @click="sortBy('sellingPrice')">
            <BliIconSiSort class="table__icon"/>
          </div>
        </div>
        <div v-if="isShowColumn('stock')">{{$t('product-listing.table_heading_columns.STOCK')}}</div>
        <div v-if="isShowColumn('status')">
          {{checkMultiPickupEnabled() && getBusinessPartner.company.cncActivated ? $t('product-listing.table_heading_columns.SHIPPING') :
            $t('product-listing.table_heading_columns.STATUS')}}
        </div>
        <div v-if="isShowColumn('reported_date')" class="table__listing_dates">
          {{$t('product-listing.table_heading_columns.REPORTED_DATE')}}
          <div v-if="isShowSortIcon('reported_date')" @click="sortBy('reportedDate')"><BliIconSiSort class="table__icon"/></div>
        </div>
        <div v-if="isShowColumn('reporter')">
          {{$t('product-listing.table_heading_columns.REPORTER')}}
        </div>
        <div v-if="isShowColumn('submit_date')" class="table__listing_dates">
          <div>{{$t('product-listing.table_heading_columns.SUBMIT_DATE')}}</div>
          <div v-if="isShowSortIcon('submit_date')" @click="sortBy('createdDate')"><BliIconSiSort class="table__icon"/></div>
        </div>
        <div v-if="isShowColumn('submission_date')" class="table__listing_dates">
          <div>{{$t('product-listing.table_heading_columns.SUBMIT_DATE')}}</div>
          <div v-if="isShowSortIcon('submission_date')" @click="sortBy('submittedDate')">
            <BliIconSiSort class="table__icon"/>
          </div>
        </div>
        <div v-if="isShowColumn('request_revision_date')" class="table__listing_dates">
          <div>{{$t('product-listing.table_heading_columns.REQUEST_REVISION_DATE')}}</div>
          <div v-if="isShowSortIcon('request_revision_date')" @click="sortBy('submittedDate')">
            <BliIconSiSort class="table__icon"/>
          </div>
        </div>
        <div v-if="isShowColumn('rejected_date')" class="table__listing_dates">
          <div>{{$t('product-listing.table_heading_columns.REJECTED_DATE')}}</div>
          <div v-if="isShowSortIcon('rejected_date')" @click="sortBy('updatedDate')"><BliIconSiSort class="table__icon"/></div>
        </div>
        <div v-if="isShowColumn('activation_date')" class="table__listing_dates">
          <div>{{$t('product-listing.table_heading_columns.ACTIVATION_DATE')}}</div>
          <div v-if="isShowSortIcon('activation_date')" @click="sortBy('expectedActivationDate')">
            <BliIconSiSort class="table__icon"/>
          </div>
        </div>
        <div v-if="isShowColumn('initiator')">{{$t('product-listing.table_heading_columns.INITIATOR')}}</div>
        <div v-if="isShowColumn('archived_date')" class="table__listing_dates">
          <div>{{$t('product-listing.table_heading_columns.ARCHIVED_DATE')}}</div>
          <div v-if="isShowSortIcon('archived_date')" @click="sortBy('updatedDate')"><BliIconSiSort class="table__icon"/></div>
        </div>
        <div v-if="isShowColumn('suspend_date')" class="table__listing_dates">
          <div>{{$t('product-listing.table_heading_columns.SUSPEND_DATE')}}</div>
          <div v-if="isShowSortIcon('suspend_date')" @click="sortBy('updatedDate')"><BliIconSiSort class="table__icon"/></div>
        </div>
        <div v-if="isB2bSeller && isShowColumn('b2b_info')">
          {{$t('ra_product.b2b_info_heading')}}
        </div>
        <div v-if="isTableEdit"></div>
        <div v-if="isShowColumn('action')" class="action__column">
          <div>{{$t('product-listing.table_heading_columns.ACTION')}}</div>
          <div v-if="isShowInfoIcon('action')" class="table__icon">
            <BliTooltip position="bottom-left" v-if="getFeatureSwitchData.appealProductEnable">
              <template #label>
                <BliIconSiCircleInfo width="16" height="16"/>
              </template>
              <template #content>
                <span v-if="$route.name === 'WaitingForApproval'">{{$t('appeal_product.info_tooltip_inprocess')}}</span>
                <span v-if="$route.name === 'NeedCorrection'">{{$t('appeal_product.info_tooltip_revision')}}</span>
              </template>
            </BliTooltip>
          </div>
        </div>
      </div>
    </div>
    <div
      ref="productTable" class="product__table">
      <table-item-component
        v-for="(item, index) in tableItemsCopy" :key="index"
        :item="item"
        :columns="columns"
        :actions="actions"
        :options="options"
        :table-class="tableClass"
        :isTableEdit="isTableEdit"
        :isAmphiUser="isAmphiUser"
        :company="company"
        :isCheckboxChecked="isCheckboxChecked"
        :getIsSyncStockAndProductPermission="getIsSyncStockAndProductPermission"
        :itemIndex="index"
        :moreDropDownValues="moreActionDropDownValues"
        :mainPageName="mainPageName"
        :tableEditClass="tableEditClass"
        @editRowData="toggleEditRowData"
        @cancelRowData="toggleEditRowData"
        @updateRowData="updateRowData"
        @callActions="callActions($event, index)"
      />
      <BliEmptyState v-if="!tableItems.length && !showTextLoader"
        class="table__listing_empty_state"
        :image-src="$imgPath.brandNotFound"
        image-alt="no result">
        <template #empty-state-title>
          {{$t('product-listing.search-not-found')}}
        </template>
        <template #empty-state-description>
          {{$t('product-listing.search-not-found-text')}}
        </template>
      </BliEmptyState>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/table.js"></script>

<style lang="scss">
  #product-listing-table {
    min-height: 96px;
  }
  .table__listing {
    position: sticky;
    z-index: 4;
    background: white;
    box-shadow: 0px 1px 6px $black-12;
    &_rejected {
      z-index: 3;
    }
    &_header {
      max-width: 1200px;
      margin: 0 auto;
      word-break: break-word;
      font-size: 14px;
      display: grid;
      background: $white;
      border: 1px solid $silver-nine;
      border-bottom: none;
      border-top-left-radius: 8px;
      border-top-right-radius: 8px;
      min-height: 32px;
      align-items: center;
      .checkbox {
        width: 23px;
        height: 23px;
        cursor: pointer;
      }
    }
    &_dates {
      display: flex;
    }
    &_empty_state {
      border: 1px solid #E1E3E4;
      margin: 0 auto;
      width: 1200px;
      border-top: unset;
    }
  }
  .rejectedtable {
    top: 100px;
    padding-top: 16px;
    background: $white;
  }
  .selling__price {
    display: flex;
    column-gap: 8px;
  }
  .table__listing_header > div {
    font-size: 14px;
    color: $silver-eight;
    border-radius: 8px;
    line-height: 18px;
    padding: 12px;
    &:first-of-type {
      margin-left: -3px;
    }
  }
  .table__icon {
    width: 16px;
    height: 16px;
    margin-top: 2px;
    cursor: pointer;
  }
  .btn-container {
    display: flex;
    flex-direction: row-reverse;
  }
  .m-t-10 {
    margin-top: 10px;
  }
  .m-b-10 {
    margin-bottom: 10px;
  }
  .action__column {
    display: flex;
    column-gap: 8px;
  }
  .product__table {
    background: $white;
    &_opacity {
      opacity: 0.3;
    }
  }
  .active-product-with-score-pure-external {
    grid-template-columns: 3% 21% 12% 12% 8% 12% 13.3% 11.7% auto;
  }
  .active-product-with-score-pure-external-b2b {
    grid-template-columns: 3% 19% 10% 12% 8% 9% 13.5% 10% 8.5% auto;
  }
  .active-product-with-score-amphi-user {
    grid-template-columns: 3% 23% 10% 12% 10% 11% 13.5% 10.3% auto;
  }
  .active-product-with-score-amphi-user-b2b {
    grid-template-columns: 3% 17% 8% 10% 9% 11% 13.5% 10% 11.5% auto;
  }
  .suspicious-products {
    grid-template-columns: 40% 15% 15% 15% auto;
  }
  .inactive-rejected-product {
    grid-template-columns: 31.3% 15.2% 15% 15.1% auto;
  }
  .inactive-suspended-product {
    grid-template-columns: 52.6% 18.4% 12.2% auto;
  }
  .inprocess-waiting-for-approval-product {
    grid-template-columns: 3% 19.5% 16.7% 13.4% 13.8% 16.8% auto;
  }
  .inprocess-waiting-for-approval-product-non-cm {
    grid-template-columns: 25% 16.7% 13.4% 13.8% 16.8% auto;
  }
  .inprocess-need-correction-product {
    grid-template-columns: 3% 22.5% 20.7% 16.7% 20.7% auto;
  }
  .inprocess-need-correction-product-non-cm {
    grid-template-columns: 25% 20.7% 16.7% 20.7% auto;
  }
  .inprocess-need-action-product {
    grid-template-columns: 3% 27% 10% 8% 10% 21% 11% auto;
  }
  .inactive-archive-product-with-score {
    grid-template-columns: 3% 20.9% 12.5% 13.34% 15.834% 12.5% 10.9% 11.03% auto;
  }
  .active-all-edit-product {
    grid-template-columns: 5% 19% 8% 11% 8% 11% 11% 12% auto;
  }
</style>
