const PHONE_PATTERN = /^\+?\d{8,15}$/;

export const MIN_PASSWORD_LENGTH = 8;

export function validatePhone(value: string): string {
  const phone = value.replace(/[\s-]/g, "");

  if (!phone) return "رقم الهاتف مطلوب";
  if (!PHONE_PATTERN.test(phone)) return "أدخل رقم هاتف صحيح";

  return "";
}

export function validatePassword(value: string): string {
  if (!value) return "كلمة السر مطلوبة";
  if (value.length < MIN_PASSWORD_LENGTH) {
    return `كلمة السر يجب ألا تقل عن ${MIN_PASSWORD_LENGTH} أحرف`;
  }

  return "";
}

export function validatePasswordConfirmation(
  password: string,
  confirmation: string,
): string {
  if (!confirmation) return "تأكيد كلمة السر مطلوب";
  if (password !== confirmation) return "كلمتا السر غير متطابقتين";

  return "";
}

export function validateFullName(value: string): string {
  if (!value.trim()) return "الاسم الكامل مطلوب";
  if (value.trim().length < 3) return "الاسم قصير جداً";

  return "";
}
