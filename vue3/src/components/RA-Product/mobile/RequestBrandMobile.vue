<template>
  <div id="request-new-brand" class="request__new_brand">
    <DlsDialogBox v-if="isDlsDialogBoxOpen" class="success__toaster" :dialogData="dialogData"/>
    <brand-list-mobile v-if="showAvailableBrands" @close-brand-list-mobile="toggleBrandListMobile"/>
    <BliModal :bli-active.sync="visibleModal" placement="mobile-left" type="fullpage new">
      <BliModalContainer>
        <BliHeader has-back-button :left-menu="['back']" :title="($t('add-new-product.add-brand'))">
          <div slot="back" @click="goToPreviousPage()">
            <BliIconArrowLeft />
          </div>
        </BliHeader>
        <div class="request__new_brand_content">
          <div class="add__brand_sections">
            <div class="request__new_brand_content_ticker">
              <BliTicker type="info" has-icon>
                {{$t('add-new-product.review-brand')}}
              </BliTicker>
            </div>
            <div class="request__new_brand_content_name">
              <div class="request__new_brand_content_name_title">{{$t('add-brand.name')}} <span class="asterisk">*</span></div>
              <div>
                <BliField :type="(!addBrand.brandName || !brandAvailability || isInvalidBrandName)  ? 'danger' : ''">
                  <BliInput
                    v-model="addBrand.brandName"
                    @input="validateBrandName"
                    @keyup.enter="checkBrandAvailabilty"
                    @keyup="fieldValidation('name'), checkForSpecialChar(addBrand.brandName)"/>
                    <span slot="field-msg">{{getNameErrorMessage()}}</span>
                </BliField>
                <div class="brand__list">
                  {{$t('add-new-product.list-brand')}} <span @click="showBrandListPopUp" class="brand__list_see_all_brands">{{$t('add-new-product.see-all-brand')}}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="add__brand_sections">
            <div class="request__new_brand_content_name">
              <div class="request__new_brand_content_name_title">{{$t('add-brand.description')}} <span class="asterisk">*</span></div>
              <div>
                <BliField :type="!brandDescriptionFlag ? 'danger' : ''">
                <BliTextarea
                  v-model="addBrand.brandDescription"
                  :placeholder="$t('ra_product.request_brand_placeholder')"
                  @keyup="fieldValidation('description')"
                  maxlength="150"/>
                  <span slot="field-msg">{{brandDescriptionFlag ? $t('add-brand.brand-description-info') : $t('error-messages.must-be-filled')}}</span>
                </BliField>
              </div>
            </div>
          </div>
          <div class="add__brand_sections">
            <div class="logo__brand">
              <div class="logo__brand_title">
                <label class="">{{$t('add-brand.logo')}}<span class="asterisk">*</span><BliIconInformation fill="#00000061"/></label>
              </div>
              <div class="logo__brand_image">
                <div v-if="replacedLogoImageFlag">
                  <img :src="addBrand['brandLogoPath'].src"
                  @click="toggleChangeDeleteImage({replaceImgKeyMobile: 'brandLogoPath',replaceImgFlagMobile:'replacedLogoImageFlag',
                  deleteImgMobile: 'brandLogo',imgWidthMobile: 0, imgHeightMobile: 0,imgSizeMobile: 4000000})" alt="">
                </div>
                <div v-else class="upload__banner_img">
                  <div><BliIconPicture class="upload__banner_img_icon" fill="#006DEA"/></div>
                  <input
                    type="file"
                    name="banner-img"
                    class="upload__banner_img banner__img_upload"
                    accept=".jpg, .png, .jpeg, .gif"
                    title
                    @change="updateBrandImages($event, 'brandLogoPath', 0, 0, 4000000, 'replacedLogoImageFlag')"
                  >
                </div>
              </div>
            </div>
              <div class="logo__brand">
              <div class="logo__brand_title">
                <label>{{$t('add-brand.banner')}}<BliIconInformation fill="#00000061"/></label>
              </div>
              <div>
                <div class="logo__brand_image">
                  <div v-if="replacedProfileBannerImageFlag">
                    <img :src="addBrand['profileBannerPath'].src"
                      @click="toggleChangeDeleteImage({replaceImgKeyMobile: 'profileBannerPath', replaceImgFlagMobile:'replacedProfileBannerImageFlag',
                      deleteImgMobile: 'brandBanner',imgWidthMobile: 1125, imgHeightMobile: 342,imgSizeMobile: 1000000})" alt="">
                  </div>
                  <div v-else class="upload__banner_img">
                    <div><BliIconPicture class="upload__banner_img_icon" fill="#006DEA"/></div>
                    <input
                      type="file"
                      name="banner-img"
                      class="upload__banner_img banner__img_upload"
                      accept=".jpg, .png, .jpeg, .gif"
                      title
                      @change="updateBrandImages($event, 'profileBannerPath', 1125, 342, 1000000, 'replacedProfileBannerImageFlag')"
                    >
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="request__new_brand_footer">
          <BliButton
            :disabled="!addBrand['brandName'].length || !addBrand['brandDescription'].length || !brandAvailability || !logoValidator || isInvalidBrandName"
            class="request__new_brand_footer_btn"
            color="info"  @click="requestNewBrand"> {{$t('add-brand.request-brand')}}
          </BliButton>
        </div>
      </BliModalContainer>
    </BliModal>
    <div v-if="showChangeReplaceImage" class="replace__delete_img">
      <BliModal :bli-active.sync="visibleModal" placement="mobile-bottom">
        <BliModalContainer>
        <BliModalClose @close="toggleChangeDeleteImage()"/>
          <BliList>
            <BliListItem class="change__image">
              <input
                type="file"
                name="brandLogo"
                accept=".jpg, .png, .jpeg, .gif"
                title
                @change="updateBrandImages($event, changeDeleteImgMobile.replaceImgKeyMobile, changeDeleteImgMobile.imgWidthMobile,
                  changeDeleteImgMobile.imgHeightMobile, changeDeleteImgMobile.imgSizeMobile, changeDeleteImgMobile.replaceImgFlagMobile)">
                {{$t('ra_product.change_image')}}
              </BliListItem>
              <BliListItem @selectItem="deleteImages(changeDeleteImgMobile.deleteImgMobile)">
                {{$t('ra_product.delete_image')}}
              </BliListItem>
          </BliList>
        </BliModalContainer>
      </BliModal>
    </div>
  </div>
