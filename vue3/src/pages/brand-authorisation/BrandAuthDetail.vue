<template>
  <div
    id="brand-auth-detail"
    class="dls__container brand__auth_detail"
  >
    <screen-loader-with-text
      v-if="showTextLoader"
      :imagePath="$imgPath.bouncingBoxLoader"
    />
    <dls-dialog-box
      v-if="isDlsDialogBoxOpen"
      :dialogData="dialogData"
      :isLongAction="!(dialogData.cancelButtonText && dialogData.confirmButtonText)"
    />
    <breadcrumbs-component :breadcrumbsList="getBreadcrumbsPath"/>
    <div class="brand__auth_detail_title">
      <span v-if="isEditBrandAuth === null">
        {{ $t('brand_authorisation.request_brand_auth') }}
      </span>
      <span v-else-if="isEditBrandAuth === false">
        {{ $t('brand_authorisation.brand_auth_detail_title') }}
      </span>
      <span v-else>
        {{ $t('brand_authorisation.edit_title') }}
      </span>
    </div>
    <div
      v-if="isEditBrandAuth || isEditBrandAuth === null"
      class="brand__auth_detail_content"
    >
      <div class="details">
        <div
          v-if="isEditBrandAuth === null"
          class="details__banner"
        >
          <BliBanner
            has-image
            full-width
          >
            <template #image>
              <img
                :src="$imgPath.searchIllustration"
                alt="no-banner"
              >
            </template>
            <template #label>
              {{ $t('brand_authorisation.about_brand_auth') }}
            </template>
              {{ $t('brand_authorisation.brand_auth_detail') }}
          </BliBanner>
        </div>
        <div class="details__info">
          <div class="details__info_input">
            <div class="details__info_input_title">
              {{ $t('brand_authorisation.brand_name') }}
              <span class="asterisk">*</span>
            </div>
            <div class="details__info_input_value">
              <BliDropdown
                v-model="selectedBrand.code"
                class="brand__dropdown"
                :disabled="isEditBrandAuth"
                :clearable="true"
                @clear="resetBrand()"
                @endOfScroll="getBrandListOnScroll()"
              >
                <template #trigger>
                  <BliDropdownTrigger
                    :placeholder="$t('brand_authorisation.select_brand_name')"
                    v-model="selectedBrand.name"
                    size="small"
                  >
                  </BliDropdownTrigger>
                </template>
                <template #tray-search-bar>
                  <BliSearchBar
                    clearable
                    size="small"
                    @clear="resetSearchText"
                  >
                    <BliTextField
                      :placeholder="$t('brand_authorisation.search_brand')"
                      v-model="searchBrandText"
                      @input="callOnDebounce()"
                    />
                  </BliSearchBar>
                </template>
                <template #tray>
                  <BliLists
                    v-model="selectedBrand.code"
                    mandatory
                  >
                    <BliList
                      v-for="(brand, index) in brandList.content"
                      :key="index"
                      :value="brand.predefinedAllowedAttributeCode"
                      @click="selectBrand(brand)"
                    >
                      {{brand.value}}
                    </BliList>
                    <BliList
                      v-if="brandList.content.length === 0"
                      disabled
                    >
                      <label>{{ $t('brand_authorisation.brand_not_found') }}</label>
                    </BliList>
                  </BliLists>
                </template>
              </BliDropdown>
            </div>
          </div>
          <div class="details__info_input">
            <div class="details__info_input_title ipr__title tooltip__info">
              <div>
                {{ $t('brand_authorisation.ipr_registration_number') }}
                <span class="asterisk">*</span>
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
            <div class="details__info_input_value">
              <BliField
                size="small"
                prominence="secondary"
                :counter="true"
                :clearable="true"
                @clear="iprRegistrationNumber = ''"
              >
                <BliTextField
                  v-model="iprRegistrationNumber"
                  :placeholder="$t('brand_authorisation.input_register_no')"
                  :max-length="100"
                />
              </BliField>
            </div>
          </div>
          <div class="details__info_input">
            <div class="details__info_input_title ipr__title">
              {{ $t('brand_authorisation.authorisation_period') }} <span class="asterisk">*</span>
            </div>
            <div class="details__info_input_value">
              <BliDropdown
                class="date__picker"
                v-model:active="startDateActive"
                flexible-tray-width
                :auto-position="true"
                :autoclose="false"
              >
                <template #trigger>
                  <BliDropdownTrigger
                    size="small"
                    v-model="selectedStartDate"
                    help-text-status="error"
                    :placeholder="$t('schedule.start_date')"
                    :error="new Date(selectedStartDate) > new Date(selectedEndDate)"
                  >
                    <template #item-trailing>
                      <BliIconSiCalendar />
                    </template>
                     <template #help-text v-if="new Date(selectedStartDate) > new Date(selectedEndDate)">
                      {{$t('brand_authorisation.must_be_before_end_date')}}
                    </template>
                  </BliDropdownTrigger>
                </template>
                <template #tray>
                  <BliDatePicker
                    v-if="startDateActive"
                    :ranged="false"
                    :calendar-start-date="new Date()"
                    :selected-start-date="isEditBrandAuth ? new Date(brandData.authStartDate) : (selectedStartDate? new Date(selectedStartDate): new Date())"
                    :i18n="getLanguageKey === 'en' ? 'EN' : 'ID'"
                    @submit="updateDateValue($event, 'startDate')"
                    @reset="clearDateValue('startDate')"
                  >
                  </BliDatePicker>
                </template>
              </BliDropdown>
              <BliDropdown
                class="date__picker"
                v-model:active="endDateActive"
                flexible-tray-width
                :auto-position="true"
                :autoclose="false"
                :disabled="!selectedStartDate"
              >
                <template #trigger>
                  <BliDropdownTrigger
                    size="small"
                    v-model="selectedEndDate"
                    help-text-status="error"
                    :placeholder="$t('schedule.end_date')"
                    :error="new Date(selectedEndDate) < new Date(selectedStartDate)"
                  >
                    <template #item-trailing>
                      <BliIconSiCalendar />
                    </template>
                    <template #help-text v-if="new Date(selectedEndDate) < new Date(selectedStartDate)">
                      {{$t('brand_authorisation.must_be_after_start_date')}}
                    </template>
                  </BliDropdownTrigger>
                </template>
                <template #tray>
                  <BliDatePicker
                    v-if="endDateActive"
                    :ranged="false"
                    :calendar-start-date="new Date(Date.UTC(startDateArray[2], startDateArray[1], startDateArray[0]))"
                    :selected-start-date="isEditBrandAuth ? new Date(brandData.authExpireDate) :
                     !selectedEndDate ? new Date(Date.UTC(startDateArray[2], startDateArray[1], startDateArray[0])): new Date(selectedEndDate)"
                    :i18n="getLanguageKey === 'en' ? 'EN' : 'ID'"
                    @submit="updateDateValue($event, 'endDate')"
                    @reset="clearDateValue('endDate')"
                  >
                  </BliDatePicker>
                </template>
              </BliDropdown>
            </div>
          </div>
          <div class="details__info_input_title uploader tooltip__info">
            <div>
              {{ $t('brand_authorisation.upload_certificate') }}
              <span class="asterisk">*</span>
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
          <BliUploader
            prominence="secondary"
            accept="image/jpeg, image/jpg, image/png, .pdf"
            ref="uploader"
            :placeholder="$t('brand_authorisation.upload_or_drop_file')"
            :file="file"
            :disabled="file.length === maxFilesLength"
            drag-and-drop
            multiple
            @change="uploadFile($event)"
          >
            <template #help-text>
              {{$t('brand_authorisation.upload_help_text')}}
            </template>
          </BliUploader>
        </div>
        <div class="details__footer">
          <BliButton
            prominence="tertiary"
            @click="toggleEditMode()"
          >
            {{$t('product-listing.dialog_property.CANCEL')}}
          </BliButton>
          <BliButton 
            :disabled="disableSaveBtn"
            @click="createOrSaveBrand()"
          >
            {{$t('product-listing.dialog_property.SAVE')}}
          </BliButton>
        </div>
      </div>
    </div>
    <BrandAuthView
      v-if="isEditBrandAuth === false && Object.keys(brandData).length"
      :brandData="brandData"
      @change-to-edit="toggleEditMode"
    />
  </div>
