<template>
  <div class="fields">
    <div class="gridlist">
      <div>
        <div v-if="eleType === 'input'">
          <BliField class="field__wpr"
            prominence="secondary"
            :clearable="false"
            :label="getLanguageKey === 'en' ? labelEnglish : label"
            :help-text-status="(!validator.isValid && mandatory) || (!validator.isValid && nonMandatoryValidations) ? 'error' : ''"
            :error="(!validator.isValid && mandatory) || (!validator.isValid && nonMandatoryValidations)
              || (isNeedRevision && !isRevised)"
            :success="isRevised">
            <BliTextField
              v-model="validator.value"
              :max-length="maxlength"
              :required="mandatory"
              @keyup="validateByName()"
              @blur="calculateProductScore(name, validator.value)"/>
            <template #help-text>
              {{(!validator.value.length && !validator.isValid && mandatory) || (!validator.isValid && nonMandatoryValidations) ? $t(errorMsg) : ''}}
            </template>
          </BliField>
        </div>
        <div v-if="eleType === 'select'">
          <BliDropdown
            class="field__wpr"
            v-model="selectedAttrVal">
            <template #trigger>
              <BliDropdownTrigger
                size="medium"
                v-model="selectedAttrVal"
                prominence="secondary"
                :label="getLanguageKey === 'en' ? labelEnglish : label"
                :required="mandatory"
                :error="(!validator.value.length && !validator.isValid && mandatory) || (!validator.isValid && nonMandatoryValidations)
                  || (isNeedRevision && !isRevised)"
                :help-text-status="((!validator.value.length && !validator.isValid && mandatory) || (!validator.isValid && nonMandatoryValidations)) ? 'error' : ''">
                  <template #help-text v-if="((!validator.value.length && !validator.isValid && mandatory) || (!validator.isValid && nonMandatoryValidations))">
                    {{$t(errorMsg)}}
                  </template>
              </BliDropdownTrigger>
            </template>
            <template #tray>
              <BliLists v-model="selectedAttrVal" mandatory>
                <BliList v-for="(option, index) in options" :key="index" :value="option.value"
                  @click="validateByName(selectedAttrVal)">{{option.value}}</BliList>
              </BliLists>
            </template>
          </BliDropdown>
        </div>
        <div v-if="getFeatureSwitchData.productSuitabilityEnabled && pageName === 'edit' && dsExtraction" class="badge__margin">
          <BliBadge color="blue" prominence="secondary">
            <template #item-leading>
              <BliIconSiAi />
            </template>
            {{$t('ai_generated')}}
          </BliBadge>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import shared from './js/form-fields'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss" scoped>
  @import '@/assets/css/sass/components/_grid.scss';
  .fields {
    margin-bottom: 30px;
    .field__wpr {
      width: 466px;
    }
    .badge__margin {
      margin-top: 4px;
    }
  }
</style>
