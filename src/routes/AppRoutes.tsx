import OccasionDetailsPage from "@/features/occasion-details/pages/OccasionDetailsPage";
import DesignSystemPage from "@/features/dev/pages/DesignSystemPage";
import { Link, Route, Routes } from "react-router";

import MainLayout from "@/layouts/MainLayout";
import HomePage from "@/features/home/pages/HomePage";
import ThemesPage from "@/features/themes/pages/ThemesPage";
import BookingPage from "@/features/booking/pages/BookingPage";
import LoginPage from "@/features/auth/pages/LoginPage";
import ProfilePage from "@/features/profile/pages/ProfilePage";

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
        <Route path="themes" element={<ThemesPage />} />
        <Route path="occasions/:id" element={<OccasionDetailsPage />} />
        <Route path="booking" element={<BookingPage />} />
        <Route path="profile" element={<ProfilePage />} />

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

      <Route path="login" element={<LoginPage />} />
    </Routes>
  );
}