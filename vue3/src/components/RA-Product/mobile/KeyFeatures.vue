<template>
  <div id="key-features" class="key__features">
    <DlsDialogBox v-if="isDlsDialogBoxOpen" :dialogData="dialogData" @closeDialogBox="closeDialogBox"/>
    <BliModal :bli-active.sync="visibleModal" placement="mobile-left desktop-left" type="fullpage new">
      <BliModalContainer>
        <BliHeader has-back-button :left-menu="['back']" :title="$t(`ra_product.key_features`)">
          <div @click="goToPreviousPage()" slot="back">
            <BliIconArrowLeft />
          </div>
        </BliHeader>
        <div id="usp-field" class="key__features_content"
          :class="{'editor__container_need_revision': isNeedRevision('uniqueSellingPoint') && !isRevised('uniqueSellingPoint'),
            'editor__container_revised': isNeedRevision('uniqueSellingPoint') && isRevised('uniqueSellingPoint')}">
          <div class="textarea__container">
            <textarea
              v-sanitize
              v-model="mobileValidator.usp.value"
              class="textarea__container_element"
              ref="usp"
              :class="{'error': !mobileValidator.usp.isValid}"
              :id="'usp'"
              :name="'usp'"
              :placeholder="$t('add-new-product.usp-placeholder')"
              @input="validateData('usp')"
              @focus="focusUspField"
              @keyup="keyUpUspField($event), resize()"
              @blur="blurUspField()"
              @paste="onPasteUspField($event)"/>
          </div>
          <div class="help__text">
            <div v-if="(!mobileValidator.usp.isValid)" class="error__msg">
              {{$t('add-new-product.max-charachters')}}
            </div>
            <span v-else class="input__subtext">
              {{$t('add-new-product.usp-step1')}}
            </span>
            <div class="char__count">
              {{checkUspLength()}}/{{400}}
            </div>
          </div>
        </div>
        <div class="key__features_footer">
          <div class="key__features_footer_save">
            <BliButton color="info" block @click="saveKeyFeatures()">
              {{$t("ra_product.save_btn")}}
            </BliButton>
          </div>
        </div>
      </BliModalContainer>
    </BliModal>
  </div>
</template>

<script type="text/javascript" src="../js/mobile/key-features.js"/>

<style lang="scss" scoped>
.key__features {
  &_content {
    width: 100%;
    height: 100%;
    overflow-y: scroll;
    padding: 16px;
  }
  .blu-header {
    z-index: unset;
  }
  &_footer {
    width: 100%;
    background-color: $white;
    box-shadow: 0px 0px 16px -4px $gray-border;
    bottom: 0;
    position: sticky;
    z-index: 10;
    &_save {
      padding: 16px;
      .blu-btn.b-info {
        margin: unset;
      }
    }
  }
  .key__features_content {
    .textarea__container {
      ::placeholder {
        font-family: 'Source Sans Pro';
        color: $black-11;
      }
      .error {
        border: 1px solid $cherry-red;
      }
      &_element {
        height: 180px;
        max-height: 200px;
        border: unset;
        border-radius: unset;
        border-bottom: 1px solid $neutral-grey;
        @include font-normal(-2, 100);
        color: $breadcrumb-color;
        line-height: 1.5;
      }
      textarea:focus {
        height: 18px;
        border-bottom: solid 1px $cerulean-two;
      }
    }
    .help__text {
      display: flex;
      justify-content: space-between;
      margin-top: 5px;
      .input__subtext {
        @include font-normal(-4, 100);
        color: $black-11;
      }
      .char__count {
        margin-left: 15px;
        @include font-normal(-4, 100);
        color: $brown-grey;
      }
    }
  }
  .error__msg {
    @include font-normal(-2, 100);
    color: $red-1;
  }
}
</style>
