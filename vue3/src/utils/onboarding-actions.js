import { productListingStore } from '@vue3/store/module/product-listing-store'
import commonService from '@vue3/utils/common-service.js'
import { useCommonStore } from '@vue3/store/module/common-store'

const checkActiveOnboarding = function (isOnboardingVisible, stepNo) {
  const onboardingPriorityList = productListingStore().getOnboardingPriorityList
  const onboardingCookieCheck = commonService.checkUserIdInCookieExists(onboardingPriorityList[stepNo - 1].cookie, useCommonStore().getUserDetails.userId)
  const validation = isOnboardingVisible && !onboardingCookieCheck.isUserExist
  if (!isOnboardingVisible || onboardingCookieCheck.isUserExist) {
    productListingStore().mutateOnboardingPriorityList(stepNo)
  }
  return validation
}
const getPreviousOnboarding = function () {
  productListingStore().mutateOnboardingSteps('decrement','activeOnboardingStep',1)
  for (let itr = productListingStore().getListingPageOnboardingStep - 1; itr >= 0; itr--) {
    productListingStore().mutateOnboardingSteps('decrement', 'listingPageOnboardingStep',0)
    if (productListingStore().listingPageOnboarding.onboardingPriorityList[productListingStore().getListingPageOnboardingStep].showOnboarding === true) {
      break;
    }
  }
}
const skipOnboardingSetCookie = function (duration) {
  const getUserDetails = useCommonStore().getUserDetails
  const onboardingPriorityList = productListingStore().getOnboardingPriorityList
  for(let itr = productListingStore().getListingPageOnboardingStep ; itr <= onboardingPriorityList.length ; itr = itr + 1){
    if (onboardingPriorityList[itr - 1].showOnboarding) {
      const checkCookie = commonService.checkUserIdInCookieExists(onboardingPriorityList[itr - 1].cookie, getUserDetails.userId)
      commonService.setValuesInCookie(onboardingPriorityList[itr - 1].cookie, duration, checkCookie.userArr, getUserDetails.userId)
    }
  }
  productListingStore().setListingPageOnboardingStep(onboardingPriorityList.length + 1)
}
const onboardingActions = {
  checkActiveOnboarding,
  getPreviousOnboarding,
  skipOnboardingSetCookie
}

export default onboardingActions