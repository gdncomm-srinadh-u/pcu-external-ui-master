<template>
  <div id="category-dropdown-with-only-c1" v-if="categoryTreeData.length">
    <BliDropdown v-model="selectedCategory" v-model:active="activeCategoryDropdown" >
      <template #trigger>
        <BliDropdownTrigger
          prominence="secondary"
          size="small"
          :label="$t('product-listing.table_heading_columns.CATEGORY')"
          v-model="selectedCategoryName"
        >
        </BliDropdownTrigger>
      </template>
      <template #tray>
        <BliLists v-if="activeCategoryDropdown"
          v-model="selectedCategory">
          <BliList
            v-for="(option, index) in categoryTreeData"
            size="small"
            :key="index"
            :value="option.categoryCode"
            @listClick="updateCategoryName(option.categoryCode)">
            {{getLanguageKey === 'en' && option.nameEnglish ? option.nameEnglish : option.name}}
          </BliList>
        </BliLists>
      </template>
    </BliDropdown>
  </div>
</template>

<script src="./js/category-dropdown-with-only-c1.js"></script>
