<template>
  <div
    id="brand-auth-view"
    class="brand__auth_view"
  >
    <div class="brand__auth_view_content">
      <div class="brand__auth_view_content_body">
        <div class="title">
          {{ $t('brand_authorisation.doc_info') }}
        </div>
        <div class="section">
          <div class="text__med">
            {{ $t('brand_authorisation.status') }}
          </div>
          <BliBadge
            v-if="brandData.status"
            :color="getBrandStatus(brandData.status).color"
            :prominence="getBrandStatus(brandData.status).prominence"
          >
            {{ $t(`brand_authorisation.${brandData.status}`) }}
          </BliBadge>
        </div>
        <div class="section">
          <div class="text__med">
            {{ $t('brand_authorisation.brand_name') }}
          </div>
          <div>
            {{ brandData?.brandName || '-' }}
          </div>
        </div>
        <div
          v-if="showIprNo(brandData.status)"
          class="section"
        >
          <div class="text__med tooltip__info">
            <div>
              {{ $t('brand_authorisation.ipr_registration_no') }}
            </div>
            <BliTooltip position="bottom-center">
              <template #label>
                <BliIconSiCircleInfo width="16" height="16" fill="rgba(121, 127, 133, 1)"/>
              </template>
              <template #content>
                {{$t('brand_authorisation.hik_tooltip')}}
              </template>
            </BliTooltip>
          </div>
          <div class="section__ipr_number">
            {{ brandData?.iprRegistrationNumber || '-' }}
          </div>
        </div>
        <div class="section">
          <div class="text__med">
            {{ $t('brand_authorisation.auth_date') }}
          </div>
          <div v-if="brandData?.authStartDate && brandData?.authExpireDate">
            {{ convertDate(brandData?.authStartDate) }} - {{ convertDate(brandData?.authExpireDate) }}
          </div>
        </div>
        <div class="section">
          <div class="text__med tooltip__info">
            <div>
              {{ $t('brand_authorisation.trademark') }}
            </div>
             <BliTooltip position="bottom-center">
              <template #label>
                <BliIconSiCircleInfo width="16" height="16" fill="rgba(121, 127, 133, 1)"/>
              </template>
              <template #content>
                {{$t('brand_authorisation.upload_certificate_tooltip')}}
              </template>
            </BliTooltip>
          </div>
        </div>
        <div
          v-for="(document, index) in brandData.documentList"
          :key="index"
          class="file"
        >
          <div class="file__content">
            <img
              :src="$imgPath.brandFilePathPreview"
              alt="file"
              class="file__img"
            />
            <div class="text__med file__name">
              {{ document }}
            </div>
          </div>
          <a
            class="view"
            target="_blank"
            :href="getDocument(document)"
          >
            {{ $t('ra_product.preview') }}
          </a>
        </div>
      </div>
      <div
        v-if="showReason"
        class="brand__auth_view_content_footer"
      >
        <div class="reason__heading">
          {{ brandData.status === 'REJECTED' ? $t('brand_authorisation.reject_reason') :  $t('brand_authorisation.revision_reason') }}
        </div>
        <div class="reason__content">
          {{ brandData.reasons || '-' }}
        </div>
      </div>
      <div
        v-if="brandData.status !== 'REJECTED'"
        class="brand__auth_view_content_footer button__container"
      >
        <BliTooltip
          v-if="!isBrandAuthInReview"
          position="bottom-center"
        >
          <template #label>
            <BliButton @click="editBrandAuthDetail()" :disabled="!isBrandAuthInReview">
              {{ $t('product-listing.TABLE_ACTIONS.EDIT') }}
            </BliButton>
          </template>
          <template #content>
              {{ $t('brand_authorisation.updated_brand_previously')}}
          </template>
        </BliTooltip>
        <BliButton
          v-else
          :disabled="!isBrandAuthInReview"
          @click="editBrandAuthDetail()"
        >
          {{ $t('product-listing.TABLE_ACTIONS.EDIT') }}
        </BliButton>
      </div>
    </div>
  </div>
  </template>

<script type="text/javascript" src="./js/brand-auth-view.js" />

<style lang="scss" scoped>
.brand__auth_view {
  padding: 16px 0;
  &_content {
    margin: 24px auto;
    width: 50%;
    border: 1px solid $border-gray;
    border-radius: 16px;
    padding: 24px;
    &_body {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding-bottom: 20px;
      border-bottom: 1px solid $border-gray;
      .title {
        @include font-semibold(2, 100);
      }
      .section {
        display: flex;
        padding: 8px;
        &__ipr_number {
          width: 250px;
          word-break: break-all;
        }
      }
      .file {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 16px;
        border: 1px solid $border-gray;
        border-radius: 16px;
        &__content {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .file__img {
          width: 55px;
          height: 55px;
          border-radius: 12px;
        }
        .file__name {
          word-break: break-all;
        }
        .view {
          color: $blue-2;
          cursor: pointer;
        }
      }
      .text__med {
        color: $gray-modal;
        width: 250px;
      }
      .tooltip__info {
        display: flex;
        align-items: center;
        gap: 4px;
      }
    }
    .button__container {
      display: flex;
      justify-content: flex-end;
    }
    &_footer {
      padding: 20px 0;
      .reason__content {
        padding: 8px;
        @include font-normal(-2, 100);
        background-color: $background-grey;
        color: $gray-modal;
        border-radius: 8px;
      }
      .reason__heading {
        color: $gray-modal;
        margin-bottom: 10px;
      }
    }
  }
}
</style>
