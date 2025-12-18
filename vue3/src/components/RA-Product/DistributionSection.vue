<template>
  <div id="distribution-section" class="distribution__section">
    <div class="distribution__section_header">
      <BliIconSiOrder fill="rgba(0, 0, 0, 0.38)" height="24" width="24"/>
      {{$t('ranch_market.distribution_info')}}
    </div>
    <div class="distribution__section_body">
      <div class="distribution__section_body_content">
        <BliBanner full-width>
          {{ $t('ranch_market.distribution_info_banner') }}
        </BliBanner>
        <BliField 
          counter
          prominence="secondary"
          :clearable="false"
          :error="!validator.distributionProductName.isValid"
          :help-text-status="!validator.distributionProductName.isValid ? 'error' : ''"
          :label="$t('product-detail.product_name')">
          <BliTextField
            required
            max-length="150"
            v-model.trim="validator.distributionProductName.value"
            @blur="validateDataOnblur()"
            @keyup="validateData('distributionProductName')"/>
          <template #help-text>
            <span v-if="!validator.distributionProductName.isValid">
              {{$t('error-messages.must-be-filled')}}
            </span>
            <span v-else>
              {{$t('ranch_market.max_150_char')}}
            </span>
          </template>
        </BliField>
        <BliField 
          prominence="secondary"
          :clearable="false"
          :error="!validator.distributionCategory.isValid"
          help-text-status="error"
          :label="$t('add-new-product.category')">
          <BliTextField
            max-length="255"
            required
            v-model.trim="validator.distributionCategory.value"
            @keyup="validateData('distributionCategory')"/>
          <template #help-text v-if="validator.distributionCategory.value && !validator.distributionCategory.isValid">
            {{ $t('add-brand.invalid-char-found') }}
          </template>
          <template #help-text v-else-if="!validator.distributionCategory.value && !validator.distributionCategory.isValid">
            {{$t('error-messages.must-be-filled')}}
          </template>
        </BliField>
      </div>
      <div v-if="isMandatoryVariantCreationAttribute && !Object.keys(validator.distributionItemMap).length" class="mandatory__ticker">
        <BliBanner status="error" size="small" full-width>
          {{$t('ranch_market.no_variants_error')}}
        </BliBanner>
      </div>
      <div class="distribution__section_body_separator"></div>
      <div class="distribution__section_body_table">
        <div class="distribution__section_body_table_header">
          <div>
            {{$t('ranch_market.uom_and_ean_upc')}}
            <span class="asterisk">*</span>
          </div>
          <div @click="toggleDistributionTable()">
            <Component
              :is="isOpenDistributionTable ? 'BliIconSiChevronUp' : 'BliIconSiChevronDown'"
              fill="#0072FF"
              height="18" width="18"/>
          </div>
        </div>
        <div v-if="isOpenDistributionTable">
          <div v-if="!isDistributionDetailApiFail">
            <distribution-table
              :key="updateDistributionTable"
              :totalDistributionItems="totalDistributionItems"
              :currentPage="distributionListingParams.page"
              :noVariantsEmptyState="isMandatoryVariantCreationAttribute && !Object.keys(validator.distributionItemMap).length"
              :pageName="pageName"
            />
            <div v-if="totalDistributionItems > distributionListingParams.size"
              class="distribution__section_body_table_pagination">
              <BliPagination
                v-model:current="distributionListingParams.page"
                size="small"
                :total="Math.ceil(totalDistributionItems/distributionListingParams.size)"
                @update:current="getPaginatedDistributionDetails"
              />
            </div>
          </div>
          <div v-else class="distribution__section_body_table_empty_state">
            <div>{{$t('ranch_market.api_fail_text')}}</div>
            <BliButton size="small" @click="getDistributionDetails">{{$t('ranch_market.try_again')}}</BliButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/distribution-section.js"></script>

<style type="text/css" lang="scss" scoped>
.distribution__section {
  margin: 18px 0;
  background-color: $white;
  border: 1px solid $light-border-grey;
  border-radius: 16px;
  width: $pdp-new-width;
  padding: 24px;
  &_header {
    margin-bottom: 16px;
    @include font-semibold(2,100);
    display: flex;
    column-gap: 8px;
    align-items: center;
  }
  &_body {
    display: flex;
    flex-direction: column;
    row-gap: 24px;
    &_content {
      display: flex;
      flex-direction: column;
      row-gap: 16px;
    }
    &_separator {
      border-bottom: 1px solid $light-border-grey;
    }
    &_table {
      &_header {
        @include font-semibold(0, 100);
        color: $sticky-tab-color;
        line-height: 20px;
        margin-bottom: 14px;
        display: flex;
        justify-content: space-between;
        .asterisk {
          color: $red;
        }
      }
      &_empty_state {
        margin-top: 12px;
        @include font-blue3-normal(-2, 100);
        color: $black-modal;
        border: 1px solid $light-border-grey;
        border-radius: 8px;
        display: flex;
        padding: 16px 8px;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        row-gap: 8px;
      }
      &_pagination {
        margin-top: 12px;
        display: flex;
        justify-content: flex-end;
      }
    }
  }
}
</style>
