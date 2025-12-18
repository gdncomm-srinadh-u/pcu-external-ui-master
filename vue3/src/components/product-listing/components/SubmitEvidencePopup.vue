<template>
  <div id="submit-evidence-popup">
    <BliModal :active="visibleModal" width="medium">
      <BliModalHeader @close="closeSubmitEvidencePopup">
        <template #title>
          {{$t('product-listing.submit-evidence-title')}}
        </template>
      </BliModalHeader>
      <BliModalBody class="submit__evidence">
        <BliBanner
          status="info"
          size="small"
          class="submit__evidence_info_banner"
          full-width
        >
          {{ $t('product-listing.submit-evidence-info') }}
        </BliBanner>
        <BliBanner status="general" full-width>
          <div class="item__details">
            <div class="product__data">
              <img :src="getImagePath(productDetails.productMainImage)" alt="no-image"/>
              <div class="product__data_skucode">
                {{productDetails.productSku}}
                <div class="product__data_productname">{{productDetails.productName}}</div>
              </div>
            </div>
            <div class="item__details_link" @click="openPdpPage(productDetails.pdpRedirectionUrl)">
              <BliIconSiOpenNew fill="#0072FF" width="15" height="15"/>
            </div>
          </div>
        </BliBanner>
        <div class="submit__evidence_row">
          <div class="submit__evidence_row_title">
            {{$t('product-listing.url-link')}}
          </div>
          <div class="submit__evidence_row_value">
            <div>
              <div
                v-for="index in  noOfUrlInput"
                :key="index"
                class="url__input"
              >
                <BliField
                  prominence="secondary"
                  size="small"
                  :error="isValidUrl.length && isValidUrl[index-1] === false"
                  :help-text-status="isValidUrl.length && isValidUrl[index-1] === false ? 'error': ''"
                  :counter="true"
                  :key="index"
                >
                  <BliTextField
                    v-model="submitRequest.evidenceUrl[index-1]"
                    max-length="400"
                    :placeholder="$t('product-listing.url-link')"
                    @keyup="validateUrl(submitRequest.evidenceUrl[index-1], index)"
                  />
                    <template
                      v-if="!isValidUrl[index-1]"
                      #help-text
                    >
                      <div class="url__input_help_text">
                        {{$t('product-listing.should-be-url')}} : http://www.example.com/index.html
                      </div>
                    </template>
                </BliField>
                <span
                  class="url__input_delete"
                  :class="{'url__input_delete_disabled': noOfUrlInput === 1}"
                  @click="removeUrlInput(index-1)"
                >
                  <BliIconSiDelete fill="#797F85" />
                </span>
              </div>
            </div>
            <div
              class="add__link"
              :class="{'add__link_disabled': noOfUrlInput === maxFileLength}"
              @click="addUrlInput()"
            >
              <BliIconSiPlus />
              {{$t('product-listing.add-link')}}
            </div>
          </div>
        </div>
        <div class="submit__evidence_row">
          <div class="submit__evidence_row_title">
            {{$t('promote-store.product-qr-bulk-upload-file')}}
          </div>
          <div class="submit__evidence_row_value">
            <BliUploader
              prominence="secondary"
              size="small"
              accept=".pdf"
              multiple
              :file="evidenceFile"
              :disabled="evidenceFile.length === maxFileLength"
              :button-props="{prominence: 'secondary'}"
              :help-text-status="showPdfFileMaxSizeError ||  showPdfWrongFormatError ? 'error' : ''"
              @change="uploadFile($event)"
            >
              <template #help-text>
                {{ showPdfFileMaxSizeError ?
                  $t('promote-store.product-qr-bulk-uploader-error-label') :
                  $t('product-listing.pdf-allowed')
                }}
              </template>
            </BliUploader>
          </div>
        </div>
        <div class="submit__evidence_row">
          <div class="submit__evidence_row_title">
            {{$t('product-listing.notes')}}
          </div>
          <div class="submit__evidence_row_value">
            <BliField prominence="secondary"
              :counter="true">
              <BliTextArea
                v-model="submitRequest.notes"
                max-length="400"
                resizable="none"
                :placeholder="$t('product-listing.type-notes-for-evidence')"
              />
            </BliField>
          </div>
        </div>
      </BliModalBody>
      <BliModalFooter>
        <BliButton
          prominence="tertiary"
          color="common"
          @click="closeSubmitEvidencePopup()"
        >
          {{$t('product-listing.bulk_update.cancel') }}
        </BliButton>
        <BliButton
          prominence="primary"
          color="common"
          :disabled="disableSubmitButton"
          @click="closeSubmitEvidencePopup(true)"
        >
          {{$t('product-listing.bulk_update.submit') }}
        </BliButton>
      </BliModalFooter>
    </BliModal>
  </div>
</template>

<script src="./js/submit-evidence-popup.js"></script>

<style lang="scss" scoped>
  .submit__evidence {
    &_info_banner {
      margin-bottom: 10px;
    }
    &_row {
      display: flex;
      padding-top: 16px;
      &_title {
        width: 140px;
      }
      &_value {
        width: 492px;
        .url__input {
          display: flex;
          column-gap: 4px;
          &_help_text {
            width: 290px;
          }
          &_delete {
            padding-top: 4px;
            &_disabled {
              pointer-events: none;
            }
          }
        }
        .add__link {
          display: flex;
          align-items: center;
          @include font-semibold(-2, 100);
          color: $cerulean;
          &_disabled {
            pointer-events: none;
            color: $gray-9;
          }
        }
      }
    }
    .item__details {
      display: flex;
      justify-content: space-between;
      width: 540px;
      align-items: center;
      .product__data {
        display: flex;
        column-gap: 10px;
        &_skucode {
          color: $cerulean;
        }
        &_productname {
          @include font-blue3-normal(-2, 100);
          color: $black-modal;
        }
      }
      &_link {
        cursor: pointer;
      }
    }
  }
</style>
