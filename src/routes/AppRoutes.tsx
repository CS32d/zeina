import VerificationGate from "@/features/auth/components/VerificationGate";
import ProductDetailsPage from "@/features/products/pages/ProductDetailsPage";
import ProductsPage from "@/features/products/pages/ProductsPage";
import PackageDetailsPage from "@/features/packages/pages/PackageDetailsPage";
import PackagesPage from "@/features/packages/pages/PackagesPage";
import EventTypeDetailsPage from "@/features/event-types/pages/EventTypeDetailsPage";
import EventTypesPage from "@/features/event-types/pages/EventTypesPage";
import DesignSystemPage from "@/features/dev/pages/DesignSystemPage";
import { Link, Route, Routes } from "react-router";

import MainLayout from "@/layouts/MainLayout";
import HomePage from "@/features/home/pages/HomePage";
import { LegacyThemesRedirect } from "./LegacyThemesRedirect";
import { LegacyOccasionsRedirect } from "./LegacyOccasionsRedirect";
import BookingPage from "@/features/booking/pages/BookingPage";
import LoginPage from "@/features/auth/pages/LoginPage";
import { AuthEntryLayout } from "@/features/auth/components/AuthEntryLayout";
import ProfilePage from "@/features/profile/pages/ProfilePage";
import DevicesPage from "@/features/devices/pages/DevicesPage";
import WalletPage from "@/features/wallet/pages/WalletPage";
import RegisterPage from "@/features/auth/pages/RegisterPage";
import AccountInfoPage from "@/features/auth/pages/AccountInfoPage";
import IdentityReviewPage from "@/features/auth/pages/IdentityReviewPage";
import ForgotPasswordPage from "@/features/auth/pages/ForgotPasswordPage";
import VerifyCodePage from "@/features/auth/pages/VerifyCodePage";
import ResetPasswordPage from "@/features/auth/pages/ResetPasswordPage";
import MyBookingsPage from "@/features/my-bookings/pages/MyBookingsPage";
import BookingDetailsPage from "@/features/my-bookings/pages/BookingDetailsPage";
import EmptyCartPage from "@/features/cart/pages/EmptyCartPage";
import IdentityVerificationPage from "@/features/auth/pages/IdentityVerificationPage";

export default function AppRoutes() {
  return (
    <Routes>
      {import.meta.env.DEV && (
        <Route
          path="dev/design-system"
          element={<DesignSystemPage />}
        />
      )}
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        {/* Old link: /themes?eventType=ID -> /packages?eventTypeId=ID */}
        <Route path="themes" element={<LegacyThemesRedirect />} />
        <Route path="packages" element={<PackagesPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="products/:id" element={<ProductDetailsPage />} />
        <Route path="packages/:id" element={<PackageDetailsPage />} />
        <Route path="event-types" element={<EventTypesPage />} />
        <Route path="occasions" element={<LegacyOccasionsRedirect />} />
        <Route path="event-types/:id" element={<EventTypeDetailsPage />} />
        <Route path="occasions/:id" element={<LegacyOccasionsRedirect />} />
        <Route path="booking" element={<BookingPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="profile/devices" element={<DevicesPage />} />
        <Route path="wallet" element={<WalletPage />} />
        <Route path="my-bookings" element={<MyBookingsPage />} />
        <Route path="my-bookings/:id" element={<BookingDetailsPage />} />
        <Route element={<AuthEntryLayout />}>
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
        </Route>
        <Route element={<VerificationGate />}>
          <Route path="register/identity" element={<IdentityVerificationPage />} />
          <Route path="register/account-info" element={<AccountInfoPage />} />
          <Route path="register/pending" element={<IdentityReviewPage />} />
        </Route>
        <Route path="cart" element={<EmptyCartPage />} />
        <Route path="forgot-password" element={<ForgotPasswordPage />} />
        <Route path="forgot-password/verify" element={<VerifyCodePage />} />
        <Route path="forgot-password/reset" element={<ResetPasswordPage />} />

        <Route
          path="*"
          element={
            <div className="flex min-h-dvh flex-col items-center justify-center gap-4">
              <h1 className="text-6xl font-bold">404</h1>
              <p>Page not found</p>
              <Link to="/" className="underline">
                Back to home
              </Link>
            </div>
          }
        />
      </Route>
    </Routes>
  );
}