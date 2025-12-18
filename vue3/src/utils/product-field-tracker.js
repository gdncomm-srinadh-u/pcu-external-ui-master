import { refreshDataLayer, pushToDataLayer, getOriginScreen } from '@vue3/utils/tracker.js'
import { useCommonStore } from '@vue3/store/module/common-store'
import router from '@vue3/router'

const actionBasedFields = ['category', 'brand', 'select_pickup_point', 'Photo']

const trackFieldBlur = (fieldName, fieldValue) => {
  const route = router.currentRoute._value
  const originScreen = getOriginScreen(route)
  
  if (originScreen !== 'add-product') {
    return
  }

  refreshDataLayer()

  let hasValue = 'No'
  if (actionBasedFields.includes(fieldName)) {
    hasValue = 'Yes'
  } else if (fieldName === 'price') {
    hasValue = Number(fieldValue) !== 0 ? 'Yes' : 'No'
  } else {
    hasValue = fieldValue && String(fieldValue).trim().length > 0 ? 'Yes' : 'No'
  }
  
  const commonStore = useCommonStore()
  const trackerUniqueId = commonStore.getTrackerUniqueId

  pushToDataLayer({
    event: 'button_click',
    params: {
      origin_screen: originScreen,
      component: 'clicks_on_section',
      cp1: fieldName,
      cp2: hasValue,
      cp5: trackerUniqueId
    }
  })
}

export default {
  trackFieldBlur
}
