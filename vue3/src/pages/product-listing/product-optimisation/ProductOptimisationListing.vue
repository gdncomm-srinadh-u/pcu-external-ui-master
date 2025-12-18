<template>
  <div
    id="product-optimisation-listing"
    class="optimisation dls__container"
  >
    <div v-if="showBannerContent && showOptimisationBannerData" class="optimisation__banner">
      <div class="optimisation__banner_title">
        <div>
          {{ $t('product_optimise.banner_heading') }}
        </div>
        <div @click="closeBannerContent">
          <BliIconSiCross fill="#797F85" width="20" height="20"/>
        </div>
      </div>
      <div class="optimisation__banner_cards">
        <div
          v-for="(item, key) in bannerData"
          :key="key"
          class="optimisation__banner_cards_item"
        >
          <div>
            <img
              alt="banner-image"
              class="optimisation__banner_cards_item_image"
              :src="$imgPath[item.image]"
            />
          </div>
          <div class="optimisation__banner_cards_item_content">
            <div class="optimisation__banner_cards_item_content_heading">
              {{ $t(`product_optimise.${item.title}`) }}
            </div>
            <div class="optimisation__banner_cards_item_content_body">
              {{ $t(`product_optimise.${item.content}`) }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      class="optimisation__header"
      v-if="tableData.content?.length"
    >
      <BliBanner status="info" full-width>
        {{ `${$t('product_optimise.timer')} ${getInternalFeatureSwitchData.productOptimisationExtractionTime}.` }} 
      </BliBanner>
    </div>
    <product-optimisation-filters
      v-if="getProductOptimiseCounts"
      @update-optimise-filters="filterCallToUpdateList"
    />
    <BliTable
      v-if="tableData?.content?.length"
      class="optimisation__table"
      :key="tableData.requestId"
    >
      <thead>
        <tr>
          <th
            v-for="(title, index) in optimisationTableTitles"
            :key="index"
          >
            {{ $t(`product-listing.table_heading_columns.${title}`) }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, index) in tableData.content" :key="index" :class="{'product__opened': item.status !== 'NEW'}">
          <td>
            <div class="optimisation__table_info">
              <img class="product__img"
                :src="getImagePath(item.image, true)" alt="no-img"/>
              <div>
                <div class="product__sku" @click="goToPdpPage(item)">{{ item.productSku }}</div>
                <div>{{item.productName}}</div>
              </div>
            </div>
          </td>
          <td>{{ item.categoryName }}</td>
          <td>{{ item.productScore }}</td>
          <td>{{ getDate(item.suggestedDate) }}</td>
          <td v-if="item.suggestions" class="optimisation__table_suggestions"> 
            <div
              v-for="(suggestion, sugIndex) in Object.keys(item.suggestionsData)"
              :key="sugIndex"
            >
              {{ $t(`product_optimise.${suggestion}`) }}
              <div class="suggestions__list">
                <div>
                  <div
                    v-for="(suggestionType, typeIndex) in item.suggestionsData[suggestion]"
                    :key="typeIndex"
                  >
                    <BliTooltip
                      v-if="suggestionType.feedbackType === false"
                      position="bottom-right"
                    >
                      <template #label>
                        <span :class="{'suggestions__list_disabled': suggestionType.feedbackType === false}">

                          • {{$t(`product_optimise.${suggestionType.name}`)}}
                        </span>
                      </template>
                      <template #content>
                        {{$t('product_optimise.suggestion_reported')}}
                      </template>
                    </BliTooltip>
                    <div v-else>
                      • {{$t(`product_optimise.${suggestionType.name}`)}}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="feedback__data" v-if="upvotedFeedbackCount[index] > 0 && upvotedFeedbackCount[index] === totalFeedbackCount[index]">
              {{$t('product_optimise.all_upvoted_message')}}
            </div>
            <div class="feedback__data" v-else-if="downvotedFeedbackCount[index] > 0 && downvotedFeedbackCount[index] === totalFeedbackCount[index]">
              {{$t('product_optimise.all_reported_message')}}
            </div>
            <div class="feedback__data" v-else-if="downvotedFeedbackCount[index] >= 1 &&  downvotedFeedbackCount[index] !== totalFeedbackCount[index]">
              {{$t('product_optimise.few_reported_message', {reportCount: downvotedFeedbackCount[index]})}}
            </div>
            <div class="relavent__suggestion">
              {{$t('product_optimise.relavent_suggestion')}}
              <BliIconSiLike
                fill="#797F85"
                class="relavent__suggestion_icon"
                @click="updateSuggestionFeedbackContent(true, item)"
              />
              <BliIconSiDislike
                fill="#797F85"
                class="relavent__suggestion_icon"
                @click="updateSuggestionFeedbackContent(false, item)"
              />
            </div>
          </td>
          <td>
            <div
              class="optimisation__table_action"
              @click="goToPdpPage(item)"
            >
              {{$t('product_optimise.optimise')}}
            </div>
          </td>
        </tr>
      </tbody>
    </BliTable>
    <div
      v-if="tableData?.metadata?.totalItems > tableData?.metadata?.size"
      class="optimisation__footer"
    >
      <BliPagination
        v-model:current="pageNumber"
        size="small"
        :total="Math.ceil(tableData.metadata.totalItems/tableData.metadata.size)"
        @update:current="getProductOptimisations"
      >
      </BliPagination>
      <BliPaginationInput
        v-model:current="pageNumber"
        size="small"
        :total="Math.ceil(tableData.metadata.totalItems/tableData.metadata.size)">
      </BliPaginationInput>
    </div>
    <div v-if="!tableData.content?.length && Object.keys(errorState).length">
      <BliEmptyState :image-src="$imgPath[errorState.image]" image-alt="error">
        <template #empty-state-title>
          {{ $t(errorState.title) }}
        </template>
        <template #empty-state-description>
          {{ $t(errorState.content) }}
        </template>
        <template #empty-state-button>
          <BliTooltip v-if="errorState.button" position="bottom-center">
            <template #label>
              <BliButton :disabled="isSellerHavingPenalty" prominence="primary" @click="goToAddProduct">
                {{ $t(errorState.button) }}
              </BliButton>
            </template>
            <template #content v-if="isSellerHavingPenalty">
              {{$t('seller_penalty.tooltip_text')}}
            </template>
          </BliTooltip>
        </template>
      </BliEmptyState>
    </div>
  </div>
  <OptimisationFeedback
    v-if="isFeedbackActive"
    :suggestionFeedbackContent="suggestionFeedbackContent"
    @closeSuggestionPopup="toggleSuggestionFeedback"
    @submitOptimiseFeedback="submitOptimiseFeedback"
  />
</template>

<script src="./js/product-optimisation-listing.js" />

<style lang="scss" scoped>
.optimisation {
  &__banner {
    padding: 16px;
    background: url('/static/images/external-product/product-listing/banner-background.svg');
    background-size: cover;
    border-radius: 8px;
    margin-bottom: 10px;
    &_title {
      display: flex;
      justify-content: space-between;
      @include font-semibold(4, 100);
    }
    &_cards {
      margin-top: 16px;
      display: flex;
      justify-content: space-between;
      &_item {
        display: flex;
        background-color: $white;
        padding: 12px;
        width: 379px;
        border-radius: 8px;
        &_image {
          width: 70px;
          height: 70px;
          border-radius: 50%
        }
        &_content {
          margin-left: 6px;
          &_heading {
            @include font-semibold(2, 100);
          }
          &_body {
            margin-top: 10px;
            color: $gray-1;
          }
        }
      }
    }
  }
  &__header {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  &__table {
    .product__opened {
      background: $gray-bg;
    }
    margin-top: 20px;
    &_action {
      @include font-blue3-normal(-2, 100);
      color: $cerulean;
      cursor: pointer;
    }
    &_info {
      display: flex;
      column-gap: 4px;
      width: 350px;
      .product__sku {
        @include font-semibold(-2, 100);
        color: $cerulean;
        cursor: pointer;
      }
      .product__img {
        width: 44px;
        height: 44px;
        margin-right: 10px;
      }
    }
    &_suggestions {
      width: 300px;
      .relavent__suggestion {
        border: 1px solid $gray-bg;
        padding: 4px;
        border-radius: 8px;
        width: fit-content;
        display: flex;
        align-items: center;
        &_icon {
          background: $gray-bg;
          padding: 4px;
          border-radius: 16px;
          margin: 4px;
        }
      }
      .suggestions__list {
        background: $gray-3;
        padding: 4px;
        border-radius: 8px;
        color: $black-modal;
        margin: 4px 0;
        &_disabled {
          color: $gray-9;
          cursor: pointer;
        }
      }
      .feedback__data {
        background-color: $selected-background-color;
        padding: 10px;
        border-radius: 8px;
        margin-bottom: 5px;
      }
    }
  }
  &__footer {
    display: flex;
    justify-content: flex-end;
    margin: 16px 0;
  }
}
</style>