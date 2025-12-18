<template>
  <div class="add__brand_popup">
    <BliModal :active="visibleModal" width="large">
      <BliModalHeader @close="hideAddBrandPopUp()">
        <template #title>
          {{$t('add-new-product.add-brand')}}
        </template>
      </BliModalHeader>
      <BliModalBody>
        <div class="add__brand_popup_subtitle">
          <p>{{$t('add-new-product.list-brand')}}
            <span
              @click="showBrandListPopUp()"
              class="add__brand_popup_subtitle_link">
              {{$t('add-new-product.see-all-brand')}}
            </span>
          </p>
        </div>
        <div class="add__brand_popup_body">
          <div class="brand__details">
            <div class="brand__details_name">{{$t('add-brand.name')}} <span class="aestrick">*</span></div>
            <div class="brand__details_container">
              <BliField prominence="secondary" size="small"
                help-text-status="error"
                :error="!addBrand.brandName || !brandAvailability || isInvalidBrandName"
                :clearable="false">
                <BliTextField v-model="addBrand.brandName"
                  @input="validateBrandName"
                  @keyup.enter="checkBrandAvailabilty"
                  @keyup="fieldValidation('name'), checkForSpecialChar(addBrand.brandName)"/>
                  <template #help-text>
                    <span>{{!addBrand.brandName ? $t('error-messages.must-be-filled') : ''}}</span>
                    <span>{{!brandAvailability ? $t('add-brand.brand-already-available') : ''}}</span>
                    <span>{{addBrand.brandName && isInvalidBrandName ? $t('add-brand.invalid-char-found') : ''}}</span>
                  </template>
              </BliField>
            </div>
          </div>
          <div class="brand__details">
            <div class="brand__details_description">{{$t('add-brand.description')}} <span class="aestrick">*</span></div>
            <div class="brand__details_container">
              <BliField prominence="secondary" class="textarea_content"
                :clearable="false"
                :help-text-status="!brandDescriptionFlag ? 'error': ''"
                :error="!brandDescriptionFlag">
                <BliTextArea
                  v-model="addBrand.brandDescription"
                  @keyup="fieldValidation('description')"
                  max-length="150"/>
                <template #help-text>
                  {{brandDescriptionFlag ? $t('add-brand.brand-description-info') : $t('error-messages.must-be-filled')}}
                </template>
              </BliField>
            </div>
          </div>
          <div class="brand__details">
            <div class="brand__details_logo">{{$t('add-brand.logo')}} <span class="aestrick">*</span></div>
            <div>
              <BliUploaderMedia id="brandLogo" :maxUpload="1" accept="image/jpeg, image/jpg, image/png, image/gif" size="small"
                @change="updateBrandImages($event, 'brandLogoPath', 0, 0, 4000000, 'replacedLogoImageFlag')"
                @remove="deleteImages('brandLogo')"/>
            </div>
            <div>
              <ul class="brand__details_logo_info">
                <li>{{$t('add-brand.imageSize-logo-warning')}}</li>
                <li>{{$t('add-brand.brand-logo-info')}}</li>
              </ul>
            </div>
          </div>
          <div class="brand__details">
            <div class="brand__details_banner">{{$t('add-brand.banner')}}</div>
            <div>
              <BliUploaderMedia id="profileBanner" :maxUpload="1" accept="image/jpeg, image/jpg, image/png, image/gif" size="small"
                @change="updateBrandImages($event, 'profileBannerPath', 1125, 342, 1000000, 'replacedProfileBannerImageFlag')"
                @remove="deleteImages('brandBanner')"/>
            </div>
            <div>
              <ol class="brand__details_banner_info">
                <li>{{$t('add-brand.imageSize-warning')}}</li>
                <li>{{$t('add-brand.banner-dimension-info')}}</li>
                <li>{{$t('add-brand.profile-banner-info')}}</li>
              </ol>
            </div>
          </div>
        </div>
      </BliModalBody>
      <BliModalFooter>
        <div class="add__brand_popup_footer">
          <div class="add__brand_popup_footer_text">{{$t('add-new-product.review-brand')}}</div>
          <div>
            <BliButton v-if="!showLoder"
            class="request_brand_btn"
            @click="requestNewBrand"
            :disabled="!addBrand['brandName'].length || !addBrand['brandDescription'].length || !brandAvailability || !logoValidator || isInvalidBrandName"> {{$t('add-brand.request-brand')}} </BliButton>
            <img v-else class="loader" :src="$imgPath.screenLoader" alt="">
          </div>
        </div>
      </BliModalFooter>
    </BliModal>
  </div>
</template>
<style lang="scss" scoped>
@import "@/assets/css/sass/components/_loader.scss";
.add__brand_popup {
  &_subtitle {
    @include font-blue3-normal(-2, 100);
    &_link {
      cursor: pointer;
      color: $blue-2;
      &:hover{
        text-decoration: underline
      }
    }
  }
  &_body {
    margin-top: 20px;
    display: flex;
    flex-direction: column;
    row-gap: 20px;
    @include font-blue3-normal(-2, 100);
    .aestrick {
      color: $red-1;
    }
    .brand__details {
      display: flex;
      column-gap: 24px;
      &_container {
        width: 400px;
      }
      &_name, &_description, &_logo, &_banner {
        width: 120px;
      }
      &_logo, &_banner {
        @include font-blue3-normal(-2, 100);
        &_info {
          color: $gray-8;
          padding-left: 24px;
          li {
            list-style-type: disc;
          }
        }
      }
    }
  }
  &_footer {
    display: flex;
    &_text {
      @include font-blue3-normal(-2, 100);
    }
  }
}
</style>
<script type="text/javascript" src="./js/add-brand.js"></script>
