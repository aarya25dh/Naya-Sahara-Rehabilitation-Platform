export const GENERIC_ERROR_TOAST = {
  en: 'Something went wrong. Please try again.',
  ne: 'केही समस्या भयो। कृपया पुनः प्रयास गर्नुहोस्।',
}

export function reportServiceError(error, context) {
  // eslint-disable-next-line no-console
  console.warn(context, error)
  // Background API fallback does not interrupt the user with a global toast
}

export async function parseServiceResponse(response, context) {
  try {
    return await response.json()
  } catch (error) {
    reportServiceError(error, context)
    return {}
  }
}
