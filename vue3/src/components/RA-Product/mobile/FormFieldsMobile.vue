<template>
  <div id="form-fields-mobile" class="form__fields">
    <div>
      <div v-if="eleType === 'input'">
        <BliField class="field__wpr" :hide-counter="true" trailing-icon :type="(!mobileValidator.isValid && mandatory) ||
            (!mobileValidator.isValid && nonMandatoryValidations) ? 'danger' : ''">
          <Component v-if="isNeedRevision" slot="trailing-icon"
            :is="isRevised ? 'BliIconSuccess' : 'BliIconWarning'"
            :fill="isRevised ? '#9FCE62' : '#F7931E'"/>
          <BliInput
            @input.native="validateByName()"
            :class="{'need__revision': isNeedRevision && !isRevised}"
            :maxlength="maxlength"
            v-model="mobileValidator.value"/>
          <label class="attibute__names">
            {{currentLang.locale === 'en' ? labelEnglish: label}}
            <span v-if="mandatory" class="asterisk">*</span>
          </label>
            <span slot="field-msg">
            {{(!mobileValidator.value.length && !mobileValidator.isValid && mandatory) || (!mobileValidator.isValid && nonMandatoryValidations) ? $t(errorMsg) : ''}}
          </span>
        </BliField>
      </div>
      <div v-if="eleType === 'select'" class="field__wpr">
        <BliDropdown :type="(!mobileValidator.isValid && mandatory) ||
          (!mobileValidator.isValid && nonMandatoryValidations) ? 'danger' : ''"
          :message="((!mobileValidator.value.length && !mobileValidator.isValid && mandatory) ||
          (!mobileValidator.isValid && nonMandatoryValidations)) ? $t(errorMsg) : ''"
          v-model="selectedAttrValMobile" selection autoclose @input="validateByName($event, label)" @trigger="setSelectedAttributeValueDetails(mobileValidator.value)">
          <label class="attibute__names" slot="label">
            {{currentLang.locale === 'en' ? labelEnglish : label}}<span v-if="mandatory" class="asterisk">*</span>
          </label>
          <BliList scrollable mandatory>
            <BliListItem v-for="(option, index) in options" :key="index" :value="option">
              {{option.value}}
            </BliListItem>
          </BliList>
        </BliDropdown>
      </div>
    </div>
  </div>
</template>

<script>
import shared from '../js/form-fields'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss" scoped>
  .blu-page .b-danger input[type="number"]:valid, .blu-page .b-danger input[type="text"]:valid {
    border-color: $red;
  }
  .form__fields {
    margin-bottom: 30px;
    .attibute__names {
      @include font-normal(-2, 100);
      word-break: break-all;
      color: $breadcrumb-color;
    }
    .field__wpr {
      .need__revision {
        border-color: $turmeric-yellow;
      }
    }
    .asterisk {
      color: $red;
    }
  }
</style>
