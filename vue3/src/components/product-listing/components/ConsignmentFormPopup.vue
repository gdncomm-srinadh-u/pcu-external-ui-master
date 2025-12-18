<template>
  <div id="consignment-form-popup" class="consignment__form_popup">
    <BliModal :active="visibleModal" @blur="closeConsignmentPopup">
      <BliModalHeader @close="closeConsignmentPopup">
      </BliModalHeader>
      <BliModalBody>
        <div class="consignment__form_popup_heading">{{$t('ra_product.create_consignment_form')}}</div>
        <div class="consignment__form_popup_subtext">
          {{$t('ra_product.consignment_form_help_text')}}
          <a :href="getFbbConsignmentUrl()" target="_blank" rel="noopener noreferrer"
            class="consignment__form_popup_link">{{$t('ra_product.request_consignment_form')}}</a>
        </div>
        <BliTable>
          <thead>
            <tr>
              <th v-for="(title, index) in consignmentTitles" :key="index" scope="col">{{$t(`ra_product.${title}`)}}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="consignment in consignmentFormList.content" :key="consignment.name">
              <td class="consignment__form_popup_date">{{getFormattedDate(consignment.createdDate)}}</td>
              <td>
                <BliBadge v-if="consignment.status==='DONE'" color="green" prominence="secondary">
                  {{$t('ra_product.done')}}
                </BliBadge>
                <BliBadge v-else-if="consignment.status==='IN_PROGRESS'" color="yellow" prominence="secondary">
                  {{$t('ra_product.on_progress')}}
                </BliBadge>
                <BliBadge v-else-if="consignment.status==='REJECTED'" color="red" prominence="secondary">
                  {{$t('ra_product.rejected')}}
                </BliBadge>
                <BliBadge  v-else color="gray" prominence="secondary">
                  {{$t('ra_product.cancelled')}}
                </BliBadge>
              </td>
              <td>
                <a :href="getFbbConsignmentUrl(consignment.consignmentCode)" target="_blank"
                  class="consignment__form_popup_link"
                  rel="noopener noreferrer">{{consignment.consignmentCode}}</a>
              </td>
            </tr>
          </tbody>
        </BliTable>
        <div v-if="Object.keys(consignmentFormList.pageMetaData).length && consignmentFormList.pageMetaData.totalRecords > consignmentFormList.pageMetaData.pageSize"
          class="consignment__form_popup_footer">
            <BliPagination v-model:current="consignmentFormList.pageMetaData.pageNumber"
              :current="consignmentFormList.pageMetaData.pageNumber"
              :total="Math.ceil(consignmentFormList.pageMetaData.totalRecords / consignmentFormList.pageMetaData.pageSize)" size="small"
              @update:current="getPaginatedData"/>
        </div>
      </BliModalBody>
    </BliModal>
  </div>
</template>

<script type="text/javascript" src="./js/consignment-form-popup.js"></script>

<style lang="scss" scoped>
.consignment__form_popup {
  &_heading {
    @include font-semibold(4, 100);
    color: $black-modal;
    padding-bottom: 4px;
  }
  &_subtext {
    @include font-blue3-normal(0, 100);
    color: $gray-modal;
    padding-bottom: 16px;
  }
  &_date {
    @include font-blue3-normal(-2, 100);
    color: $black-modal;
  }
  &_link {
    color: $blue-2;
  }
}
</style>
