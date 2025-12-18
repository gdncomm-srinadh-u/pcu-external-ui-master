<template>
  <div id="mweb-score-progress-bar" class="score__progress_bar">
    <BliBadge class="score__progress_bar_label"
      :color="returnLabelColor"
      @click="visibleModal = true">
      {{ $t('ra_product.score') }}: {{ Math.round(totalScore) }}/100
    </BliBadge>
    <BliModal max-width :active="visibleModal" position="bottom">
      <BliModalHeader @close="visibleModal = false">
        <template #title>
          {{ $t('product-scoring.improve-score') }}
        </template>
      </BliModalHeader>
      <BliModalBody>
      <div class="score__progress_bar_criteria_wpr">
        <div class="score__progress_bar_criteria_wpr_content">
          <div v-for="(rule, index) in scoringRulesArr" :key="index">
            <div class="score__progress_bar_criteria_wpr_content_rules">
              <div class="score__progress_bar_criteria_wpr_content_rules_icon">
                <BliIconSiCircleCheck :fill="getScoreValue(rule) ? '#1F912E' : '#babdbf'"/>
              </div>
              <span>{{$t(`product-scoring.rules.${rule}`)}}</span>
            </div>
          </div>
        </div>
      </div>
      </BliModalBody>
    </BliModal>
  </div>
</template>
<script>
import shared from '../js/score-progress-bar.js'
export default Object.assign({}, shared)
</script>
<style type="text/css" lang="scss" scoped>
.score__progress_bar {
  &_label {
    margin: 16px 0 16px 16px;
  }
  &_criteria_wpr {
    &_heading {
      @include font-semibold(2, 100);
      color: $sticky-tab-color;
      margin: 25px 0px 22px 16px;
    }
    &_content {
      margin: 0px 0px 35px 15px;
      &_rules {
        display: flex;
        margin-bottom: 8px;
        @include font-normal(-2, 100);
        &_icon {
          margin-right: 11px;
        }
      }
    }
  }
}
</style>
