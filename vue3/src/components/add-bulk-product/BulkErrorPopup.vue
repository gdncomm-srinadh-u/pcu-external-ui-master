<template>
  <BliModal :active="true" class="bulk__error_popup">
    <BliModalHeader @close="toggleModal()">
      <template #title>
        {{ $t('bulk_validation.error_details') }}
      </template>
    </BliModalHeader>
    <BliModalBody>
      <BliTable>
        <thead>
          <tr>
            <th>
              {{ $t('bulk_validation.column_name') }}
            </th>
            <th>
              {{ $t('bulk_validation.row_number') }}
            </th>
            <th>
              {{ $t('bulk_validation.error_type') }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(missingColumn, index) in paginatedErrors" :key="index" class="bulk__error_popup_row">
            <td>{{ missingColumn.column.replace('*', '') }}</td>
            <td>{{ missingColumn.row }}</td>
            <td class="bulk__error_popup_row_error_message">{{ $t(`bulk_validation.${missingColumn.columnError}`) }}</td>
          </tr>
        </tbody>
      </BliTable>
    </BliModalBody>
    <BliModalFooter>
      <BliPagination size="small"
        :total="Math.ceil(invalidErrorRowColumnsMap.length / pageSize)"
        :current="currentPage + 1"
        @update:current="currentPage = $event - 1"/>
    </BliModalFooter>
  </BliModal>
</template>
<script type="text/javascript" src="./js/bulk-error-popup.js"></script>

<style lang="scss" scoped>
.bulk__error_popup {
  &_row {
    color: $gray-1;
    &_error_message {
      color: $red-1;
    }
  }
}
</style>
