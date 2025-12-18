<template>
  <BliOnboardingTooltip
    position="left-middle"
    type-footer="footer-stepper"
    removable
    :is-active="onboardingConfig.isActive && onboardingConfig.currentStep === 3"
    @close="$emit('close-onboarding')">
    <template #onboarding-tooltip-highlight>
      <div id="other-market-place-step-2" class="step__2" :class="{'onboarding-highlight': onboardingConfig.isActive && onboardingConfig.currentStep === 3}">
        <div class="step__2_container">
          <div class="step__2_container_header">
            <div class="step__2_container_header_left">
              <div class="step__number">2</div>
              <div>{{$t('other_marketplace.track_upload_status')}}</div>
            </div>
            <div class="step__2_container_header_right">
              <BliButton size="small" prominence="tertiary" @click="viewHistory()">
                {{$t('product_assembly.view_history')}}
              </BliButton>
            </div>
          </div>
          <div class="step__2_container_content">
            <BliTable>
              <thead>
                <tr>
                  <th v-for="(title, index) in titles" scope="col" :key="index">{{$t(`other_marketplace.table_titles.${title}`)}}</th>
                </tr>
              </thead>
              <tbody v-if="getUploadedFileList.length">
                <tr v-for="(item, index) in getUploadedFileList" :key="index">
                  <td class="file__name">
                    {{item.uploadedFileName}}
                    <div class="upload__date_time">
                      {{ getFormattedDate(item.uploadDate) }}
                      <svg viewBox="0 0 100 100" width="4px" height="4px" class="upload__date_time_separator">
                        <circle cx="50" cy="50" r="50" fill="#D9D9D9"/>
                      </svg>
                      {{ getFormattedTime(item.uploadDate) }}
                    </div>
                  </td>
                  <td>
                    {{`${getUploadedFiles.content[index].successRowCount}/${item.totalRowCountRequested}`}}
                  </td>
                  <td>
                    <div v-if="getUploadedFiles.content[index].isProcessCompleted && ['SUCCESS', 'PARTIAL_SUCCESS', 'FAILED'].includes(item.status)">
                      <BliBadge v-if="item.status === 'SUCCESS'" color="green" prominence="secondary">
                        {{$t('bulk_product.uploaded_files_table.success')}}
                      </BliBadge>
                      <BliBadge v-else-if="item.status === 'PARTIAL_SUCCESS'" color="yellow">
                        {{$t('other_marketplace.partially_succeed')}}
                      </BliBadge>
                      <div v-if="item.bulkProcessType === 'ExternalProductCreationUpload'">
                        <BliBadge v-if="item.status === 'FAILED' && !item.errorFileLink" color="red">
                          {{$t('other_marketplace.conversion_failed')}}
                        </BliBadge>
                        <BliBadge v-else-if="item.status === 'FAILED' && item.errorFileLink" color="yellow">
                          {{$t('other_marketplace.need_review')}}
                        </BliBadge>
                      </div>
                      <div v-else>
                        <!-- this is for ConvertedProductCreationUpload -->
                        <BliBadge v-if="item.status === 'FAILED'" color="red">
                          {{$t('bulk_product.uploaded_files_table.failed')}}
                        </BliBadge>
                      </div>
                    </div>
                    <div v-else class="percentage__completion">
                      {{getUploadedFiles.content[index].processCompletionPercentage}}%
                      <div class="progress__bar">
                        <div class="progress__bar_state" :style="{'width': getUploadedFiles.content[index].processCompletionPercentage + '%'}"></div>
                      </div>
                      <div v-if="getUploadedFiles.content[index].estimatedRemainingMinutes" class="minutes__remaining">
                        {{$t(`bulk_product.uploaded_files_table.${getUploadedFiles.content[index].estimatedRemainingMinutes === 1 ? 'minute_remaining' : 'minutes_remaining'}`, {remainingMinutes: getUploadedFiles.content[index].estimatedRemainingMinutes})}}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div v-if="!getUploadedFiles.content[index].isProcessCompleted" class="action__message">
                      <div v-if="item.status === 'IN_PROGRESS' && item.processCompletionPercentage === 100">
                        {{$t('other_marketplace.upload_completed')}}
                      </div>
                      <div v-else>
                        {{$t('other_marketplace.file_inprogress_text')}}
                      </div>
                    </div>
                    <div v-else-if="item.status === 'SUCCESS'" class="action__message">
                      {{$t('other_marketplace.success_text')}}
                    </div>
                    <div v-if="item.bulkProcessType === 'ExternalProductCreationUpload'">
                      <div v-if="item.status === 'FAILED' && item.errorFileLink" class="action__message_link">
                        <a v-if="item.errorFileLink" :href="item.errorFileLink" target="_blank" rel="noopener noreferrer" download @click="trackAction('download_converted_file')">{{$t('other_marketplace.download_converted_file')}}</a>
                      </div>
                      <div v-else-if="item.status === 'PARTIAL_SUCCESS'" class="action__message_link">
                        <a v-if="item.errorFileLink" :href="item.errorFileLink" target="_blank" rel="noopener noreferrer" download @click="trackAction('update_product')">{{$t('bulk_product.update_product')}}</a>
                      </div>
                      <div v-else-if="item.status === 'FAILED' && !item.errorFileLink">
                        <!-- no message badge conversion failed -->
                      </div>
                    </div>
                    <div v-else>
                      <!-- this is for ConvertedProductCreationUpload -->
                      <div v-if="item.errorFileLink" class="action__message_link">
                        <a :href="item.errorFileLink" target="_blank" rel="noopener noreferrer" download @click="trackAction('download')">{{$t('bulk_product.uploaded_files_table.download')}}</a>
                      </div>
                      <!-- when no errorFileLink - empty -->
                    </div>
                  </td>
                </tr>
              </tbody>
              <tbody v-else class="empty__state">
                <tr>
                  <td colspan="100%">
                    <div class="no__data">
                      {{$t('other_marketplace.no_files')}}
                    </div>
                  </td>
                </tr>
              </tbody>
            </BliTable>
          </div>
        </div>
      </div>
    </template>
    <template #onboarding-tooltip-title>
      {{$t('other_marketplace.onboarding_step3_title')}}
    </template>
    <template #onboarding-tooltip-desc>
      {{$t('other_marketplace.onboarding_step3_desc')}}
    </template>
    <template #onboarding-tooltip-stepper>
      <div class="onboarding-tooltip__stepper">
        <BliOnboardingTooltipStepper :class="{'b-active': step <= onboardingConfig.currentStep}"
          v-for="(step,i) in onboardingConfig.totalSteps" :key="i" />
      </div>
      <div class="onboarding-tooltip__stepper-button">
        <BliButton color="inverted" prominence="tertiary" size="small" @click="$emit('back-step')">
          {{$t('assistance.backButtonText')}}
        </BliButton>
        <BliButton color="inverted" size="small" @click="$emit('next-step')">
          {{$t('assistance.nextButtonText')}}
        </BliButton>
      </div>
    </template>
  </BliOnboardingTooltip>