</template>
<script type="text/javascript" src="./js/brand-auth-detail.js"></script>
<style type="text/css" lang="scss" scoped>
.brand__auth_detail {
  padding: 16px 0;
  &_title {
    @include font-semibold(4, 100);
    color: $black-modal;
    padding: 10px;
  }
  &_content {
    display: flex;
    justify-content: center;
    padding: 20px 0;
    .details {
      border: 1px solid $disabled-background-grey;
      border-radius: 8px;
      padding: 24px;
      width: 701px;
      .tooltip__info{
        display: flex;
        align-items: center;
        gap: 4px;
      }
      &__banner {
        margin-bottom: 20px;
        padding-bottom: 20px;
        border-bottom: 1px solid $disabled-background-grey;
      }
      &__info {
        border-bottom: 1px solid $disabled-background-grey;
        padding-bottom: 20px;
        .uploader {
          padding-bottom: 20px;
        }
        &_input {
          display: flex;
          column-gap: 16px;
          align-items: center;
          margin-bottom: 24px;
          &_title {
            width: 160px;
            word-break: break-word;
            .asterisk {
              color: $red;
            }
          }
          .ipr__title {
            margin-top: -15px;
          }
          &_value {
            width: 476px;
            display: flex;
            .brand__dropdown {
              width: 476px;
            }
            .date__picker {
              padding-right: 20px;
              width: 235px;
            }
          }
        }
      }
      &__footer {
        display: flex;
        justify-content: space-between;
        padding: 20px 0;
      }
    }
  }
}
</style>

