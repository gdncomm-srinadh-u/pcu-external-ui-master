<template>
  <div id="brand-authorisation-list"
    class="brand__authorisation"
  >
    <screen-loader-with-text
      v-if="showTextLoader"
      :imagePath="$imgPath.bouncingBoxLoader"
    />
    <brand-authorisation-header/>
    <brand-authorisation-filters
      v-if="!(isBrandsNotPresent && !isFilterSelectedAndNoBrands)"
      :isBrandAuthCreateEligible="isBrandAuthCreateEligible"
      @update-filters="updateFiltersData"
    />
    <div class="dls__container">
      <div
        v-if="!isBrandsNotPresent"
        class="brand__authorisation_table"
      >
        <div class="brand__authorisation_table_row">
          <div
            v-for="(title, index) in titles"
            :key="index"
          >
            {{ $t(`brand_authorisation.${title}`) }}
          </div>
        </div>
        <div
          v-for="(item, index) in brandAuthorisationList.content"
          :key="index"
          class="brand__authorisation_table_row"
        >
          <div>
            {{item.brandName}}
            <BliBanner
              v-if="item.authorisationStatus === 'REJECTED' || item.authorisationStatus === 'NEED_REVISION'"
              status="general"
              class="reason__banner"
            >
              <div>{{ $t('appeal_product.reason') }}:</div>
              <div>{{item.reasons}}</div>
            </BliBanner>
          </div>
          <div>
            <BliBadge
              :color="getStatusData(item.authorisationStatus).color"
              :prominence="getStatusData(item.authorisationStatus).prominence"
            >
              {{ $t(`brand_authorisation.${item.authorisationStatus}`) }}
            </BliBadge>
          </div>
          <div v-if="titles.includes('authorisation_period')">
            {{ getFormattedDate(item.authStartDate) }} - {{ getFormattedDate(item.authExpireDate) }}
          </div>
          <div v-if="titles.includes('updated_date')">
            {{ getFormattedDate(item.updatedDate) || '-' }}
          </div>
          <div
            v-if="titles.includes('updated_by')"
            class="auth_updated_by"
          >
            {{ item.updatedBy || '-' }}
          </div>
          <div
            class="brand__authorisation_view_details"
            @click="goToBrandAuthorisationDetail(item.id, item.authorisationStatus)"
          >
            {{ $t('product-listing.view_details') }}
          </div>
        </div>
      </div>
      <BliEmptyState
        v-if="isBrandsNotPresent && !isFilterSelectedAndNoBrands"
        class="table__listing_empty_state"
        image-alt="no result"
        :image-src="$imgPath.noProductYet" 
      >
        <template #empty-state-title>
          {{ $t('brand_authorisation.no_brand_yet') }}
        </template>
        <template #empty-state-description>
          {{ $route.name === 'in-review' ? $t('brand_authorisation.brand_will_appear_here'): $t('brand_authorisation.auth_brand_will_appear') }}
        </template>
        <template #empty-state-button>
          <BliTooltip
            v-if="!isBrandAuthCreateEligible"
            position="bottom-center"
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
          <BliButton
            v-else
            size="small"
            @click="goToBrandAuthorisationDetail()"
          >
            <template #item-leading>
              <BliIconSiPlus/>
            </template>
            {{ $t('brand_authorisation.request_brand_authorisation') }}
          </BliButton>
        </template>
      </BliEmptyState>
      <BliEmptyState
        v-if="isBrandsNotPresent && isFilterSelectedAndNoBrands"
        class="table__listing_empty_state"
        image-alt="no result"
        :image-src="$imgPath.brandNotFound" 
      >
        <template #empty-state-title>
          {{ $t('size_chart.empty_size_chart') }}
        </template>
        <template #empty-state-description>
          {{ $t('size_chart.empty_size_chart_description') }}
        </template>
      </BliEmptyState>
    </div>
    <div
      v-if="!isBrandsNotPresent && (brandAuthorisationList?.metadata?.totalItems > brandAuthorisationList?.metadata?.size)"
      class="dls__container brand__authorisation_pagination"
    >
      <BliPagination
        v-model:current="currentPage"
        size="small"
        :total="Math.ceil(brandAuthorisationList.metadata.totalItems/brandAuthorisationList.metadata.size)"
        @update:current="getPaginatedData"
      >
      </BliPagination>
      <BliPaginationInput
        v-model:current="currentPage"
        size="small"
        :total="Math.ceil(brandAuthorisationList.metadata.totalItems/brandAuthorisationList.metadata.size)"
        @update:current="getPaginatedData"
      >
      </BliPaginationInput>
    </div>
  </div>
</template>
<script type="text/javascript" src="./js/brand-authorisation-list.js"></script>
<style type="text/css" lang="scss" scoped>
.brand__authorisation {
  padding-bottom: 20px;
  &_table {
    border: 1px solid $disabled-background-grey;
    border-radius: 8px;
    &_row {
      display: grid;
      grid-template-columns: 35% 15% 20% 20% 10% ;
      word-break: break-all;
      @include font-normal(-2, 100);
      padding: 12px 15px;
      border-bottom: 1px solid $disabled-background-grey;
    }
    .reason__banner {
      width: 1160px;
      margin-top: 16px;
    }
    .auth_updated_by {
      width: 200px;
      word-break: break-all;
    }
  }
  &_view_details {
    cursor: pointer;
    @include font-semibold(-2, 100);
    color: $cerulean;
  }
  &_pagination {
    display: flex;
    justify-content: flex-end;
    padding: 16px 0;
  }
}
</style>

