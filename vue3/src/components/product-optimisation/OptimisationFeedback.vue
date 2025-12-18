<template>
  <div id="optimisation-feedback" class="optimisation__feedback">
    <BliModal :active="true" width="medium">
      <BliModalHeader @close="closeFeedbackPopup">
        <template #title>
          {{ $t('product_optimise.improve_suggestion') }}
        </template>
      </BliModalHeader>
      <BliModalBody>
        <div
          v-for="(content, key) in suggestion"
          :key="key"
          class="optimisation__feedback_content"
        >
          <div class="optimisation__feedback_content_tree">
            <div class="optimisation__feedback_content_tree_section">
              <div :class="{'content__name' : content.liked || content.unLiked}">
                {{ $t(content.name) }}
              </div>
              <div class="relavent__suggestion">
                <BliIconSiLike
                  :fill="content.liked ? '#0072FF' : '#797F85'"
                  @click="toggleSuggestion(key, true)"
                />
                <BliIconSiDislike
                  :fill="content.unLiked ? '#0072FF' : '#797F85'"
                  @click="toggleSuggestion(key, false)"
                />
              </div>
            </div>
            <BliField
              v-if="content.unLiked"
              prominence="secondary"
            >
              <BliTextArea
                v-model="content.feedback"
                max-length="400"
                :placeholder="$t('product_optimise.please_type_your_suggestion')"
              />
            </BliField>
          </div>
        </div>
      </BliModalBody>
      <BliModalFooter>
        <BliButton
          :disabled="!enableSave"
          @click="submitFeedback"
        >
          {{ $t('Submit') }}
        </BliButton>
      </BliModalFooter>
    </BliModal>
  </div>
</template>

<script src="./js/optimisation-feedback.js" />

<style lang="scss" scoped>
.optimisation__feedback {
  &_content{
    margin-bottom: 10px;
    &_tree {
      background: $gray-bg;
      padding: 16px;
      border-radius: 8px;
      &_section {
        display: flex;
        justify-content: space-between;
        .content__name {
          color: $rewamp-blue;
        }
        .relavent__suggestion {
          display: flex;
          gap: 8px;
          margin-bottom: 6px;
        }
      }
    }
  }
}
</style>