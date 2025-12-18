const getBundleRequestStatus = function (status) {
  switch (status.toLowerCase()) {
    case 'open':
      return 'submitted'
    case 'failed':
      return 'failed'
    case 'success':
      return 'reserved'
    case 'in progress':
      return 'in_process'
    case 'complete':
      return 'approved'
    case 'cancelled':
      return 'canceled'
    case 'rejected':
      return 'rejected'
    case 'inventory_reservation_failed':
      return 'failed'
    case 'in_progress':
      return 'in_process'
    case 'cancellation_in_progress':
      return 'cancellation_in_progress'
    case 'inventory_reservation_success':
      return 'reserved'
  }
}

const productAssemblyService = {
  getBundleRequestStatus
}

export default productAssemblyService