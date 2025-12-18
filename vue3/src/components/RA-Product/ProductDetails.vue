<template>
  <div id="product-details" class="product__detail">
    <content-guidelines v-if="showContentGuideLinesPopup" @close-content-guidelines-popup="toggleContentGuideLinesPopup"/>
    <suggestion-feedback v-if="isSuggestionFeedbackOpen" @close-suggestion-popup="toggleFeedbackPopup"/>
    <restricted-keyword-warning-popup v-if="openRestrictedPopup" :restrictedKeywords="restrictedKeywordsFound"
      @toggle-restricted-keyword-popup="toggleRestrictedKeywordPopup"/>
    <div class="product__detail_content">
      <div class="heading">
        <div>
          <BliIconSiProductCreate class="detail__icon"/>
          {{$t('ra_product.product_details')}}
        </div>
        <div class="right_container">
          <div class="content__guidelines" @click="toggleContentGuideLinesPopup()">
            <BliIconSiNotes fill="#006DEA" height="16" width="16"/>
            <div class="content__guidelines_text">{{$t('ra_product.view_content_guideline')}}</div>
          </div>
          <div v-if="isPureInstoreProduct() && !getIsSizeChartError" @click="toggleCollapse">
            <Component :is="isCollapsed ? 'BliIconSiChevronDown' : 'BliIconSiChevronUp'" fill="#797F85" />
          </div>
        </div>
      </div>
      <div v-if="showProductOptimisiationBanner()" class="optimise__banner">
        <BliBanner full-width has-image>
          <template #image>
            <img :src="$imgPath.optimisationIcon" alt="no-img">
          </template>
          <template #label>
            <div class="optimise__banner_title">
              <div>{{ $t('product_optimise.optimise_tips') }}</div>
              <div class="optimise__banner_title_action">
                <BliIconSiLike :fill="isSuggestionUpvoted ? '#006DEA' : '#797F85'" @click="upvoteFeedback()"/>
                <BliIconSiDislike :fill="isSuggestionUpvoted === false ? '#006DEA' : '#797F85'"  @click="toggleFeedbackPopup()"/>
              </div>
            </div>
          </template>
          <div>
            {{$t('product_optimise.complete_product_information')}}
            <span class="optimise__banner_metadata">{{getSuggestionsMetaData()}}</span>
            {{$t('product_optimise.please_check_related_info')}}
          </div>
        </BliBanner>
      </div>
      <div v-if="!isCollapsed">
        <size-chart v-if="toggleSizeChart"
          @closeSizeChart="toggleSizeChartPopUp"/>
        <div v-if="getSelectedCatName && Object.keys(getCategoryData).length
          && getCategoryData.shippingResponses.length && getCategoryData.shippingResponses[0].sizeChartRequired"
          class="sizechart">
          <BliBanner status="info" full-width>
            <div class="ticker__content">
              <span class="sizechart_info">{{$t('add-new-product.size-chart-info')}}</span>
              <span class="sizechart_link" @click="toggleSizeChartPopUp()">{{$t('add-new-product.size-chart-link')}}</span>
            </div>
          </BliBanner>
        </div>
        <div id="descriptionField">
          <div class="editor__container"
            :class="{'editor__container_need_revision': isNeedRevision('description') && !isRevised('description'),
              'editor__container_revised': isNeedRevision('description') && isRevised('description')}"
            @click="hideDescPlaceHolder()"
            @blur="checkTextContent(validator.description.value), calculateProductScore(name, validator.description.value)">
            <span class="title">
              <Component v-if="isNeedRevision('description')"
                class="need__revision_icon"
                :is="isRevised('description') ? 'BliIconSiCircleCheck' : 'BliIconSiAlert'"
                :fill="isRevised('description') ? '#1f912e' : '#e93c3c'"
                height="18" width="18"/>
              {{$t('product-detail.description')}} <sup v-if="!isPureInstoreProduct()" class="asterisk">*</sup>
            </span>
            <section-loader v-if="!showEditor"></section-loader>
            <div v-if="showPlaceholder && showEditor"
              class="placeholder__text"
              v-html="$t('add-new-product.desc-placeholder')"
              @blur="checkTextContent(validator.description.value)">
            </div>
            <div v-if="showEditor" class="desc__wpr" :class="{'error': !validator.description.isValid}">
              <editor class="editor"
                v-model="validator.description.value"
                :name="'description'"
                :maxlength="getFeatureSwitchData.maximumCharactersWithoutFormattingDescription"
                :id="'description'"
                :init="tinyMceOptions"
                :class="{'error': !validator.description.isValid || validator.description.charCount > getFeatureSwitchData.maximumCharactersWithoutFormattingDescription}"
                @change="checkDescriptionLength()"
                @keyup="validateData('description'); checkDescriptionLength()"/>
            </div>
            <div class="help__text">
              <div class="input__subtext">
                <span :class="{'error__msg': !validator.description.isValid || validator.description.charCount > getFeatureSwitchData.maximumCharactersWithoutFormattingDescription}">{{$t(getDescriptionErrorMessage)}}</span>
                <span v-if="getDescriptionErrorMessage === 'error-messages.restricted-keyword-error'"
                  class="view__details" @click="toggleRestrictedKeywordPopup()">
                  {{$t('error-messages.view-details')}}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div id="uspField" class="usp__field"
          :class="{'editor__container_need_revision': isNeedRevision('uniqueSellingPoint') && !isRevised('uniqueSellingPoint'),
            'editor__container_revised': isNeedRevision('uniqueSellingPoint') && isRevised('uniqueSellingPoint')}">
          <div class="title">
            <Component v-if="isNeedRevision('uniqueSellingPoint')"
              class="need__revision_icon"
              :is="isRevised('uniqueSellingPoint') ? 'BliIconSiCircleCheck' : 'BliIconSiAlert'"
              :fill="isRevised('uniqueSellingPoint') ? '#1f912e' : '#e93c3c'"
              height="18" width="18"/>
            {{$t('ra_product.key_features')}}
          </div>
          <div class="textarea__container">
            <div class="highlight__backdrop">
              <div class="keyword__highlights">
              <!-- cloned text with <mark> tags here -->
              </div>
            </div>
            <BliField prominence="secondary" :clearable="false"
              :error="!validator.usp.isValid"
              @keyup="keyUpUspField($event)">
              <BliTextArea 
                v-sanitize
                resizable="none"
                ref="usp"
                :min-height="130"
                :min-width="650"
                :name="'usp'"
                :placeholder="$t('add-new-product.usp-placeholder')"
                v-model="validator.usp.value"
                @keyup="validateData('usp')"
                @focus="focusUspField"
                @blur="blurUspField(), calculateProductScore('usp', validator.usp.value)"/>
              <template #help-text>
                <div class="usp__help_text">
                  <div v-if="(!validator.usp.isValid)" class="error__msg">
                    {{$t(getUspErrorMessage)}}
                    <span v-if="getUspErrorMessage === 'error-messages.restricted-keyword-error'"
                      class="view__details" @click="toggleRestrictedKeywordPopup()">
                      {{$t('error-messages.view-details')}}
                    </span>
                  </div>
                  <div v-else class="input__subtext">
                    {{$t('add-new-product.usp-step1')}}
                  </div>
                  <div>
                    {{`${checkUspLength()}/400`}}
                  </div>
                </div>
              </template>
            </BliField>
          </div>
        </div>
        <div class="product__specification">
          <product-specification :key="attrKey"
            :isNeedCorrection="isNeedCorrection"
            :pageName="pageName"
            :vendorNeedCorrectionData="vendorNeedCorrectionData"
            @made-correction-to-fields="madeCorrectionToFields"
            @updated-fields-for-optimisation="updatedFieldsForOptimisation"/>
        </div>
        <div id="size-chart-section" class="size__chart" v-if="getFeatureSwitchData.sizeChartPhase2 && checkSizeAttrPresent">
          <size-chart-section
            :pageName="pageName"
            :attributeCode="checkSizeAttrPresent.attributeCode"
          />
          <BliBanner v-if="getIsSizeChartError" status="error" class="size__chart_error" full-width>
            {{$t('ra_product.size_chart_error')}}
          </BliBanner>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import shared from './js/product-details'