</template>

<script>
import shared from '../js/add-brand'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss">
.request__new_brand {
  .success__toaster {
    z-index: 101;
    position: relative;
  }
  &_content {
    background-color: $silver-one;
    .add__brand_sections {
      background-color: $white;
      padding: 16px;
      padding-bottom: unset;
    }
    &_ticker {
      margin-bottom: 16px;
    }
    &_name {
      display: flex;
      flex-direction: column;
      row-gap: 8px;
      padding-bottom: 16px;
      margin-bottom: 8px;
      &_title {
        @include font-semibold(-2, 100);
      }
      .brand__list {
        @include font-normal(-2, 100);
        color: $black-11;
        &_see_all_brands {
          color: $cerulean-two;
        }
      }
    }
    .logo__brand {
      display: flex;
      justify-content: space-between;
      &_title {
        @include font-normal(-2, 100);
      }
      &_image {
        padding-bottom: 10px;
        img {
          width: 48px;
          height: 48px;
        }
        .upload__banner_img {
          border: 1px dashed $light-border-grey;
          width: 48px;
          height: 48px;
          position: relative;
          background-color: $white;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          &_icon {
            width: 14px;
            height: 14px;
          }
          img {
            width: 40px;
            height: 40px;
            transform: translate(50%, 50%);
          }
          .banner__img_upload {
            opacity: 0;
            position: absolute;
            width: 48px;
            height: 48px;
            padding: 0px;
            left: 0;
            border: none;
          }
        }
      }
    }
  }
  .asterisk {
    color: $red;
  }
  &_footer {
    width: 100%;
    position: sticky;
    bottom: 0;
    padding: 16px;
    box-shadow: 0px 1px 6px $black-12;
    &_btn {
      width: 100%;
    }
  }
}
.replace__delete_img {
  position: relative;
  z-index: 101;
  .change__image {
    position: relative;
    input[type = 'file'] {
      position: absolute;
      opacity: 0;
      padding: 0;
      top: 0;
      left: 0;
    }
  }
}
</style>
