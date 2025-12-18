<template>
  <div id="dls-dialog-box" class="dls__dialog">
    <BliModal :type="dialogData.type" placement="mobile-bottom desktop-center" :bli-active.sync="visibleModal">
      <BliModalContainer>
        <BliModalClose v-if="dialogData.isModal" @close="closeDialogBox()" />
        <h3 v-if="dialogData.isModal">{{dialogData.title}}</h3>
        <BliModalHeader v-else class="title">{{dialogData.title}}</BliModalHeader>
        <BliModalBody class="content">{{dialogData.text}}</BliModalBody>
        <img :src="$imgPath.wholesaleSetting" alt="wholesale-copy">
        <BliModalFooter>
          <BliButton
            v-if="dialogData.confirmButtonText"
            color="info"
            @click="closeDialogBox('confirm')">
            {{dialogData.confirmButtonText}}
          </BliButton>
          <BliButton
            v-if="dialogData.cancelButtonText"
            color="info"
            outline
            @click="closeDialogBox('cancel')">
            {{dialogData.cancelButtonText}}
          </BliButton>
        </BliModalFooter>
      </BliModalContainer>
    </BliModal>
  </div>
</template>

<script stype="text/javascript"  src="../js/mobile/copy-wholesale-dialog.js"/>

<style lang="scss" scoped>
.dls__dialog {
  position: relative;
  z-index: 101;
  text-align: left;
  .title {
    color: $black;
  }
  .content {
    @include font-normal(-2, 100);
    color: $breadcrumb-color;
    line-height: 1.8rem;
  }
  img {
    margin: 32px auto;
  }
}
</style>
