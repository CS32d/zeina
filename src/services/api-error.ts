import axios from "axios";

export function getApiErrorMessage(error: unknown): string {
  if (
    error instanceof Error &&
    error.message === "CUSTOMER_ONLY"
  ) {
    return "هذا الموقع مخصص لحسابات العملاء.";
  }

  if (!axios.isAxiosError(error)) {
    return "حدث خطأ غير متوقع، يرجى المحاولة مجدداً.";
  }

  if (!error.response) {
    return "تعذر الاتصال بالخادم، تحقق من اتصال الإنترنت.";
  }

  switch (error.response.status) {
    case 400:
      return "يرجى التحقق من البيانات المدخلة.";
    case 401:
      return "بيانات الدخول غير صحيحة أو انتهت الجلسة.";
    case 403:
      return "لا تملك صلاحية الوصول أو أن الحساب غير نشط.";
    case 409:
      return "البيانات مستخدمة مسبقاً أو يوجد طلب قائم.";
    case 429:
      return "محاولات كثيرة، يرجى المحاولة لاحقاً.";
    default:
      return "تعذر تنفيذ الطلب، يرجى المحاولة مجدداً.";
  }
}
