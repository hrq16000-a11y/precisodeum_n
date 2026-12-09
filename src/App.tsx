import { Suspense, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/useAuth";
import { prefetchImportWithRetry } from "@/lib/lazyWithRetry";
import ScrollToTop from "./components/ScrollToTop";
import MobileBottomNav from "./components/MobileBottomNav";
import ProfileTypeChooser from "./components/ProfileTypeChooser";
import { useAuth } from "@/hooks/useAuth";

import { publicEntryRoutes, publicContentRoutes, fallbackRoutes } from "./app-routing/publicRoutes";
import { dashboardRoutes } from "./app-routing/dashboardRoutes";
import { adminRoutes } from "./app-routing/adminRoutes";
import { sponsorRoutes } from "./app-routing/sponsorRoutes";

const isTransientNetworkError = (error: unknown) => {
  if (!(error instanceof Error)) return false;
  const message = error.message.toLowerCase();
  return (
    message.includes("failed to fetch") ||
    message.includes("network") ||
    message.includes("fetch")
  );
};

import CookieConsent from "./components/CookieConsent";
import PwaInstallBanner from "./components/PwaInstallBanner";

// Minimal loading fallback (skeleton-style)
const PageFallback = () => (
  <div className="flex min-h-screen items-center justify-center">
    <div className="space-y-3 w-full max-w-md px-4">
      <div className="h-8 w-3/4 animate-pulse rounded-lg bg-muted" />
      <div className="h-4 w-full animate-pulse rounded bg-muted" />
      <div className="h-4 w-5/6 animate-pulse rounded bg-muted" />
    </div>
  </div>
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 30,
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
      refetchOnMount: true,
      retry: (failureCount, error) => {
        if (isTransientNetworkError(error)) return failureCount < 4;
        return failureCount < 2;
      },
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 6000),
    },
  },
});

/** Shows profile type chooser overlay for social login users who haven't picked a type */
const TypeSelectionGate = () => {
  const { needsTypeSelection, loading } = useAuth();
  if (loading || !needsTypeSelection) return null;
  return <ProfileTypeChooser />;
};

const App = () => {
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void Promise.allSettled([
        prefetchImportWithRetry("route-search-page", () => import("./pages/SearchPage")),
        prefetchImportWithRetry("route-provider-profile", () => import("./pages/ProviderProfile")),
        prefetchImportWithRetry("route-category-page", () => import("./pages/CategoryPage")),
      ]);
    }, 900);

    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <AuthProvider>
            <Suspense fallback={<PageFallback />}>
              <Routes>
                {publicEntryRoutes}
                {dashboardRoutes}
                {adminRoutes}
                {publicContentRoutes}
                {sponsorRoutes}
                {fallbackRoutes}
              </Routes>
            </Suspense>
            <MobileBottomNav />
            <CookieConsent />
            <PwaInstallBanner />
            <TypeSelectionGate />
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
