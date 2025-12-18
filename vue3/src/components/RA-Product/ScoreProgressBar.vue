<template>
  <div class="scoring">
    <div v-if="!hideProgressBar" class="scoring__progressbar">
      <div class="scoring__progressbar_title">{{$t('ra_product.score')}}:</div>
      <span class="scoring__progressbar_font scoring__progressbar_font_score_count">{{Math.round(totalScore)}}</span>
      <div class="scoring__progressbar_percent">
        <div class="scoring__progressbar_percent_count"
          :class="[scorePercent==='width: 100%' ? 'full-percent' : 'any-percent']"
          :style="scorePercent"></div>
      </div>
      <span class="scoring__progressbar_font">100</span>
      <span class="scoring__criteria">{{calculateCriteriaCount}}/{{scoringRulesArr.length}} {{$t('ra_product.completed-criteria')}}</span>
    </div>
    <div class="tooltip" :class="{'show__hover': !hideProgressBar, 'show__tooltip': isTooltipOpen}" v-click-outside="'hideScoringTooltip'">
      <span v-if="!hideInfoIcon" @click.stop="openScoringTooltip()">
        <BliIconSiCircleInfo :fill="hideProgressBar ? 'rgba(0, 0, 0, 0.38)' : '#0072FF'" height="18" width="18"/>
      </span>
      <div v-else class="score__text" @click.stop="openScoringTooltip()">
        {{scoreName}}
      </div>
      <div class="tooltip__wpr">
        <div class="tooltip__wpr_criteria">Criteria</div>
        <div v-for="(rule, index) in scoringRulesArr" :key="index">
          <div class="tooltip__wpr_rules">
            <div class="tooltip__wpr_rules_icon">
              <BliIconSiCircleCheck v-if="getScoreValue(rule)" fill="rgba(31, 145, 46, 1)" height=18 width=18 />
              <BliIconSiCircleCheck v-else fill="rgba(0, 0, 0, 0.18)" height=18 width=18 />
            </div>
            <span class="tooltip__wpr_rules_check" :class="{'tooltip__wpr_check': getScoreValue(rule)}">{{$t(`product-scoring.rules.${rule}`)}}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import shared from './js/score-progress-bar.js'
export default Object.assign({}, shared)
</script>
<style type="text/css" lang="scss">
.scoring {
  display: flex;
  border-radius: 4px;
  background: $background-grey;
  &__criteria {
    @include font-semibold(-2, 100);
    color: $black-modal;
    margin: 0 4px 0 24px;
  }
  &__progressbar {
    display: flex;
    align-items: center;
    padding: 8px 0 8px 8px;
    &_title {
      @include font-semibold(-2, 100);
      margin-right: 8px;
    }
    &_font {
      @include font-normal(-2,100);
      color:$breadcrumb-color;
      &_score_count {
        color: $score-green;
        margin-right: 2px;
      }
    }
    &_percent {
      width: 84px;
      height: 4px;
      background-color: $silver-one;
      border-radius: 4px;
      &_count {
        max-width: 84px;
        min-width: 7%;
        height: 100%;
        background-color: $score-green;
        &.any-percent {
          border-radius: 4px;
        }
        &.full-percent {
          border-radius: 4px;
        }
      }
    }
  }
}
.tooltip {
  .score__text {
    background-color: $gray-bg;
    border-radius: 4px;
    padding: 2px 4px;
    &:hover {
      color: $blue-2;
      cursor: pointer;
    }
  }
  &__wpr {
    position: absolute;
    width: 286px;
    display: none;
    border-radius: 8px;
    background: $white;
    padding: 16px;
    box-shadow: 0px 0px 16px -4px $black-12;
    z-index: 1;
    &_criteria {
      @include font-semibold(2, 100);
      line-height: 24px;
      margin-bottom: 16px;
    }
    &_rules {
      display: flex;
      margin-bottom: 16px;
      @include font-semibold(-4, 100);
      color: $black-modal;
      &_icon {
        padding-right: 8px;
      }
      &_check {
        padding-top: 2px;
      }
    }
    &_check {
      @include font-semibold(-4, 100);
    }
  }
  &:hover {
    cursor: pointer;
  }
}
.show__hover {
  padding: 6px 8px 0 0;
  &:hover {
    .tooltip__wpr {
      display: block;
    }
  }
}
.show__tooltip {
  .tooltip__wpr {
    display: block;
  }
}
</style>
