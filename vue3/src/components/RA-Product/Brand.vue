<template>
  <div class="brand__list">
    <BliTooltip position="bottom-left" label-full-width>
      <template #label>
        <BliField prominence="secondary"
          :clearable="false"
          :error="!validator.isValid || !getInvalidBrandStatus || isBrandValid"
          :success="isBrandRevised && validator.isValid && getInvalidBrandStatus"
          :help-text-status="((!validator.isValid)||(!getInvalidBrandStatus)) ? 'error' : ''"
          :label="`${$t('product-detail.brand')}`"
          :disabled="isBrandDisable">
          <BliTextField v-model="validator.value"
            required
            @keyup.up="onArrowUp"
            @keyup.down="onArrowDown"
            @keydown.esc="hideBrandSuggestions"
            @keyup.delete="clearSelection"
            @keypress="notAllowedKeys($event)"
            @input="callOnDebounce($event); brandValidation()"
            @keyup.enter="brandCallFlag = true; onEnter($event)"
            />
            <template #item-trailing>
              <BliIconSiSearch />
            </template>
            <template #help-text>
              <span v-if="!validator.isValid" class="brand__list_error_message">
                {{$t('error-messages.must-be-filled')}}
              </span>
              <span v-if="!getInvalidBrandStatus" class="brand__list_error_message">
                {{$t('error-messages.invalid-brand')}}
              </span>
            </template>
        </BliField>
      </template>
      <template v-if="isBrandDisable" #content>
        {{$t('product-detail.edit-disable-on-hover')}}
      </template>
    </BliTooltip>
    <div v-if="showBrandSuggestions" v-click-outside="'hideBrandSuggestions'" class="brand__list_container">
      <span v-if="totalItems" class="brand__list_container_heading">{{$t('ra_product.recommended_brand')}}</span>
      <BliLists>
        <div v-if="!totalItems" class="no__result">
          <img :src="$imgPath.brandNotFound" alt="brandNotFound" class="no__result_img">
          <div class="no__result_text1">{{$t('product-listing.we_couldnt_find')}}</div>
          <div class="no__result_text2">{{$t('product-listing.try_again_keyword')}}</div>
        </div>
        <BliList
          v-for="(brandSuggestions, index) in brandSuggestions"
          :key="index"
          :class='{ "brand__list_active_item": currentItem === index }'
          ref="containerOptions"
          @listClick="selectBrand(brandSuggestions)">
          <div class="brand__list_container_item" :class='{"brand__list_container_item_disabled": brandSuggestions.protectedBrand && brandSuggestions.isValidBrand === false}'>
            <div v-if="brandSuggestions.value" class="brand__list_container_content">
              <span class="highlight">
                {{brandSuggestions.value.slice(0, validator.value.length)}}
              </span>
              <span>
                {{brandSuggestions.value.slice(validator.value.length)}}
              </span>
            </div>
            <div class="brand__list_container_content_review" v-if="brandSuggestions.brandApprovalStatus === 'DRAFT'">
              ({{$t('add-new-product.in-review')}})
            </div>
          </div>
          <div v-if="brandSuggestions.protectedBrand && brandSuggestions.isValidBrand === false" class="error__msg">
            {{$t('ra_product.brand-error-message')}} 
            <span
              class="brand__list_container_helper_text"
              @click="reDirectToBrandAuthDetail"
            >
              {{ $t('ra_product.request-authorisation') }}
            </span>
          </div>
        </BliList>
      </BliLists>
      <div class="brand__list_container_helper">
        {{$t('add-new-product.cant-find-brand')}}
        <span class="brand__list_container_helper_text"
          @click="selectBrand()">
          {{$t('add-new-product.set-as-no-brand')}}
        </span>
        {{$t('add-new-product.or')}}
        <span class="brand__list_container_helper_text" @click="showBrandComponent">
          {{$t('add-new-product.request-new-brand')}}
        </span>
      </div>
    </div>
    <div v-if="showBrandPopUp">
      <brand-pop-up @hideAddBrandPopUp="hideAddBrandPopUp"/>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/brand.js"></script>

<style type="text/css" lang="scss" scoped>
.brand__list {
  position: relative;
  &_label {
    @include font-normal(-2,100);
  }
  &_error_message {
    color: $red-1;
  }
  &_container {
    width: $product-info-element-width;
    box-shadow: 0px 0px 16px -4px $black-12;
    border-radius: 8px;
    background-color: $white;
    margin-top: 8px;
    padding: 8px;
    position: absolute;
    z-index: 3;
    .blu-list-group {
      overflow-y: scroll;
      max-height: 234px;
    }
    &_item {
      display: flex;
      &_disabled {
        opacity: 0.3;
        pointer-events: none;
      }
    }
    &_heading {
      @include font-normal(-2,100);
      color: $black-11;
      margin-left: 12px;
    }
    &_content {
      margin-right: 3px;
        &_review {
        color: $black-11;
      }
    }
    .no__result {
      margin-bottom: 16px;
      text-align: center;
      &_img {
        width: 185px;
        height: 156px;
        margin: 0 auto;
      }
      &_text1 {
        margin-bottom: 8px;
        @include font-semibold(-2, 100);
        color: $black-87;
      }
      &_text2 {
        @include font-normal(-2, 100);
        color: $black-87;
      }
      .not_available_brands {
        @include font-normal(-2,100);
        max-width: 644px;
        word-break: break-all;
        color: $black-11;
        margin: 0px 0px 8px 12px;
        &_hyphen {
          @include font-normal(-2,100);
        }
      }
    }
   .request_brand {
      color: $cerulean-two;
      cursor: pointer;
    }
    &_helper {
      padding: 4px 0 0 10px;
      background: $light-silver-background;
      border-radius: 6px;
      height: 34px;
      @include font-normal(-2, 100);
      &_text {
        @include font-semibold(-2, 100);
        color: $cerulean;
        cursor: pointer;
      }
    }
  }
  &_active_item {
    background-color: $silver-one;
    border-radius: 4px;
    transition: background-color .3s,border .3s;
  }
}
</style>
