<template>
  <BliModal id="dls-dialog-box" class="dls__dialog" type="status" :status="dialogData.type" :active="visibleModal" :width="dialogData.width || 'medium'" @blur="closeDialogBoxOnBlur()">
    <BliModalHeader @close="closeDialogBox()">
      <template #title>
        <h3 v-if="dialogData.isModal">{{dialogData.title}}</h3>
        <div v-else>{{dialogData.title}}</div>
      </template>
    </BliModalHeader>
    <BliModalBody>
      <div v-html="dialogData.text"></div>
      <template #addition>
        <BliCheckbox v-if="dialogData.checkboxText" v-model="checkboxSelected">{{dialogData.checkboxText}}</BliCheckbox>
        <BliBanner v-if="dialogData.ticker && dialogData.ticker.type" :status="dialogData.ticker.type" class="ticker">
          <div>{{dialogData.ticker.text}}</div>
        </BliBanner>
      </template>
    </BliModalBody>
    <BliModalFooter :long-action="isLongAction">
      <BliButton v-if="dialogData.cancelButtonText" prominence="tertiary" color="common"
        :class="buttonWidth"
        @click="closeDialogBox('cancel')">
          {{dialogData.cancelButtonText}}
      </BliButton>
      <BliButton v-if="dialogData.confirmButtonText" prominence="primary" color="common"
        :class="buttonWidth"
        @click="closeDialogBox('confirm')">
          {{dialogData.confirmButtonText}}
      </BliButton>
    </BliModalFooter>
  </BliModal>
</template>
<script src="./js/dls-dialog-box.js"></script>
<style lang="scss" scoped>
.dls__dialog {
  .ticker {
    margin-top: 10px;
  }
}
</style>
