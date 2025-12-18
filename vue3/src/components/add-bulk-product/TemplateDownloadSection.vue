<template>
  <div id="template-download" class="template__download">
    <excluded-category-pop-up v-if="isOpenExcludedCategoryPopUp"
      @closeExcludedCategoryPopUp="toggleExcludedCategoryPopUp"/>
    <div v-if="selectedRadioIndex === 0" class="template__download_version">
      {{$t('bulk_product.download_template_with_version', {templateVersion: bulkTemplateVersion})}}
    </div>
    <div class="template__download_header">
      <span class="heading">{{$t('ra_product.type')}}</span>
      <div>
        <BliRadio class="template__download_header_radio" v-model="selectedRadioIndex" :value="0">{{$t('add-bulk-product.general_template')}}</BliRadio>
        <BliRadio class="template__download_header_radio" v-model="selectedRadioIndex" :value="1">{{$t('add-bulk-product.specific_category_template')}}</BliRadio>
        <BliRadio v-if="checkCncMultipp" v-model="selectedRadioIndex" :value="2">{{$t('add-bulk-product.multipickup_template')}}
          <BliBadge notification>
            {{$t('add-new-product.new')}}
          </BliBadge>
        </BliRadio>
      </div>
    </div>
    <div v-if="selectedRadioIndex === 0" class="template__download_general_category">
      <div class="content">
        <div class="general__template_content">{{$t('add-bulk-product.template_content_one')}}</div>
        <div>{{$t('add-bulk-product.excluded_category')}}<span class="link" @click="getExcludedCategoryPopUp">{{$t('add-bulk-product.click_here')}}</span></div>
        <div>{{$t('add-bulk-product.template_content_two')}}
          <a class="link" target="_blank" aria-label="tutorial url" rel="noopener noreferrer" :href="tutorialUrl" @click="seeTutorialTracker()">
            {{$t('add-bulk-product.click_here')}}
          </a>
        </div>
      </div>
      <div class="download">
        <BliButton @click="downloadGenericTemplate()">
          <template #item-leading>
            <BliIconSiDownload fill="rgba(255, 255, 255, 1)"/>
          </template>
          {{$t('add-bulk-product.download_template')}}
        </BliButton>
      </div>
    </div>
    <div v-if="selectedRadioIndex === 1" class="template__download_general_category">
      <div class="download__category_template">
        <div class="content">
          {{$t('add-bulk-product.specific_category_template_content_one')}}
          {{$t('add-bulk-product.specific_category_template_content_two')}}
        </div>
        <div class="category" v-for="index in Object.keys(categoryData)" :key="index">
          <BliDropdown v-model="categorySelected[index]"
            class="upload__category_dropdown"
            :disabled="checkIsCategoryDisabled(index)"
            :autoclose="true">
            <template #trigger>
              <BliDropdownTrigger
                v-model="categorySelected[index]"
                prominence="secondary"
                size="small"
                :label="`${$t('add-bulk-product.select_category')} ${parseInt(index) + 1}`">
              </BliDropdownTrigger>
            </template>
            <template #tray>
              <BliLists v-model="categorySelected[index]">
                <BliList v-for="(categoryInfo, listIndex) in categoryData[index]"
                  :value="categoryInfo.name"
                  :key="listIndex"
                  @listClick="getSubcategoryDetails(index, listIndex)">
                  <span class="pointer">{{getLanguageKey === 'en' && categoryInfo.nameEnglish ? categoryInfo.nameEnglish : categoryInfo.name}}</span>
                </BliList>
              </BliLists>
            </template>
          </BliDropdown>
        </div>
      </div>
      <div class="download">
        <BliButton @click="downloadCategoryTemplate()" :disabled="childCount !== 0">
          <template #item-leading>
            <BliIconSiDownload fill="rgba(255, 255, 255, 1)"/>
          </template>
          {{$t('add-bulk-product.download_template')}}
        </BliButton>
      </div>
    </div>
    <div v-if="checkCncMultipp && selectedRadioIndex === 2" class="template__download_general_category">
      <div class="content">
        {{$t('add-bulk-product.multipickup_template_content')}}
      </div>
      <div class="download">
        <BliButton @click="downloadMultiPpTemplate()">
          <template #item-leading>
            <BliIconSiDownload fill="rgba(255, 255, 255, 1)"/>
          </template>
          {{$t('add-bulk-product.download_template')}}
        </BliButton>
      </div>
    </div>
  </div>
</template>
<script src="./js/template-download-section.js"></script>
<style lang="scss" scoped>
.template__download {
  width: 896px;
  border: 1px solid $light-border-grey;
  border-radius: 8px;
  &_version {
    @include font-semibold(2, 100);
    margin: 16px 24px;
  }
  &_header {
    display: flex;
    align-items: center;
    column-gap: 35px;
    margin: 16px 24px 8px 24px;
    .heading {
      @include font-semibold(0,100);
    }
    &_radio {
      margin-right: 16px;
    }
  }
  &_general_category {
    width: 848px;
    margin: 0px 24px;
    .content {
      @include font-normal(-2,100);
      color: $gray-modal;
      background-color: $background-grey;
      border-radius: 8px;
      padding: 12px;
    }
    .general__template_content {
      margin-bottom: 12px;
    }
    .download {
      display: flex;
      flex-direction: row-reverse;
      margin: 24px 0px 16px;
    }
    .category {
      margin: 0px 45px 16px 0px;
    }
    .upload__category_dropdown {
      width: 800px;
    }
    .download__category_template {
      background-color: $background-grey;
      border-radius: 8px;
      padding: 12px;
    }
  }
}
.link {
  color: $cerulean-two;
  cursor: pointer;
}
.disabled {
  pointer-events: none;
  span {
    color: $silver-twelve;
  }
}
</style>