</template>

<script type="text/javascript" src="./js/other-market-place-step2.js"></script>
<style lang="scss" scoped>
.step__2 {
  background-color: $gray-3;
  border-radius: 8px;
  padding: 12px;
  &_container {
    display: flex;
    flex-direction: column;
    gap: 8px;
    &_header {
      display: flex;
      justify-content: space-between;
      &_left {
        @include font-semibold(0, 100);
        margin-bottom: 12px;
        display: flex;
        align-items: center;
        gap: 8px;
        .step__number {
          width: 24px;
          height: 24px;
          background-color: $light-blue-background-4;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          @include font-semibold(-2, 100);
          color: $cerulean;
        }
      }
    }
    &_content {
      .empty__state {
        height: 164px;
        .no__data {
          padding-top: 60px;
          text-align: center;
          color: $gray-9;
        }
      }
      .file__name {
        @include font-blue3-normal(-2, 100);
        line-height: 18px;
        color: $black-modal;
        word-break: break-word;
        width: 132px;
      }
      .upload__date_time {
        @include font-blue3-normal(-4, 100);
        line-height: 16px;
        color: $gray-2;
        &_separator {
          aspect-ratio: 1/1;
          margin-bottom: 2px
        }
      }
      .percentage__completion {
        display: flex;
        flex-direction: column;
        row-gap: 4px;
        width: 130px;
        .progress__bar {
          background-color: $light-border-grey;
          border-radius: 100px;
          &_state {
            height:8px;
            width:20%;
            background-color: $cerulean-two;
            border-radius: 100px;
          }
        }
        .minutes__remaining {
          line-height: 16px;
          @include font-blue3-normal(-4, 100);
          color: $gray-2;
        }
      }
      .action__message {
        background-color: $gray-3;
        padding: 4px;
        height: 40px;
        border-radius: 8px;
        @include font-blue3-normal(-4, 100);
        line-height: 16px;
        color: $gray-modal;
        &_link {
          a {
            @include font-blue3-normal(-2, 100);
            color: $cerulean;
            line-height: 18px;
          }
        }
      }
    }
  }
}

.onboarding-highlight {
  border: 1px solid rgba(29, 143, 255, 1);
  border-radius: 8px;
}
</style>