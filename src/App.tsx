import IntroSplash from "@/components/common/IntroSplash";
import AppProviders from "@/app/AppProviders";
import AuthBootstrap from "@/features/auth/components/AuthBootstrap";
import AppRoutes from "@/routes/AppRoutes";

export default function App() {
  return (
    <IntroSplash>
      <AppProviders>
        <AuthBootstrap>
          <AppRoutes />
        </AuthBootstrap>
      </AppProviders>
    </IntroSplash>
  );
}
