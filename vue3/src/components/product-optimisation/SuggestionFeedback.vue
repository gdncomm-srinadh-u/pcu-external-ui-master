<template>
  <div id="suggestion-feedback">
    <BliModal :active="isSuggestionPopupActive">
      <BliModalHeader @close="closeSuggestionFeedback()">
        <template #title>
          {{ $t('product_optimise.improve_suggestion') }}
        </template>
      </BliModalHeader>
      <BliModalBody>
        <BliField :label="$t('product_optimise.please_type_your_suggestion')" prominence="secondary" >
          <BliTextArea v-model="feedbackValue"/>
        </BliField>
      </BliModalBody>
      <BliModalFooter>
        <BliButton @click="closeSuggestionFeedback(true)">
          {{$t('add-new-product.submit')}}
        </BliButton>
      </BliModalFooter>
    </BliModal>
  </div>
</template>
<script src="./js/suggestion-feedback.js" />