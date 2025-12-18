<template>
  <div id="photo-guidelines-tooltip" class="photo__guidelines_tooltip">
    <BliModal :bli-active.sync="visibleModal" type="new"
      placement="mobile-bottom desktop-left">
      <BliModalContainer class="photo__guidelines_tooltip_container">
        <BliModalClose @close="visibleModal=false" />
        <div class="dev-modal-style">
          <h4>{{$t('ra_product.about_photo_guideline')}}</h4>
          <div class="dev-modal-content b-overflow-y photo__guidelines_tooltip_container_list">
            <ul>
              <div>
                <span class="photo__guidelines_tooltip_container_list_style">1</span>
                <li>{{$t('ra_product.photo_guidelines.rule_1')}}</li>
              </div>
              <div>
                <span class="photo__guidelines_tooltip_container_list_style">2</span>
                <li>{{$t('ra_product.photo_guidelines.rule_2')}}</li>
              </div>
              <div>
                <span class="photo__guidelines_tooltip_container_list_style">3</span>
                <li>{{$t('ra_product.photo_guidelines.rule_3')}}</li>
              </div>
            </ul>
          </div>
          <BliButton color="info" outline class="photo__guidelines_tooltip_container_btn"
            @click="toggleWatermarkPopup()">
            {{$t('ra_product.view_example')}}
          </BliButton>
        </div>
      </BliModalContainer>
    </BliModal>
  </div>
</template>
<script type="text/javascript" src="../js/mobile/photo-guidelines-tooltip-mobile.js"></script>
<style lang="scss" scoped>
  .photo__guidelines_tooltip {
    position: relative;
    z-index: 101;
    &_container {
      padding: 16px 24px 24px 20px;
      &_list {
        ul {
          div {
            display: inline-flex;
            li {
              margin-bottom: 8px;
            }
          }
        }
        &_style {
          margin-right: 8px;
          background: $cerulean;
          border-radius: 8px;
          @include font-normal(-4, 100);
          color: $white;
          width: 16px;
          height: 18px;
          padding: 0px 5px 0px 5px;
        }
      }
      &_btn {
        width: 100%;
        margin-bottom: 24px;
        margin-top: 16px;
      }
    }
  }
</style>
