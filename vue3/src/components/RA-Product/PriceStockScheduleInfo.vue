<template>
  <div id="price-stock-schedule-info">
    <div class="schedule__info_header schedule__info_columns">
      <div>{{$t('ra_product.variant')}}</div>
      <div>
        {{$t('schedule.start_date')}}
      </div>
      <div>
        {{$t('schedule.end_date')}}
      </div>
    </div>
    <div id="schedule-info-container" class="schedule__info_content" ref="devContainer">
      <div v-for="(variant, index) in variantListData" :key="index" :id="`variant_${index}`" class="schedule__info_list"
        :class="{'schedule__info_list_new_item': variant.newlyAddedItem && !isAllNewlyAddedItems}">
        <div class="variant__name">
          {{validator[index+startVariantIndex].generatedItemName}}
          <div v-if="!isMultiPickupPoint && (isStatusNotOfflineAndShippingOffCncOn(index, 0) || isStatusNotOffline(index, 0))">
            <BliBadge v-if="getStatusValue(index, 0) === 'Online'" color="green">
              {{$t('product-detail.online')}}
            </BliBadge>
            <BliBadge v-if="getStatusValue(index, 0) === 'Offline'" color="gray" prominence="secondary">
              {{$t('product-detail.offline')}}
            </BliBadge>
            <BliBadge v-if="getStatusValue(index, 0) === 'Buyable link'" color="gray">
              {{$t('product-detail.b2b')}}
            </BliBadge>
            <BliBadge v-if="getStatusValue(index, 0) === 'Upcoming'" color="gray">
              {{$t('product-detail.teaser')}}
            </BliBadge>
            <BliBadge v-if="getStatusValue(index, 0) === 'Online cnc'" color="blue" prominence="secondary">
              {{$t('product-detail.only_schedule_online')}}
            </BliBadge>
            <BliBadge v-if="getStatusValue(index, 0) === 'Upcoming cnc'" color="blue" prominence="secondary">
              {{$t('product-detail.only_schedule_upcoming')}}
            </BliBadge>
            <BliBadge v-if="getStatusValue(index, 0) === 'Buyable link cnc'" color="blue" prominence="secondary">
              {{$t('product-detail.only_schedule_buyable_link')}}
            </BliBadge>
          </div>
        </div>
        <div v-if="!isMultiPickupPoint && validator[index+startVariantIndex]['pickupPoints'][0]">
          <div class="pickup__point_item">
            <div class="pickup__point_item_buyable">
              {{$t('schedule.buyable')}}
              <div>
                <BliButton v-if="isSchedulePresentOnRow('buyableSchedule', index+startVariantIndex, 0)"
                  prominence="tertiary" size="small" :width="getLanguageKey === 'en' ?  '96' : '72'"
                  @click="removeSchedule('buyableSchedule', index, startVariantIndex, 0)">
                  {{$t('schedule.remove_schedule')}}
                </BliButton>
              </div>
            </div>
            <div class="schedule__start">
              <schedule-date-picker
                :parentContainer="parentContainer"
                :startVariantIndex="startVariantIndex"
                :index="index"
                :pickupPointIndex="0"
                :previousPageRemainingPP="0"
                :schedule="'buyableSchedule'"
                :dateType="'startDate'"
                :isDistributionPP="isDistributionPP(variant.pickupPoints[0].pickupPointId)"
                :isL5Disabled="isStatusNotOfflineAndCnc(index, 0, true, false) ||
                  isL5Disabled(variant.pickupPoints[0].pickupPointId, index, 0) ||
                  isDistributionL5(index, startVariantIndex, 0)"
                :label="$t('schedule.start_date')"
                :selectedDate="new Date(validator[index+startVariantIndex]['pickupPoints'][0].buyableSchedule.startDateTime || new Date())"
                :errorText="validator[index+startVariantIndex]['pickupPoints'][0].scheduleErrors?.buyableStartDate"
                @updateDateValue="updateDateValue($event, index, startVariantIndex, 0, 'buyableSchedule', 'startDate', 'startDateTime')"
              />
              <schedule-time-picker
                :startVariantIndex="startVariantIndex"
                :parentContainer="parentContainer"
                :index="index"
                :pickupPointIndex="0"
                :previousPageRemainingPP="0"
                :schedule="'buyableSchedule'"
                :timeType="'startTime'"
                :isDistributionPP="isDistributionPP(variant.pickupPoints[0].pickupPointId)"
                :isL5Disabled="isStatusNotOfflineAndCnc(index, 0, true, false) ||
                  isL5Disabled(variant.pickupPoints[0].pickupPointId, index, 0) ||
                  isDistributionL5(index, startVariantIndex, 0)"
                :label="$t('schedule.start_time')"
                :errorText="validator[index+startVariantIndex]['pickupPoints'][0].scheduleErrors?.buyableStartTime"
                @updateTimeValue="updateTimeValue(index, startVariantIndex, 0)"
              />
            </div>
            <div class="schedule__end">
              <schedule-date-picker
                :parentContainer="parentContainer"
                :startVariantIndex="startVariantIndex"
                :index="index"
                :pickupPointIndex="0"
                :previousPageRemainingPP="0"
                :schedule="'buyableSchedule'"
                :dateType="'endDate'"
                :isDistributionPP="isDistributionPP(variant.pickupPoints[0].pickupPointId)"
                :isL5Disabled="isStatusNotOfflineAndCnc(index, 0, true, false) ||
                  isL5Disabled(variant.pickupPoints[0].pickupPointId, index, 0) ||
                  isDistributionL5(index, startVariantIndex, 0)"
                :label="$t('schedule.end_date')"
                :selectedDate="new Date(validator[index+startVariantIndex]['pickupPoints'][0].buyableSchedule.endDateTime || new Date())"
                :errorText="validator[index+startVariantIndex]['pickupPoints'][0].scheduleErrors?.buyableEndDate"
                @updateDateValue="updateDateValue($event, index, startVariantIndex, 0, 'buyableSchedule', 'endDate', 'endDateTime')"
              />
              <schedule-time-picker
                :startVariantIndex="startVariantIndex"
                :parentContainer="parentContainer"
                :index="index"
                :pickupPointIndex="0"
                :previousPageRemainingPP="0"
                :schedule="'buyableSchedule'"
                :timeType="'endTime'"
                :isDistributionPP="isDistributionPP(variant.pickupPoints[0].pickupPointId)"
                :isL5Disabled="isStatusNotOfflineAndCnc(index, 0, true, false) ||
                  isL5Disabled(variant.pickupPoints[0].pickupPointId, index, 0) ||
                  isDistributionL5(index, startVariantIndex, 0)"
                :label="$t('schedule.end_time')"
                :errorText="validator[index+startVariantIndex]['pickupPoints'][0].scheduleErrors?.buyableEndTime"
                @updateTimeValue="updateTimeValue(index, startVariantIndex, 0)"
              />
            </div>
          </div>
          <div v-if="isAmphiUser" class="pickup__point_item">
            <div class="pickup__point_item_displayed">
              {{$t('schedule.displayed')}}
              <div>
                <BliButton v-if="isSchedulePresentOnRow('discoverableSchedule', index+startVariantIndex, 0)"
                  prominence="tertiary" size="small" :width="getLanguageKey === 'en' ?  '96' : '72'"
                  :disabled="isStatusNotOfflineAndCnc(index+startVariantIndex, 0, true, true)"
                  @click="removeSchedule('discoverableSchedule', index, startVariantIndex, 0)">
                  {{$t('schedule.remove_schedule')}}
                </BliButton>
              </div>
            </div>
            <div class="schedule__start">
              <schedule-date-picker
                :parentContainer="parentContainer"
                :startVariantIndex="startVariantIndex"
                :index="index"
                :pickupPointIndex="0"
                :previousPageRemainingPP="0"
                :schedule="'discoverableSchedule'"
                :dateType="'startDate'"
                :isDistributionPP="isDistributionPP(variant.pickupPoints[0].pickupPointId)"
                :isL5Disabled="isStatusOnlineUpcomingAndShippingOffCncOn(index, 0) ||
                  isL5Disabled(variant.pickupPoints[0].pickupPointId, index, 0) ||
                  isDistributionL5(index, startVariantIndex, 0)"
                :label="$t('schedule.start_date')"
                :selectedDate="new Date(validator[index+startVariantIndex]['pickupPoints'][0].discoverableSchedule.startDateTime || new Date())"
                :errorText="validator[index+startVariantIndex]['pickupPoints'][0].scheduleErrors?.discoverableStartDate"
                @updateDateValue="updateDateValue($event, index, startVariantIndex, 0, 'discoverableSchedule', 'startDate', 'startDateTime')"
              />
              <schedule-time-picker
                :startVariantIndex="startVariantIndex"
                :parentContainer="parentContainer"
                :index="index"
                :pickupPointIndex="0"
                :previousPageRemainingPP="0"
                :schedule="'discoverableSchedule'"
                :timeType="'startTime'"
                :isDistributionPP="isDistributionPP(variant.pickupPoints[0].pickupPointId)"
                :isL5Disabled="isStatusOnlineUpcomingAndShippingOffCncOn(index, 0) ||
                  isL5Disabled(variant.pickupPoints[0].pickupPointId, index, 0) ||
                  isDistributionL5(index, startVariantIndex, 0)"
                :label="$t('schedule.start_time')"
                :errorText="validator[index+startVariantIndex]['pickupPoints'][0].scheduleErrors?.discoverableStartTime"
                @updateTimeValue="updateTimeValue(index, startVariantIndex, 0)"
              />
            </div>
            <div class="schedule__end">
              <schedule-date-picker
                :parentContainer="parentContainer"
                :startVariantIndex="startVariantIndex"
                :index="index"
                :pickupPointIndex="0"
                :previousPageRemainingPP="0"
                :schedule="'discoverableSchedule'"
                :dateType="'endDate'"
                :isDistributionPP="isDistributionPP(variant.pickupPoints[0].pickupPointId)"
                :isL5Disabled="isStatusOnlineUpcomingAndShippingOffCncOn(index, 0) ||
                  isL5Disabled(variant.pickupPoints[0].pickupPointId, index, 0) ||
                  isDistributionL5(index, startVariantIndex, 0)"
                :label="$t('schedule.end_date')"
                :selectedDate="new Date(validator[index+startVariantIndex]['pickupPoints'][0].discoverableSchedule.endDateTime || new Date())"
                :errorText="validator[index+startVariantIndex]['pickupPoints'][0].scheduleErrors?.discoverableEndDate"
                @updateDateValue="updateDateValue($event, index, startVariantIndex, 0, 'discoverableSchedule', 'endDate', 'endDateTime')"
              />
              <schedule-time-picker
                :startVariantIndex="startVariantIndex"
                :parentContainer="parentContainer"
                :index="index"
                :pickupPointIndex="0"
                :previousPageRemainingPP="0"
                :schedule="'discoverableSchedule'"
                :timeType="'endTime'"
                :isDistributionPP="isDistributionPP(variant.pickupPoints[0].pickupPointId)"
                :isL5Disabled="isStatusOnlineUpcomingAndShippingOffCncOn(index, 0) ||
                  isL5Disabled(variant.pickupPoints[0].pickupPointId, index, 0) ||
                  isDistributionL5(index, startVariantIndex, 0)"
                :label="$t('schedule.end_time')"
                :errorText="validator[index+startVariantIndex]['pickupPoints'][0].scheduleErrors?.discoverableEndTime"
                @updateTimeValue="updateTimeValue(index, startVariantIndex, 0)"
              />
            </div>
          </div>
        </div>
        <div
          v-if="variantListData.length > 1 && !isMultiPickupPoint && !searchText && !isL5Disabled(variant.pickupPoints[0].pickupPointId, index, 0)"
          class="copy__all">
          <!-- Copy to all functionality -->
          <div>{{$t('wholesale-section.copy-each-detail')}}</div>
          <BliButton color="inverted" size="small" width="150" @click="copyPrice('variant', index+startVariantIndex, 0)">{{$t('wholesale-section.copy-to-all-variants')}}</BliButton>
        </div>
        <div v-if="isMultiPickupPoint" class="pickup__point">
          <div v-for="(pickupPoint, pickupPointIndex) in variant.pickupPoints" :key="pickupPointIndex"
            :class="{'pickup__point_removed': pickupPoint.deleted, 'pickup__point_newly_added': pickupPoint.newlyAdded && !variant.newlyAddedItem}">
            <div v-if="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex]">
              <div :id="`variant_pickuppoint_${index}_${pickupPointIndex}`">
                <div class="variant__name" :class="{'fbb__logo': getFeatureSwitchData.mppForWhEnabled && isFbbSeller && pickupPoint.fbbActivated}">
                  <div>
                    <span>
                      {{!getFeatureSwitchData.mppForWhEnabled ? (isFbbSeller && pickupPoint.fbbActivated ? $t('ra_product.fbb_heading') : pickupPoint.pickupPointName) : pickupPoint.pickupPointName}}
                    </span>
                    <img v-if="getFeatureSwitchData.mppForWhEnabled && isFbbSeller && pickupPoint.fbbActivated" :src="$imgPath.newFbbLogo" alt="fbbLogo"/>
                    <BliBadge color="blue" prominence="secondary" v-if="isRanchMarketEnabled && pickupPoint.distribution" class="distribution__badge">
                      {{$t('ranch_market.distribution')}}
                    </BliBadge>
                  </div>
                  <div v-if="isStatusNotOfflineAndShippingOffCncOn(index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex) ||
                    isStatusNotOffline(index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)">
                    <BliBadge v-if="getStatusValue(index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex) === 'Online'" color="green">
                      {{$t('product-detail.online')}}
                    </BliBadge>
                    <BliBadge v-if="getStatusValue(index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex) === 'Offline'" color="gray" prominence="secondary">
                      {{$t('product-detail.offline')}}
                    </BliBadge>
                    <BliBadge v-if="getStatusValue(index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex) === 'Buyable link'" color="gray">
                      {{$t('product-detail.b2b')}}
                    </BliBadge>
                    <BliBadge v-if="getStatusValue(index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex) === 'Upcoming'" color="gray">
                      {{$t('product-detail.teaser')}}
                    </BliBadge>
                    <BliBadge v-if="getStatusValue(index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex) === 'Online cnc'" color="blue" prominence="secondary">
                      {{$t('product-detail.only_schedule_online')}}
                    </BliBadge>
                    <BliBadge v-if="getStatusValue(index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex) === 'Upcoming cnc'" color="blue" prominence="secondary">
                      {{$t('product-detail.only_schedule_upcoming')}}
                    </BliBadge>
                    <BliBadge v-if="getStatusValue(index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex) === 'Buyable link cnc'" color="blue" prominence="secondary">
                      {{$t('product-detail.only_schedule_buyable_link')}}
                    </BliBadge>
                  </div>
                </div>
                <div class="pickup__point_item">
                  <div class="pickup__point_item_buyable">
                    {{$t('schedule.buyable')}}
                    <div>
                      <BliButton v-if="isSchedulePresentOnRow('buyableSchedule', index+startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                        prominence="tertiary" size="small" :width="getLanguageKey === 'en' ?  '96' : '72'"
                        @click="removeSchedule('buyableSchedule', index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)">
                        {{$t('schedule.remove_schedule')}}
                      </BliButton>
                    </div>
                  </div>
                  <div class="schedule__start">
                    <schedule-date-picker
                      :parentContainer="parentContainer"
                      :startVariantIndex="startVariantIndex"
                      :index="index"
                      :pickupPointIndex="pickupPointIndex"
                      :previousPageRemainingPP="previousPageRemainingPP"
                      :schedule="'buyableSchedule'"
                      :dateType="'startDate'"
                      :isDistributionPP="isDistributionPP(pickupPoint.pickupPointId)"
                      :isL5Disabled="isStatusNotOfflineAndCnc(index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex, true, false) ||
                        isL5Disabled(pickupPoint.pickupPointId, index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex) ||
                        isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                      :label="$t('schedule.start_date')"
                      :selectedDate="new Date(validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].buyableSchedule.startDateTime || new Date())"
                      :errorText="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].scheduleErrors?.buyableStartDate"
                      @updateDateValue="updateDateValue($event, index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex, 'buyableSchedule', 'startDate', 'startDateTime')"
                    />
                    <schedule-time-picker
                      :startVariantIndex="startVariantIndex"
                      :parentContainer="parentContainer"
                      :index="index"
                      :pickupPointIndex="pickupPointIndex"
                      :previousPageRemainingPP="previousPageRemainingPP"
                      :schedule="'buyableSchedule'"
                      :timeType="'startTime'"
                      :isDistributionPP="isDistributionPP(pickupPoint.pickupPointId)"
                      :isL5Disabled="isStatusNotOfflineAndCnc(index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex, true, false) ||
                        isL5Disabled(pickupPoint.pickupPointId, index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex) ||
                        isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                      :label="$t('schedule.start_time')"
                      :errorText="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].scheduleErrors?.buyableStartTime"
                      @updateTimeValue="updateTimeValue(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                    />
                  </div>
                  <div class="schedule__end">
                    <schedule-date-picker
                      :parentContainer="parentContainer"
                      :startVariantIndex="startVariantIndex"
                      :index="index"
                      :pickupPointIndex="pickupPointIndex"
                      :previousPageRemainingPP="previousPageRemainingPP"
                      :schedule="'buyableSchedule'"
                      :dateType="'endDate'"
                      :isDistributionPP="isDistributionPP(pickupPoint.pickupPointId)"
                      :isL5Disabled="isStatusNotOfflineAndCnc(index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex, true, false) ||
                        isL5Disabled(pickupPoint.pickupPointId, index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex) ||
                        isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                      :label="$t('schedule.end_date')"
                      :selectedDate="new Date(validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].buyableSchedule.endDateTime || new Date())"
                      :errorText="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].scheduleErrors?.buyableEndDate"
                      @updateDateValue="updateDateValue($event, index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex, 'buyableSchedule', 'endDate', 'endDateTime')"
                    />
                    <schedule-time-picker
                      :startVariantIndex="startVariantIndex"
                      :parentContainer="parentContainer"
                      :index="index"
                      :pickupPointIndex="pickupPointIndex"
                      :previousPageRemainingPP="previousPageRemainingPP"
                      :schedule="'buyableSchedule'"
                      :timeType="'endTime'"
                      :isDistributionPP="isDistributionPP(pickupPoint.pickupPointId)"
                      :isL5Disabled="isStatusNotOfflineAndCnc(index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex, true, false) ||
                        isL5Disabled(pickupPoint.pickupPointId, index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex) ||
                        isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                      :label="$t('schedule.end_time')"
                      :errorText="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].scheduleErrors?.buyableEndTime"
                      @updateTimeValue="updateTimeValue(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                    />
                  </div>
                </div>
                <div v-if="isAmphiUser" class="pickup__point_item">
                  <div class="pickup__point_item_displayed">
                    {{$t('schedule.displayed')}}
                    <div>
                      <BliButton v-if="isSchedulePresentOnRow('discoverableSchedule', index+startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                        prominence="tertiary" size="small" :width="getLanguageKey === 'en' ?  '96' : '72'"
                        :disabled="isStatusNotOfflineAndCnc(index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex, true, true)"
                        @click="removeSchedule('discoverableSchedule', index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)">
                        {{$t('schedule.remove_schedule')}}
                      </BliButton>
                    </div>
                  </div>
                  <div class="schedule__start">
                    <schedule-date-picker
                      :parentContainer="parentContainer"
                      :startVariantIndex="startVariantIndex"
                      :index="index"
                      :pickupPointIndex="pickupPointIndex"
                      :previousPageRemainingPP="previousPageRemainingPP"
                      :schedule="'discoverableSchedule'"
                      :dateType="'startDate'"
                      :isDistributionPP="isDistributionPP(pickupPoint.pickupPointId)"
                      :isL5Disabled="isStatusOnlineUpcomingAndShippingOffCncOn(index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex) ||
                        isL5Disabled(pickupPoint.pickupPointId, index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex) ||
                        isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                      :label="$t('schedule.start_date')"
                      :selectedDate="new Date(validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].discoverableSchedule.startDateTime || new Date())"
                      :errorText="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].scheduleErrors?.discoverableStartDate"
                      @updateDateValue="updateDateValue($event, index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex, 'discoverableSchedule', 'startDate', 'startDateTime')"
                    />
                    <schedule-time-picker
                      :startVariantIndex="startVariantIndex"
                      :parentContainer="parentContainer"
                      :index="index"
                      :pickupPointIndex="pickupPointIndex"
                      :previousPageRemainingPP="previousPageRemainingPP"
                      :schedule="'discoverableSchedule'"
                      :timeType="'startTime'"
                      :isDistributionPP="isDistributionPP(pickupPoint.pickupPointId)"
                      :isL5Disabled="isStatusOnlineUpcomingAndShippingOffCncOn(index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex) ||
                        isL5Disabled(pickupPoint.pickupPointId, index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex) ||
                        isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                      :label="$t('schedule.start_time')"
                      :errorText="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].scheduleErrors?.discoverableStartTime"
                      @updateTimeValue="updateTimeValue(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                    />
                  </div>
                  <div class="schedule__end">
                    <schedule-date-picker
                      :parentContainer="parentContainer"
                      :startVariantIndex="startVariantIndex"
                      :index="index"
                      :pickupPointIndex="pickupPointIndex"
                      :previousPageRemainingPP="previousPageRemainingPP"
                      :schedule="'discoverableSchedule'"
                      :dateType="'endDate'"
                      :isDistributionPP="isDistributionPP(pickupPoint.pickupPointId)"
                      :isL5Disabled="isStatusOnlineUpcomingAndShippingOffCncOn(index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex) ||
                        isL5Disabled(pickupPoint.pickupPointId, index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex) ||
                        isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                      :label="$t('schedule.end_date')"
                      :selectedDate="new Date(validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].discoverableSchedule.endDateTime || new Date())"
                      :errorText="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].scheduleErrors?.discoverableEndDate"
                      @updateDateValue="updateDateValue($event, index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex, 'discoverableSchedule', 'endDate', 'endDateTime')"
                    />
                    <schedule-time-picker
                      :startVariantIndex="startVariantIndex"
                      :parentContainer="parentContainer"
                      :index="index"
                      :pickupPointIndex="pickupPointIndex"
                      :previousPageRemainingPP="previousPageRemainingPP"
                      :schedule="'discoverableSchedule'"
                      :timeType="'endTime'"
                      :isDistributionPP="isDistributionPP(pickupPoint.pickupPointId)"
                      :isL5Disabled="isStatusOnlineUpcomingAndShippingOffCncOn(index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex) ||
                        isL5Disabled(pickupPoint.pickupPointId, index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex) ||
                        isDistributionL5(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                      :label="$t('schedule.end_time')"
                      :errorText="validator[index+startVariantIndex]['pickupPoints'][index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex].scheduleErrors?.discoverableEndTime"
                      @updateTimeValue="updateTimeValue(index, startVariantIndex, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div v-if="!isL5Disabled(pickupPoint.pickupPointId, index, index===0 ? pickupPointIndex+previousPageRemainingPP : pickupPointIndex)" class="copy__all_at_variant">
              <BliButton color="inverted" size="small" width="272" @click="copyPrice('variant', index+startVariantIndex, pickupPointIndex)">{{$t('wholesale-section.copy-to-all-variants')}}</BliButton>
              <BliButton color="inverted" size="small" width="272" @click="copyPrice('pickupPoint', index+startVariantIndex, pickupPointIndex)">{{$t('wholesale-section.copy-to-all-pickup-points')}}</BliButton>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="!variantListData.length" class="no__variant">
      <BliEmptyState :image-src="$imgPath.brandNotFound" image-alt="no variants yet">
        <template #empty-state-title>
          {{searchText ? $t('ra_product.no_variant_state.not_found') : $t('ra_product.no_variant_state.variant_needed')}}
        </template>
        <template #empty-state-description>
          {{searchText ? $t('ra_product.no_variant_state.not_found_subheading') : $t('ra_product.no_variant_state.variant_needed_subheading')}}
        </template>
      </BliEmptyState>
    </div>
  </div>
</template>

<script>
import shared from './js/price-stock-schedule-info'
export default Object.assign({}, shared)
</script>

<style lang="scss" scoped>
@import '@/assets/css/sass/main.scss';
  .schedule__info {
    &_header {
      background: $white;
      border-radius: 8px 8px 0 0;
      border: 1px solid $silver-nine;
      padding: 12px;
      & div {
        color: $gray-8;
      }
    }
    &_content {
      max-height: 418px;
      overflow: scroll;
      .variant__name {
        display: flex;
        justify-content: space-between;
        word-break: break-word;
        padding: 12px 18px 0 12px;
        .distribution__badge {
          margin: 0 4px;
        }
      }
    }
    &_columns {
      display: grid;
      grid-column-gap: 24px;
      word-break: break-word;
      @include font-normal(-2, 100);
      grid-template-columns: 35.7% 27.9% auto;
    }
    &_list {
      padding: 12px 12px;
      border-left: 1px solid $silver-nine;
      border-bottom: 1px solid $silver-nine;
      border-right: 1px solid $silver-nine;
      &:last-of-type {
        border-radius: 0 0 8px 8px;
      }
      .copy__all, .copy__all_at_variant {
        display: none;
        justify-content: space-between;
        align-items: center;
        @include font-normal(-2, 100);
        margin: 8px 0 4px;
        padding: 6px 12px;
        background: $selected-background-color;
        color: $black-11;
        border-radius: 8px;
        column-gap: 8px;
        button.blu-btn {
          height: 24px;
          background-color: $white;
          padding: 0 23px;
        }
      }
      .copy__all_at_variant {
        justify-content: flex-end;
        background: $light-blue-background-4;
      }
      .pickup__point {
        background-color: $light-silver-background;
        border-radius: 8px;
        margin-top: 12px;
        &>div:not(:last-child) {
          border-bottom: 1px solid $silver-nine;
        }
        &_item {
          display: grid;
          align-items: start;
          grid-column-gap: 24px;
          word-break: break-word;
          @include font-normal(-2, 100);
          grid-template-columns: 34.7% 27.9% auto;
          padding: 16px 0 16px 12px;
          &_buyable {
            color: $gray-1;
            button {
              font-size: 12px;
            }
          }
          &_displayed {
            color: $gray-1;
            button {
              font-size: 12px;
            }
          }
          .schedule__start, .schedule__end {
            display: flex;
            column-gap: 4px;
            align-items: flex-start;
          }
        }
        .copy__all, .copy__all_at_variant {
          margin: 16px 12px 12px;
        }
        &>div:first-child {
          border-radius: 8px 8px 0 0;
        }
        &>div:last-child {
          border-radius: 0 0 8px 8px;
        }
        &_removed {
          pointer-events: none;
          background-color: $warning-background;
        }
        &_newly_added {
          background-color: $light-green-4;
        }
        >div:hover {
          .copy__all_at_variant {
            display: flex;
            animation: fadeIn 1s;
          }
        }
      }
      &:hover {
        .copy__all {
          display: flex;
          animation: fadeIn 1s;
        }
      }
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      &_new_item {
        background-color: $light-green-4;
      }
    }
  }
  .no__variant {
    height: 306px;
    border: 1px solid $silver-nine;
    border-top: none;
    border-radius: 0 0 8px 8px;
    .empty-state__image {
      margin-top: 22px;
      width: 254px;
      height: 171px;
    }
  }

</style>
