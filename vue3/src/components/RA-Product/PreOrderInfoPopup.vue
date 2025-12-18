<template>
  <div id="preorder-info-popup" class="preorder__info">
    <BliModal :active="true">
      <BliModalHeader @close="$emit('closepreOrderInfo')">
      </BliModalHeader>
      <BliModalBody>
        <div class="preorder__info_container">
          <div class="preorder__info_container_left">
            <div class="preorder__info_container_left_title">
              {{$t('add-new-product.additional-days')}}
            </div>
            <div class="preorder__info_container_left_msg">
              {{$t('add-new-product.additional-days-msg')}}
            </div>
            <div class="preorder__info_container_left_image">
              <img :src="$imgPath.preorderProcessingTime" alt="">
            </div>
          </div>
          <div class="preorder__info_container_right">
            <div class="preorder__info_container_right_title">
              {{$t('add-new-product.available-date')}}
            </div>
            <div class="preorder__info_container_right_msg">
              {{$t('add-new-product.available-date-msg')}}
            </div>
            <div class="preorder__info_container_right_image">
              <img :src="$imgPath.preorderAvailableDate" class="date_image" alt="">
            </div>
          </div>
        </div>
      </BliModalBody>
    </BliModal>
  </div>
</template>

<script type="text/javascript">
import BliModal from '@blibli/blue.modal/dist/modal/blue/Modal'
import BliModalHeader from '@blibli/blue.modal/dist/modal/blue/ModalHeader'
import BliModalBody from '@blibli/blue.modal/dist/modal/blue/ModalBody'
export default {
  name: 'preOrderInfoPopup',
  components: {
    BliModal,
    BliModalHeader,
    BliModalBody
  }
}
</script>

<style lang="scss" scoped>
.preorder__info {
  &_container {
    display: flex;
    justify-content: space-between;
    column-gap: 12px;
    &_left, &_right {
      padding: 12px;
      background-color: $light-blue-3;
      width: 50%;
      border-radius: 8px;
      display: flex;
      flex-flow: column;
      row-gap: 8px;
      &_title {
        @include font-semibold(2, 100);
      }
      &_msg {
        @include font-normal(-4, 100);
        color: $black-11;
        line-height: 18px;
        height: 72px;
        margin-bottom: 4px;
      }
      &_image {
        img {
          height: 325px;
          width: 259px;
        }
      }
    }
  }
}
</style>