export default Object.assign({}, shared)
</script>

<style lang="scss" scoped>

.product__detail {
  display: flex;
  &_content {
    background-color: $white;
    width: $pdp-new-width;
    padding: 25px 25px 24px 24px;
    border: 1px solid $light-border-grey;
    border-radius: 16px;
    .asterisk {
      color: $red-1;
      vertical-align: bottom;
    }
    .optimise__banner {
      margin-bottom: 10px;
      &_title {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 880px;
        &_action {
          display: flex;
          column-gap: 4px;
          background: $gray-bg;
          border-radius: 4px;
          padding: 8px;
          :first-child {
            border-right: 1px solid $light-border-grey;
            margin-right: 4px;
          }
        }
      }
      &_metadata {
        @include font-semibold(-2, 100);
      }
    }
    .heading {
      display: flex;
      justify-content: space-between;
      align-items: center;
      @include font-semibold(2, 100);
      color: $sticky-tab-color;
      margin-bottom: 13px;
      .detail__icon {
        width: 28px;
        height: 21px;
        vertical-align: bottom;
        opacity: 0.38;
      }
      .right_container {
        display: flex;
        gap: 16px;
        cursor: pointer;
        padding-right: 2px
      }
    }
    .sizechart {
      margin: 16px 0;
      width: 948px;
      border-radius: 8px;
      &_info {
        @include font-blue3-normal(-2, 100);
      }
      &_info_icon {
        width: 24px;
        height: 24px;
        padding-right: 3px;
        position: absolute;
        margin-top: -3px;
      }
      &_link {
        @include font-blue3-normal(-2, 100);
        color: $cerulean-two;
        cursor: pointer;
      }
    }
    .help__text {
      display: flex;
      justify-content: space-between;
      margin-top: 16px;
      .input__subtext {
        @include font-blue3-normal(-4, 100);
        color: $black-11;
      }
      .char__count {
        @include font-blue3-normal(-4, 100);
        color: $brown-grey;
      }
    }
    .editor__container {
      width: 948px;
      padding: 10px;
      margin-bottom: 16px;
      background-color: $background-grey;
      border-radius: 6px;
      height: fit-content;
      position: relative;
      .title {
        @include font-semibold(-2, 100);
        color: $black-87;
      }
      .need__revision_icon {
        vertical-align: middle;
      }
      mark {
        background-color: $mark-color;
      }
      .desc__wpr {
        border-radius: 4px;
        margin-top: 9px;
      }
      .placeholder__text {
        width: 912px;
        overflow-y: auto;
        position: absolute;
        top: 84px;
        left: 20px;
        z-index: 1;
        @include font-blue3-normal(-2, 100);
        color: $black-11;
        line-height: 1.29;
      }
      .mce-tinymce {
        border-radius: 4px;
        box-shadow: unset;
        height: inherit;
      }
      .mce-fullscreen {
        height: auto;
      }
      &.error {
        .mce-tinymce {
          box-shadow: none;
          border: none;
        }
      }
      .mce-container {
        #mceu_0 {
          width: 18px !important;
        }
        #mceu_1 {
          width: 18px !important;
        }
        #mceu_2 {
          width: 18px !important;
        }
        button {
          padding: 4px 2px;
          i {
            font-size: 12px;
            font-style: normal;
          }
        }
      }
    }
    .editor__container_need_revision {
      border: 1px solid $red-background;
    }
    .editor__container_revised {
      border: 1px solid $green-background;
    }
    .usp__field {
      width: 948px;
      height: 186px;
      padding: 10px;
      background-color: $background-grey;
      border-radius: 6px;
      .title {
        @include font-semibold(-2, 100);
        color: $black-87;
        margin-bottom: 8px;
      }
      .textarea__container {
        width: 928px;
        margin: 0 auto;
        .keyword__highlights {
          white-space: pre-wrap;
          word-wrap: break-word;
          color: transparent;
        }
        .highlight__backdrop {
          width: 928px;
          height: 116px;
          padding: 7px 8px;
          font-size: 14px;
          position: absolute;
          overflow: auto;
          pointer-events: none;
          background-color: $white;
          border-radius: 8px;
        }
      }
      .usp__help_text {
        width: 928px;
        display: flex;
        justify-content: space-between;
      }
    }
    .product__specification, .size__chart {
      width: 948px;
    }
    .size__chart {
      &_error {
        margin-top: 16px;
      }
    }
  }
  .view__details {
    @include font-blue3-normal(-4, 100);
    color: $cerulean-two;
    cursor: pointer;
  }
  .error__msg {
    @include font-normal(-2, 100);
    color: $red-1;
  }
  .content__guidelines {
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 5px 4px;
    background: $selected-background-color;
    border-radius: 4px;
    &_text {
      @include font-semibold(-2, 100);
      color: $blue-2;
      padding-bottom: 2px;
    }
  }
}
</style>
