<template>
  <div id="score-bar-mobile">
    <div class="score__bar_mobile">
      <div class="score__bar_mobile_wpr">
        <div class="score__bar_mobile_wpr_title">
          {{$t('ra_product.score')}}:
        </div>
        <div class="score__bar_mobile_wpr_bar">
          <div class="score__bar_mobile_wpr_bar_count"
            :class="[scorePercent==='width: 100%' ? 'full-percent' : 'any-percent', returnLabelColor]"
            :style="scorePercent">
          </div>
        </div>
        <span class="score__bar_mobile_wpr_title">{{Math.round(totalScore)}}/100</span>
      </div>
      <div class="score__bar_mobile_criteria" @click="toggleCriteriaMobile()">
        <div class="score__bar_mobile_criteria_title">
          {{calculateCriteriaCount}}/{{scoringRulesArr.length}} {{$t('ra_product.criteria')}}
        </div>
        <div><BliIconInformation fill="#ffffff"/></div>
      </div>
    </div>
    <BliModal
      type="new"
      placement="mobile-bottom desktop-bottom"
      :bli-active.sync="visibleModal">
      <BliModalContainer>
        <BliModalClose @close="toggleCriteriaMobile"/>
        <div class="score__bar_mobile_criteria_wpr">
          <div class="score__bar_mobile_criteria_wpr_heading">
            {{ $t('product-scoring.improve-score') }}
          </div>
          <div class="score__bar_mobile_criteria_wpr_content">
            <div v-for="(rule, index) in scoringRulesArr" :key="index">
              <div class="score__bar_mobile_criteria_wpr_content_rules">
                <div class="score__bar_mobile_criteria_wpr_content_rules_icon">
                  <BliIconCheck v-if="getScoreValue(rule)" fill="#9fce62"/>
                  <BliIconClose v-else fill="#F04242"/>
                </div>
                <span>{{$t(`product-scoring.rules.${rule}`)}}</span>
              </div>
            </div>
          </div>
        </div>
      </BliModalContainer>
    </BliModal>
  </div>
</template>
<script>
import shared from '../js/score-progress-bar.js'
export default Object.assign({}, shared)
</script>

<style type="text/css" lang="scss" scoped>
.score__bar_mobile {
  display: flex;
  justify-content: space-between;
  background-color: $cerulean-two;
  padding: 16px;
  border-radius: 10px 10px 0px 0px;
  &_wpr {
    display: flex;
    &_title {
      @include font-semibold(-2, 100);
      color: $white;
    }
    &_bar {
      margin: 4px 4px 0px 4px;
      background-color: $white;
      height: 12px;
      width: 80px;
      border-radius: 40px;
      &_count {
        max-width: 80px;
        min-width: 7%;
        height: 100%;
        background-color: $red;
        &.any-percent {
          border-top-left-radius: 40px;
          border-bottom-left-radius: 40px;
        }
        &.full-percent {
          border-radius: 40px;
        }
      }
    }
  }
  &_criteria {
    display: flex;
    &_title {
      @include font-normal(-2, 100);
      color: $white;
      margin-right: 2px;
    }
    &_wpr {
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
  .red {
    background-color: $red;
  }
  .green {
    background: $light-green-2;
  }
  .blue {
    background: $score-blue;
  }
  .orange {
    background: $turmeric-yellow;
  }
}
</style>
