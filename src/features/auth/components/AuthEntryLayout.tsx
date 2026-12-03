import { Outlet, useMatch } from "react-router";

import { AuthLayout } from "./AuthLayout";
import { RegisterStepper } from "./RegisterStepper";

export function AuthEntryLayout() {
  const isRegister = Boolean(useMatch("/register"));

  return (
    <AuthLayout
      title={isRegister ? "إنشاء الحساب" : "تسجيل دخول"}
      header={
        isRegister
          ? <RegisterStepper current="account" />
          : undefined
      }
      swapped={isRegister}
      contentKey={isRegister ? "register" : "login"}
    >
      <Outlet />
    </AuthLayout>
  );
}
