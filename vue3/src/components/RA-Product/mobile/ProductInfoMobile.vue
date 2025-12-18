<template>
  <div class="product__info" id="product-info">
    <div class="product__info_wrpr">
      <mobile-tooltip v-if="showFreeSampleInfo"
        :title="$t('add-new-product.free-sample')"
        :content="itemSkuDetails.freeSample && itemSkuDetails.activeFreeSamplePromo ? `${$t('product-detail.promotooltip')}` : `${$t('product-detail.free_sample_ticker')}`"
        @closeTooltip="showFreeSampleInfo=false"/>
      <BliTicker v-if="getIsDuplicateProduct && (getSelectedCatCode !== getItemSkuInfo.categoryCode)" style="product__info_copy_ticker"
        type="info" closeable has-icon aria-close-label="Close notification">
        <div class="ticker__content">{{$t('copy-product.category-undo-message')}}
          <span class="product__info_copy_ticker_undo" @click="refreshCopyPage()">{{$t('copy-product.category-undo')}}</span>
        </div>
      </BliTicker>
      <div class="product__info_section">
        <div class="product__info_section_heading">
          <BliIconProduct class="product__icon" fill="rgba(0, 0, 0, 0.38)"/>
          <span class="content">{{$t('product-detail.section_heading.product_information')}}</span>
        </div>
        <DlsDialogBox v-if="isDlsDialogBoxOpen" :dialogData="dialogData" @closeDialogBox="closeDialogBox"/>
        <BliTicker v-if="orderStatus" type="info" has-icon class="order__status_ticker">
          <div>{{$t('product-detail.order-placed-msg')}}</div>
        </BliTicker>
        <!-- product name -->
        <div id="productNameField" class="product__info_section_name">
          <div class="product__info_section_each_heading">{{$t('product-detail.product_name')}}<span class="asterisk">*</span></div>
          <BliField trailing-icon :type="(!validator.productName.isValid || !productCopyNameValidator.isValid)? 'danger' : ''">
            <Component v-if="isNeedRevision('productName')" slot="trailing-icon"
              :is="isRevised('productName') ? 'BliIconSuccess' : 'BliIconWarning'"
              :fill="isRevised('productName') ? '#9FCE62' : '#F7931E'"/>
            <BliInput maxlength="150"
              v-model.trim="validator.productName.value"
              :placeholder="$t('ra_product.name_placeholder')"
              :class="{'product__info_section_name_need_revision': isNeedRevision('productName') && !isRevised('productName')}"
              @blur="blur(), calculateProductScore('productName', validator.productName.value)"
              @keyup="validateData('productName')"
              :disabled="disableField || orderStatus"/>
            <span slot="field-msg" class="name__format">
              {{(!validator.productName.value && !validator.productName.isValid) ? $t('error-messages.must-be-filled') :
                (!productCopyNameValidator.isValid && getIsDuplicateProduct  ? $t('error-messages.copy-prod-error') : '(Brand name + model + type), max. characters:')}}
            </span>
          </BliField>
        </div>
        <!-- brand -->
        <div id="brandField" class="product__info_section_brand">
          <div class="product__info_section_each_heading">{{$t('product-detail.brand')}}<span class="asterisk">*</span></div>
          <BliField :type="((!validator.brand.isValid)||(!getInvalidBrandStatus))? 'danger' : ''" trailing-icon>
            <BliInput placeholder="Search your brand" readonly v-model="selectedBrandFromMobile" @focus="toggleBrandListMobile()"/>
            <BliIconSearch slot="trailing-icon"/>
          </BliField>
          <span v-if= "!validator.brand.isValid" slot="field-msg" class="error__message">
            {{(!!validator.brand.isValid) ? $t('error-messages.must-be-filled') : ''}}
          </span>
          <span v-if="!getInvalidBrandStatus" slot="field-msg" class="error__message">
            {{$t('error-messages.invalid-brand')}}
          </span>
          <brand-mobile v-if="showBrandListMobile"
            :pageName="pageName"
            :selectedBrandFromMobile="selectedBrandFromMobile"
            @closeBrandList="toggleBrandListMobile"
            @selectedBrandMobile="selectedBrandMobile"/>
        </div>
        <!-- category tree component -->
        <div id="categoryField">
          <category-tree :pageName="pageName" :isNeedCorrection="isNeedCorrection" @update-dependent-componets="$emit('update-dependent-componets')"/>
          <div v-if="getDocumentType" class="document__container">
            <div>{{$t('document_upload.doc_required_message')}}</div>
            <div>{{$t('document_upload.required_doc')}} {{getDocumentType.split(',').join(', ')}}
              </div>
          </div>
        </div>
        <div v-if="pageName==='edit' && isMultiMode" class="product__code">
          <BliField b-clearable>
            <BliInput disabled :value="getItemSkuInfo.productCode"/>
            <label>{{$t('product-detail.product_code')}}<span class="asterisk">*</span></label>
          </BliField>
        </div>
        <div v-if="pageName==='edit' && isMultiMode">
          <BliField b-clearable>
            <BliInput disabled :value="getItemSkuInfo.productSku"/>
            <label>{{$t('product-detail.product_sku')}}<span class="asterisk">*</span></label>
          </BliField>
        </div>
        <div class="switches">
          <BliSwitch v-model="freeSampleFlag" :disabled="itemSkuDetails.freeSample && itemSkuDetails.activeFreeSamplePromo" @input="toggleFreeSample($event)">
            <span>{{$t('product-detail.free_sample')}}</span>
          </BliSwitch>
          <div @click="showFreeSampleInfo = true">
            <BliIconInformation fill="rgba(0, 0, 0, 0.38)" class="info__icon"/>
          </div>
        </div>
        <div v-if="pageName==='edit'">
          <div v-accessibility="{ WRITE_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRODUCT-SYNCHRONIZATION_CHANGE-DATA',
            READ_KEY: 'STORE_PRODUCT_MANAGE-PRODUCT_CHANGE-PRODUCT-SYNCHRONIZATION_VIEW-ONLY' }">
            <div v-if="!hideSyncOrUnSync" class="switches">
              <BliSwitch v-model="syncAndUnsync" :disabled="disableSyncOrUnSync" @input="syncAndUnsync ? syncSwitch($event) : unsyncSwitch($event)">
                <span>{{!syncAndUnsync?$t('ra_product.sync_from_master'):$t('product-detail.un_sync_from_master_product')}}</span>
              </BliSwitch>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import shared from '../js/product-info'
