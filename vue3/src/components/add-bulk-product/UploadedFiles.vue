<template>
  <div id="uploaded-files" class="uploaded__files">
    <BliBanner full-width>
      {{$t('bulk_product.uploaded_files_table.info_ticker')}}
    </BliBanner>
    <BliEmptyState v-if="!getUploadedFileList.length" :image-src="$imgPath.emptyStateIllustration" image-alt="no content">
      <template #empty-state-title>
        {{$t('bulk_product.no_result_title')}}
      </template>
      <template #empty-state-description>
        {{$t('bulk_product.no_result_message')}}
      </template>
    </BliEmptyState>
    <div v-else class="uploaded__files_table">
      <BliTable>
        <thead>
          <tr>
            <th v-for="(title, index) in titles" scope="col" :key="index">{{$t(`bulk_product.uploaded_files_table.${title}`)}}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in getUploadedFileList" :key="index">
            <td class="upload__date">
              <div class="upload__date_date">
                {{ getFormattedDate(item.uploadDate) }}
              </div>
              <div class="upload__date_time">
                {{ getFormattedTime(item.uploadDate) }}
              </div>
              <div v-if="getUploadedFiles.content[index].estimatedRemainingMinutes">&nbsp;</div>
            </td>
            <td class="upload__name">
              {{item.uploadedFileName}}
            </td>
            <td>
              {{`${getUploadedFiles.content[index].successRowCount}/${item.totalRowCountRequested}`}}
            </td>
            <td>
              <div v-if="!getUploadedFiles.content[index].isProcessCompleted" class="percentage__completion">
                {{getUploadedFiles.content[index].processCompletionPercentage}}%
                <div class="progress__bar">
                  <div class="progress__bar_state" :style="{'width': getUploadedFiles.content[index].processCompletionPercentage + '%'}"></div>
                </div>
                <div v-if="getUploadedFiles.content[index].estimatedRemainingMinutes" class="minutes__remaining">
                  {{$t(`bulk_product.uploaded_files_table.${getUploadedFiles.content[index].estimatedRemainingMinutes === 1 ? 'minute_remaining' : 'minutes_remaining'}`, {remainingMinutes: getUploadedFiles.content[index].estimatedRemainingMinutes})}}
                </div>
              </div>
              <div v-else-if="getUploadedFiles.content[index].isProcessCompleted && ['SUCCESS', 'PARTIAL_SUCCESS', 'FAILED'].includes(item.status)">
                <BliBadge v-if="item.status === 'SUCCESS'" color="green" prominence="secondary">
                  {{$t('bulk_product.uploaded_files_table.success')}}
                </BliBadge>
                <BliBadge v-else-if="item.status === 'PARTIAL_SUCCESS'" color="yellow">
                  {{$t('bulk_product.uploaded_files_table.partial_success')}}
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
                  <!-- this is for ConvertedProductCreationUpload, existing listing - ProductCreationUpload -->
                  <BliBadge v-if="item.status === 'FAILED'" color="red">
                    {{$t('bulk_product.uploaded_files_table.failed')}}
                  </BliBadge>
                </div>
              </div>
            </td>
            <td>
              {{item.user}}
            </td>
            <td>
              <div v-if="item.bulkProcessType === 'ExternalProductCreationUpload' || item.bulkProcessType === 'ConvertedProductCreationUpload'">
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
              </div>
              <div v-if="item.bulkProcessType === 'ExternalProductCreationUpload'">
                <div v-if="item.status === 'FAILED' && item.errorFileLink" class="action__message_link">
                  <a v-if="item.errorFileLink" :href="item.errorFileLink" target="_blank" rel="noopener noreferrer" download>{{$t('other_marketplace.download_converted_file')}}</a>
                </div>
                <div v-else-if="item.status === 'PARTIAL_SUCCESS'" class="action__message_link">
                  <a v-if="item.errorFileLink" :href="item.errorFileLink" target="_blank" rel="noopener noreferrer" download>{{$t('bulk_product.update_product')}}</a>
                </div>
                <div v-else-if="item.status === 'FAILED' && !item.errorFileLink">
                  <!-- no message badge conversion failed -->
                </div>
              </div>
              <div v-else>
                <!-- this is for ConvertedProductCreationUpload, existing listing - ProductCreationUpload -->
                <div v-if="item.errorFileLink" class="action__message_link">
                  <a :href="item.errorFileLink" target="_blank" rel="noopener noreferrer" download>{{$t('bulk_product.uploaded_files_table.download')}}</a>
                </div>
                <!-- when no errorFileLink - empty -->
              </div>
            </td>
          </tr>
        </tbody>
      </BliTable>
    </div>
    <div v-if="getUploadedFiles.pageMetaData.totalRecords > getUploadedFiles.pageMetaData.pageSize" class="uploaded__files_pagination">
      <BliPagination size="small"
        :total="Math.ceil(getUploadedFiles.pageMetaData.totalRecords/getUploadedFiles.pageMetaData.pageSize)"
        :current="getUploadedFiles.pageMetaData.pageNumber + 1"
        @update:current="getPaginatedData"/>
    </div>
  </div>
</template>

<script type="text/javascript" src="./js/uploaded-files.js"></script>

<style lang="scss" scoped>
.uploaded__files {
  @include font-blue3-normal(-2, 100);
  color: $black-87;
  &_table {
    margin-top: 16px;
  }
  .upload__date {
    display: flex;
    flex-direction: column;
    &_date {
      color: $black-modal;
    }
    &_time {
      @include font-blue3-normal(-4, 100);
      color: $gray-2;
    }
  }
  .upload__name {
    word-break: break-word;
    color: $black-modal;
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
  .percentage__completion {
    display: flex;
    flex-direction: column;
    row-gap: 4px;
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
      line-height: 14px;
      @include font-normal(-6, 100);
      color: $breadcrumb-color;
    }
  }
  &_pagination {
    display: flex;
    justify-content: end;
    padding-top: 24px;
  }
}
</style>
