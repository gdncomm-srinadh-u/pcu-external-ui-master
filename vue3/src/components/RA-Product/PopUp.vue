<template>
  <div>
    <addBrand @close="hideAddBrandPopUp"/>
    <brandList v-if="!getBrandComponentFlags.showAddBrandComponent"/>
  </div>
</template>

<script type="text/javascript" src="./js/pop-up.js"></script>