export default Object.assign({}, shared)
</script>

<style lang="scss" scoped>
.blu-page .b-danger input[type="text"]:valid {
  border-color: $red;
}
.blu .blu-page .product__info {
  &_wrpr {
    margin: 24px 18px 0 18px;
  }
  &_section {
  position: relative;
  background-color: $white;
  box-shadow: 0px 1px 6px $black-12;
  border-radius: 8px;
  padding: 24px;
  align-items: center;
  .order__status_ticker {
    bottom: 20px;
  }
    &_heading {
      margin-bottom: 31px;
      .content {
      @include font-semibold(2,100);
      }
      .product__icon {
        margin-bottom: 3px;
      }
    }
    &_each_heading {
      @include font-semibold(-2,100);
      margin-bottom: 8px;
    }
    &_name {
      margin-bottom: 40px;
      &_label {
        @include font-normal(-2,100);
      }
      &_need_revision {
        border-color: $turmeric-yellow;
      }
    }
    .product__code {
      margin: 30px 0px;
    }
    &_brand {
      margin-bottom: 31px;
      .error__message {
        @include font-normal(-2,100);
        color: $red;
      }
    }
    .asterisk {
    color: $red;
    }
    .document__container {
      @include font-normal(-2, 100);
      color: $breadcrumb-color;
      background-color: $silver-one;
      margin: 16px 0;
      padding: 16px;
      border-radius: 8px;
      line-height: 1.33;
    }
    .switches {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px;
      position: static;
      height: 56px;
      background-color: $endeavor;
      border-radius: 8px;
      margin: 16px -1px;
      margin-left: -1px;
      span {
        @include font-semibold(-2, 100);
        color: $breadcrumb-color;
      }
      .info__icon {
        margin-top: 5px;
        right: 0;
      }
    }
  }
  &_copy_ticker {
    display: flex;
    &_undo {
      @include font-semibold(-2, 100);
      color: $cerulean;
      cursor: pointer;
    }
  }
  &_ticker {
    .blu-ticker {
      padding: 16px;
    }
    &_title {
      @include font-semibold(-2, 100);
      margin-bottom: 8px;
    }
    &_revise_warning {
      margin-bottom: 20px;
    }
    .blu-ticker.info.has-icon>.blu-ticker__icon {
      margin-right: 6px;
      padding: 9px;
    }
    .blu-ticker.success {
      background-color: $light-blue-background;
      border: 1px solid $cerulean-two;
    }
  }
  &_ticker.need__revision_ticker {
    position: sticky;
    top: 48px;
    margin-top: 24px;
    .m-t-20 {
      margin-top: 20px;
    }
  }
}
</style>
