import { lazy, Suspense, useEffect, type ReactNode } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ErrorBoundary from "./components/ErrorBoundary";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { ThemeProvider } from "next-themes";

// Public Marketing & Core Pages
import HomePage from "./pages/HomePage";
const ProductPage = lazy(() => import("./pages/ProductPage"));
const HowItWorksPage = lazy(() => import("./pages/HowItWorksPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const PrivacyPage = lazy(() => import("./pages/PrivacyPage"));
const TermsPage = lazy(() => import("./pages/TermsPage"));
const AuthPage = lazy(() => import("./pages/AuthPage"));

// Learning & Interactive Tool Pages
const AlgorithmPage = lazy(() => import("./pages/AlgorithmPage"));
const VisualizationPage = lazy(() => import("./pages/VisualizationPage"));
const LearningHubPage = lazy(() => import("./pages/LearningHubPage"));
const PracticePage = lazy(() => import("./pages/PracticePage"));
const AIDashboardPage = lazy(() => import("./pages/AIDashboardPage"));
const ProductivityPage = lazy(() => import("./pages/ProductivityPage"));
const CalendarPage = lazy(() => import("./pages/CalendarPage"));
const CommunityPage = lazy(() => import("./pages/CommunityPage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));
const NotFound = lazy(() => import("./pages/NotFound"));

function RouteScroll() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

function AppLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const isChat = pathname === "/ai";
  return (
    <div
      className={`min-h-screen bg-background text-foreground flex flex-col ${isChat ? "chat-shell" : ""}`}
    >
      <RouteScroll />
      <Header />
      <main
        id="main-content"
        className={`site-main flex-1 ${isChat ? "chat-main" : ""}`}
      >
        <ErrorBoundary key={pathname}>{children}</ErrorBoundary>
      </main>
      {!isChat && <Footer />}
    </div>
  );
}

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider
    attribute="class"
    defaultTheme="system"
    enableSystem
    storageKey="algoxai-theme"
    disableTransitionOnChange
  >
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner position="top-right" richColors />
          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <AppLayout>
              <Suspense
                fallback={
                  <div
                    className="page-width py-24 text-muted-foreground"
                    role="status"
                  >
                    Opening the lab...
                  </div>
                }
              >
                <Routes>
                  {/* Public Pages */}
                  <Route path="/" element={<HomePage />} />
                  <Route path="/product" element={<ProductPage />} />
                  <Route path="/how-it-works" element={<HowItWorksPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/privacy" element={<PrivacyPage />} />
                  <Route path="/terms" element={<TermsPage />} />
                  <Route path="/auth" element={<AuthPage />} />

                  {/* Core Platform Modules */}
                  <Route path="/algorithm/:topic" element={<AlgorithmPage />} />
                  <Route
                    path="/visualizations"
                    element={<VisualizationPage />}
                  />
                  <Route path="/learning-hub" element={<LearningHubPage />} />
                  <Route path="/practice" element={<PracticePage />} />
                  <Route path="/ai" element={<AIDashboardPage />} />
                  <Route path="/productivity" element={<ProductivityPage />} />
                  <Route path="/calendar" element={<CalendarPage />} />
                  <Route path="/community" element={<CommunityPage />} />
                  <Route path="/profile" element={<ProfilePage />} />

                  {/* 404 */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </AppLayout>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
