import type { ReactNode } from "react";
import { BrowserRouter } from "react-router";
import { ScrollToTop } from "@/components/common/ScrollToTop";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { MotionConfig } from "motion/react";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

interface AppProvidersProps {
  children: ReactNode;
}

export default function AppProviders({
  children,
}: AppProvidersProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ScrollToTop />
        <MotionConfig reducedMotion="user">
          {children}
        </MotionConfig>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
